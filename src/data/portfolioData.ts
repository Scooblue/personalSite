// src/data/portfolioData.ts

import type { Certification } from '@/types';

export const experience = [
  {
    id: 1,
    role: "IT Support & Security Analyst",
    company: "Easterseals of Delaware and Maryland",
    period: "Sept 2025 - Present",
    desc: "Leading incident response for network intrusions and privilege escalation; automating IAM audits with PowerShell for NIST 800-53 compliance while supporting 350+ personnel.",
  },
  {
    id: 2,
    role: "Service Desk Analyst I",
    company: "Community College of Philadelphia",
    period: "July 2025 - Sept 2025",
    desc: "Executed DoD-compliant data sanitization and secure decommissioning of enterprise systems; deployed 100+ workstations with hardened access controls.",
  },
  {
    id: 3,
    role: "IT Technician",
    company: "Wellspan Health",
    period: "April 2025 - July 2025",
    desc: "Managed PCI-DSS compliant rollout of 2,000+ devices; performed security hardening, firmware validation, and maintained 99%+ uptime for financial infrastructure.",
  },
  {
    id: 4,
    role: "OSINT Private Investigator",
    company: "Freelance",
    period: "Jan 2025 - Present",
    desc: "Specializing in digital footprint analysis and threat intelligence; automating reconnaissance scripts to identify information leaks and security vulnerabilities.",
  }
];

export const certifications: Certification[] = [
  {
    id: 1,
    name: "CompTIA Security+",
    issuer: "CompTIA",
    date: "2025",
    idCode: "COMP001022845536",
  },
  {
    id: 2,
    name: "GIAC Foundational Cybersecurity Technologies(GFACT)",
    issuer: "GIAC",
    date: "2025",
    idCode: "xxx-xxx-xxx-xxx",
  }
];

export const securityProjects = [
  {
    id: 1,
    slug: "zero-trust-lab",
    type: "Project",
    title: "Zero-Trust Network Lab",
    desc: "Designed a segmented homelab environment simulating enterprise architecture with PFsense, Snort, and Splunk forwarders.",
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
    tags: ["Network Sec", "Splunk", "PFsense"],
    status: "Completed",
  },
];

export const skills = [
  { name: "Network Security (TCP/IP)", level: 90 },
  { name: "Penetration Testing", level: 80 },
  { name: "SIEM & Forensics", level: 85 },
  { name: "Linux Administration", level: 80 },
  { name: "Python / Bash Scripting", level: 75 },
];