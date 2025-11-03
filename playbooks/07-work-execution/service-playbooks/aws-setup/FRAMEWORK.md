# AWS Infrastructure Setup Framework (Internal Operational Guide)

**Purpose:** Step-by-step guide for delivering AWS infrastructure setup services across Basic, Standard, and Premium packages.

**Version:** 1.0
**Last Updated:** 2025-10-27

---

## Table of Contents

1. Service Overview & Pricing
2. Pre-Assessment Checklist
3. Infrastructure Design Principles
4. Phase 1: Planning & Architecture
5. Phase 2: Core Infrastructure Setup
6. Phase 3: Application Services
7. Phase 4: Security Hardening
8. Phase 5: Monitoring & Logging
9. Phase 6: Cost Optimization
10. Phase 7: Documentation & Handoff
11. Package-Specific Checklists
12. Time Estimates & Project Management
13. Common Pitfalls & Red Flags
14. Tech Stack-Specific Considerations
15. Client Handoff & Training

---

## 1. Service Overview & Pricing

### Package Tiers

**Basic ($245)** - Essential Infrastructure (8-12 hours)
- Single-environment setup (production only)
- Core compute (EC2 or Lambda)
- Database (RDS or DynamoDB)
- Basic security (SGs, IAM)
- CloudWatch basics
- Manual IaC scripts

**Standard ($595)** - Production-Grade (18-24 hours)
- Multi-environment (staging + production)
- VPC with multi-AZ
- Load balancer (ALB/NLB)
- Auto-scaling groups
- S3 + CloudFront CDN
- Comprehensive monitoring
- Terraform/CDK IaC

**Premium ($995)** - Enterprise-Grade (30-40 hours)
- Everything in Standard, plus:
- CI/CD pipeline (CodePipeline or GitHub Actions)
- Blue/green deployments
- Disaster recovery setup
- WAF + DDoS protection
- Cost optimization automation
- Complete runbooks
- 30-day post-delivery support

---

## 2. Pre-Assessment Checklist

### Discovery Questions (Send Before Starting)

**Application Details:**
- [ ] What's the application stack? (Node.js, Python, PHP, etc.)
- [ ] What's the expected traffic volume? (requests/day, concurrent users)
- [ ] What's the database technology? (PostgreSQL, MySQL, MongoDB, etc.)
- [ ] What's the deployment method? (Docker, serverless, traditional)
- [ ] What's the current hosting? (local, shared hosting, other cloud)

**Business Requirements:**
- [ ] What's the uptime requirement? (99%, 99.9%, 99.99%)
- [ ] What's the acceptable downtime for deployments? (zero, minutes, hours)
- [ ] What's the compliance requirement? (GDPR, HIPAA, SOC2, none)
- [ ] What's the budget constraint? (monthly AWS spend)
- [ ] What's the team's AWS experience? (none, basic, advanced)

**Technical Requirements:**
- [ ] Static assets? (images, videos, PDFs - how many GB?)
- [ ] Background jobs? (email sending, data processing, cron tasks)
- [ ] Third-party integrations? (Stripe, SendGrid, etc.)
- [ ] SSL/TLS certificates? (client has domain, needs SSL)
- [ ] Backup requirements? (daily, hourly, real-time replication)

**Red Flags to Watch For:**
- ⚠️ Client says "unlimited traffic" → Get actual numbers or estimate conservatively
- ⚠️ Client says "must never go down" → Explain multi-region is very expensive, clarify SLA
- ⚠️ Client has no budget limit → Set expectations early on costs
- ⚠️ Client expects instant scaling → Explain warm-up times for EC2 ASG
- ⚠️ Client wants "best of everything" on Basic package → Upgrade to Standard/Premium

---

## 3. Infrastructure Design Principles

### Architecture Patterns by Use Case

**Pattern 1: Static Website (S3 + CloudFront)**
- Use Case: Marketing site, docs, blog
- Services: S3 (hosting) + CloudFront (CDN) + Route53 (DNS) + ACM (SSL)
- Cost: ~$5-20/month (depends on traffic)
- Setup Time: 2-3 hours

**Pattern 2: Simple Web App (EC2 + RDS)**
- Use Case: Small SaaS, internal tool, MVP
- Services: EC2 (t3.small) + RDS (db.t3.micro) + ALB + ACM
- Cost: ~$50-100/month
- Setup Time: 6-8 hours (Basic package)

**Pattern 3: Scalable Web App (ECS + RDS + Multi-AZ)**
- Use Case: Production SaaS, growing startup
- Services: ECS Fargate + RDS (Multi-AZ) + ALB + CloudFront + S3
- Cost: ~$150-400/month
- Setup Time: 18-24 hours (Standard package)

