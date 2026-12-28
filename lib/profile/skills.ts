// Skill areas in display order. Text is English; lib/profile/content/es.ts translates context and description by skill name.
export type Skill = { name: string; years: number; core: boolean; estimate: boolean; width: number; context: string; description: string };
export type SkillArea = { title: string; skills: Skill[] };
export const skillAreas: SkillArea[] = [
 {
  "title": "Leadership",
  "skills": [
   {
    "name": "Team lead",
    "years": 6.0,
    "core": true,
    "estimate": false,
    "width": 54.55,
    "context": "Mercado Libre · teams of up to 15",
    "description": "Set scope, priorities and delivery timelines across concurrent initiatives."
   },
   {
    "name": "Mentoring",
    "years": 8.0,
    "core": true,
    "estimate": true,
    "width": 72.73,
    "context": "Mercado Libre",
    "description": "Trained front-end teams and supported engineers’ technical growth."
   },
   {
    "name": "Scrum",
    "years": 8.0,
    "core": false,
    "estimate": true,
    "width": 72.73,
    "context": "Project leadership",
    "description": "Sprint planning, delivery and reviews."
   },
   {
    "name": "Kanban",
    "years": 6.0,
    "core": false,
    "estimate": true,
    "width": 54.55,
    "context": "Project leadership",
    "description": "Visualizing work in progress and tracking priorities."
   },
   {
    "name": "Lean Software Development",
    "years": 6.0,
    "core": false,
    "estimate": true,
    "width": 54.55,
    "context": "Project leadership",
    "description": "Reducing delays in the delivery process."
   },
   {
    "name": "Trello",
    "years": 6.0,
    "core": false,
    "estimate": true,
    "width": 54.55,
    "context": "Planning",
    "description": "Organizing tasks and priorities on boards."
   },
   {
    "name": "Jira",
    "years": 6.0,
    "core": false,
    "estimate": true,
    "width": 54.55,
    "context": "Planning",
    "description": "Tracking backlog items and delivery."
   }
  ]
 },
 {
  "title": "Frontend",
  "skills": [
   {
    "name": "React",
    "years": 6.0,
    "core": true,
    "estimate": false,
    "width": 54.55,
    "context": "Mercado Libre",
    "description": "Built Search interfaces and refactored components for performance."
   },
   {
    "name": "Angular",
    "years": 6.0,
    "core": true,
    "estimate": false,
    "width": 54.55,
    "context": "DigitalWare",
    "description": "Designed front-end architecture for the Ophelia suite and led migrations through Angular 2, 4 and 7."
   },
   {
    "name": "AngularJS",
    "years": 2.0,
    "core": false,
    "estimate": false,
    "width": 18.18,
    "context": "Simple, Kidon & DigitalWare",
    "description": "Built payroll features and interactive web experiences, and migrated Delphi applications to the web."
   },
   {
    "name": "Vue.js",
    "years": 2.0,
    "core": false,
    "estimate": true,
    "width": 18.18,
    "context": "Coursework",
    "description": "Component-based UI development and reactive state."
   },
   {
    "name": "NativeScript",
    "years": 4.0,
    "core": false,
    "estimate": true,
    "width": 36.36,
    "context": "Knowledge",
    "description": "Native mobile interfaces with JavaScript."
   }
  ]
 },
 {
  "title": "Languages & Frameworks",
  "skills": [
   {
    "name": "TypeScript",
    "years": 6.0,
    "core": true,
    "estimate": false,
    "width": 54.55,
    "context": "DigitalWare, Mercado Libre & personal projects",
    "description": "Typed front-end and Node.js code, from Angular apps to TalkReady and MyRancho."
   },
   {
    "name": "Node.js",
    "years": 6.0,
    "core": true,
    "estimate": false,
    "width": 54.55,
    "context": "Mercado Libre",
    "description": "Designed the release automation API and its microservices."
   },
   {
    "name": "Java",
    "years": 8.0,
    "core": true,
    "estimate": false,
    "width": 72.73,
    "context": "Simple & Mercado Libre",
    "description": "Payroll features at Simple and backend services at Mercado Libre."
   },
   {
    "name": "Java 21",
    "years": 2.0,
    "core": false,
    "estimate": false,
    "width": 18.18,
    "context": "Current LTS",
    "description": "Backend development with modern Java features."
   },
   {
    "name": "PHP",
    "years": 3.0,
    "core": false,
    "estimate": false,
    "width": 27.27,
    "context": "Opentic & Simple",
    "description": "Full-stack web development."
   },
   {
    "name": "C#",
    "years": 2.0,
    "core": false,
    "estimate": false,
    "width": 18.18,
    "context": "DigitalWare",
    "description": "Backend integration for Ophelia Chat and parts of the BPM backend."
   },
   {
    "name": "Python",
    "years": 4.0,
    "core": false,
    "estimate": false,
    "width": 36.36,
    "context": "Opentic & DealScan",
    "description": "Django web applications and a personal price comparison project."
   },
   {
    "name": "Express",
    "years": 6.0,
    "core": false,
    "estimate": true,
    "width": 54.55,
    "context": "Knowledge",
    "description": "HTTP routing and middleware for Node.js APIs."
   },
   {
    "name": "Spring",
    "years": 6.0,
    "core": true,
    "estimate": true,
    "width": 54.55,
    "context": "Java backend",
    "description": "REST services with Spring Boot and Java, including the two backends of Northgate Cover."
   },
   {
    "name": "Nest.js",
    "years": 2.0,
    "core": false,
    "estimate": true,
    "width": 18.18,
    "context": "Knowledge",
    "description": "Modular Node.js services and dependency injection."
   },
   {
    "name": "Next.js",
    "years": 2.0,
    "core": false,
    "estimate": true,
    "width": 18.18,
    "context": "TalkReady · in development",
    "description": "Web interface for AI-powered language practice."
   }
  ]
 },
 {
  "title": "DevOps & Automation",
  "skills": [
   {
    "name": "Git",
    "years": 11.0,
    "core": false,
    "estimate": true,
    "width": 100.0,
    "context": "Engineering practice",
    "description": "Source control, branches and collaborative development."
   },
   {
    "name": "Docker",
    "years": 4.0,
    "core": false,
    "estimate": false,
    "width": 36.36,
    "context": "Almundo",
    "description": "Containerized applications for continuous deployment."
   },
   {
    "name": "GitLab CI",
    "years": 4.0,
    "core": false,
    "estimate": false,
    "width": 36.36,
    "context": "Almundo",
    "description": "Built automated deployment pipelines."
   },
   {
    "name": "Jenkins",
    "years": 4.0,
    "core": false,
    "estimate": true,
    "width": 36.36,
    "context": "Knowledge",
    "description": "Automated builds and CI pipelines."
   },
   {
    "name": "GitHub Actions",
    "years": 4.0,
    "core": false,
    "estimate": true,
    "width": 36.36,
    "context": "DealScan · personal project",
    "description": "Scheduled price checks and alerts."
   },
   {
    "name": "n8n",
    "years": 2.0,
    "core": false,
    "estimate": false,
    "width": 18.18,
    "context": "Automation",
    "description": "Workflow automation for development tasks."
   },
   {
    "name": "MCP (Model Context Protocol)",
    "years": 2.0,
    "core": false,
    "estimate": false,
    "width": 18.18,
    "context": "Automation",
    "description": "Connecting AI tools to development workflows."
   }
  ]
 },
 {
  "title": "AI & Productivity",
  "skills": [
   {
    "name": "Claude",
    "years": 2.0,
    "core": false,
    "estimate": false,
    "width": 18.18,
    "context": "AI-assisted development",
    "description": "Accelerating application development and internal automation."
   },
   {
    "name": "Cursor",
    "years": 2.0,
    "core": false,
    "estimate": false,
    "width": 18.18,
    "context": "AI-assisted development",
    "description": "Coding and refactoring with AI assistance."
   },
   {
    "name": "Windsurf",
    "years": 2.0,
    "core": false,
    "estimate": false,
    "width": 18.18,
    "context": "AI-assisted development",
    "description": "AI pair programming and multi-file edits in the editor."
   },
   {
    "name": "Codex",
    "years": 2.0,
    "core": false,
    "estimate": false,
    "width": 18.18,
    "context": "AI coding agents",
    "description": "Delegating coding and review tasks to an AI agent."
   },
   {
    "name": "LLMs",
    "years": 1.0,
    "core": false,
    "estimate": true,
    "width": 9.09,
    "context": "GPT · Claude · Gemini · DeepSeek",
    "description": "Integrating language models into applications and choosing the right one for each task."
   },
   {
    "name": "LangChain",
    "years": 1.0,
    "core": false,
    "estimate": true,
    "width": 9.09,
    "context": "LLM frameworks",
    "description": "LLM pipelines with prompts, tools and retrieval."
   },
   {
    "name": "LangGraph",
    "years": 1.0,
    "core": false,
    "estimate": true,
    "width": 9.09,
    "context": "AI agents",
    "description": "Stateful, multi-step agents modeled as graphs."
   },
   {
    "name": "Pinecone",
    "years": 1.0,
    "core": false,
    "estimate": true,
    "width": 9.09,
    "context": "Vector databases",
    "description": "Managed vector search for retrieval-augmented generation (RAG)."
   },
   {
    "name": "Qdrant",
    "years": 1.0,
    "core": false,
    "estimate": true,
    "width": 9.09,
    "context": "Vector databases",
    "description": "Vector database for semantic search and RAG."
   }
  ]
 },
 {
  "title": "Mobile",
  "skills": [
   {
    "name": "React Native",
    "years": 4.0,
    "core": false,
    "estimate": false,
    "width": 36.36,
    "context": "Almundo & MyRancho",
    "description": "Built mobile apps at Almundo. Now developing a ranch dashboard."
   },
   {
    "name": "Android",
    "years": 4.0,
    "core": false,
    "estimate": true,
    "width": 36.36,
    "context": "Coursework",
    "description": "Android application development."
   },
   {
    "name": "Ionic",
    "years": 2.0,
    "core": false,
    "estimate": true,
    "width": 18.18,
    "context": "Knowledge",
    "description": "Cross-platform mobile development with web technologies."
   }
  ]
 },
 {
  "title": "Databases",
  "skills": [
   {
    "name": "MySQL",
    "years": 7.0,
    "core": false,
    "estimate": false,
    "width": 63.64,
    "context": "Simple & Opentic",
    "description": "Administered relational databases for web applications."
   },
   {
    "name": "PostgreSQL",
    "years": 7.0,
    "core": false,
    "estimate": false,
    "width": 63.64,
    "context": "Simple & Opentic",
    "description": "Managed application data and relational databases."
   },
   {
    "name": "Oracle",
    "years": 6.0,
    "core": false,
    "estimate": false,
    "width": 54.55,
    "context": "Simple",
    "description": "Database administration and data management."
   },
   {
    "name": "SQLite",
    "years": 6.0,
    "core": false,
    "estimate": false,
    "width": 54.55,
    "context": "Simple",
    "description": "Managed lightweight relational databases."
   },
   {
    "name": "H2",
    "years": 6.0,
    "core": false,
    "estimate": false,
    "width": 54.55,
    "context": "Simple",
    "description": "Database management in a Java environment."
   },
   {
    "name": "MongoDB",
    "years": 6.0,
    "core": false,
    "estimate": false,
    "width": 54.55,
    "context": "DigitalWare",
    "description": "Integrated storage for real-time messaging in Ophelia Chat."
   },
   {
    "name": "MariaDB",
    "years": 6.0,
    "core": false,
    "estimate": true,
    "width": 54.55,
    "context": "Relational databases",
    "description": "MySQL-compatible relational databases for web applications."
   },
   {
    "name": "Redis",
    "years": 6.0,
    "core": false,
    "estimate": true,
    "width": 54.55,
    "context": "Caching & sessions",
    "description": "In-memory caching and session storage to speed up applications."
   }
  ]
 }
];
