const simpleIcon = (slug) => `https://cdn.simpleicons.org/${slug}`
const devIcon = (name) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-original.svg`
const awsIcon = (category, name) => `https://icon.icepanel.io/AWS/svg/${category}/${name}.svg`
const flagIcon = (code) => `https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/svg/${code}.svg`

export const SKILL_ICONS = Object.freeze({
  Python: simpleIcon('python'), Java: simpleIcon('openjdk'), C: simpleIcon('c'),
  Matlab: devIcon('matlab'), GitHub: simpleIcon('github'), Bitbucket: simpleIcon('bitbucket'),
  HTML: simpleIcon('html5'), CSS: devIcon('css3'), JavaScript: simpleIcon('javascript'),
  NodeJS: simpleIcon('nodedotjs'), ReactJS: simpleIcon('react'), Docker: simpleIcon('docker'),
  Oracle: devIcon('oracle'), MySQL: simpleIcon('mysql'), PyTorch: simpleIcon('pytorch'),
  LangChain: simpleIcon('langchain'), LangGraph: simpleIcon('langchain'),
  'Core ML': simpleIcon('apple'), 'Apache TVM': simpleIcon('apache'),
  'Weights & Biases': simpleIcon('weightsandbiases'), LangSmith: simpleIcon('langchain'),
  'AWS Lambda': awsIcon('Compute', 'Lambda'), EC2: awsIcon('Compute', 'EC2'),
  S3: awsIcon('Storage', 'Simple-Storage-Service'), DynamoDB: awsIcon('Database', 'DynamoDB'),
  'API Gateway': awsIcon('App-Integration', 'API-Gateway'), SageMaker: awsIcon('Machine-Learning', 'SageMaker'),
  CloudWatch: awsIcon('Management-Governance', 'CloudWatch'), Jira: simpleIcon('jira'),
  Confluence: simpleIcon('confluence'), 'Microsoft 365': devIcon('windows11'),
  'English (C2)': flagIcon('1f1ec-1f1e7'), 'German (A2)': flagIcon('1f1e9-1f1ea'),
  'Spanish (A1)': flagIcon('1f1ea-1f1f8'), 'Bengali (Native)': flagIcon('1f1ee-1f1f3'),
  'Hindi (Native)': flagIcon('1f1ee-1f1f3'),
})

export const SKILL_CATEGORIES = Object.freeze([
  { title: 'Programming & Version Control', skills: ['Python', 'Java', 'C', 'Matlab', 'GitHub', 'Bitbucket'] },
  { title: 'Web & Databases', skills: ['HTML', 'CSS', 'JavaScript', 'NodeJS', 'ReactJS', 'Docker', 'Oracle', 'MySQL'] },
  { title: 'ML / Agentic AI', skills: ['PyTorch', 'LangChain', 'LangGraph', 'mem0', 'deepagents', 'Core ML', 'Apache TVM'] },
  { title: 'Logging & Observability', skills: ['Weights & Biases', 'LangSmith'] },
  { title: 'Cloud & MLOps', skills: ['AWS Lambda', 'EC2', 'S3', 'DynamoDB', 'API Gateway', 'SageMaker', 'CloudWatch', 'Docker'] },
  { title: 'Project Management', skills: ['Jira', 'Confluence', 'Microsoft 365', 'Kanban', 'Scrum'] },
  { title: 'Languages', skills: ['English (C2)', 'German (A2)', 'Spanish (A1)', 'Bengali (Native)', 'Hindi (Native)'] },
])

export function isColoredSkillIcon(url = '') {
  return ['icepanel', 'devicon', 'twemoji'].some((provider) => url.includes(provider))
}
