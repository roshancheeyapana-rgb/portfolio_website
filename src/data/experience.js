// Source: Resume.pdf. Edit freely. Newest first.
export const profileDetails = [
  { label: 'Current role', value: 'Associate Solution Architect, VRIO Digital Services Pvt. Ltd.' },
  { label: 'Experience', value: '6+ years' },
  { label: 'Focus', value: 'Cloud architecture, DevOps, full-stack development' },
  { label: 'Location', value: 'Bengaluru, Karnataka, India' },
  { label: 'Availability', value: 'Available for freelance and contract opportunities' },
  { label: 'Education', value: 'B.E., Electronics and Communication Engineering, SDM Institute of Technology (2016 – 2019)' },
  { label: 'Certification', value: 'AWS Certified Solutions Architect – Associate (2020 – 2024)' },
]

export const education = [
  { title: 'B.E., Electronics and Communication Engineering', org: 'SDM Institute of Technology', period: '2016 – 2019' },
  { title: 'AWS Certified Solutions Architect – Associate', org: 'Amazon Web Services', period: '2020 – 2024' },
]

export const experience = [
  {
    role: 'Associate Solution Architect',
    company: 'VRIO Digital Services Pvt. Ltd.',
    period: 'April 2023 – Present',
    location: 'Bengaluru, India',
    summary:
      'Design end-to-end AWS and Azure solutions across compute, networking, storage, and security for high-availability production workloads.',
    highlights: [
      'Translate business requirements into technical designs, architecture diagrams, and phased implementation plans with product owners and client stakeholders.',
      'Define the CI/CD, Infrastructure as Code (Terraform), and deployment standards adopted across multiple application teams.',
      'Build reusable Terraform modules with remote state and per-environment configuration, keeping dev, staging, and production identical.',
      'Run containerized workloads on Amazon EKS and ECS Fargate, deployed through Helm and Argo CD on a GitOps model.',
      'Own cloud security standards: least-privilege IAM and RBAC, KMS and Azure Key Vault encryption, secrets management, and network segmentation.',
      'Instrument services with CloudWatch and Azure Monitor dashboards and alerts that surface problems before users report them.',
      'Review architecture and code for cost and performance, right-size resources, and mentor engineers on cloud and DevOps practices.',
      'Scope solutions for pre-sales through proposals, effort estimates, architecture documents, and design reviews.',
    ],
    tech: ['AWS', 'Azure', 'Terraform', 'EKS', 'ECS Fargate', 'Helm', 'Argo CD'],
  },
  {
    role: 'DevOps Engineer',
    company: 'Lucida Technologies Pvt. Ltd.',
    period: 'November 2019 – April 2023',
    location: 'Bengaluru, India',
    summary:
      'Built and operated CI/CD pipelines and cloud infrastructure on AWS and Azure for application teams.',
    highlights: [
      'Built CI/CD pipelines in GitLab CI/CD, Azure Pipelines, GitHub Actions, and AWS CodePipeline to automate build, test, and release.',
      'Provisioned and operated AWS and Azure infrastructure including EC2, VPC, S3, RDS, Route 53, ALB, Azure VMs, App Service, and Azure Storage.',
      'Containerized applications with Docker and ran them on Amazon EKS, ECS, and ECS Fargate.',
      'Replaced manual provisioning with Terraform, giving every environment a repeatable, version-controlled definition.',
      'Wrote Python scripts for deployments, backups, log management, and environment setup, removing recurring manual work.',
      'Set up CloudWatch and Azure Monitor alerting to help detect and diagnose production issues sooner.',
      'Built event-driven workflows using Lambda, API Gateway, SNS, SQS, and EventBridge.',
      'Migrated credentials into AWS Secrets Manager and Azure Key Vault; managed branching strategy, release cycles, and artifact versioning.',
    ],
    tech: ['GitLab CI/CD', 'Azure DevOps', 'Docker', 'Terraform', 'Python', 'AWS Lambda'],
  },
]
