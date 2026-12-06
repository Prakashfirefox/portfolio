// Everything on the site that comes from the resume lives here.
// Edit this file to update content; the components only render it.

export const profile = {
  name: "Prakash Selvam",
  firstName: "Prakash",
  degree: "MCA",
  role: "Senior Fullstack Engineer",
  headline: "Node.js · TypeScript · Microservices · AI Integrations",
  location: "Chennai, India",
  postalLocation: "Chennai-600129",
  email: "sv.prakash1006@gmail.com",
  phone: "+91 9444487499",
  // Leave empty to hide the icon.
  github: "",
  linkedin: "",
  yearsOfExperience: "8+",
  summary:
    "With 8+ years of experience, adept in developing RESTful APIs, implementing MERN stack solutions, and managing MySQL and MongoDB databases. Skilled in JWT authentication, CI/CD pipeline deployment, and leading developer teams. Proficient in event-driven microservices and providing technical support, ensuring smooth operations.",
  seoDescription:
    "Prakash Selvam, Senior Fullstack Engineer in Chennai with 8+ years building Node.js, TypeScript and NestJS microservices, event-driven systems with RabbitMQ and Kafka, and AI document processing platforms.",
};

export const skillGroups: Record<string, string[]> = {
  Primary: ["Node.js", "TypeScript", "JavaScript", "React.js", "NestJS", "Express.js", "Next.js"],
  Secondary: ["Java", "Spring Boot", "Python"],
  Databases: ["MySQL", "PostgreSQL", "MongoDB", "Redis"],
  "Messaging & Architecture": [
    "RabbitMQ",
    "BullMQ",
    "Kafka",
    "REST APIs",
    "Microservices",
    "Event-Driven Architecture",
    "Asynchronous Processing",
  ],
  "Cloud & DevOps": ["AWS", "Docker", "Kubernetes", "CI/CD", "GitHub Actions"],
  "Security & Auth": ["JWT", "RBAC", "OAuth 2.0", "Keycloak", "API Rate Limiting"],
  "AI & Process": ["LLM Integration", "MCP Concepts", "SDLC"],
};

export interface Job {
  company: string;
  title: string;
  location: string;
  start: string; // YYYY-MM
  end: string | null; // null = present
  projects?: { name: string; description: string }[];
  responsibilities: string[];
}

export const experience: Job[] = [
  {
    company: "Evvo Technology Solutions",
    title: "Software Engineer",
    location: "Chennai, IN",
    start: "2025-09",
    end: null,
    projects: [
      {
        name: "Ind AS Compliance Intelligence Platform",
        description:
          "Financial compliance platform for checking company filings against Ind AS, CARO 2020 and Schedule III.",
      },
      {
        name: "Accel-Scribe",
        description: "AI-based medical documentation and coding workflow platform.",
      },
      {
        name: "Clear Align AI",
        description:
          "Compliance platform for document and evidence preparation and validation for organizations preparing for standards and certifications.",
      },
      {
        name: "SCDF Wearable Management System",
        description:
          "Wearable and health tracking system for Singapore Civil Defence Force firefighters during training.",
      },
      {
        name: "Expense Management (YRG, DISA)",
        description: "Internal application for expense and wallet claim management.",
      },
    ],
    responsibilities: [
      "Developed REST APIs using NestJS, Express.js and Spring Boot, implementing request validation, error handling, business logic and secure API access using JWT and role-based authorization.",
      "Designed and implemented microservices and event-driven architecture using RabbitMQ and asynchronous processing for document extraction, AI processing and backend service communication.",
      "Built AI-powered document processing workflows covering file upload, OCR extraction, data extraction, AI analysis and compliance validation, including integration with self-hosted/on-premise LLM services.",
      "Integrated OCR, AI and third-party services with backend applications to extract, process and validate information from scanned financial documents.",
      "Worked with PostgreSQL, MongoDB and Prisma for application, financial and AI-processing data, including database design, schema changes, migrations and API/database performance optimisation.",
      "Implemented document and file storage using MinIO, AWS S3 and Azure Blob Storage, including presigned URLs, large-file and chunk upload requirements.",
      "Integrated Google Drive, OneDrive and Microsoft SharePoint for importing documents and evidence into enterprise applications.",
      "Developed React.js frontend screens including dashboards, document uploads, data tables and processing-status updates, integrating them with backend REST APIs using Axios.",
      "Used Swagger/OpenAPI and Jest for API documentation and backend unit testing, and worked on VAPT fixes and API security improvements.",
      "Used Docker across cloud and on-premise environments and collaborated with frontend, AI and development teams on API integration, debugging, performance improvements and feature delivery.",
    ],
  },
  {
    company: "Realtekh Software Service Pvt. Ltd.",
    title: "Software Engineer",
    location: "Chennai, IN",
    start: "2020-10",
    end: "2025-09",
    projects: [
      {
        name: "ZinNext and ZinInterview",
        description: "AI-based applicant tracking and interview management platform.",
      },
      {
        name: "Elewayte",
        description:
          "E-learning platform for student enrolment, course management, bootcamps, notifications and online payments.",
      },
      {
        name: "Zinzo",
        description:
          "Grocery shopping application with product, catalogue, order and payment modules.",
      },
      {
        name: "CRM, HRMS & Hospital Management",
        description:
          "Admin and business modules built and maintained with PHP Laravel, MySQL and REST APIs.",
      },
    ],
    responsibilities: [
      "Developed REST APIs using Node.js, Express.js and PHP Laravel, implementing API validation, error handling, authentication and business logic across different application modules.",
      "Developed and maintained Node.js/Express.js microservices for authentication, candidate management, client management and notifications, including service-level database requirements and inter-service communication.",
      "Implemented Keycloak with OpenID Connect for SSO and JWT-based authentication/validation across microservices.",
      "Developed a notification service integrating Firebase push notifications, email, WhatsApp Business API and SendGrid, with cron jobs and scheduled background tasks for notifications, campaigns and reminders.",
      "Integrated Razorpay for online payments and worked on payment, transaction and order-related workflows.",
      "Designed and maintained MySQL and MongoDB databases, including tables, schemas, relationships, migrations and data changes, and optimised database queries and API performance.",
      "Worked with AWS ECS, ECR, S3, IAM and Secrets Manager for container deployment, application access, file storage and secure configuration, using Docker for development and deployment.",
      "Created GitHub Actions CI/CD pipelines for building Docker images and deploying applications to AWS ECS, and integrated OpenTelemetry for tracing API requests and identifying performance issues across microservices.",
      "Developed React.js and Angular frontend modules including admin panels, dashboards, searchable tables, pagination and management features for products, orders, users and courses, integrating them with backend APIs.",
      "Handled module-level ownership, code reviews, legacy application migration to the MERN/Node.js stack, bug fixing and production issues while coordinating with frontend, QA and development teams.",
    ],
  },
  {
    company: "Amazon",
    title: "Support Associate",
    location: "Chennai, IN",
    start: "2018-08",
    end: "2020-09",
    responsibilities: [
      "Provided technical support to delivery teams to help with smooth order fulfilment operations.",
      "Supported Amazon delivery hub operations by guiding users on Eagle Eye and Geo Locator applications.",
      "Resolved real-time operational issues and assisted users who were using the applications for the first time.",
      "Used ServiceNow to create, update and track support tickets and maintained issue status until resolution.",
      "Worked with relevant teams through ServiceNow tickets to follow up on operational issues and provide timely updates.",
    ],
  },
];