**Pattern 4: Serverless App (Lambda + DynamoDB + API Gateway)**
- Use Case: Event-driven, microservices, low traffic with spikes
- Services: Lambda + API Gateway + DynamoDB + S3 + CloudFront
- Cost: ~$10-50/month (pay-per-use)
- Setup Time: 8-12 hours

**Pattern 5: Enterprise App (EKS + Multi-Region + DR)**
- Use Case: High availability, compliance, large scale
- Services: EKS + RDS Multi-Region + S3 Cross-Region Replication + WAF
- Cost: ~$500-2000/month
- Setup Time: 30-40 hours (Premium package)

### Design Decision Tree

```
Start → What's the app type?
  ├─ Static site? → S3 + CloudFront (Pattern 1)
  ├─ Simple CRUD app? → EC2 + RDS (Pattern 2)
  ├─ Needs auto-scaling? → ECS or Lambda
  │   ├─ Container-based? → ECS Fargate (Pattern 3)
  │   └─ Event-driven? → Lambda + API Gateway (Pattern 4)
  └─ Enterprise/High-availability? → EKS (Pattern 5)
```

---

## 4. Phase 1: Planning & Architecture (2-4 hours)

### Step 1: Confirm Requirements

**Review discovery answers** from pre-assessment checklist.

**Create architecture diagram** (use draw.io or Lucidchart):
- VPC with public/private subnets
- Availability zones (multi-AZ if Standard/Premium)
- Compute layer (EC2, ECS, Lambda)
- Database layer (RDS, DynamoDB)
- Storage layer (S3)
- CDN layer (CloudFront)
- Security boundaries (security groups, NACLs)

**Document key decisions:**
- Why EC2 vs ECS vs Lambda?
- Why RDS vs DynamoDB?
- Single-AZ vs Multi-AZ?
- Region selection (us-east-1 for most, eu-west-1 for Europe)

### Step 2: Estimate Costs

**Use AWS Pricing Calculator:**
- https://calculator.aws/

**Example Basic Package Estimate (Simple Web App):**
- EC2 t3.small (1 instance): $15/month
- RDS db.t3.micro (1 instance): $15/month
- ALB: $20/month
- Data transfer: $10/month
- **Total: ~$60/month**

**Example Standard Package Estimate (Scalable Web App):**
- ECS Fargate (2 vCPU, 4GB RAM, 2 tasks): $60/month
- RDS db.t3.small Multi-AZ: $60/month
- ALB: $20/month
- S3 (100GB): $3/month
- CloudFront (500GB transfer): $40/month
- CloudWatch: $10/month
- **Total: ~$193/month**

**Include in client proposal:**
- Estimated monthly cost
- What could increase costs (traffic spikes, storage growth)
- How to monitor costs (CloudWatch billing alarms)

### Step 3: Get Client Approval

**Send architecture diagram + cost estimate** before starting implementation.

**Confirm:**
- [ ] Client approves architecture
- [ ] Client understands monthly costs
- [ ] Client has AWS account (or you create one for them)
- [ ] Client provides IAM credentials or grants access

---

## 5. Phase 2: Core Infrastructure Setup (4-8 hours)

### Step 1: Set Up AWS Account & IAM

**If client has existing account:**
1. Client creates IAM user for you with `AdministratorAccess`
2. You set up MFA for security
3. You configure AWS CLI with credentials

**If creating new account:**
1. Create AWS account with client's email
2. Enable MFA on root account
3. Create IAM admin user for yourself
4. Create IAM users for client team
5. Set up billing alerts

**Security Best Practices:**
- ✅ Enable MFA on all users
- ✅ Use IAM roles instead of access keys where possible
- ✅ Follow principle of least privilege
- ✅ Enable CloudTrail for audit logging
- ✅ Set up billing alarms ($50, $100, $200 thresholds)

### Step 2: Create VPC & Networking

**Basic Package:** Default VPC is acceptable for simple setups.

**Standard/Premium Package:** Create custom VPC.

**VPC Configuration:**
```
VPC CIDR: 10.0.0.0/16

Public Subnets (for ALB, NAT):
  - us-east-1a: 10.0.1.0/24
  - us-east-1b: 10.0.2.0/24

Private Subnets (for EC2/ECS/RDS):
  - us-east-1a: 10.0.11.0/24
  - us-east-1b: 10.0.12.0/24

Internet Gateway: Attached to VPC
NAT Gateway: 1 in each public subnet (Standard/Premium)
Route Tables:
  - Public RT: 0.0.0.0/0 → IGW
  - Private RT: 0.0.0.0/0 → NAT Gateway
```

**Why Multi-AZ?**
- High availability (if one AZ fails, other continues)
- Required for RDS Multi-AZ
- Standard/Premium package requirement

