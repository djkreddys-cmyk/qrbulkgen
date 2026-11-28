const { query } = require("../db/postgres");
const { createHttpError } = require("../lib/http-error");

function getBulkAccess(createdAt, grantedUntil, now = new Date()) {
  const trialEndsAt = new Date(createdAt);
  const accountDay = trialEndsAt.getUTCDate();
  trialEndsAt.setUTCDate(1);
  trialEndsAt.setUTCMonth(trialEndsAt.getUTCMonth() + 3);
  const lastDayOfMonth = new Date(trialEndsAt);
  lastDayOfMonth.setUTCMonth(lastDayOfMonth.getUTCMonth() + 1, 0);
  trialEndsAt.setUTCDate(Math.min(accountDay, lastDayOfMonth.getUTCDate()));

  const grantEndsAt = grantedUntil ? new Date(grantedUntil) : null;
  const hasLaterGrant = grantEndsAt && grantEndsAt > trialEndsAt;
  const expiresAt = hasLaterGrant ? grantEndsAt : trialEndsAt;
  return { canGenerate: now < expiresAt, expiresAt, source: hasLaterGrant ? "grant" : "trial" };
}

async function loadBulkAccess(userId) {
  const result = await query(
    "SELECT created_at, bulk_access_until FROM users WHERE id = $1",
    [userId],
  );
  const user = result.rows[0];
  if (!user) throw createHttpError(401, "UNAUTHORIZED", "Account no longer exists");
  return getBulkAccess(user.created_at, user.bulk_access_until);
}

async function requireBulkAccess(req, _res, next) {
  try {
    const access = await loadBulkAccess(req.user.id);
    if (!access.canGenerate) {
      throw createHttpError(
        403,
        "BULK_ACCESS_EXPIRED",
        "Bulk access has ended. Growth or Scale is required to generate new CSV batches. Existing ZIPs remain available.",
      );
    }
    next();
  } catch (error) {
    next(error);
  }
}

module.exports = { getBulkAccess, loadBulkAccess, requireBulkAccess };
