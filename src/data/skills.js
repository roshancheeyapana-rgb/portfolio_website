// Highlighted tools for the grid at the top of the Skills section.
export const tools = [
  { name: 'AWS', note: 'EC2, ECS, EKS, Lambda, RDS', tag: 'Cloud', icon: 'Cloud' },
  { name: 'Microsoft Azure', note: 'AKS, App Service, Key Vault', tag: 'Cloud', icon: 'Cloud' },
  { name: 'Google Cloud', note: 'GKE, Cloud Run, BigQuery', tag: 'Cloud', icon: 'Cloud' },
  { name: 'Terraform', note: 'Infrastructure as Code', tag: 'IaC', icon: 'Boxes' },
  { name: 'Docker', note: 'Container images and builds', tag: 'Containers', icon: 'Container' },
  { name: 'Kubernetes', note: 'EKS, AKS, GKE, Helm', tag: 'Orchestration', icon: 'Network' },
  { name: 'GitHub Actions', note: 'CI/CD with OIDC auth', tag: 'CI/CD', icon: 'Workflow' },
  { name: 'Azure DevOps', note: 'Repos, Pipelines, approvals', tag: 'CI/CD', icon: 'Workflow' },
  { name: 'Argo CD', note: 'GitOps delivery', tag: 'GitOps', icon: 'Workflow' },
  { name: 'Grafana & Prometheus', note: 'Dashboards and alerting', tag: 'Monitoring', icon: 'Activity' },
  { name: 'Python & FastAPI', note: 'APIs and automation', tag: 'Backend', icon: 'Terminal' },
  { name: 'React.js', note: 'Modern web interfaces', tag: 'Frontend', icon: 'AppWindow' },
]

export const skillGroups = [
  { title: 'Cloud Platforms', icon: 'Cloud', items: ['AWS', 'Microsoft Azure', 'Google Cloud Platform (GCP)'] },
  {
    title: 'DevOps & Infrastructure as Code', icon: 'Container',
    items: ['Docker', 'Kubernetes', 'Amazon EKS', 'Amazon ECS', 'Helm', 'Terraform', 'Ansible'],
  },
  { title: 'CI/CD & GitOps', icon: 'Workflow', items: ['GitHub Actions', 'GitLab CI/CD', 'Azure DevOps', 'AWS CodePipeline', 'AWS CodeDeploy', 'Argo CD'] },
  {
    title: 'Security', icon: 'ShieldCheck',
    items: ['IAM', 'RBAC', 'AWS KMS', 'AWS Secrets Manager', 'Azure Key Vault'],
  },
  {
    title: 'Monitoring & Observability', icon: 'Activity',
    items: ['Amazon CloudWatch', 'Azure Monitor', 'Prometheus', 'Grafana', 'AWS X-Ray', 'OpenTelemetry'],
  },
  {
    title: 'Development', icon: 'Code2',
    items: ['React.js', 'JavaScript', 'Python', 'FastAPI', 'REST APIs'],
  },
  { title: 'Databases', icon: 'Database', items: ['PostgreSQL', 'MySQL', 'Redis', 'Amazon RDS'] },
  {
    title: 'AWS Services', icon: 'Server',
    items: ['EC2', 'ECS Fargate', 'EKS', 'Lambda', 'RDS', 'Aurora', 'DynamoDB', 'ElastiCache', 'S3', 'Route 53', 'CloudFront', 'API Gateway', 'SNS / SQS', 'EventBridge'],
  },
  {
    title: 'Azure Services', icon: 'AppWindow',
    items: ['Virtual Machines', 'App Service', 'Azure Functions', 'Blob Storage', 'VNet', 'Application Gateway', 'Key Vault', 'Azure Monitor'],
  },
  {
    title: 'GCP Services', icon: 'Cloud',
    items: ['Compute Engine', 'GKE', 'Cloud Run', 'Cloud Functions', 'Cloud Storage', 'Cloud SQL', 'BigQuery', 'Pub/Sub', 'Cloud Load Balancing', 'VPC'],
  },
  { title: 'Operating Systems', icon: 'Terminal', items: ['Linux (Ubuntu, Amazon Linux, RHEL/CentOS)', 'Windows Server'] },
  {
    title: 'Architecture Patterns', icon: 'Boxes',
    items: ['Microservices', 'Serverless', 'Event-driven', 'Multi-Tenant SaaS', 'GitOps', 'Cloud Migration'],
  },
]
