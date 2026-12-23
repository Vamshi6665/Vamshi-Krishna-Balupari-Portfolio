// Work experience and the projects delivered in each role. Follows the current resume.
// Every project uses the same shape: client, title, line, points (3), stack.

export const ROLES = [
  {
    org: 'CloudAspirers',
    mark: 'CA',
    legal: 'Client: Boston Scientific',
    role: 'Software Developer',
    front: 'Full-stack and AI development on a pricing and contract platform for Boston Scientific.',
    dates: 'Jan 2026 – Present',
    points: [
      'Lead development of PACE, an AI-powered contract intelligence platform for pricing, compliance, and reconciliation.',
      'Python and FastAPI microservices, Angular 14 dashboards, and GraphQL APIs.',
      'OpenAI-powered workflows that extract contract metadata from PDFs and check compliance.',
    ],
  },
  {
    org: 'Northwest Missouri State University',
    mark: 'NW',
    role: 'Research Assistant',
    front: 'The LLM codebase agent behind a published paper, plus explainable-AI research.',
    dates: 'May 2025 – Dec 2025',
    place: 'Maryville, MO',
    points: [
      'Built CodeRepoReader AI: Flask REST APIs, Python AST parsing, and repository question answering.',
      'Integrated and evaluated the OpenAI and GitHub Copilot SDKs for a co-authored, published paper.',
      'Explainable-AI studies pairing predictions with SHAP contributions and Anchor rules.',
    ],
  },
  {
    org: 'DXC Technology',
    mark: 'DX',
    role: 'Analyst',
    front: 'Full-stack, Gen AI, and data projects for PNC Bank, AT&T, SAP, and VFS Global.',
    dates: 'Jul 2021 – Dec 2024',
    place: 'Hyderabad, India',
    points: [
      'PNC Bank: a RAG knowledge assistant on Amazon Bedrock and Kendra.',
      'AT&T: a FastAPI and React app for infrastructure data.',
      'SAP: a SharePoint business portal with about $100K in estimated savings.',
      'VFS Global: 40+ SQL databases standardized; 90% fewer recurring reporting errors.',
    ],
  },
]

export const ROLE_PROJECTS = [
  {
    client: 'Boston Scientific',
    via: 'CloudAspirers',
    title: 'PACE: Pricing and Contract Execution Platform',
    line: 'A contract intelligence platform covering pricing, compliance, and reconciliation from end to end.',
    points: [
      'FastAPI microservices and Angular 14 dashboards with RxJS, plus GraphQL APIs for contract status and pricing deviations.',
      'OpenAI workflows and an impact-tracking engine extract PDF metadata, validate compliance, and calculate revenue exposure.',
      'OIDC sign-in, Azure Key Vault, PyTest, and Terraform-driven CI/CD.',
    ],
    stack: ['Python', 'FastAPI', 'Angular 14', 'GraphQL', 'PostgreSQL', 'Azure Cosmos DB', 'OpenAI', 'Terraform'],
  },
  {
    client: 'Research',
    via: 'Northwest Missouri State University',
    title: 'CodeRepoReader AI: Repository Analysis Application',
    line: 'An app that explores a repository, analyzes its code, and answers questions about it.',
    points: [
      'Flask REST APIs that process repositories and pass structured context to the language model.',
      'Python AST parsing and repository traversal to map classes, functions, and modules.',
      'OpenAI and GitHub Copilot SDKs evaluated through structured testing for the published paper.',
    ],
    stack: ['Python', 'Flask', 'Python AST', 'OpenAI SDK', 'GitHub Copilot SDK'],
  },
  {
    client: 'PNC Bank',
    via: 'DXC Technology',
    title: 'Banking Knowledge and Support Assistant',
    line: 'A Gen AI assistant that answers customer-service questions from internal policies and procedures.',
    points: [
      'Amazon Kendra and SharePoint ingestion, synced twice a day, with Lambda turning HTML pages into structured Markdown.',
      'A RAG pipeline with Claude 3.5 Sonnet on Amazon Bedrock, reusable prompt templates, and fallback handling.',
      'A custom LLM reranker that picks better context across similar products and procedures.',
    ],
    stack: ['Python', 'Amazon Bedrock', 'Claude 3.5 Sonnet', 'Amazon Kendra', 'AWS Lambda', 'Amazon S3', 'Boto3'],
  },
  {
    client: 'AT&T',
    via: 'DXC Technology',
    title: 'Enterprise Infrastructure Management Web App',
    line: 'A full-stack app giving teams one place to search and view operational records.',
    points: [
      'FastAPI REST endpoints with input validation, filtering, and structured JSON responses.',
      'Reusable React components for dynamic tables, search, filters, and interactive views.',
      'SQL tuned with joins and CTEs over AWS-hosted datasets and Snowflake.',
    ],
    stack: ['Python', 'FastAPI', 'React', 'SQL', 'Snowflake', 'AWS'],
  },
  {
    client: 'SAP',
    via: 'DXC Technology',
    title: 'Enterprise Workflow Management Application',
    line: 'A SharePoint business portal for workflow documents, requests, and operational reporting.',
    points: [
      'Portal pages in SharePoint, HTML, CSS, and JavaScript with clearer navigation and content.',
      'Power Automate and SharePoint Lists route requests and workflow updates.',
      'Part of a 100+ page portal initiative with about $100K in estimated cost savings.',
    ],
    stack: ['SharePoint', 'JavaScript', 'HTML', 'CSS', 'Power Automate', 'Power BI'],
  },
  {
    client: 'VFS Global',
    via: 'DXC Technology',
    title: 'Enterprise Operational Data Processing Platform',
    line: 'Python and SQL components that turn 40+ regional databases into standard enterprise datasets.',
    points: [
      'Reusable PySpark modules in Azure Databricks validate, clean, and standardize records.',
      'Data Factory, Data Lake Storage Gen2, Databricks, and Snowflake joined into automated workflows.',
      'Validation and reconciliation across about 5 million records; 90% fewer recurring reporting errors.',
    ],
    stack: ['Python', 'PySpark', 'SQL', 'Azure Databricks', 'Azure Data Factory', 'Snowflake'],
  },
]
