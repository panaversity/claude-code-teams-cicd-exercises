---
paths:
  - "**/*"
---

# Infrastructure Conventions (Terraform)

## Resource Naming
- All resources must include Name and Environment tags
- Use snake_case for resource names
- Prefix resource names with the project abbreviation (wc_)

## State Management
- Remote state stored in S3 with DynamoDB locking
- One state file per environment (dev, staging, prod)
- Never manually modify state files

## Module Design
- Use modules for any resource pattern used more than once
- Module inputs must have descriptions and type constraints
- Module outputs must have descriptions

## Security
- Never hardcode credentials in .tf files
- Use AWS Secrets Manager or Parameter Store for sensitive values
- All security groups must have explicit descriptions
- Default deny on all network ACLs
