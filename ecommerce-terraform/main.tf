terraform {
  required_version = ">= 1.6.0"

  backend "azurerm" {
    resource_group_name  = "tfstate-rg"
    storage_account_name = "ecomtfstate123"
    container_name       = "tfstate"
    key                  = "dev/terraform.tfstate"
  }
}

provider "azurerm" {
  features {}
}

module "resource_group" {
  source = "./modules/resource-group"

  name     = var.resource_group_name
  location = var.location
}

module "network" {
  source = "./modules/vnet"

  resource_group_name = module.resource_group.name
  location            = var.location
  vnet_name           = "ecommerce-vnet"
  address_space       = ["10.0.0.0/16"]
  subnets = {
    aks     = "10.0.1.0/24"
    appgw   = "10.0.2.0/24"
    database = "10.0.3.0/24"
  }
}

module "aks" {
  source = "./modules/aks"

  name                = "ecommerce-aks"
  location            = var.location
  resource_group_name = module.resource_group.name
  subnet_id           = module.network.subnet_ids["aks"]
  kubernetes_version  = "1.29"
  node_count          = 2
}

module "acr" {
  source = "./modules/acr"

  name                = "ecommerceacr${var.environment}"
  location            = var.location
  resource_group_name = module.resource_group.name
}

module "postgres" {
  source = "./modules/postgresql"

  name                = "ecommerce-db"
  location            = var.location
  resource_group_name = module.resource_group.name
  subnet_id           = module.network.subnet_ids["database"]
}

module "keyvault" {
  source = "./modules/keyvault"

  name                = "ecommerce-kv-${var.environment}"
  location            = var.location
  resource_group_name = module.resource_group.name
}
