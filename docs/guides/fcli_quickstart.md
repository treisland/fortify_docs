# fcli & CI/CD Quickstart

> Get started with the unified **Fortify CLI (`fcli`)** for local automation and CI/CD pipelines.

## 1. Install `fcli`

Download the latest release binary or container image from [`fortify/fcli`](https://github.com/fortify/fcli/releases){:target="_blank"}, or install via [FortifyToolsInstaller](https://github.com/fortify/FortifyToolsInstaller){:target="_blank"}.

Verify your installation:

```bash
fcli --version
```

## 2. Authenticate to SSC or Fortify on Demand

=== "Software Security Center (SSC)"

    ```bash
    # Log in using a username/password or CI token
    fcli ssc session login --url https://ssc.example.com --user <username>

    # List applications
    fcli ssc app list
    ```

=== "Fortify on Demand (FoD)"

    ```bash
    # Log in using API key/secret or user credentials
    fcli fod session login --url https://api.ams.fortify.com --client-id <id> --client-secret <secret>

    # List applications
    fcli fod app list
    ```

## 3. Run in CI/CD

=== "GitHub Actions"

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

=== "GitLab CI"

    ```yaml
    include:
      - remote: 'https://gitlab.com/Fortify/gitlab-ci-templates/-/raw/main/Fortify.gitlab-ci.yml'
    ```

!!! tip "Full Reference"
    See the official [`fcli` Documentation](https://fortify.github.io/fcli/){:target="_blank"} and [Official GitHub Action](https://github.com/fortify/github-action){:target="_blank"} for all supported scan types and action inputs.