**Terraform Example (if using IaC):**
```hcl
resource "aws_vpc" "main" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_hostnames = true
  enable_dns_support   = true
  
  tags = {
    Name = "${var.app_name}-vpc"
  }
}

resource "aws_subnet" "public_1a" {
  vpc_id                  = aws_vpc.main.id
  cidr_block              = "10.0.1.0/24"
  availability_zone       = "us-east-1a"
  map_public_ip_on_launch = true
  
  tags = {
    Name = "${var.app_name}-public-1a"
  }
}

# ... more subnets ...
```

### Step 3: Set Up Security Groups

**Security Groups Needed:**

**1. ALB Security Group:**
```
Inbound:
  - HTTP (80) from 0.0.0.0/0
  - HTTPS (443) from 0.0.0.0/0
Outbound:
  - All traffic
```

**2. Application Security Group (EC2/ECS):**
```
Inbound:
  - HTTP (8080 or app port) from ALB Security Group only
  - SSH (22) from your IP only (for debugging, remove in production)
Outbound:
  - All traffic (or restrict to specific IPs)
```

**3. RDS Security Group:**
```
Inbound:
  - PostgreSQL (5432) or MySQL (3306) from Application SG only
Outbound:
  - None needed
```

**Best Practices:**
- ✅ Never allow `0.0.0.0/0` to application or database (only ALB)
- ✅ Use security group references instead of IP addresses
- ✅ Remove SSH access after setup (use Systems Manager Session Manager)
- ✅ Log all security group changes

---

## 6. Phase 3: Application Services (6-12 hours)

### Option A: EC2 Setup (Basic Package)

**Step 1: Launch EC2 Instance**

**Instance Configuration:**
- AMI: Ubuntu 22.04 LTS or Amazon Linux 2023
- Instance Type: t3.small (2 vCPU, 2GB RAM) for Basic
- VPC: Custom VPC (or default for Basic)
- Subnet: Private subnet (if using ALB) or public (if no ALB)
- Security Group: Application SG
- Key Pair: Create new or use existing
- IAM Role: EC2 instance role with CloudWatch, S3 permissions

**Step 2: Install Application Stack**

**For Node.js app:**
```bash
# SSH into instance
ssh -i key.pem ubuntu@ec2-ip

# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2 for process management
sudo npm install -g pm2

# Clone application code (or use S3 to copy files)
git clone https://github.com/client/repo.git /home/ubuntu/app
cd /home/ubuntu/app
npm install

# Start application with PM2
pm2 start npm --name "app" -- start
pm2 startup systemd
pm2 save
```

**For Python/Django app:**
```bash
sudo apt install -y python3 python3-pip python3-venv nginx

python3 -m venv /home/ubuntu/venv
source /home/ubuntu/venv/bin/activate
pip install -r requirements.txt

# Use gunicorn as WSGI server
pip install gunicorn
gunicorn --bind 0.0.0.0:8000 myapp.wsgi:application
```

**Step 3: Configure Application Load Balancer (ALB)**

**Create Target Group:**
- Target Type: Instance
- Protocol: HTTP
- Port: 8080 (or your app port)
- Health Check Path: `/health` or `/`
- Health Check Interval: 30 seconds
- Unhealthy Threshold: 2
- Healthy Threshold: 2

**Create ALB:**
- Scheme: Internet-facing
- IP Address Type: IPv4
- VPC: Your VPC
- Subnets: Both public subnets (multi-AZ)
- Security Group: ALB SG
- Listeners:
  - HTTP (80) → Redirect to HTTPS
  - HTTPS (443) → Forward to Target Group
- SSL Certificate: Request from ACM or upload

**Step 4: Configure SSL Certificate (ACM)**

