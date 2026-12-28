---
related: ocd/overview, storage/sftp-storage, ocd/export
ref: MariaDB documentation | https://mariadb.com/kb/en/
---

# Databases

You can create a MySQL/MariaDB database next to an app.

## Create a database

1. Open the app and go to **Settings → Databases**.
2. Enter a name and select **Create**.
3. Copy server, database name, user and password into the settings of the app.
4. **Restart** the app and check **Logs** for authentication errors.

If the page offers **Order a database** instead, order PostgreSQL or MariaDB as a separate app.

## Reset a password or delete

**Reset password** issues a new password immediately and the old one stops working, so update the app and restart it right after. Deleting a database removes its data permanently.

API keys with `ocd:read` can list databases and keys with `ocd:manage` can create and delete them. Resetting a password needs a browser login.

## Back up a database

These databases are **not** part of the app's [backups](backups.md). PostgreSQL and MariaDB that you ordered as separate apps are: their backups contain all files.

From a container or machine that can reach the database host:

```bash
mysqldump -h DB_HOST -P 3306 -u DB_USER -p DB_NAME | gzip > db-$(date +%F).sql.gz
rclone copy db-$(date +%F).sql.gz vaultscope:backups/db/
```

The second command copies the dump to [SFTP storage](../storage/sftp-storage.md#connect).