export interface Project {
  name: string;
  company: string;
  category: string;
  description: string;
  stack: string[];
}

export const projects: Project[] = [
  {
    name: "Ind AS Compliance Intelligence Platform",
    company: "Evvo Technology Solutions",
    category: "FinTech · Compliance",
    description:
      "Checks company filings against Ind AS, CARO 2020 and Schedule III. Scanned financial documents go through OCR, data extraction and AI analysis before compliance validation.",
    stack: ["NestJS", "TypeScript", "PostgreSQL", "MongoDB", "Prisma", "RabbitMQ", "MinIO", "React", "Docker"],
  },
  {
    name: "Accel-Scribe",
    company: "Evvo Technology Solutions",
    category: "HealthTech · AI",
    description:
      "AI-based medical documentation and coding workflow platform, with LLM processing through the Mistral and Gemini APIs and file storage on Azure Blob.",
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Prisma", "React", "Azure Blob", "Mistral API", "Gemini API"],
  },
  {
    name: "Clear Align AI",
    company: "Evvo Technology Solutions",
    category: "Compliance · AI",
    description:
      "Document and evidence preparation and validation for organizations preparing for standards and certifications. Imports evidence from Google Drive, OneDrive and SharePoint.",
    stack: ["Express.js", "TypeScript", "React", "PostgreSQL", "Prisma", "S3", "OAuth 2.0"],
  },
  {
    name: "SCDF Wearable Management System",
    company: "Evvo Technology Solutions",
    category: "IoT · Health",
    description:
      "Wearable and health tracking for Singapore Civil Defence Force firefighters during training. Backend APIs, dashboard integration, Azure/AWS storage and application performance.",
    stack: ["Node.js", "REST APIs", "Azure", "AWS", "Dashboards"],
  },
  {
    name: "ZinNext and ZinInterview",
    company: "Realtekh Software Service",
    category: "HR Tech · AI",
    description:
      "AI-based applicant tracking and interview management platform built as Node.js microservices with Keycloak SSO and deployed to AWS ECS through GitHub Actions.",
    stack: ["Node.js", "Express.js", "TypeScript", "React", "Keycloak", "OpenID Connect", "MySQL", "MongoDB", "AWS ECS/ECR", "Docker", "GitHub Actions"],
  },
  {
    name: "Elewayte",
    company: "Realtekh Software Service",
    category: "EdTech",
    description:
      "E-learning platform for student enrolment, course management, bootcamps, notifications and online payments.",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Razorpay", "WhatsApp Business API", "SendGrid", "AWS"],
  },
  {
    name: "Zinzo",
    company: "Realtekh Software Service",
    category: "E-commerce",
    description:
      "Grocery shopping application with product, catalogue, order and payment modules.",
    stack: ["PHP Laravel", "Angular", "MySQL", "Razorpay", "Docker", "AWS"],
  },
  {
    name: "Expense Management (YRG, DISA)",
    company: "Evvo Technology Solutions",
    category: "Enterprise",
    description: "Internal application for expense and wallet claim management.",
    stack: ["Java", "Spring Boot"],
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatMonth(ym: string | null): string {
  if (!ym) return "Present";
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}