**If client has domain:**
1. Request certificate in ACM for `example.com` and `*.example.com`
2. Verify via DNS (add CNAME records to Route53 or client's DNS)
3. Attach certificate to ALB HTTPS listener

**If client doesn't have domain:**
- Use ALB DNS name (e.g., `my-alb-123456.us-east-1.elb.amazonaws.com`)
- Recommend getting domain + SSL for production

---

### Option B: ECS Fargate Setup (Standard Package)

**Step 1: Create ECS Cluster**

```bash
aws ecs create-cluster --cluster-name my-app-cluster
```

**Step 2: Create Task Definition**

**Task Definition JSON:**
```json
{
  "family": "my-app",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "512",
  "memory": "1024",
  "containerDefinitions": [
    {
      "name": "app",
      "image": "123456789.dkr.ecr.us-east-1.amazonaws.com/my-app:latest",
      "portMappings": [
        {
          "containerPort": 8080,
          "protocol": "tcp"
        }
      ],
      "environment": [
        {
          "name": "DATABASE_URL",
          "value": "postgresql://user:pass@rds-endpoint:5432/db"
        }
      ],
      "logConfiguration": {
        "logDriver": "awslogs",
        "options": {
          "awslogs-group": "/ecs/my-app",
          "awslogs-region": "us-east-1",
          "awslogs-stream-prefix": "ecs"
        }
      }
    }
  ],
  "executionRoleArn": "arn:aws:iam::123456789:role/ecsTaskExecutionRole",
  "taskRoleArn": "arn:aws:iam::123456789:role/ecsTaskRole"
}
```

**Step 3: Create ECR Repository & Push Docker Image**

```bash
# Create ECR repo
aws ecr create-repository --repository-name my-app

# Build Docker image
docker build -t my-app:latest .

# Tag for ECR
docker tag my-app:latest 123456789.dkr.ecr.us-east-1.amazonaws.com/my-app:latest

# Login to ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin 123456789.dkr.ecr.us-east-1.amazonaws.com

# Push image
docker push 123456789.dkr.ecr.us-east-1.amazonaws.com/my-app:latest
```

**Step 4: Create ECS Service**

```bash
aws ecs create-service \
  --cluster my-app-cluster \
  --service-name my-app-service \
  --task-definition my-app:1 \
  --desired-count 2 \
  --launch-type FARGATE \
  --network-configuration "awsvpcConfiguration={subnets=[subnet-abc,subnet-def],securityGroups=[sg-12345],assignPublicIp=DISABLED}" \
  --load-balancers "targetGroupArn=arn:aws:elasticloadbalancing:us-east-1:123456789:targetgroup/my-app/abc123,containerName=app,containerPort=8080"
```

**Step 5: Configure Auto-Scaling (Standard/Premium)**

```bash
# Register scalable target
aws application-autoscaling register-scalable-target \
  --service-namespace ecs \
  --scalable-dimension ecs:service:DesiredCount \
  --resource-id service/my-app-cluster/my-app-service \
  --min-capacity 2 \
  --max-capacity 10

# Create scaling policy (target tracking)
aws application-autoscaling put-scaling-policy \
  --policy-name cpu-scaling \
  --service-namespace ecs \
  --scalable-dimension ecs:service:DesiredCount \
  --resource-id service/my-app-cluster/my-app-service \
  --policy-type TargetTrackingScaling \
  --target-tracking-scaling-policy-configuration file://scaling-policy.json
```

**scaling-policy.json:**
```json
{
  "TargetValue": 70.0,
  "PredefinedMetricSpecification": {
    "PredefinedMetricType": "ECSServiceAverageCPUUtilization"
  },
  "ScaleInCooldown": 300,
  "ScaleOutCooldown": 60
}
```

---

### Option C: Lambda + API Gateway (Serverless)

**Step 1: Create Lambda Function**

```bash
# Create IAM role for Lambda
aws iam create-role --role-name lambda-execution-role --assume-role-policy-document file://trust-policy.json

# Attach basic execution policy
aws iam attach-role-policy --role-name lambda-execution-role --policy-arn arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole

# Create Lambda function
aws lambda create-function \
  --function-name my-app \
  --runtime nodejs20.x \
  --role arn:aws:iam::123456789:role/lambda-execution-role \
  --handler index.handler \
  --zip-file fileb://function.zip
```

**Step 2: Create API Gateway**

```bash
# Create REST API
aws apigateway create-rest-api --name my-app-api

# Create resource and method
# ... (use AWS Console for easier setup)
```

**Step 3: Configure DynamoDB (if needed)**

```bash
aws dynamodb create-table \
  --table-name Users \
  --attribute-definitions AttributeName=userId,AttributeType=S \
  --key-schema AttributeName=userId,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST
```

---

## 7. Phase 4: Security Hardening (2-4 hours)

### Step 1: IAM Roles & Policies

**Principle of Least Privilege:**
- EC2/ECS instances: Only S3 read, CloudWatch write, Secrets Manager read
- Lambda functions: Only DynamoDB access, no S3/EC2
- CI/CD pipelines: Only deployment permissions

**Example EC2 Instance Role Policy:**
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:GetObject"
      ],
      "Resource": "arn:aws:s3:::my-app-assets/*"
    },
    {
      "Effect": "Allow",
      "Action": [
        "logs:CreateLogGroup",
        "logs:CreateLogStream",
        "logs:PutLogEvents"
      ],
      "Resource": "*"
    }
  ]
}
```

### Step 2: Secrets Management

**Use AWS Secrets Manager or Parameter Store:**

**Store database credentials:**
```bash
aws secretsmanager create-secret \
  --name /myapp/prod/database \
  --secret-string '{"username":"admin","password":"SuperSecret123!"}'
```

**Retrieve in application:**
```javascript
// Node.js example
const AWS = require('aws-sdk');
const secretsManager = new AWS.SecretsManager();

