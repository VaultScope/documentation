---
related: servers/cloud-vps, servers/dedicated, storage/sftp-storage
ref: SSH keys | https://vaultscope.de/dashboard/profile/keys
ref: cloud-init examples | https://cloudinit.readthedocs.io/en/latest/reference/examples.html
---

# SSH keys and start scripts

Save your public SSH keys once and choose them whenever you order a server, start a rescue system or open a storage without a password.

## Create a key

If you have none yet, run this on your computer:

```bash
ssh-keygen -t ed25519 -C "you@example.com"
cat ~/.ssh/id_ed25519.pub
```

On Windows, use the same `ssh-keygen` command in PowerShell and open the `.pub` file in `C:\Users\YOU\.ssh`.

## Save it in your account

1. Open [Account → SSH keys](https://vaultscope.de/dashboard/profile/keys) and select **Add**.
2. Paste the **public** key: the one line in the file that ends in `.pub`. It begins with `ssh-ed25519` or `ssh-rsa`.
3. Give it a name, for example the name of your computer.

Never paste the private key, the file without `.pub`. The page refuses it.

Deleting a key only removes it from your account. Servers and storage that already have it can still be opened with it; remove it there as well.

## Start scripts

A new VPS can run a script once as root on its first boot, for example to install software or create users. Save scripts on the same page and choose one when you order.

The first line decides how it is read: `#cloud-config` for cloud-init, `#!/bin/bash` for a shell script.

```yaml
#cloud-config
package_update: true
packages:
  - docker.io
  - fail2ban
```

> Do not put passwords into a start script. It stays readable on the server.
