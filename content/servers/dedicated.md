---
related: storage/sftp-storage, help/support, account/policies
ref: Dedicated servers | https://vaultscope.de/infrastructure/dedicated
ref: Hosting terms | https://vaultscope.de/legal/hosting-terms
---

# Dedicated servers

A whole physical machine with root access. Delivery takes up to 7 business days; follow the [order status](../getting-started/ordering.md#track-your-order).

## Your server page

Each server's page in the dashboard shows hardware, primary IP, operating system, credentials and billing term.

## First sign-in

1. Copy the IP address and root password from the server page.
2. Connect: `ssh root@SERVER_IP`
3. Change the password and add your SSH key.
4. Install updates and set up a firewall before you expose services.

## IPMI / KVM console

The console reaches the machine even when the operating system does not boot or SSH is blocked. Select **IPMI / KVM**; the page shows a URL, username and password for the session. Through it you can reach the BIOS and GRUB and mount an ISO as virtual media. These credentials are never given to API keys or assistants.

## Power and reinstall

Reboot and power off are on the server page. You can also **Cancel at Period End** (and revoke that) or **Decommission Immediately**, which destroys the server and its data at once. **Reinstall Bare-Metal OS** installs a fresh operating system.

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

Reverse DNS (PTR) is set by ticket. First create an A record for your hostname pointing to the server, then [open a ticket](../help/support.md) with the IP and hostname. Check with `dig +short -x SERVER_IP`.
