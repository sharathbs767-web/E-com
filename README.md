# Enterprise E-Commerce Microservices Platform (Azure)

A production-ready, cloud-native e-commerce platform built with microservices architecture, deployed on Microsoft Azure using AKS, Terraform, ArgoCD, and GitHub Actions.

## Architecture Overview

```
React Frontend
      |
      v
Azure Application Gateway (WAF)
      |
      v
API Gateway (Spring Cloud Gateway)
      |
      +----------------------------+
      |            |               |
      v            v               v
 User Service   Product Service   Cart Service
      |            |               |
      +------------+---------------+
                   |
                   v
             Order Service
                   |
                   v
            Payment Service
                   |
                   v
        Notification Service
                   |
                   v
Azure Database for PostgreSQL
 (Separate DB per service)
```

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Cloud | Microsoft Azure |
| Orchestration | Azure Kubernetes Service (AKS) |
| Registry | Azure Container Registry (ACR) |
| Database | Azure Database for PostgreSQL |
| Secrets | Azure Key Vault |
| Gateway | Azure Application Gateway + AGIC |
| Monitoring | Azure Monitor, Application Insights, Log Analytics |
| Observability | Prometheus, Grafana |
| IaC | Terraform |
| GitOps | ArgoCD |
| CI/CD | GitHub Actions |
| Security | Trivy, SonarQube, Azure RBAC, Managed Identity |

## Repository Structure

```
ecommerce-project/
├── ecommerce-frontend/          # React SPA
├── ecommerce-user-service/      # User management microservice
├── ecommerce-product-service/   # Product catalog microservice
├── ecommerce-cart-service/      # Shopping cart microservice
├── ecommerce-order-service/     # Order processing microservice
├── ecommerce-payment-service/   # Payment processing microservice
├── ecommerce-notification-service/ # Email/SMS notifications
├── ecommerce-api-gateway/       # Spring Cloud Gateway
├── ecommerce-local/             # Local Docker Compose setup
├── ecommerce-infrastructure/    # Terraform modules for Azure
├── ecommerce-kubernetes/        # K8s manifests & Helm charts
└── ecommerce-gitops/            # ArgoCD application manifests
```

## Quick Start

### Local Development

Prerequisites: Docker Desktop (with Docker Compose) and at least 6 GB of memory allocated to Docker.

```bash
cd ecommerce-local
docker compose up -d --build
```

Open the storefront at `http://localhost:3000`.

The local stack starts PostgreSQL plus all application services, the API gateway, Prometheus, and Grafana. The product service automatically creates a small demo catalog on an empty database, so the storefront is not blank on first startup.

Create an account from `/register`, sign in, add a product to the cart, and place an order. Checkout creates the order, processes a deterministic demo payment, confirms the order, and queues the notification. SMTP is disabled by default for local development; set `SMTP_ENABLED=true` and provide SMTP credentials when real email delivery is required.

Useful endpoints:

| Component | URL |
|---|---|
| Storefront | http://localhost:3000 |
| API Gateway | http://localhost:8080/actuator/health |
| Product API | http://localhost:8082/actuator/health |
| Prometheus | http://localhost:9090 |
| Grafana | http://localhost:3001 |

### Local reset

To start with a completely fresh database:

```bash
docker compose down -v
docker compose up -d --build
```

### Azure Deployment
```bash
cd ecommerce-infrastructure/terraform/environments/dev
terraform init
terraform plan
terraform apply
```

## CI/CD Pipeline

The workflow builds all application components, including wishlist and review services, scans container images, pushes immutable SHA-tagged images to ACR, and deploys the Kubernetes manifests to AKS.

1. Developer pushes code to GitHub
2. GitHub Actions triggers build
3. Unit tests & SonarQube analysis
4. Docker build & Trivy vulnerability scan
5. Push image to Azure Container Registry
6. Update GitOps repository
7. ArgoCD syncs to AKS

## Security

- Azure Key Vault for secrets management
- Managed Identity for AKS pod authentication
- Azure RBAC for fine-grained access control
- Network Policies for intra-cluster security
- Non-root container execution
- Trivy image scanning in CI/CD
- HTTPS/TLS termination at Application Gateway
- JWT authentication between services

## Monitoring

- Azure Monitor & Application Insights for APM
- Prometheus for metrics collection
- Grafana for visualization dashboards
- Log Analytics for centralized logging
- Custom JVM metrics via Micrometer

## License

MIT License - Enterprise Portfolio Project


> **Production note:** the Kubernetes PostgreSQL manifest included in this repository is intended to make the demo/dev cluster self-contained. For production, use Azure Database for PostgreSQL or another managed PostgreSQL service and move database credentials and JWT secrets to Azure Key Vault or another external secret manager.
