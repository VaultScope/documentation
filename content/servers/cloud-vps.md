---
related: servers/firewalls, servers/backups, account/ssh-keys
ref: Cloud VPS waitlist | https://vaultscope.de/infrastructure/cloud#waitlist
---

# Cloud VPS

> Cloud VPS cannot be ordered yet. [Join the waitlist](https://vaultscope.de/infrastructure/cloud#waitlist) to hear when plans open. This page describes how servers work once available.

## Connect over SSH

1. [Save your SSH key](../account/ssh-keys.md) and choose it when ordering. With a key, no root password is created.
2. Copy the command under **Overview → Connect**. It looks like `ssh root@SERVER_IP`.
3. Add a host entry so that `ssh my-vps` is enough:

```text
Host my-vps
  HostName SERVER_IP
  User root
  IdentityFile ~/.ssh/id_ed25519
```

Without a key, the password is under **Connect** as well. Windows servers are reached via remote desktop with the user `Administrator`.

## Manage the server

| Where | What it does |
|---|---|
| **Restart**, **Stop**, **Start** | Shut the system down properly and start it again. If a restart has no effect, use **More → Force restart** |
| **Overview** | CPU, drive, bandwidth and this month's traffic. RAM use is only visible inside the server |
| **Console** | Screen and keyboard in your browser |
| **Network** | IP addresses, [reverse DNS](#reverse-dns) and the [firewall](firewalls.md) |
| **Backups** | [Snapshots and the nightly backup](backups.md) |
| **Settings** | Root password, rescue system, ISO image, reinstall, plan and price, cancel |

## Console

The console works when SSH or your firewall locks you out. New servers use a US keyboard layout; choose **DE** above the screen if you changed it. To enter a long password, paste it into the text field instead of typing it.

## Reset the root password

**Settings → Root password → Reset password** sets a new one without a restart. You also find it under **Overview → Connect**. SSH keys and open connections do not change.

## Rescue system

If the server no longer starts, select **Settings → Rescue system → Start**. A minimal Linux system boots instead of yours.

1. Choose an SSH key, or note the password. It is shown only once.
2. After about a minute, sign in over SSH at the same address.
3. Mount your drive, for example `mount /dev/sda1 /mnt`, and repair the system.
4. Unmount it and select **Start my own system**.

## Install your own system from an ISO image

Under **Settings → ISO image**, select an image. The server boots from it on the next restart, and you install in the **Console**. Unmount it afterwards.

## Reinstall

**Settings → Reinstall** installs a fresh system of your choice. It erases everything on the server, so you type its name to confirm.

## Reverse DNS

Create the A record for your hostname first. Then select the pencil next to the address under **Network** and enter the name, such as `mail.example.com`. An IPv6 network can have a name for each address. Mail servers need this, or others reject their mail. A change can take a few hours to spread.
