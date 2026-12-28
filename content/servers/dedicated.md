---
related: servers/firewalls, servers/backups, help/support
ref: Dedicated servers | https://vaultscope.de/infrastructure/dedicated
ref: Hosting terms | https://vaultscope.de/legal/hosting-terms
---

# Dedicated servers

A whole physical machine with root access. It is ready within 7 business days; the [state of your order](../getting-started/ordering.md#track-your-order) is under **Services**.

What the dashboard can do depends on the data centre your server is in. Functions it does not offer are not shown; [our support](../help/support.md) takes care of them.

## First sign-in

1. Copy the SSH command and the initial password under **Overview → Connect**.
2. Sign in and change the password with `passwd`.
3. Add your [SSH key](../account/ssh-keys.md) to `~/.ssh/authorized_keys`.
4. Back in the dashboard, select **Delete the stored password**.
5. Install updates and set up a [firewall](firewalls.md) before you expose services.

## Your server page

| Tab | What you find there |
|---|---|
| Overview | How to connect, hardware, operating system, location |
| Network | Traffic of the last 30 days, IP addresses, [reverse DNS](#reverse-dns), firewall |
| Backups | [Nightly backup to your storage](backups.md#nightly-backup-to-your-storage) |
| Settings | Rescue system, reinstall, plan and price, cancel |

## Restart

If you can still sign in, restart the server from there with `reboot`. That is always the cleanest way.

**Restart** in the dashboard either asks the system to shut down properly or presses the reset button, depending on the data centre. The window tells you which before you confirm. If the server has **More → Force restart**, use it when a restart has no effect: it cuts the power, so unsaved data can be lost.

## The server does not start

- **Rescue system**: under **Settings**, start a minimal Linux system instead of yours, sign in over SSH, mount the drives and repair the system. Then select **Start my own system**.
- **Remote access (KVM)**: where available, **View KVM credentials** shows an address, user and password for the server's screen and keyboard in your browser. It works even if the system does not start, and reaches the BIOS and GRUB. These credentials are never given to API keys or assistants.

## Reinstall

**Settings → Reinstall** installs a fresh operating system.

> Reinstalling erases all disks. Copy what you need elsewhere first, for example to [SFTP storage](../storage/sftp-storage.md). Deleted data cannot be recovered.

## Hardware diagnostics

Before opening a hardware ticket, collect this output and attach it:

```bash
smartctl -x /dev/sda                 # disk health and error log
smartctl -t short /dev/sda           # start a short self-test
sensors                              # temperatures and fans
dmesg | grep -iE "edac|mce|error"    # memory and CPU errors
```

## Reverse DNS

First create an A record for your hostname pointing to the server. Then select the pencil next to the address under **Network** and enter the name. If there is no pencil, [open a ticket](../help/support.md) with the IP address and hostname. Check with `dig +short -x SERVER_IP`.
