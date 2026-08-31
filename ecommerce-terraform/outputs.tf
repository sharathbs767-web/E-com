output "resource_group_name" {
  description = "Resource group created for the platform"
  value       = module.resource_group.name
}

output "aks_name" {
  description = "AKS cluster name"
  value       = module.aks.name
}

output "acr_name" {
  description = "Azure Container Registry name"
  value       = module.acr.name
}
