# Frequently Asked Questions

> Quick answers to common developer, CLI, and platform questions across OpenText Fortify.

!!! block ""
    [:material-server-network: Platform & Licensing](#platform-licensing){.card .md}
    [:material-robot-outline: Scanning, AI & CLI](#scanning-ai-cli){.card .md}
    [:material-puzzle-outline: Rulepacks & Integrations](#rulepacks-integrations){.card .md}

## Platform & Licensing

??? question "Which Fortify versions are currently supported?"

    OpenText supports the **last 2 major versions** of Fortify software (currently **26.x** and **25.x**).

    See [Learning & Documentation](resources.md) for current release notes, user guides, and the collapsible archive of older rulepack updates.

??? question "Where do I download Fortify installers, plugins, and licenses?"

    - **Licensed installers & base packages:** [OpenText Software Licenses & Downloads (SLD)](https://sld.microfocus.com/mysoftware/index){:target="_blank"} (requires active account entitlements).
    - **Open-source CLI tools, Helm charts & CI templates:** See [Plugins, Tools & Support](downloads.md) for direct links to the `github.com/fortify` repositories.

??? question "Where can I find the SSC API and Swagger documentation?"

    **Software Security Center (SSC)** includes interactive API documentation directly inside the web portal:

    1. Log in to the **SSC** portal.
    2. Click the question mark icon (:octicons-question-24:) in the upper-right corner.
    3. A modal window will appear with two API links:
       - **API Documentation** — Explains how to authenticate (e.g., `CIToken` / unified login tokens) and use the REST API.
       - **API Reference** — Opens the interactive **Swagger** UI where you can inspect and test endpoints directly.

## Scanning, AI & CLI

??? question "When should I use fcli vs. sourceanalyzer vs. ScanCentral?"

    - **`fcli` (Fortify CLI):** Use as your primary automation and scripting CLI for **SSC**, **Fortify on Demand (FoD)**, **ScanCentral**, and **Aviator** (`fcli aviator ssc` / `fcli aviator fod`), as well as CI/CD pipelines.
    - **`sourceanalyzer`:** The local **Static Code Analyzer (SCA)** CLI used to translate and scan source code on a developer workstation or build agent.
    - **ScanCentral Client:** Packages build/source artifacts and offloads translation/scanning to remote **ScanCentral SAST** sensors so your CI/CD runner isn't bottlenecked.

??? question "What is the difference between Static Code Analyzer, Agentic Analyzer, and Remediation Aviator?"

    - **Static Code Analyzer (SAST):** Deterministic, rule-based static analysis across 35+ languages.
    - **Fortify Agentic Analyzer (26.4+):** AI-powered autonomous coding-agent SAST that inspects the full source tree and PR diffs to uncover complex, multi-file vulnerabilities beyond rule-based patterns.
    - **Fortify Remediation Aviator:** AI triage and remediation engine that filters false positives, explains vulnerabilities in plain language, and generates code-level fixes.

    See [AI & Agentic AppSec](fortify_101/ai.md) for architecture diagrams and walkthroughs.

??? question "How do I pass release or scan IDs between fcli commands?"

    Use `--store <name>` on one command and reference it with `::name::` in subsequent commands—avoiding manual JSON parsing in Bash or PowerShell:

    ```bash
    fcli fod release create "MyApp:1.0.0" --auto-required-attrs --store release
    fcli fod sast start -f package.zip --release ::release:: --store scan
    fcli fod sast wait-for ::scan::
    fcli fod action run check-policy --release ::release::
    ```

??? question "How do I avoid passing URLs and credentials to every fcli login?"

    Set `FCLI_DEFAULT_FOD_URL`, `FCLI_DEFAULT_CLIENT_ID`, and `FCLI_DEFAULT_CLIENT_SECRET` in your environment (or CI/CD secrets). Once set, `fcli fod session login` authenticates with no extra flags.

    See the [fcli & CI/CD Quickstart](guides/fcli_quickstart.md) for Bash and PowerShell examples.

## Rulepacks & Integrations

??? question "How do I update Security Content Rulepacks?"

    - **Online (`fortifyupdate`):** Run the `fortifyupdate` utility included with Static Code Analyzer to pull the latest rulepacks and external metadata.
    - **Offline / Portal:** Download rulepack archives from the [Fortify Support & Rulepacks Portal](https://support.fortify.com/){:target="_blank"} and import them via `fortifyupdate -import <archive>` or the SSC Administration UI.

    See [Vulncat & Rulepacks](fortify_101/vulncat.md) for quarterly Security Content release summaries.

??? question "How do I export Fortify findings to SARIF, Jira, or GitHub/GitLab?"

    - **SARIF / GitHub Code Scanning / GitLab:** Use [FortifyVulnerabilityExporter](https://github.com/fortify/FortifyVulnerabilityExporter){:target="_blank"} or `fcli` inside your CI/CD workflow.
    - **Jira / Azure DevOps:** Use the [Fortify Bug Tracker Utility](https://github.com/fortify-ps/FortifyBugTrackerUtility){:target="_blank"} or native SSC bug-tracker plugins.
