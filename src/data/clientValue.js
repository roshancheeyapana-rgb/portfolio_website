// "Why clients work with me" section. Qualitative only, and every proof line
// points at a real case study in projects.js, so nothing here is invented.
export const clientValue = [
  {
    icon: 'ShieldCheck',
    title: 'Security built in, not bolted on',
    text: 'Private subnets, least-privilege IAM, secrets in managed vaults and a WAF at the edge are part of the first design, so there is nothing to retrofit before launch.',
    proof: { label: 'Enterprise AWS platform', id: 'aws-enterprise-ecs' },
  },
  {
    icon: 'Workflow',
    title: 'Releases you can trust',
    text: 'Every change goes through an automated pipeline with tests, an approval gate before production and rollbacks that are one click away. No manual deployments, no surprises.',
    proof: { label: 'Azure DevOps CI/CD with AKS', id: 'azure-aks-cicd' },
  },
  {
    icon: 'Zap',
    title: 'No long-lived cloud keys',
    text: 'Pipelines authenticate to AWS and Azure with short-lived identity tokens, so there are no stored credentials to leak, rotate or audit.',
    proof: { label: 'GitHub Actions to ECS pipeline', id: 'aws-github-actions-ecs' },
  },
  {
    icon: 'PiggyBank',
    title: 'Built to scale, priced to fit',
    text: 'Serverless containers and autoscaling mean you pay for what you use. Every architecture is reviewed for cost before it ships, and again once real traffic arrives.',
    proof: { label: 'React and FastAPI on AWS', id: 'aws-react-fastapi' },
  },
  {
    icon: 'Activity',
    title: 'Watched after launch',
    text: 'Dashboards, alerting and documented runbooks go live with the product, so problems are caught before your users notice and handover to your team is clean.',
    proof: { label: 'Data Factory CI/CD automation', id: 'azure-adf-cicd' },
  },
  {
    icon: 'Cloud',
    title: 'One partner across three clouds',
    text: 'AWS, Azure and Google Cloud, chosen for what fits your product and budget rather than what is familiar. Plain-English architecture notes keep every decision visible to you.',
  },
]
