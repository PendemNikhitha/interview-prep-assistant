// Sample questions for the Practice page (mock data, not from the AI service).
// "keywords" are used by the mock evaluator to guess how complete an answer is.

export const ROLES = [
  { value: 'frontend', label: 'Frontend Developer' },
  { value: 'backend', label: 'Backend Developer' },
  { value: 'data', label: 'Data Analyst' },
]

export const INTERVIEW_TYPES = [
  { value: 'technical', label: 'Technical' },
  { value: 'hr', label: 'HR / Behavioural' },
  { value: 'coding', label: 'Coding concepts' },
]

const TECHNICAL = {
  frontend: [
    {
      text: 'What is the virtual DOM in React and why is it useful?',
      keywords: ['virtual', 'dom', 'diff', 'render', 'update', 'performance'],
    },
    {
      text: 'Explain the difference between props and state.',
      keywords: ['props', 'state', 'immutable', 'parent', 'component', 'change'],
    },
    {
      text: 'How does the useEffect hook work, and when does it run?',
      keywords: ['effect', 'dependency', 'render', 'cleanup', 'side', 'mount'],
    },
    {
      text: 'What is the CSS box model?',
      keywords: ['margin', 'border', 'padding', 'content', 'width', 'box'],
    },
    {
      text: 'How would you improve the loading speed of a slow web page?',
      keywords: ['lazy', 'bundle', 'cache', 'image', 'compress', 'split'],
    },
  ],
  backend: [
    {
      text: 'What is the difference between REST and GraphQL?',
      keywords: ['rest', 'graphql', 'endpoint', 'query', 'over-fetching', 'schema'],
    },
    {
      text: 'How does JWT authentication work?',
      keywords: ['token', 'sign', 'secret', 'header', 'payload', 'expire'],
    },
    {
      text: 'Explain how indexing speeds up database queries.',
      keywords: ['index', 'search', 'scan', 'lookup', 'write', 'tree'],
    },
    {
      text: 'What is middleware in Express?',
      keywords: ['request', 'response', 'next', 'function', 'order', 'route'],
    },
    {
      text: 'How would you handle errors in a Node.js API?',
      keywords: ['try', 'catch', 'status', 'middleware', 'log', 'message'],
    },
  ],
  data: [
    {
      text: 'What is the difference between mean, median and mode?',
      keywords: ['average', 'middle', 'frequent', 'outlier', 'skew', 'value'],
    },
    {
      text: 'Explain the difference between INNER JOIN and LEFT JOIN.',
      keywords: ['join', 'match', 'null', 'left', 'rows', 'table'],
    },
    {
      text: 'How do you handle missing values in a dataset?',
      keywords: ['drop', 'impute', 'mean', 'median', 'missing', 'analysis'],
    },
    {
      text: 'What makes a good data visualisation?',
      keywords: ['clear', 'audience', 'label', 'chart', 'colour', 'message'],
    },
    {
      text: 'What is the difference between correlation and causation?',
      keywords: ['correlation', 'causation', 'variable', 'relationship', 'experiment', 'cause'],
    },
  ],
}

const HR = [
  {
    text: 'Tell me about yourself.',
    keywords: ['experience', 'skills', 'project', 'education', 'goal', 'interest'],
  },
  {
    text: 'Describe a time you worked in a team and faced a disagreement.',
    keywords: ['team', 'listened', 'resolved', 'result', 'communication', 'compromise'],
  },
  {
    text: 'What is your biggest weakness?',
    keywords: ['weakness', 'improve', 'learning', 'example', 'working', 'feedback'],
  },
  {
    text: 'Why do you want to work for this company?',
    keywords: ['company', 'values', 'product', 'growth', 'contribute', 'research'],
  },
  {
    text: 'Where do you see yourself in five years?',
    keywords: ['grow', 'skills', 'role', 'learn', 'goal', 'contribute'],
  },
]

const CODING = [
  {
    text: 'What is the time complexity of binary search, and why?',
    keywords: ['log', 'sorted', 'half', 'middle', 'compare', 'complexity'],
  },
  {
    text: 'Explain the difference between an array and a linked list.',
    keywords: ['array', 'linked', 'index', 'memory', 'insert', 'pointer'],
  },
  {
    text: 'What is recursion? Give an example.',
    keywords: ['function', 'itself', 'base', 'case', 'stack', 'factorial'],
  },
  {
    text: 'How would you detect a cycle in a linked list?',
    keywords: ['slow', 'fast', 'pointer', 'cycle', 'visited', 'floyd'],
  },
  {
    text: 'What is the difference between a stack and a queue?',
    keywords: ['stack', 'queue', 'lifo', 'fifo', 'push', 'pop'],
  },
]

// Returns the full question list for a role + interview type.
export function getQuestionPool(type, role) {
  if (type === 'hr') return HR
  if (type === 'coding') return CODING
  return TECHNICAL[role] || TECHNICAL.frontend
}
