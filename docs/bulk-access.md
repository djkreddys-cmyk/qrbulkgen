# CSV bulk access

Starter accounts can start or rerun any number of CSV bulk jobs until three calendar months after account creation (UTC). The existing CSV upload and validation limits still apply. On shorter months, the trial ends on the last day of the month, at the original signup time. Existing accounts keep their original signup date.

Job history, previously generated ZIPs, and QR destinations keep their existing availability rules. Jobs admitted before the cutoff can finish normally.

The backend initializes the nullable `users.bulk_access_until` field at startup. Before enforcing the policy in production, provision active paid accounts with their confirmed access end times. An operator with database write access can set the value using the verified account ID and paid-through timestamp. For example, issue this parameterized statement from an approved admin client:

```sql
UPDATE users SET bulk_access_until = $2::timestamptz WHERE id = $1::uuid;
```

Renewals must update this value; checkout is not connected. A NULL or expired grant doesn't extend the free window. Confirm the grant via the signed-in account's `GET /api/qr/bulk/access` response.
