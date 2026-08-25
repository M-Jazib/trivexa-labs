export const projects = [
  {
    id: "ai-customer-support",
    title: "AI Customer Support Agent",
    category: "AI & Automation",
    categories: ["AI & Automation", "n8n"],
    description: "An AI-powered customer support automation system that classifies customer queries, retrieves relevant information and routes issues to the appropriate workflow.",
    overview: "This project demonstrates how AI can transform customer support operations by automating query classification, information retrieval, and intelligent routing. Built using n8n workflow automation combined with OpenAI's language models.",
    problem: "Businesses spend significant resources on repetitive customer support tasks. Manual query classification and routing leads to delayed responses and inconsistent customer experiences.",
    solution: "An intelligent automation system that uses AI to understand customer queries, classify them by intent, retrieve relevant information from knowledge bases, and route complex issues to the right support channels.",
    features: [
      "AI-powered query classification and intent detection",
      "Automated information retrieval from Google Sheets",
      "Smart routing to appropriate support workflows",
      "Webhook integration for real-time processing",
      "Fallback to human support for complex queries",
      "Analytics dashboard for support metrics"
    ],
    technologies: ["n8n", "OpenAI", "Google Sheets", "Webhooks", "APIs"],
    image: "/images/projects/customer-support.png",
    screenshots: [],
    architecture: {
      type: "n8n-workflow",
      steps: [
        { label: "Customer", icon: "user" },
        { label: "Google Form / Email", icon: "form" },
        { label: "n8n Trigger", icon: "zap" },
        { label: "AI Classification", icon: "brain" },
        { label: "FAQ / Order Status / Support Ticket", icon: "route" },
        { label: "Automated Response", icon: "send" }
      ]
    },
    github: "https://github.com/trivexalabs/ai-customer-support",
    demo: "#",
    featured: true
  },
  {
    id: "smartmerge-ai",
    title: "SmartMerge AI",
    category: "AI & Automation",
    categories: ["AI & Automation", "Web Development"],
    description: "An AI-powered developer tool designed to assist with Git merge conflict resolution.",
    overview: "SmartMerge AI is a developer productivity tool that leverages artificial intelligence to analyze, understand, and resolve Git merge conflicts. It provides intelligent suggestions and automated resolution for common conflict patterns.",
    problem: "Merge conflicts are time-consuming and error-prone. Developers often spend hours resolving conflicts, especially in large teams with frequent integration points.",
    solution: "An AI-powered tool that analyzes conflict context, understands code semantics, and suggests optimal resolutions. It learns from team patterns and provides confidence scores for each suggestion.",
    features: [
      "AI-powered conflict analysis and resolution suggestions",
      "Context-aware code understanding",
      "Integration with VS Code extension",
      "Team pattern learning",
      "Confidence scoring for suggestions",
      "Batch conflict resolution for large merges"
    ],
    technologies: ["VS Code", "TypeScript", "Git", "AI", "Node.js"],
    image: "/images/projects/smartmerge.png",
    screenshots: [],
    architecture: {
      type: "standard",
      steps: [
        { label: "Git Conflict Detected", icon: "git" },
        { label: "AI Analysis", icon: "brain" },
        { label: "Context Understanding", icon: "code" },
        { label: "Resolution Suggestions", icon: "lightbulb" },
        { label: "Developer Review", icon: "user" },
        { label: "Auto/Manual Resolution", icon: "check" }
      ]
    },
    github: "https://github.com/trivexalabs/smartmerge-ai",
    demo: "#",
    featured: true
  },
  {
    id: "api-testing-automation",
    title: "API Testing Automation",
    category: "Software Testing",
    categories: ["Software Testing", "API"],
    description: "An API testing project designed to validate endpoints, responses, error handling and common failure scenarios.",
    overview: "A comprehensive API testing framework that automates the validation of REST API endpoints. It covers functional testing, error handling, performance benchmarks, and security validation.",
    problem: "Manual API testing is repetitive and often misses edge cases. Without automated testing, APIs can break silently, causing downstream failures in production systems.",
    solution: "A structured testing approach using Postman collections and custom scripts to validate API behavior across all scenarios including success cases, error cases, edge cases, and security checks.",
    features: [
      "Comprehensive endpoint validation",
      "Automated response structure verification",
      "Error handling and status code testing",
      "Authentication and authorization testing",
      "Performance and load testing",
      "CI/CD integration for automated test runs"
    ],
    technologies: ["Postman", "REST API", "JavaScript", "Newman", "CI/CD"],
    image: "/images/projects/api-testing.png",
    screenshots: [],
    architecture: {
      type: "standard",
      steps: [
        { label: "API Endpoints", icon: "server" },
        { label: "Test Collection", icon: "file" },
        { label: "Automated Tests", icon: "play" },
        { label: "Validation Engine", icon: "check" },
        { label: "Report Generation", icon: "bar-chart" },
        { label: "CI/CD Pipeline", icon: "git" }
      ]
    },
    github: "https://github.com/trivexalabs/api-testing-automation",
    demo: "#",
    featured: true
  },
  {
    id: "django-rest-api",
    title: "Django REST API",
    category: "Backend",
    categories: ["Backend", "Django", "API"],
    description: "A backend API demonstrating authentication, database operations, REST endpoints and structured backend architecture.",
    overview: "A production-ready Django REST API showcasing best practices in backend development. Features include JWT authentication, CRUD operations, database relationships, and comprehensive API documentation.",
    problem: "Many backend APIs lack proper structure, authentication, and documentation. This leads to security vulnerabilities and integration difficulties for frontend developers.",
    solution: "A well-architected Django REST API with JWT authentication, role-based access control, comprehensive CRUD endpoints, automated testing, and interactive API documentation via Swagger.",
    features: [
      "JWT-based authentication system",
      "Role-based access control",
      "Comprehensive CRUD operations",
      "Database relationship handling",
      "Automated API testing suite",
      "Interactive Swagger documentation",
      "Rate limiting and throttling"
    ],
    technologies: ["Python", "Django", "Django REST Framework", "PostgreSQL", "JWT", "Swagger"],
    image: "/images/projects/django-api.png",
    screenshots: [],
    architecture: {
      type: "django",
      steps: [
        { label: "Frontend / Client", icon: "monitor" },
        { label: "REST API", icon: "api" },
        { label: "Django / DRF", icon: "server" },
        { label: "PostgreSQL", icon: "database" }
      ]
    },
    github: "https://github.com/trivexalabs/django-rest-api",
    demo: "#",
    featured: true
  },
  {
    id: "n8n-workflow-automation",
    title: "n8n Workflow Automation Suite",
    category: "n8n",
    categories: ["n8n", "AI & Automation"],
    description: "A collection of n8n automation workflows for business process automation including data sync, notifications, and AI integrations.",
    overview: "A comprehensive suite of n8n workflows designed to automate common business processes. Includes data synchronization between platforms, automated notifications, AI-powered content processing, and webhook integrations.",
    problem: "Businesses waste hours on repetitive data entry, manual notifications, and cross-platform synchronization. These tasks are error-prone and prevent teams from focusing on high-value work.",
    solution: "A modular collection of n8n workflows that automate data sync, trigger notifications based on events, process content with AI, and integrate multiple SaaS platforms seamlessly.",
    features: [
      "Cross-platform data synchronization",
      "Event-driven notification system",
      "AI-powered content processing",
      "Webhook-based integrations",
      "Error handling and retry logic",
      "Workflow monitoring and logging"
    ],
    technologies: ["n8n", "Webhooks", "APIs", "OpenAI", "Google Sheets", "Slack"],
    image: "/images/projects/n8n-workflows.png",
    screenshots: [],
    architecture: {
      type: "n8n-workflow",
      steps: [
        { label: "Trigger Event", icon: "zap" },
        { label: "n8n Workflow", icon: "workflow" },
        { label: "Data Processing", icon: "database" },
        { label: "AI Enhancement", icon: "brain" },
        { label: "Platform Sync", icon: "sync" },
        { label: "Notification", icon: "bell" }
      ]
    },
    github: "https://github.com/trivexalabs/n8n-workflows",
    demo: "#",
    featured: false
  },
  {
    id: "portfolio-dashboard",
    title: "Analytics Dashboard",
    category: "Web Development",
    categories: ["Web Development", "Backend"],
    description: "A modern analytics dashboard built with React and Django for visualizing business metrics and performance data.",
    overview: "A responsive analytics dashboard that connects to backend APIs to visualize key business metrics. Features real-time data updates, interactive charts, and customizable widget layouts.",
    problem: "Businesses struggle to visualize and understand their data. Static reports are outdated quickly and don't provide the interactivity needed for data-driven decisions.",
    solution: "A modern React-based dashboard with interactive visualizations, real-time data updates via WebSockets, and a customizable layout that adapts to different business needs.",
    features: [
      "Interactive data visualizations",
      "Real-time data updates",
      "Customizable widget layout",
      "Export and share reports",
      "Role-based dashboard views",
      "Mobile-responsive design"
    ],
    technologies: ["React", "Django REST Framework", "Chart.js", "WebSockets", "Tailwind CSS"],
    image: "/images/projects/dashboard.png",
    screenshots: [],
    architecture: {
      type: "django",
      steps: [
        { label: "React Dashboard", icon: "monitor" },
        { label: "WebSocket / REST", icon: "wifi" },
        { label: "Django Backend", icon: "server" },
        { label: "Database", icon: "database" }
      ]
    },
    github: "https://github.com/trivexalabs/analytics-dashboard",
    demo: "#",
    featured: false
  }
];

export const projectCategories = [
  "All",
  "AI & Automation",
  "n8n",
  "Web Development",
  "Backend",
  "Django",
  "API",
  "Software Testing"
];

export default projects;
