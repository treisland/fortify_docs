# AI & Agentic AppSec

> Autonomous vulnerability discovery, automated triage, and AI-generated code remediation across the SDLC

OpenText Fortify's **26.4** release brings agentic AI into both vulnerability detection and remediation, pairing **Fortify Agentic Analyzer** with **Fortify Remediation Aviator** and **`fcli`**.

```mermaid
flowchart LR
    A["Source Code / PR"] --> B["Agentic Analyzer & SAST"]
    B --> C["SSC / Fortify on Demand"]
    C --> D["fcli aviator (Triage & Fix)"]
    D --> E["Developer PR Review"]
```

## Capabilities

!!! block ""
    [:material-robot-outline: Agentic AppSec](https://www.opentext.com/products/agentic-application-security){.card .md target="_blank"}
    [:material-creation: Fortify Aviator](https://www.opentext.com/products/fortify-aviator){.card .md target="_blank"}
    [:octicons-terminal-16: Fortify CLI (fcli)](https://fortify.github.io/fcli/){.card .md target="_blank"}

| Capability | Role | Key 26.4 Features |
| --- | --- | --- |
| **Fortify Agentic Analyzer** | AI-powered SAST | Autonomous coding agent over the source tree (embedded agent or Claude Code CLI), non-baselined differential scans for PRs/uncommitted changes, Markdown report output |
| **Fortify Remediation Aviator** | Automated triage & remediation | Evaluates findings, reduces false positives, explains issues in plain language, and generates code-level fixes |
| **Fortify CLI (`fcli`)** | Automation & CI/CD glue | `fcli aviator ssc` and `fcli aviator fod` commands for automated auditing, diagnostics, and deterministic fix application |

## Automating with `fcli`

Use [`fcli`](https://github.com/fortify/fcli){:target="_blank"} to connect your CI/CD pipelines and local repositories to Aviator workflows:

=== "Software Security Center (SSC)"

    ```bash
    # Log in to SSC and inspect available aviator commands
    fcli ssc session login --url https://ssc.example.com
    fcli aviator ssc --help
    ```

=== "Fortify on Demand (FoD)"

    ```bash
    # Log in to FoD and inspect available aviator commands
    fcli fod session login --url https://api.ams.fortify.com
    fcli aviator fod --help
    ```

!!! tip "Documentation & Guides"
    - [Fortify Agentic Analyzer User Guide (26.4.0)](https://www.microfocus.com/documentation/fortify-static-code-analyzer-and-tools/2640/fortify-agentic-analyzer-ugd-26.4.0.pdf){:target="_blank"}
    - [Fortify Agentic Analyzer Solution Overview](https://www.opentext.com/en/media/solution-overview/fortify-agentic-analyzer-slo-en.pdf){:target="_blank"}
    - [Fortify SAST Aviator User Guide (26.4.0)](https://www.microfocus.com/documentation/fortify-static-code-analyzer-and-tools/2640/sast-aviator-ugd-26.4.0.pdf){:target="_blank"}
    - [Fortify CLI (`fcli`) Documentation](https://fortify.github.io/fcli/){:target="_blank"}

## Demos & Walkthroughs

- [Interactive Presentation: Fortify AI & Agentic AppSec](../presentations/fortify-ai.md)
- [Fortify Agentic Analyzer in Action (LinkedIn Post)](https://www.linkedin.com/posts/frans-van-buul-8030743_fortify-agentic-analyzer-in-action-agentic-activity-7494998078777708545-Xu6l){:target="_blank"}

<iframe class="vid" src="https://www.youtube.com/embed/gnPzAmjkEtY" allowfullscreen></iframe>

<iframe class="vid" src="https://www.youtube.com/embed/KEJtkK_I7h4" allowfullscreen></iframe>
