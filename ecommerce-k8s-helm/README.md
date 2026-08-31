# E-commerce Kubernetes Helm Repository

This repository manages the application runtime on Kubernetes using Helm charts.

## Responsibilities
- Namespace and cluster-level config
- Application deployments
- Services, ingress, HPA, PDB, and network policies
- Environment-specific values files
- Secrets and runtime config

## Repo structure
```text
.
├── charts/
│   └── ecommerce/
│       ├── Chart.yaml
│       ├── values.yaml
│       └── templates/
│           ├── namespace.yaml
│           ├── deployment.yaml
│           ├── service.yaml
│           ├── ingress.yaml
│           ├── hpa.yaml
│           └── secret.yaml
├── environments/
│   └── dev/
│       └── values.yaml
├── scripts/
│   └── deploy.sh
└── README.md
```

## Install
```bash
helm dependency update ./charts/ecommerce
helm upgrade --install ecommerce ./charts/ecommerce \
  --namespace ecommerce \
  --create-namespace \
  -f ./environments/dev/values.yaml
```

## Design principle
The Kubernetes repo consumes infrastructure created by Terraform, but it does not provision cloud resources itself.
