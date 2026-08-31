# E-commerce Terraform Repository

This repository manages all cloud infrastructure for the E-commerce platform.

## Responsibilities
- Azure Resource Group
- Virtual Network and subnets
- AKS cluster
- Azure Container Registry
- PostgreSQL database
- Key Vault
- Application Gateway / ingress layer
- Monitoring and Log Analytics
- Managed identity and RBAC

## Repo structure
```text
.
├── backend.tf
├── providers.tf
├── versions.tf
├── main.tf
├── variables.tf
├── outputs.tf
├── environments/
│   └── dev/
│       ├── main.tf
│       └── terraform.tfvars
├── modules/
│   ├── resource-group/
│   ├── vnet/
│   ├── aks/
│   ├── acr/
│   ├── postgresql/
│   ├── keyvault/
│   └── monitoring/
└── scripts/
    └── bootstrap.sh
```

## Workflow
```bash
cd environments/dev
terraform init
terraform plan
terraform apply
```

## Design principle
Terraform owns only the platform infrastructure. Application workloads and service configuration live in the separate Kubernetes/Helm repository.
