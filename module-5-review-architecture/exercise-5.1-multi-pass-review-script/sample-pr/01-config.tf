# File 1: Terraform configuration (clean, no bugs)
resource "aws_lambda_function" "processor" {
  function_name = "order-processor"
  runtime       = "python3.11"
  handler       = "main.handler"
  timeout       = 30
  memory_size   = 256

  environment {
    variables = {
      DB_URL      = var.database_url
      ENVIRONMENT = var.environment
    }
  }

  tags = {
    Name        = "order-processor"
    Environment = var.environment
    ManagedBy   = "Terraform"
  }
}