async function getDatabaseCredentials() {
  const data = await secretsManager.getSecretValue({ SecretId: '/myapp/prod/database' }).promise();
  return JSON.parse(data.SecretString);
}
```

**Never hardcode:**
- ❌ Database passwords in code
- ❌ API keys in environment variables (use Secrets Manager)
- ❌ AWS access keys in EC2 instances (use IAM roles)

### Step 3: Enable Encryption

**RDS Encryption:**
- Enable encryption at rest (KMS)
- Enable encryption in transit (SSL/TLS)
- Enforce SSL connections

**S3 Encryption:**
- Enable default encryption (AES-256 or KMS)
- Use bucket policies to require encryption

**EBS Encryption:**
- Enable encryption for all EBS volumes
- Use KMS customer-managed keys (Premium)

### Step 4: Set Up WAF (Premium Package)

**AWS WAF Rules:**
- Rate limiting (1000 req/5min per IP)
- SQL injection protection
- XSS protection
- Geographic blocking (if needed)
- IP reputation lists

**Example WAF Rule (Rate Limiting):**
```bash
aws wafv2 create-web-acl \
  --name my-app-waf \
  --scope REGIONAL \
  --default-action Allow={} \
  --rules file://waf-rules.json
```

### Step 5: Enable GuardDuty & Security Hub (Premium)

```bash
# Enable GuardDuty (threat detection)
aws guardduty create-detector --enable

# Enable Security Hub (compliance monitoring)
aws securityhub enable-security-hub
```

---

## 8. Phase 5: Monitoring & Logging (2-4 hours)

### Step 1: CloudWatch Logs

**Log Groups to Create:**
- `/aws/ec2/my-app` (EC2 application logs)
- `/ecs/my-app` (ECS container logs)
- `/aws/lambda/my-app` (Lambda logs)
- `/aws/rds/my-app` (RDS slow query logs)

**CloudWatch Logs Agent (EC2):**
```bash
# Install CloudWatch agent
wget https://s3.amazonaws.com/amazoncloudwatch-agent/ubuntu/amd64/latest/amazon-cloudwatch-agent.deb
sudo dpkg -i amazon-cloudwatch-agent.deb

# Configure agent
sudo /opt/aws/amazon-cloudwatch-agent/bin/amazon-cloudwatch-agent-config-wizard
```

### Step 2: CloudWatch Alarms

**Critical Alarms (All Packages):**
1. **High CPU:** EC2/ECS CPU > 80% for 5 minutes
2. **High Memory:** Memory > 85% for 5 minutes
3. **Health Check Failures:** Target unhealthy for 3 consecutive checks
4. **High Error Rate:** 5xx errors > 10/minute
5. **Database Connections:** RDS connections > 80% of max

**Example Alarm (High CPU):**
```bash
aws cloudwatch put-metric-alarm \
  --alarm-name high-cpu \
  --alarm-description "CPU usage exceeds 80%" \
  --metric-name CPUUtilization \
  --namespace AWS/EC2 \
  --statistic Average \
  --period 300 \
  --threshold 80 \
  --comparison-operator GreaterThanThreshold \
  --datapoints-to-alarm 1 \
  --evaluation-periods 1 \
  --alarm-actions arn:aws:sns:us-east-1:123456789:alerts
```

**SNS Topic for Alerts:**
```bash
# Create SNS topic
aws sns create-topic --name infrastructure-alerts

# Subscribe email
aws sns subscribe \
  --topic-arn arn:aws:sns:us-east-1:123456789:infrastructure-alerts \
  --protocol email \
  --notification-endpoint client@example.com
```

### Step 3: CloudWatch Dashboards (Standard/Premium)

**Create Dashboard with:**
- EC2/ECS CPU/Memory graphs
- ALB request count, latency, 5xx errors
- RDS connections, CPU, storage
- Lambda invocations, errors, duration
- Billing estimates

**Example Dashboard JSON:**
```json
{
  "widgets": [
    {
      "type": "metric",
      "properties": {
        "metrics": [
          ["AWS/EC2", "CPUUtilization", { "stat": "Average" }]
        ],
        "period": 300,
        "stat": "Average",
        "region": "us-east-1",
        "title": "EC2 CPU Utilization"
      }
    }
  ]
}
```

### Step 4: Application Performance Monitoring (Premium)

**Options:**
- AWS X-Ray (distributed tracing)
- Third-party: Datadog, New Relic, Sentry

**Enable X-Ray (Premium):**
```bash
# For Lambda
aws lambda update-function-configuration \
  --function-name my-app \
  --tracing-config Mode=Active

