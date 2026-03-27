import type { BlogPost } from "@/types"; 

export const categories = ["Network Security", "Vulnerability Assessment", "Cloud Hardening", "Automation", "Threat Intel"];

export const BPosts: BlogPost[] = [
  {
    id: "net-001",
    slug: "Mit-Syn-Flood",
    type: "Blog",
    title: "Deep Dive: Mitigating SYN Flood Attacks on Edge Routers",
    excerpt: "A practical guide to implementing SYN cookies and rate limiting on common network devices to maintain service integrity.",
    date: "2025-12-05",
    category: "Network Security",
    content: `
## Overview
This project involved the deployment of a **Defense-in-Depth** architecture within a virtualized Proxmox environment. The goal was to simulate a high-security enterprise network, isolating critical assets from the public internet while maintaining centralized visibility.

## Network Architecture
The environment is logically segmented into four distinct zones to enforce strict traffic control:

* **WAN:** The public-facing entry point, hardened via PFsense.
* **DMZ:** Isolated zone for public services (Web, Mail) with no internal access.
* **LAN:** Trusted user workstations and development nodes.
* **MGMT:** Out-of-band management network for core infrastructure.



## Security Stack
### 1. Perimeter Defense (PFsense)
PFsense serves as the core router and firewall. I implemented **VLAN tagging (802.1Q)** to separate traffic and configured Geo-Blocking to drop all inbound traffic from non-authorized regions.

### 2. Intrusion Detection (Snort)
I deployed **Snort** in "Inline" mode. By leveraging the Emerging Threats (ET) rule set, the system automatically blackholes IP addresses attempting common exploits like SQL injection or brute force attacks.

### 3. Log Aggregation (Splunk)
**Splunk Universal Forwarders** were installed on every guest OS (Ubuntu and Windows Server). These forwarders ship syslogs and Windows Event Logs over encrypted tunnels to a centralized Splunk indexer for real-time analysis.

## Configuration Snippet
The following PFsense rule set ensures that only the Management VLAN can access the Snort administrative interface:

bash
# Example Firewall Rule Logic
PASS IN on MGMT_VLAN proto tcp from MGMT_SUBNET to SNORT_IP port 443
BLOCK IN on LAN_VLAN proto any from any to SNORT_IP
    `,
    tags: ["TCP/IP", "DDoS", "Firewall"],
  },

];