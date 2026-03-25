terraform {
  required_version = ">= 1.5.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }

  backend "s3" {
    bucket         = "widgetcorp-terraform-state"
    key            = "platform/terraform.tfstate"
    region         = "us-east-1"
    dynamodb_table = "terraform-locks"
    encrypt        = true
  }
}

provider "aws" {
  region = var.aws_region

  default_tags {
    tags = {
      Project     = "WidgetCorp Platform"
      Environment = var.environment
      ManagedBy   = "Terraform"
    }
  }
}

variable "aws_region" {
  description = "AWS region for all resources"
  type        = string
  default     = "us-east-1"
}

variable "environment" {
  description = "Deployment environment (dev, staging, prod)"
  type        = string

  validation {
    condition     = contains(["dev", "staging", "prod"], var.environment)
    error_message = "Environment must be dev, staging, or prod."
  }
}

module "networking" {
  source = "./modules/networking"

  environment = var.environment
  vpc_cidr    = var.environment == "prod" ? "10.0.0.0/16" : "10.1.0.0/16"
}

module "database" {
  source = "./modules/database"

  environment    = var.environment
  vpc_id         = module.networking.vpc_id
  subnet_ids     = module.networking.private_subnet_ids
  instance_class = var.environment == "prod" ? "db.r6g.xlarge" : "db.t4g.micro"
}

module "api_service" {
  source = "./modules/ecs-service"

  environment     = var.environment
  service_name    = "widgetcorp-api"
  vpc_id          = module.networking.vpc_id
  subnet_ids      = module.networking.private_subnet_ids
  container_image = "widgetcorp/api:latest"
  container_port  = 8000
  desired_count   = var.environment == "prod" ? 3 : 1
}

output "api_endpoint" {
  description = "URL of the API service load balancer"
  value       = module.api_service.load_balancer_url
}

output "database_endpoint" {
  description = "Hostname of the RDS instance"
  value       = module.database.endpoint
  sensitive   = true
}
