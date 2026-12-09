# Vulncat & Security Content

> Fortify's vulnerability taxonomy ([Vulncat](https://vulncat.fortify.com/en){:target="_blank"}) and quarterly **Application Security Content (Rulepack)** updates.

## Fortify Vulncat

**Vulncat** is OpenText Fortify's public vulnerability classification taxonomy. It organizes software security weaknesses into **Seven Kingdoms** with detailed descriptions, risk ratings, language-specific code examples, and remediation guidance:

1. **Input Validation and Representation**
2. **API Abuse**
3. **Security Features**
4. **Time and State**
5. **Errors**
6. **Code Quality**
7. **Encapsulation**
8. *(Plus **Environment** configuration & infrastructure issues)*

!!! tip "Explore Vulncat"
    Browse categories, CWE/OWASP mappings, and language-specific examples at [vulncat.fortify.com](https://vulncat.fortify.com/en){:target="_blank"}.

## Application Security Content (Rulepack) Updates

Quarterly **Application Security Content** updates expand Fortify SAST, DAST, and SCA detection rules—adding coverage for newly disclosed CVEs, modern frameworks, and updated compliance standards (OWASP Top 10, CWE, PCI DSS, DISA STIG).

### Supported Releases (26.x & 25.x)

| Update | Highlights & Community Post |
| --- | --- |
| **26.3** | [OpenText Fortify Application Security Content Update 26.3](https://community.opentext.com/cybersec/fortify/w/tips/54037/opentext-fortify-application-security-content-update-26-3){:target="_blank"} |
| **26.2** | [OpenText Application Security Content (Fortify) Update 26.2](https://community.opentext.com/cybersec/fortify/w/tips/53815/opentext-application-security-content-fortify-update-26-2){:target="_blank"} |
| **26.1** | [OpenText Application Security Content (Fortify) Update 26.1](https://community.opentext.com/cybersec/fortify/w/tips/53110/opentext-application-security-content-fortify-update-26-1){:target="_blank"} |
| **25.4** | [OpenText Application Security Content (Fortify) Update 25.4](https://community.opentext.com/cybersec/fortify/w/tips/52074/opentext-application-security-content-fortify-update-25-4){:target="_blank"} |
| **25.2** | [OpenText Application Security Content (Fortify) Update 25.2](https://community.opentext.com/cybersec/fortify/w/tips/50359/opentext-application-security-content-fortify-update-25-2){:target="_blank"} |
| **25.1** | [Fortify Software Security Content Update 25.1](https://community.opentext.com/cybersec/fortify/w/tips/49563/fortify-software-security-content-update-25-1){:target="_blank"} |

??? note "Archive (24.x and earlier)"
    - [Fortify Software Security Content 2024 Update 2 (24.2)](https://community.opentext.com/cybersec/fortify/w/tips/48066/fortify-software-security-content-2024-update-2){:target="_blank"}

## Updating Rulepacks

- **Online (`fortifyupdate`):** Run `fortifyupdate` from your Static Code Analyzer installation to pull the latest rulepacks and external metadata.
- **Offline / Portal:** Download rulepack bundles from the [Fortify Support & Rulepacks Portal](https://support.fortify.com/){:target="_blank"} and import them via `fortifyupdate -import <archive>` or the SSC Administration UI.
