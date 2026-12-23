---
related: ocd/overview, storage/sftp-storage, ocd/export
ref: MariaDB documentation | https://mariadb.com/kb/en/
---

# Databases

You can create a MySQL/MariaDB database next to an app.

## Create a database

1. Open the app and the **Databases** tab.
2. Enter a name and create it.
3. Copy host, port, database name, username and password into the app's environment variables.
4. **Restart** the app and check **Container Logs** for authentication errors.

If the app page says no shared database host is available, deploy a **PostgreSQL** or **MariaDB** app from the catalog and put both in one [group](overview.md#groups).

## Reset a password or delete

**Reset Password** issues a new password immediately and the old one stops working, so update the app and restart it right after. Deleting a database removes its data permanently.

API keys with `ocd:read` can list databases and keys with `ocd:manage` can create and delete them. Resetting a password needs a browser login.

## Back up a database

From a container or machine that can reach the database host:

```bash
mysqldump -h DB_HOST -P 3306 -u DB_USER -p DB_NAME | gzip > db-$(date +%F).sql.gz
rclone copy db-$(date +%F).sql.gz vaultscope:backups/db/
```

The second command copies the dump to [SFTP storage](../storage/sftp-storage.md#connect).
