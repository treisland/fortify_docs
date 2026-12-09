# How to Use the Fortify Remediation Plugin for Eclipse

> Lightweight IDE remediation and SSC collaboration inside Eclipse.

The **Fortify Remediation Plugin for Eclipse** integrates with **OpenText Fortify Software Security Center (SSC)** to add vulnerability auditing and remediation directly in your IDE—ideal for developers who do not need the full standalone Audit Workbench.

## Plugin Components

Included with the Fortify SCA installer, the Eclipse plugin provides three modular components:

- **Audit** — Open existing scan results (`.fpr`), inspect vulnerability descriptions and remediation guidance, jump directly to the affected source lines, and prioritize/audit findings.
- **Analysis** — Initiate **Fortify Static Code Analyzer** scans with current security content, view results, and fix uncovered issues inside Eclipse.
- **Collaboration** — Connect to **Fortify Software Security Center (SSC)** to download/upload results and perform collaborative audits. *(Optional if you only audit local `.fpr` files.)*

!!! note "Supported Versions"
    For supported Eclipse releases, refer to the OpenText Fortify Software System Requirements document in the [User Guide](https://www.microfocus.com/documentation/fortify-remediation-plugin-for-eclipse/){:target="_blank"}.

## Training Video

<iframe class="vid" src="https://www.youtube.com/embed/W4Stp4JseZY" title="Fortify Remediation Plugin for Eclipse" loading="lazy" allowfullscreen></iframe>
