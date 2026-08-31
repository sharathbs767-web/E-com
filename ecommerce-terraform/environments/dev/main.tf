module "platform" {
  source = "../.."

  environment        = "dev"
  location           = "eastus"
  resource_group_name = "ecommerce-dev-rg"
}
