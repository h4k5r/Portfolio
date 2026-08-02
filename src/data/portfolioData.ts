export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  description: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  organization: string;
  period: string;
  description: string;
  highlights: string[];
  technologies: string[];
  tag: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
  details: string[];
}

export interface PortfolioData {
  personal: {
    name: string;
    fullName: string;
    title: string;
    organization: string;
    location: string;
    phone: string;
    email: string;
    linkedin: string;
    resumeUrl: string;
    summary: string;
    stats: {
      label: string;
      value: string;
      highlight?: boolean;
    }[];
  };
  skills: SkillCategory[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Hariharan Sriram",
    fullName: "Hariharan Kurathallvar Sriram",
    title: "Software Engineer",
    organization: "UKRI STFC (ISIS)",
    location: "United Kingdom",
    phone: "",
    email: "hariharansriram17@gmail.com",
    linkedin: "https://linkedin.com/in/hariharan-kurathallvar-sriram",
    resumeUrl: "",
    summary:
      "Versatile and high-impact Software Engineer at UKRI STFC (ISIS), specializing in full-stack web development, legacy system modernization, and platform/DevOps engineering. Proven track record of taking complex systems from initial architecture to production, including legacy microservice refactoring under tight deadlines, Next.js frontend delivery, and baremetal Kubernetes developer platform deployment. Skilled across Java (Spring Boot), Node.js, Next.js/TypeScript, SQL, Kubernetes, and GitOps automation.",
    stats: [
      { value: "100% On-Prem", label: "Production Baremetal K8s", highlight: false },
      { value: "3-Zone HA", label: "Multi-Hypervisor Failover", highlight: true },
      { value: "eBPF / GitOps", label: "Cilium Mesh · ArgoCD · LGTM", highlight: true },
    ],
  },
  skills: [
    {
      category: "Languages",
      skills: [
        "TypeScript",
        "JavaScript",
        "Java (8, 17)",
        "SQL",
        "Bash/Shell",
        "HTML5",
        "CSS3",
      ],
    },
    {
      category: "Frontend",
      skills: [
        "Next.js (App/Pages)",
        "React",
        "Chakra UI",
        "SWR",
        "OpenAPI Client Gen",
        "Cypress",
      ],
    },
    {
      category: "Backend & APIs",
      skills: [
        "Node.js",
        "Express.js",
        "Spring Boot",
        "RESTful APIs",
        "SOAP APIs",
        "Zod",
        "Swagger/OpenAPI",
        "Maven",
      ],
    },
    {
      category: "DevOps & Cloud",
      skills: [
        "Kubernetes (Kubeadm)",
        "Cluster API",
        "Docker",
        "Cilium Mesh",
        "Longhorn Storage",
        "ArgoCD",
        "Terraform",
        "Ansible",
      ],
    },
    {
      category: "Observability & Tools",
      skills: [
        "LGTM Stack (Loki, Grafana, Tempo, Mimir)",
        "OpenTelemetry",
        "REST Assured",
        "Jenkins",
        "ARC (GitHub Runners)",
        "HashiCorp Vault",
      ],
    },
    {
      category: "Architecture",
      skills: [
        "Microservices",
        "Microfrontends",
        "Layered-Module Architecture",
        "Database DDL Normalization",
        "Subdomain Routing",
      ],
    },
  ],
  experience: [
    {
      id: "ukri-mid",
      role: "Software Engineer",
      company: "UKRI STFC (ISIS Neutron and Muon Source)",
      location: "United Kingdom",
      period: "Sept 2024 – Present",
      type: "Full-time",
      description: [
        "Designed and deployed a production single-zone baremetal Kubernetes cluster using Kubeadm and Longhorn on IT-provisioned VMs.",
        "Implemented ArgoCD for GitOps continuous delivery, the LGTM stack (Loki, Grafana, Tempo, Mimir) for observability, Jenkins, and Actions Runner Controller (ARC) for self-hosted GitHub Actions runners.",
        "Led workshops and authored operational documentation to train engineering team members on baremetal Kubernetes infrastructure.",
        "Architected an experimental 3-zone failover cluster across OpenStack, Proxmox, and Hyper-V using Terraform, Ansible, Kubeadm, Cilium Cluster Mesh, and HAProxy.",
        "Refactored a chaotic single-file Node.js legacy MS Access tool backend into a modular Layered-Module Architecture under a hard 3-month shutdown deadline.",
        "Designed normalized SQL tables with proper DDL relationships, Zod request validation, Swagger JS-Doc API specs, and DTO transformers.",
        "Overhauled the React frontend into modular resource pages, replacing hardcoded API strings with auto-generated SDK clients via OpenAPI Client Generator, client-side validation, and SWR caching.",
        "Led the frontend rewrite for the core Visits booking application using Next.js, TypeScript, and Chakra UI with custom subdomain routing middleware.",
        "Created a custom database seeding module to enable reliable E2E integration testing with Cypress. Authored environment configurations, CI/CD pipelines, and Kubernetes deployment manifests for successful Alpha release.",
      ],
      technologies: [
        "Baremetal K8s",
        "ArgoCD",
        "LGTM Stack",
        "Next.js",
        "TypeScript",
        "Node.js",
        "Zod",
        "Cilium Mesh",
      ],
    },
    {
      id: "ukri-grad",
      role: "Graduate Software Engineer",
      company: "UKRI STFC (ISIS Neutron and Muon Source)",
      location: "United Kingdom",
      period: "Sept 2022 – Sept 2024",
      type: "Full-time",
      description: [
        "Developed a modern Java 17 REST API in parallel with a legacy Java SOAP API, extracting shared domain models into a separate Maven library.",
        "Authored comprehensive REST API integration tests using REST Assured and Bash automation scripts for VM provisioning and Cluster API setup.",
        "Upgraded legacy Visits backend from Java 8 to Java 17, improving runtime performance and developer tooling.",
        "Built a Spring Boot starter microservice during onboarding to broadcast system-wide alerts across microfrontends, containerized with Docker and deployed to Kubernetes.",
        "Initiated modern frontend replacement of a legacy user details management application using Next.js with secure middleware key handling.",
      ],
      technologies: [
        "Java 17",
        "Spring Boot",
        "REST/SOAP",
        "Maven",
        "Docker",
        "Kubernetes",
        "Next.js",
      ],
    },
    {
      id: "mishmash",
      role: "Software Engineer",
      company: "mishmash.io (STFC External Industrial Placement)",
      location: "United Kingdom",
      period: "Jul 2024 – Sept 2024",
      type: "Placement",
      description: [
        "Selected for a 2-month external industrial placement at mishmash.io, an initiative led by STFC to support early-stage startups with technical engineering expertise.",
        "Researched, built, and demonstrated a Proof of Concept integrating mishmash.io’s custom OpenTelemetry collector for microservice trace and metric collection.",
        "Demonstrated end-to-end telemetry export and observability pipeline integration.",
      ],
      technologies: [
        "OpenTelemetry",
        "Microservices",
        "Telemetry Pipelines",
        "Observability",
      ],
    },
  ],
  projects: [
    {
      id: "ha-cluster-spike",
      title: "High-Availability 3-Zone Failover Cluster",
      subtitle: "Experimental Multi-Hypervisor Architecture Spike",
      organization: "UKRI STFC (ISIS)",
      period: "2024",
      description:
        "Architected an experimental 3-zone failover cluster spanning OpenStack, Proxmox, and Hyper-V to test resiliency patterns.",
      highlights: [
        "Automated infrastructure provisioning using Terraform & Ansible",
        "Cross-node networking and load balancing with Cilium Cluster Mesh & HAProxy",
        "Evaluated stateful replication (RabbitMQ, KeyDB) and HashiCorp Vault integration",
      ],
      technologies: [
        "Terraform",
        "Ansible",
        "OpenStack",
        "Proxmox",
        "Cilium Mesh",
        "HAProxy",
      ],
      tag: "Distributed Systems",
    },
    {
      id: "baremetal-k8s",
      title: "Baremetal Kubernetes & GitOps Platform",
      subtitle: "Production On-Premises Developer Infrastructure",
      organization: "UKRI STFC (ISIS)",
      period: "Sept 2024 – Present",
      description:
        "Engineered and deployed a production single-zone baremetal Kubernetes cluster on IT-provisioned VMs using Kubeadm and Longhorn distributed block storage.",
      highlights: [
        "GitOps continuous delivery architecture powered by ArgoCD",
        "Full LGTM stack (Loki, Grafana, Tempo, Mimir) observability pipeline",
        "Self-hosted GitHub Actions runners managed by ARC & Jenkins integration",
      ],
      technologies: [
        "Kubernetes",
        "Kubeadm",
        "Longhorn",
        "ArgoCD",
        "Grafana LGTM",
        "ARC",
      ],
      tag: "Platform / DevOps",
    },
    {
      id: "legacy-app-rescue",
      title: "Legacy Application Rescue & Backend Overhaul",
      subtitle: "Node.js Modular Rewrite Under 3-Month Deadline",
      organization: "UKRI STFC (ISIS)",
      period: "2024",
      description:
        "Brought in by management to replace a legacy MS Access tool facing a hard 3-month shutdown deadline. Refactored a chaotic single-file Node.js backend into a modular, production-grade architecture.",
      highlights: [
        "Refactored monolithic app.ts into Layered-Module Architecture (Model, Service, Controller, Router, DTO per resource)",
        "Designed normalized SQL tables with proper DDL relationships and DTO transformer functions to prevent data leakage",
        "Integrated Zod request validation, Swagger JS-Doc API specs, pagination, and authentication middleware",
        "Overhauled React frontend with auto-generated SDK clients via OpenAPI Client Generator and SWR caching",
      ],
      technologies: [
        "Node.js",
        "TypeScript",
        "SQL",
        "Zod",
        "Swagger/OpenAPI",
        "React",
        "SWR",
      ],
      tag: "Full-Stack App",
    },
    {
      id: "visits-modernization",
      title: "Visits System Modernization Lead",
      subtitle: "Next.js Frontend Rewrite for Core Facility Booking",
      organization: "UKRI STFC (ISIS)",
      period: "2023 – Present",
      description:
        "Led the Next.js frontend rewrite for the core Visits booking application used across the facility, supporting dual Front-Office and User views via custom subdomain routing middleware.",
      highlights: [
        "Next.js App Router frontend with custom middleware for subdomain routing (dual Front-Office & User views)",
        "Auto-generated SDK clients via OpenAPI Client Generator with SWR caching",
        "Custom database seeding module enabling reliable Cypress E2E integration testing",
        "CI/CD pipelines and Kubernetes deployment manifests for successful Alpha release",
      ],
      technologies: [
        "Next.js",
        "TypeScript",
        "Chakra UI",
        "OpenAPI",
        "Cypress",
        "Kubernetes",
      ],
      tag: "Full-Stack App",
    },

    {
      id: "otel-collector",
      title: "OpenTelemetry Microservice Collector PoC",
      subtitle: "End-to-End Telemetry Export & Observability",
      organization: "mishmash.io",
      period: "Jul 2024 – Sept 2024",
      description:
        "Researched, built, and demonstrated a Proof of Concept integrating custom OpenTelemetry collectors across distributed startup microservices.",
      highlights: [
        "End-to-end trace and metric collection pipeline",
        "Integrated custom OTel exporters with backend observability dashboards",
      ],
      technologies: ["OpenTelemetry", "Microservices", "Metrics & Traces"],
      tag: "Observability",
    },
  ],
  education: [
    {
      institution: "University of Strathclyde",
      degree: "MSc in Advanced Computer Science with Software Engineering",
      location: "Glasgow, United Kingdom",
      period: "Sept 2021 – Sept 2022",
      details: [
        "Specialized in advanced software engineering methodologies, distributed systems architecture, web systems, and cloud computing.",
      ],
    },
    {
      institution: "Anna University",
      degree: "Bachelor of Engineering (B.Eng.) in Computer Science",
      location: "India",
      period: "2016 – 2020",
      details: [
        "Core coursework in Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems (DBMS), Operating Systems, and System Design.",
      ],
    },
  ],
};
