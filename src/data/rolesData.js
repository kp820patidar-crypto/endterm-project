// src/data/rolesData.js
// Predefined career roles with required skills and learning resources

export const rolesData = [
  {
    roleId: 'frontend-developer',
    title: 'Frontend Developer',
    description: 'Build beautiful, performant web interfaces using modern frameworks and tools.',
    icon: '🖥️',
    color: 'from-blue-500 to-indigo-600',
    requiredSkills: [
      {
        name: 'HTML & CSS',
        description: 'Semantic markup, Flexbox, Grid, responsive design, accessibility',
        category: 'Core',
        maxLevel: 5,
        resources: [
          { title: 'MDN Web Docs – HTML', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML', type: 'article' },
          { title: 'CSS Tricks – Complete Guide to Flexbox', url: 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/', type: 'article' },
          { title: 'freeCodeCamp – Responsive Web Design', url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/', type: 'course' },
        ],
      },
      {
        name: 'JavaScript (ES6+)',
        description: 'Closures, async/await, ES modules, DOM manipulation, event handling',
        category: 'Core',
        maxLevel: 5,
        resources: [
          { title: 'javascript.info', url: 'https://javascript.info', type: 'article' },
          { title: 'Eloquent JavaScript', url: 'https://eloquentjavascript.net', type: 'article' },
          { title: 'Build 15 JS Projects', url: 'https://www.youtube.com/watch?v=3PHXvlpOkf4', type: 'course' },
        ],
      },
      {
        name: 'React',
        description: 'Components, hooks, state management, React Router, performance optimization',
        category: 'Framework',
        maxLevel: 5,
        resources: [
          { title: 'React Official Docs', url: 'https://react.dev', type: 'article' },
          { title: 'Scrimba – Learn React for Free', url: 'https://scrimba.com/learn/learnreact', type: 'course' },
          { title: 'Build a Full-Stack App with React', url: 'https://fullstackopen.com', type: 'project' },
        ],
      },
      {
        name: 'TypeScript',
        description: 'Types, interfaces, generics, type inference, integration with React',
        category: 'Language',
        maxLevel: 5,
        resources: [
          { title: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/', type: 'article' },
          { title: 'Total TypeScript (Matt Pocock)', url: 'https://www.totaltypescript.com', type: 'course' },
        ],
      },
      {
        name: 'Testing',
        description: 'Unit testing with Vitest/Jest, component testing with Testing Library, E2E with Playwright',
        category: 'Quality',
        maxLevel: 5,
        resources: [
          { title: 'Testing Library Docs', url: 'https://testing-library.com', type: 'article' },
          { title: 'JavaScript Testing Best Practices', url: 'https://github.com/goldbergyoni/javascript-testing-best-practices', type: 'article' },
        ],
      },
      {
        name: 'Git & Version Control',
        description: 'Branching, merging, rebasing, pull requests, collaborative workflows',
        category: 'Tooling',
        maxLevel: 5,
        resources: [
          { title: 'Pro Git Book', url: 'https://git-scm.com/book/en/v2', type: 'article' },
          { title: 'Learn Git Branching (interactive)', url: 'https://learngitbranching.js.org', type: 'course' },
        ],
      },
      {
        name: 'Performance Optimization',
        description: 'Core Web Vitals, lazy loading, code splitting, caching, Lighthouse',
        category: 'Advanced',
        maxLevel: 5,
        resources: [
          { title: 'web.dev – Performance', url: 'https://web.dev/performance/', type: 'article' },
          { title: 'Frontend Masters – Web Performance', url: 'https://frontendmasters.com/courses/web-perf/', type: 'course' },
        ],
      },
    ],
  },

  {
    roleId: 'backend-developer',
    title: 'Backend Developer',
    description: 'Design and build server-side systems, APIs, and databases that power applications.',
    icon: '⚙️',
    color: 'from-emerald-500 to-teal-600',
    requiredSkills: [
      {
        name: 'Node.js / Python',
        description: 'Runtime environment, event loop, async programming, popular frameworks (Express, FastAPI)',
        category: 'Core',
        maxLevel: 5,
        resources: [
          { title: 'Node.js Official Docs', url: 'https://nodejs.org/docs/latest/api/', type: 'article' },
          { title: 'FastAPI Documentation', url: 'https://fastapi.tiangolo.com', type: 'article' },
          { title: 'The Odin Project – NodeJS', url: 'https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs', type: 'course' },
        ],
      },
      {
        name: 'Databases (SQL & NoSQL)',
        description: 'Schema design, queries, indexing, transactions, PostgreSQL, MongoDB, Redis',
        category: 'Core',
        maxLevel: 5,
        resources: [
          { title: 'SQLZoo – Interactive SQL', url: 'https://sqlzoo.net', type: 'course' },
          { title: 'MongoDB University', url: 'https://learn.mongodb.com', type: 'course' },
        ],
      },
      {
        name: 'REST API Design',
        description: 'HTTP methods, status codes, authentication, versioning, documentation (OpenAPI/Swagger)',
        category: 'Core',
        maxLevel: 5,
        resources: [
          { title: 'RESTful API Design Best Practices', url: 'https://restfulapi.net', type: 'article' },
          { title: 'Designing APIs with Swagger and OpenAPI', url: 'https://www.manning.com/books/designing-apis-with-swagger-and-openapi', type: 'article' },
        ],
      },
      {
        name: 'Authentication & Security',
        description: 'JWT, OAuth2, session management, OWASP Top 10, HTTPS, CORS',
        category: 'Security',
        maxLevel: 5,
        resources: [
          { title: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/', type: 'article' },
          { title: 'Auth0 Identity 101', url: 'https://auth0.com/blog/identity-101/', type: 'article' },
        ],
      },
      {
        name: 'DevOps Basics',
        description: 'CI/CD pipelines, Docker basics, deployment to cloud (Heroku, Railway, AWS EC2)',
        category: 'Tooling',
        maxLevel: 5,
        resources: [
          { title: 'Docker – Getting Started', url: 'https://docs.docker.com/get-started/', type: 'article' },
          { title: 'GitHub Actions Docs', url: 'https://docs.github.com/en/actions', type: 'article' },
        ],
      },
      {
        name: 'System Design',
        description: 'Scalability, load balancing, caching, message queues, microservices vs monolith',
        category: 'Advanced',
        maxLevel: 5,
        resources: [
          { title: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer', type: 'article' },
          { title: 'Grokking the System Design Interview', url: 'https://www.educative.io/courses/grokking-the-system-design-interview', type: 'course' },
        ],
      },
    ],
  },

  {
    roleId: 'data-analyst',
    title: 'Data Analyst',
    description: 'Analyze datasets, uncover insights, and communicate findings with compelling visualizations.',
    icon: '📊',
    color: 'from-amber-500 to-orange-600',
    requiredSkills: [
      {
        name: 'Excel / Google Sheets',
        description: 'VLOOKUP, pivot tables, conditional formatting, data cleaning, macros',
        category: 'Core',
        maxLevel: 5,
        resources: [
          { title: 'ExcelJet – Excel Tips', url: 'https://exceljet.net', type: 'article' },
          { title: 'Coursera – Excel Skills for Business', url: 'https://www.coursera.org/specializations/excel', type: 'course' },
        ],
      },
      {
        name: 'SQL',
        description: 'Complex queries, JOINs, subqueries, window functions, performance tuning',
        category: 'Core',
        maxLevel: 5,
        resources: [
          { title: 'Mode SQL Tutorial', url: 'https://mode.com/sql-tutorial/', type: 'course' },
          { title: 'SQLZoo', url: 'https://sqlzoo.net', type: 'course' },
        ],
      },
      {
        name: 'Python for Data Analysis',
        description: 'pandas, NumPy, Matplotlib, Seaborn, Jupyter notebooks, data wrangling',
        category: 'Programming',
        maxLevel: 5,
        resources: [
          { title: 'Python for Data Analysis (book)', url: 'https://wesmckinney.com/book/', type: 'article' },
          { title: 'Kaggle – Pandas Course', url: 'https://www.kaggle.com/learn/pandas', type: 'course' },
        ],
      },
      {
        name: 'Statistics & Probability',
        description: 'Descriptive stats, hypothesis testing, regression, A/B testing, distributions',
        category: 'Analytical',
        maxLevel: 5,
        resources: [
          { title: 'Khan Academy – Statistics', url: 'https://www.khanacademy.org/math/statistics-probability', type: 'course' },
          { title: 'StatQuest with Josh Starmer (YouTube)', url: 'https://www.youtube.com/c/joshstarmer', type: 'article' },
        ],
      },
      {
        name: 'Data Visualization',
        description: 'Chart selection, storytelling with data, color theory, dashboard design',
        category: 'Communication',
        maxLevel: 5,
        resources: [
          { title: 'Storytelling with Data (book)', url: 'https://www.storytellingwithdata.com', type: 'article' },
          { title: 'D3.js Observable Notebooks', url: 'https://observablehq.com/@d3', type: 'article' },
        ],
      },
      {
        name: 'Tableau / Power BI',
        description: 'Dashboards, calculated fields, connections, publishing, DAX basics',
        category: 'Tools',
        maxLevel: 5,
        resources: [
          { title: 'Tableau Public Learning', url: 'https://public.tableau.com/app/learn/sample-data', type: 'course' },
          { title: 'Microsoft Power BI Guided Learning', url: 'https://docs.microsoft.com/en-us/power-bi/guided-learning/', type: 'course' },
        ],
      },
      {
        name: 'Communication & Reporting',
        description: 'Executive summaries, data-driven storytelling, slide design, stakeholder presentations',
        category: 'Soft Skills',
        maxLevel: 5,
        resources: [
          { title: 'HBR – Data Visualization Guide', url: 'https://hbr.org/2016/06/visualizations-that-really-work', type: 'article' },
        ],
      },
    ],
  },

  {
    roleId: 'product-manager',
    title: 'Product Manager',
    description: 'Define product vision, prioritize features, and coordinate cross-functional teams.',
    icon: '🚀',
    color: 'from-rose-500 to-pink-600',
    requiredSkills: [
      {
        name: 'User Research',
        description: 'Interviews, surveys, usability testing, persona creation, empathy maps',
        category: 'Discovery',
        maxLevel: 5,
        resources: [
          { title: 'Nielsen Norman Group Articles', url: 'https://www.nngroup.com/articles/', type: 'article' },
          { title: 'Just Enough Research (book)', url: 'https://www.abookapart.com/products/just-enough-research', type: 'article' },
        ],
      },
      {
        name: 'Product Roadmapping',
        description: 'Now/Next/Later roadmaps, OKRs, milestone planning, feature prioritization frameworks (RICE, MoSCoW)',
        category: 'Strategy',
        maxLevel: 5,
        resources: [
          { title: 'ProductPlan Blog', url: 'https://www.productplan.com/learn/', type: 'article' },
          { title: 'Reforge – Product Strategy', url: 'https://www.reforge.com', type: 'course' },
        ],
      },
      {
        name: 'Metrics & Analytics',
        description: 'KPIs, funnels, cohort analysis, A/B testing, data-informed decisions',
        category: 'Analytical',
        maxLevel: 5,
        resources: [
          { title: 'Mixpanel Product Analytics Guide', url: 'https://mixpanel.com/blog/', type: 'article' },
          { title: 'Measure What Matters (book – OKRs)', url: 'https://www.whatmatters.com/the-book', type: 'article' },
        ],
      },
      {
        name: 'Stakeholder Management',
        description: 'Alignment, executive communication, cross-functional collaboration, conflict resolution',
        category: 'Communication',
        maxLevel: 5,
        resources: [
          { title: 'Lenny\'s Newsletter – PM Tips', url: 'https://www.lennysnewsletter.com', type: 'article' },
        ],
      },
      {
        name: 'Wireframing & Prototyping',
        description: 'Low/high fidelity wireframes, user flows, Figma basics, clickable prototypes',
        category: 'Design',
        maxLevel: 5,
        resources: [
          { title: 'Figma for Beginners', url: 'https://www.figma.com/resources/learn-design/', type: 'course' },
          { title: 'Balsamiq Wireframing Academy', url: 'https://balsamiq.com/learn/', type: 'article' },
        ],
      },
      {
        name: 'Agile & Scrum',
        description: 'Sprint planning, backlog grooming, retrospectives, Jira, velocity tracking',
        category: 'Process',
        maxLevel: 5,
        resources: [
          { title: 'Scrum Guide', url: 'https://scrumguides.org', type: 'article' },
          { title: 'Atlassian Agile Coach', url: 'https://www.atlassian.com/agile', type: 'article' },
        ],
      },
      {
        name: 'Technical Literacy',
        description: 'Reading API docs, understanding system constraints, working with engineers, SQL basics',
        category: 'Technical',
        maxLevel: 5,
        resources: [
          { title: 'Codecademy – Learn SQL (for PMs)', url: 'https://www.codecademy.com/learn/learn-sql', type: 'course' },
          { title: 'How the Internet Works (for non-devs)', url: 'https://web.stanford.edu/class/msande91si/www-spr04/readings/week1/InternetWhitepaper.htm', type: 'article' },
        ],
      },
    ],
  },

  {
    roleId: 'ux-designer',
    title: 'UX Designer',
    description: 'Create intuitive, delightful user experiences through research, design, and iteration.',
    icon: '🎨',
    color: 'from-violet-500 to-purple-600',
    requiredSkills: [
      {
        name: 'User Research & Testing',
        description: 'Usability tests, interviews, card sorting, heuristic evaluation, affinity mapping',
        category: 'Research',
        maxLevel: 5,
        resources: [
          { title: 'NNGroup – Usability Testing 101', url: 'https://www.nngroup.com/articles/usability-testing-101/', type: 'article' },
          { title: 'UX Research Field Guide (Maze)', url: 'https://maze.co/ux-research-guide/', type: 'article' },
        ],
      },
      {
        name: 'Wireframing',
        description: 'Low-fidelity sketches, information architecture, user flows, site maps',
        category: 'Design',
        maxLevel: 5,
        resources: [
          { title: 'Balsamiq Wireframing Basics', url: 'https://balsamiq.com/learn/courses/intro-to-ui-design/', type: 'course' },
        ],
      },
      {
        name: 'Prototyping',
        description: 'Interactive prototypes, micro-interactions, animation, testing with users',
        category: 'Design',
        maxLevel: 5,
        resources: [
          { title: 'Figma Prototyping Guide', url: 'https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma', type: 'article' },
        ],
      },
      {
        name: 'Figma',
        description: 'Components, auto-layout, variants, design tokens, collaborative design',
        category: 'Tools',
        maxLevel: 5,
        resources: [
          { title: 'Figma Official Tutorials', url: 'https://www.figma.com/resources/learn-design/', type: 'course' },
          { title: 'ADP List – Figma Masterclass', url: 'https://adplist.org', type: 'course' },
        ],
      },
      {
        name: 'Visual Design Principles',
        description: 'Typography, color theory, hierarchy, spacing, Gestalt principles, brand consistency',
        category: 'Design',
        maxLevel: 5,
        resources: [
          { title: 'Refactoring UI (book)', url: 'https://www.refactoringui.com', type: 'article' },
          { title: 'Google Material Design Guidelines', url: 'https://m3.material.io', type: 'article' },
        ],
      },
      {
        name: 'Design Systems',
        description: 'Component libraries, tokens, documentation, Storybook, governance',
        category: 'Advanced',
        maxLevel: 5,
        resources: [
          { title: 'Design Systems Handbook', url: 'https://www.designbetter.co/design-systems-handbook', type: 'article' },
          { title: 'Atomic Design by Brad Frost', url: 'https://atomicdesign.bradfrost.com', type: 'article' },
        ],
      },
    ],
  },

  {
    roleId: 'devops-engineer',
    title: 'DevOps Engineer',
    description: 'Bridge development and operations to enable fast, reliable software delivery.',
    icon: '🔧',
    color: 'from-cyan-500 to-sky-600',
    requiredSkills: [
      {
        name: 'Linux & Shell Scripting',
        description: 'CLI fluency, bash scripting, file permissions, process management, cron jobs',
        category: 'Core',
        maxLevel: 5,
        resources: [
          { title: 'The Linux Command Line (book)', url: 'https://linuxcommand.org/tlcl.php', type: 'article' },
          { title: 'OverTheWire – Bandit (wargame for Linux)', url: 'https://overthewire.org/wargames/bandit/', type: 'course' },
        ],
      },
      {
        name: 'Docker & Containers',
        description: 'Dockerfiles, images, volumes, networks, Docker Compose, container security',
        category: 'Infrastructure',
        maxLevel: 5,
        resources: [
          { title: 'Docker Official Get Started', url: 'https://docs.docker.com/get-started/', type: 'article' },
          { title: 'Play with Docker (interactive)', url: 'https://labs.play-with-docker.com', type: 'course' },
        ],
      },
      {
        name: 'CI/CD Pipelines',
        description: 'GitHub Actions, GitLab CI, Jenkins, pipeline design, automated testing & deployment',
        category: 'Automation',
        maxLevel: 5,
        resources: [
          { title: 'GitHub Actions Documentation', url: 'https://docs.github.com/en/actions', type: 'article' },
          { title: 'CircleCI – CI/CD Fundamentals', url: 'https://circleci.com/blog/cicd-fundamentals/', type: 'article' },
        ],
      },
      {
        name: 'Cloud Platforms (AWS/GCP/Azure)',
        description: 'EC2, S3, Lambda, VPC, IAM, managed databases, serverless, cost optimization',
        category: 'Cloud',
        maxLevel: 5,
        resources: [
          { title: 'AWS Free Tier – Hands-on Labs', url: 'https://aws.amazon.com/free/', type: 'course' },
          { title: 'Cloud Guru – AWS Solutions Architect', url: 'https://acloudguru.com', type: 'course' },
        ],
      },
      {
        name: 'Infrastructure as Code',
        description: 'Terraform, Ansible, Pulumi, declarative config, state management',
        category: 'Automation',
        maxLevel: 5,
        resources: [
          { title: 'Terraform Getting Started', url: 'https://developer.hashicorp.com/terraform/tutorials', type: 'article' },
          { title: 'Ansible Documentation', url: 'https://docs.ansible.com', type: 'article' },
        ],
      },
      {
        name: 'Monitoring & Observability',
        description: 'Prometheus, Grafana, ELK stack, alerting, SLOs/SLAs, incident response',
        category: 'Operations',
        maxLevel: 5,
        resources: [
          { title: 'Prometheus Documentation', url: 'https://prometheus.io/docs/introduction/overview/', type: 'article' },
          { title: 'SRE Book (Google)', url: 'https://sre.google/sre-book/table-of-contents/', type: 'article' },
        ],
      },
      {
        name: 'Networking & Security',
        description: 'TCP/IP, DNS, TLS/SSL, firewalls, VPNs, zero-trust, secret management',
        category: 'Security',
        maxLevel: 5,
        resources: [
          { title: 'Networking for DevOps (KodeKloud)', url: 'https://kodekloud.com', type: 'course' },
          { title: 'HashiCorp Vault Tutorials', url: 'https://developer.hashicorp.com/vault/tutorials', type: 'article' },
        ],
      },
    ],
  },
];

export default rolesData;
