const assert = require("node:assert/strict");
const { once } = require("node:events");
const test = require("node:test");

const { pool } = require("../src/db/postgres");
const { getBulkAccess } = require("../src/middleware/bulk-access");

test("free bulk access lasts three UTC calendar months from signup", () => {
  const signup = new Date("2026-11-30T18:45:00.000Z");
  const lastInstant = new Date("2027-02-28T18:44:59.999Z");
  const expiry = new Date("2027-02-28T18:45:00.000Z");
  assert.deepEqual(getBulkAccess(signup, null, lastInstant), {
    canGenerate: true,
    expiresAt: expiry,
    source: "trial",
  });
  assert.equal(getBulkAccess(signup, null, expiry).canGenerate, false);
  assert.equal(getBulkAccess("2027-11-30T18:45:00.000Z", null).expiresAt.toISOString(), "2028-02-29T18:45:00.000Z");
});

test("a paid grant can extend bulk access but never shorten the free period", () => {
  const signup = new Date("2026-05-20T00:00:00.000Z");
  const now = new Date("2026-09-01T00:00:00.000Z");
  const grant = new Date("2026-10-01T00:00:00.000Z");
  assert.equal(getBulkAccess(signup, null, now).canGenerate, false);
  assert.deepEqual(getBulkAccess(signup, grant, now), {
    canGenerate: true,
    expiresAt: grant,
    source: "grant",
  });
  assert.equal(getBulkAccess(signup, grant, grant).canGenerate, false);
  assert.equal(getBulkAccess(signup, "2026-06-20T00:00:00.000Z").source, "trial");
});

test("bulk API gates uploads and reruns without gating existing ZIPs", async (context) => {
  const { redis } = require("../src/services/redis");
  redis.on("error", () => {});
  const { bulkQrQueue } = require("../src/services/queue");
  bulkQrQueue.on("error", () => {});
  redis.disconnect();
  const { createApp } = require("../src/app");

  const user = { id: "account" };
  const artifact = "data:application/zip;base64,UEsFBgAAAAAAAAAAAAAAAAAAAAAAAA==";
  let account;
  const lookup = context.mock.method(pool, "query", async (sql) => {
    if (sql.includes("FROM sessions")) return { rows: [user] };
    if (sql.includes("bulk_access_until FROM users")) return { rows: [account] };
    if (sql.includes("FROM qr_jobs AS j")) return { rows: [] };
    if (sql.includes("FROM qr_jobs j")) {
      return { rows: [{
        id: "existing",
        artifact_file_name: "batch.zip",
        artifact_file_path: artifact,
        artifact_mime_type: "application/zip",
      }] };
    }
    throw Error(`Unexpected query: ${sql}`);
  });
  const app = createApp().listen(0, "127.0.0.1");
  context.after(() => new Promise((resolve) => app.close(resolve)));
  await once(app, "listening");
  const base = `http://127.0.0.1:${app.address().port}/api/qr`;
  const request = (path, method = "GET") => fetch(base + path, {
    method,
    headers: { Authorization: "Bearer test-session" },
  });

  account = { created_at: new Date(), bulk_access_until: null };
  assert.equal((await (await request("/bulk/access")).json()).access.canGenerate, true);
  assert.equal((await request("/bulk/upload", "POST")).status, 400);

  account = { created_at: new Date("2000-01-01T00:00:00Z"), bulk_access_until: null };
  const access = await request("/bulk/access");
  assert.equal(access.headers.get("cache-control"), "no-store");
  assert.equal((await access.json()).access.canGenerate, false);
  const callsBeforeBlockedRequests = lookup.mock.callCount();
  for (const [path, method] of [["/bulk/upload", "POST"], ["/jobs/existing/bulk", "PUT"]]) {
    const response = await request(path, method);
    assert.equal(response.status, 403);
    assert.equal((await response.json()).error.code, "BULK_ACCESS_EXPIRED");
  }
  assert.equal(lookup.mock.callCount() - callsBeforeBlockedRequests, 4);
  const existing = await request("/jobs/existing");
  assert.equal(existing.status, 200);
  assert.equal((await existing.json()).job.artifact.filePath, artifact);

  account.bulk_access_until = new Date(Date.now() + 86400000);
  assert.equal((await (await request("/bulk/access")).json()).access.source, "grant");
  assert.equal((await request("/bulk/upload", "POST")).status, 400);
  assert.equal((await request("/jobs/existing/bulk", "PUT")).status, 404);
  assert.equal((await fetch(base + "/bulk/access")).status, 401);
});