# For EC2/ECS: Install X-Ray daemon
```

---

## 9. Phase 6: Cost Optimization (1-2 hours)

### Step 1: Right-Sizing

**Review instance types:**
- Is t3.medium needed or is t3.small sufficient?
- Is RDS db.t3.small needed or is db.t3.micro OK for low traffic?

**Use CloudWatch metrics:**
- Check average CPU/memory usage over 2 weeks
- If < 40% average, downsize
- If > 70% average, upsize or enable auto-scaling

### Step 2: Use Reserved Instances / Savings Plans (Premium)

**For predictable workloads:**
- 1-year Reserved Instances: ~30% discount
- 3-year Reserved Instances: ~50% discount
- Compute Savings Plans: Flexible, ~20-40% discount

**Recommend if client commits to 1+ years.**

### Step 3: Use Spot Instances (Premium)

**For non-critical workloads:**
- Background jobs, data processing, dev environments
- 70-90% cheaper than on-demand
- Can be terminated with 2-minute notice

### Step 4: S3 Lifecycle Policies

**Move old data to cheaper storage:**
```json
{
  "Rules": [
    {
      "Id": "Move to IA after 30 days",
      "Status": "Enabled",
      "Transitions": [
        {
          "Days": 30,
          "StorageClass": "STANDARD_IA"
        },
        {
          "Days": 90,
          "StorageClass": "GLACIER"
        }
      ]
    }
  ]
}
```

**Savings:**
- S3 Standard: $0.023/GB
- S3 IA: $0.0125/GB (46% cheaper)
- S3 Glacier: $0.004/GB (83% cheaper)

### Step 5: CloudFront Caching (Standard/Premium)

**Aggressive caching for static assets:**
- Cache-Control: max-age=31536000 (1 year)
- Reduces origin requests = lower bandwidth costs

**Cost Savings:**
- Origin bandwidth: $0.09/GB
- CloudFront: $0.085/GB (first 10TB)
- Plus: Faster for users globally

### Step 6: Enable Cost Allocation Tags

**Tag all resources:**
```
Environment: Production
Project: MyApp
Owner: ClientName
CostCenter: Engineering
```

**Use Cost Explorer to:**
- Filter costs by tag
- Identify expensive resources
- Track spending trends

---

## 10. Phase 7: Documentation & Handoff (2-4 hours)

### Step 1: Create Architecture Diagram

**Include:**
- All AWS services used
- VPC layout with subnets
- Security groups and rules
- Data flow (user → ALB → EC2 → RDS)
- Auto-scaling configuration
- Backup/DR strategy

**Tools:**
- draw.io (free)
- Lucidchart
- AWS Architecture Icons

### Step 2: Write Runbooks

**Runbook 1: Deployment Process**
- How to deploy new code
- How to rollback
- How to run database migrations

**Runbook 2: Troubleshooting Common Issues**
- High CPU → Check CloudWatch, scale up
- 5xx errors → Check application logs
- Database connection errors → Check RDS status

**Runbook 3: Disaster Recovery**
- How to restore from RDS snapshot
- How to restore from S3 backup
- RTO/RPO targets

### Step 3: Document All Credentials

**Create credentials doc (encrypted):**
- AWS account ID
- IAM user credentials
- Database master password
- SSL certificate details
- Third-party API keys

**Store securely:**
- Use 1Password, LastPass, or AWS Secrets Manager
- Share encrypted doc with client
- Never send passwords via email unencrypted

### Step 4: Create IaC Repository (Standard/Premium)

**Terraform or CDK code:**
- All infrastructure as code
- Version controlled (Git)
- README with setup instructions
- Variables file for easy customization

**Example Terraform structure:**
```
terraform/
├── main.tf
├── variables.tf
├── outputs.tf
├── modules/
│   ├── vpc/
│   ├── ec2/
│   ├── rds/
│   └── alb/
└── README.md
```

### Step 5: Client Handoff Session (Premium)

**60-minute walkthrough:**
1. Architecture overview (15 min)
2. AWS Console tour (20 min)
   - EC2/ECS instances
   - RDS database
   - CloudWatch monitoring
   - Billing dashboard
3. Deployment demo (15 min)
4. Q&A (10 min)

**Record session** for client reference.

---

## 11. Package-Specific Checklists

### Basic Package Checklist ($245, 8-12 hours)

**Must-Have:**
- [ ] Single environment (production only)
- [ ] EC2 instance (t3.small) OR Lambda
- [ ] RDS database (db.t3.micro) OR DynamoDB
- [ ] Security groups configured
- [ ] IAM roles with least privilege
- [ ] SSL certificate (ACM)
- [ ] CloudWatch basic alarms (CPU, health checks)
- [ ] Application deployed and running
- [ ] Architecture diagram
- [ ] Credentials document

**Nice-to-Have (if time permits):**
- [ ] S3 bucket for static assets
- [ ] Basic deployment script
- [ ] CloudWatch dashboard

**Out of Scope:**
- ❌ Multi-AZ setup
- ❌ Auto-scaling
- ❌ CI/CD pipeline
- ❌ WAF
- ❌ Full IaC (Terraform)

---

### Standard Package Checklist ($595, 18-24 hours)

**Everything in Basic, PLUS:**
- [ ] Multi-environment (staging + production)
- [ ] VPC with public/private subnets (Multi-AZ)
- [ ] ECS Fargate OR EC2 Auto Scaling Group
- [ ] RDS Multi-AZ OR DynamoDB with backups
- [ ] Application Load Balancer
- [ ] S3 bucket with lifecycle policies
- [ ] CloudFront CDN
- [ ] Auto-scaling policies
- [ ] Comprehensive CloudWatch alarms (10+ alarms)
- [ ] CloudWatch Logs with retention policies
- [ ] CloudWatch Dashboard
- [ ] Terraform or CDK IaC code
- [ ] Detailed runbooks (deployment, troubleshooting)
- [ ] Cost optimization recommendations

**Out of Scope:**
- ❌ CI/CD pipeline (available as add-on)
- ❌ WAF
- ❌ Disaster recovery (cross-region)

---

### Premium Package Checklist ($995, 30-40 hours)

**Everything in Standard, PLUS:**
- [ ] CI/CD pipeline (CodePipeline or GitHub Actions)
- [ ] Blue/green or canary deployments
- [ ] WAF with custom rules
- [ ] GuardDuty + Security Hub
- [ ] Disaster recovery setup (RDS cross-region replica or automated snapshots to secondary region)
- [ ] AWS Backup for automated backups
- [ ] Reserved Instances or Savings Plans analysis
- [ ] Spot instances for non-critical workloads
- [ ] X-Ray distributed tracing
- [ ] Secrets Manager integration
- [ ] Complete runbook set (7+ runbooks)
- [ ] Client handoff training session (recorded)
- [ ] 30-day post-delivery support

---

## 12. Time Estimates & Project Management

### Time Breakdown by Phase

**Basic Package (8-12 hours total):**
- Phase 1: Planning & Architecture: 2 hours
- Phase 2: Core Infrastructure: 2 hours
- Phase 3: Application Services: 3 hours
- Phase 4: Security Hardening: 1 hour
- Phase 5: Monitoring & Logging: 1 hour
- Phase 6: Cost Optimization: 0.5 hours
- Phase 7: Documentation: 1.5 hours

**Standard Package (18-24 hours total):**
- Phase 1: Planning & Architecture: 3 hours
- Phase 2: Core Infrastructure: 4 hours
- Phase 3: Application Services: 6 hours
- Phase 4: Security Hardening: 2 hours
- Phase 5: Monitoring & Logging: 3 hours
- Phase 6: Cost Optimization: 1 hour
- Phase 7: Documentation: 3 hours

**Premium Package (30-40 hours total):**
- Phase 1: Planning & Architecture: 4 hours
- Phase 2: Core Infrastructure: 6 hours
- Phase 3: Application Services: 10 hours
- Phase 4: Security Hardening: 4 hours
- Phase 5: Monitoring & Logging: 4 hours
- Phase 6: Cost Optimization: 2 hours
- Phase 7: Documentation: 4 hours
- CI/CD Pipeline Setup: 6 hours

### Timeline Recommendation

**Basic Package:** 2-3 days
**Standard Package:** 5-7 days
**Premium Package:** 10-14 days

**Milestones:**
- Day 1: Planning approved by client
- Day 2-3 (Basic) / Day 4-5 (Standard/Premium): Infrastructure live, application deployed
- Final Day: Documentation delivered, client handoff

---

## 13. Common Pitfalls & Red Flags

### Pitfall 1: Underestimating Database Setup Time

**Problem:** RDS takes 10-20 minutes to provision, client expects instant setup.

**Solution:**
- Set expectations early ("RDS takes 15-20 min to create")
- Use this time for other tasks (security groups, IAM roles)

### Pitfall 2: SSL Certificate Validation Delays

**Problem:** ACM certificate stuck in "Pending validation" because client hasn't added DNS records.

**Solution:**
- Request certificate EARLY (Day 1)
- Send clear instructions to client on adding CNAME records
- If client doesn't have access to DNS, offer to help or use Route53

### Pitfall 3: Scope Creep ("Can you also add X?")

**Problem:** Client asks for features outside package scope mid-project.

**Solution:**
- Politely explain what's included vs. not included
- Offer to add as paid upgrade or future phase
- Reference original package description

**Example Response:**
> "That's a great feature idea! Custom CI/CD pipelines are part of our Premium package. Your current Standard package includes manual deployment scripts. Would you like to upgrade to Premium for $400 more, or we can add CI/CD as a separate project later?"

### Pitfall 4: Client Provides Wrong Application Requirements

**Problem:** Client says "Node.js app" but it's actually Next.js requiring special setup.

**Solution:**
- Ask for repository access BEFORE starting
- Review codebase to confirm stack
- Adjust architecture if needed, communicate timeline impact

### Pitfall 5: Hidden Compliance Requirements

**Problem:** Halfway through, client mentions "we need HIPAA compliance."

**Solution:**
- Ask about compliance in pre-assessment
- If discovered late, explain HIPAA requires significant changes:
  - Encrypted EBS, RDS, S3
  - VPN access instead of public IPs
  - Audit logging (CloudTrail)
  - BAA with AWS
- Recommend upgrading to Premium or separate compliance project

---

## 14. Tech Stack-Specific Considerations

### Node.js / Next.js

**Deployment Options:**
- **Basic:** EC2 with PM2
- **Standard:** ECS Fargate with Docker
- **Premium:** ECS with CI/CD, blue/green deployments

**Gotchas:**
- Next.js requires `NEXT_PUBLIC_` env vars at build time
- Static export vs. SSR requires different setups (S3+CloudFront vs. EC2/ECS)
- Image optimization needs custom domain (not ALB)

---

### Python / Django

**Deployment Options:**
- **Basic:** EC2 with Gunicorn + Nginx
- **Standard:** ECS Fargate with Gunicorn
- **Premium:** EKS with horizontal pod autoscaling

**Gotchas:**
- Static files require S3 + CloudFront (collectstatic)
- Database migrations need manual run or CI/CD automation
- Celery background tasks need separate ECS service or Lambda

---

### PHP / Laravel

**Deployment Options:**
- **Basic:** EC2 with Apache/Nginx + PHP-FPM
- **Standard:** ECS with PHP-FPM + Nginx sidecar
- **Premium:** Auto-scaling EC2 with Elastic Beanstalk

**Gotchas:**
- File uploads need S3 (not local storage)
- Session storage needs Redis or DynamoDB (not file-based)
- Laravel scheduler needs cron or EventBridge

---

### React / Vue SPA (Static)

**Deployment Options:**
- **Basic:** S3 + CloudFront
- **Standard:** S3 + CloudFront + Route53 + ACM
- **Premium:** S3 + CloudFront + CI/CD + multiple environments

**Gotchas:**
- CloudFront invalidation needed after deployments
- Client-side routing requires custom error pages (redirect 404 to index.html)
- API backend needs CORS configuration

---

### Docker / Container-Based

**Deployment Options:**
- **Basic:** EC2 with Docker Compose
- **Standard:** ECS Fargate
- **Premium:** EKS (Kubernetes)

**Gotchas:**
- ECR repository needed for images
- ECS task definitions can be complex (CPU/memory units)
- EKS is expensive ($0.10/hour just for control plane)

---

## 15. Client Handoff & Training

### Handoff Checklist

**Before final delivery:**
- [ ] All infrastructure tested and working
- [ ] Application accessible via custom domain (if applicable)
- [ ] SSL certificate valid and auto-renewing
- [ ] CloudWatch alarms configured and tested
- [ ] Documentation complete (architecture diagram, runbooks, IaC code)
- [ ] Credentials securely shared with client
- [ ] Billing alarms set up
- [ ] Client has IAM admin access to AWS account

### Client Training Topics (Premium Package)

**1. AWS Console Navigation (10 min):**
- Where to find EC2 instances, RDS databases
- How to check CloudWatch metrics
- How to view billing

**2. Deployment Process (15 min):**
- How to deploy new code (manual or CI/CD)
- How to check deployment status
- How to rollback if needed

**3. Monitoring & Alerts (10 min):**
- Where to see CloudWatch alarms
- How to interpret alarms
- When to scale up/down

**4. Common Troubleshooting (15 min):**
- High CPU → check auto-scaling
- 5xx errors → check application logs
- Database slow → check RDS metrics

**5. Cost Management (10 min):**
- How to view billing dashboard
- How to set up billing alerts
- How to identify cost spikes

### Post-Delivery Support (Premium)

**30-day support includes:**
- Answering questions via email/Slack
- Helping troubleshoot infrastructure issues
- Guidance on scaling up/down
- Assistance with cost optimization

**NOT included:**
- New feature development
- Application code changes
- Architecture redesign
- Performance optimization (beyond infrastructure)

---

## Conclusion

This framework provides a complete guide for delivering AWS infrastructure setups across Basic, Standard, and Premium packages. Follow each phase systematically, use the checklists to ensure nothing is missed, and always set clear expectations with clients upfront.

**Key Success Factors:**
1. **Pre-assessment is critical** → Get requirements right before starting
2. **Set expectations early** → Timelines, costs, scope
3. **Follow security best practices** → Never compromise on IAM, encryption, secrets
4. **Document everything** → Diagrams, runbooks, IaC code
5. **Test before delivering** → Application works, alarms fire, SSL valid
6. **Handoff properly** → Client understands how to manage infrastructure

**Resources:**
- AWS Documentation: https://docs.aws.amazon.com
- AWS Architecture Center: https://aws.amazon.com/architecture
- Well-Architected Framework: https://aws.amazon.com/architecture/well-architected
- Terraform AWS Provider: https://registry.terraform.io/providers/hashicorp/aws

---

**Version:** 1.0
**Last Updated:** 2025-10-27
**Maintained By:** Matthew Kerns
