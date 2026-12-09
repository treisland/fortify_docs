# Deployments

> Choose the right OpenText Fortify deployment model—Self-Hosted, Hosted, or Fortify on Demand (SaaS).

!!! block ""
    [:material-office-building-minus: Self-Hosted](https://www.microfocus.com/en-us/cyberres/application-security/appsec-platform){.card .md target="_blank"}
    [:octicons-cloud-16: Hosted](https://www.microfocus.com/en-us/cyberres/secure-devops/fortify-hosted){.card .md target="_blank"}
    [:fontawesome-solid-users-viewfinder: Fortify on Demand](https://www.microfocus.com/en-us/cyberres/application-security/fortify-on-demand){.card .md target="_blank"}

## Deployment Comparison

| Feature | Self-Hosted | Hosted | Fortify on Demand (FoD) |
| --- | --- | --- | --- |
| **Overview** | Customer-hosted AppSec platform with full control over infrastructure and data | Dedicated single-tenant deployment in your chosen cloud provider and region, managed by OpenText | Complete multi-tenant Application Security as a Service (SaaS) |
| **Management & Upgrades** | Customer-managed | OpenText-managed | OpenText-managed |
| **Infrastructure** | On-prem, private cloud, or Kubernetes | Dedicated cloud environment | OpenText SaaS cloud |
| **Control Plane & `fcli`** | Software Security Center (`fcli ssc`) | Software Security Center (`fcli ssc`) | Fortify on Demand (`fcli fod`) |
| **Capabilities** | SAST, DAST, MAST, IAST, SCA, ScanCentral, Aviator / Agentic Analyzer | SAST, DAST, MAST, IAST, SCA, ScanCentral, Aviator | SAST, DAST, MAST, IAST, SCA, API, Aviator, Security Training |
| **Best Fit** | Air-gapped networks, strict data residency, custom infrastructure | Teams wanting dedicated isolation without managing servers | Fastest time-to-value with zero infrastructure overhead |

## Infrastructure & Automation Resources

- **Kubernetes & Containers:** [Fortify Helm Charts](https://github.com/fortify/helm3-charts){:target="_blank"}
- **Cloud IaC & Pipelines:** [Cloud DevSecOps Templates](https://github.com/fortify/CloudDevSecOpsTemplates){:target="_blank"}
- **CLI Automation:** [fcli & CI/CD Quickstart](../guides/fcli_quickstart.md) (`fcli ssc` for Self-Hosted/Hosted, `fcli fod` for On Demand)
- **Service Descriptions:** See [Learning & Documentation](../resources.md#service-descriptions) for Hosted and SaaS service documentation
