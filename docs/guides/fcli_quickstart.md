# fcli & CI/CD Quickstart

> End-to-end **Fortify CLI (`fcli`)** quickstart for Linux/macOS (Bash), Windows (PowerShell), and CI/CD pipelines—adapted from the [`se-appsec-sandbox/fcli_workshop`](https://github.com/se-appsec-sandbox/fcli_workshop){:target="_blank"} hands-on lab.

## What is `fcli`?

**Fortify CLI (`fcli`)** is a unified command-line interface tool that provides a consistent way to interact with various Fortify products—including **OpenText™ Application Security (SSC)**, **Fortify on Demand (FoD)**, **OpenText SAST**, and **OpenText DAST**. Instead of using separate tools or APIs for each product, `fcli` offers a single, streamlined interface for managing applications and versions/releases, uploading scan results, generating reports, querying vulnerabilities, and automating DevSecOps workflows.

It is especially useful for scripting and CI/CD pipelines where you want to interact with Fortify programmatically without manually using the web UI, and it supports structured output (including JSON and `--store` variables) for easy integration with other systems.

## 1. Install `fcli`

Download the latest release binary or container image from [`fortify/fcli`](https://github.com/fortify/fcli/releases){:target="_blank"}, or install via [FortifyToolsInstaller](https://github.com/fortify/FortifyToolsInstaller){:target="_blank"}.

```bash
fcli --version
```

## 2. Configure Default Environment Variables & Login

Setting `FCLI_DEFAULT_*` environment variables lets you run `fcli fod session login` without repeating URLs or credentials in every command:

| Variable | Example Value | Purpose |
| --- | --- | --- |
| `FCLI_DEFAULT_FOD_URL` | `https://ams.fortify.com` | FoD API endpoint for your tenant |
| `FCLI_DEFAULT_CLIENT_ID` | `<client-id>` | API Client ID |
| `FCLI_DEFAULT_CLIENT_SECRET` | `<client-secret>` | API Client Secret |

=== "Bash (Linux / macOS)"

    ```bash
    export FCLI_DEFAULT_FOD_URL="https://ams.fortify.com"
    export FCLI_DEFAULT_CLIENT_ID="<client-id>"
    export FCLI_DEFAULT_CLIENT_SECRET="<client-secret>"

    # Uses FCLI_DEFAULT_* environment variables automatically
    fcli fod session login
    ```

=== "PowerShell (Windows)"

    ```powershell
    $env:FCLI_DEFAULT_FOD_URL = "https://ams.fortify.com"
    $env:FCLI_DEFAULT_CLIENT_ID = "<client-id>"
    $env:FCLI_DEFAULT_CLIENT_SECRET = "<client-secret>"

    # Uses FCLI_DEFAULT_* environment variables automatically
    fcli fod session login
    ```

=== "SSC Login"

    ```bash
    # Log in to Software Security Center (SSC)
    fcli ssc session login --url https://ssc.example.com --user <username>
    fcli ssc appversion list
    ```

## 3. End-to-End FoD SAST Workflow (`--store` & `::var::`)

`fcli` can store outputs with `--store <name>` and reuse them in subsequent commands via `::name::`:

=== "Bash (Linux / macOS)"

    ```bash
    APP_RELEASE="MyApp:1.0.0"
    OWNER="appsec-owner"
    ENTITLEMENT_ID="<entitlement-id>"

    # 1. Create (or target) a release and store its reference
    fcli fod release create "$APP_RELEASE" --auto-required-attrs \
      --app-type Web --status Development --app-criticality High \
      --app-owner "$OWNER" --store release

    # 2. Configure SAST scan settings
    fcli fod sast setup --assessment-type="$ENTITLEMENT_ID" \
      --entitlement-frequency=Subscription \
      --audit-preference=Automated --release ::release::

    # 3. Package source code with ScanCentral Client
    rm -f package.zip
    scancentral package -o package.zip

    # 4. Start scan, wait for completion, and check policy
    fcli fod sast start -f package.zip --release ::release:: --store scan
    fcli fod sast wait-for ::scan::
    fcli fod action run check-policy --release ::release::
    fcli fod action run release-summary --release ::release::

    # 5. Clean up session
    fcli fod session logout
    ```

=== "PowerShell (Windows)"

    ```powershell
    $FULL_APP_RELEASE_NAME = "MyApp:1.0.0"
    $OWNER_NAME = "appsec-owner"
    $ENTITLEMENT_ID = "<entitlement-id>"

    # 1. Create (or target) a release and store its reference
    fcli fod release create $FULL_APP_RELEASE_NAME --auto-required-attrs `
      --app-type Web --status Development --app-criticality High `
      --app-owner $OWNER_NAME --store release

    # 2. Configure SAST scan settings
    fcli fod sast setup --assessment-type=$ENTITLEMENT_ID `
      --entitlement-frequency=Subscription `
      --audit-preference=Automated --release ::release::

    # 3. Package source code with ScanCentral Client
    Remove-Item -ErrorAction SilentlyContinue *.zip
    scancentral package

    # 4. Start scan, wait for completion, and check policy
    $PACKAGE_FILE = (Get-ChildItem *.zip | Select-Object -First 1).FullName
    fcli fod sast start -f $PACKAGE_FILE --release ::release:: --store scan
    fcli fod sast wait-for ::scan::
    fcli fod action run check-policy --release ::release::
    fcli fod action run release-summary --release ::release::

    # 5. Clean up session
    fcli fod session logout
    ```

## 4. Run in CI/CD

=== "GitHub Actions"

    {% raw %}
    ```yaml
    name: Fortify Scan
    on: [push, pull_request]

    jobs:
      fortify:
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v4
          - name: Run Fortify Scan
            uses: fortify/github-action@v1
            with:
              fod-url: ${{ vars.FOD_URL }}
              fod-client-id: ${{ secrets.FOD_CLIENT_ID }}
              fod-client-secret: ${{ secrets.FOD_CLIENT_SECRET }}
    ```
    {% endraw %}

=== "GitLab CI"

    ```yaml
    include:
      - remote: 'https://gitlab.com/Fortify/gitlab-ci-templates/-/raw/main/Fortify.gitlab-ci.yml'
    ```

!!! tip "Workshop & Full Reference"
    - [fcli Workshop Repository (PowerShell Lab)](https://github.com/se-appsec-sandbox/fcli_workshop){:target="_blank"}
    - [Official `fcli` Documentation](https://fortify.github.io/fcli/){:target="_blank"}
    - [OpenText Application Security `fcli` Guide (25.4.0)](https://www.microfocus.com/documentation/fortify-software-security-center/2540/ssc-ugd-html-25.4.0/doc/2405_25.4.0/fclidocset.html){:target="_blank"}
    - [Official Fortify GitHub Action](https://github.com/fortify/github-action){:target="_blank"}
