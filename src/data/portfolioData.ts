export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  verificationId?: string;
  credlyUrl: string;
}

export interface ArchitectureLayer {
  id: string;
  layerNumber: string;
  name: string;
  summary: string;
  nodes: string[];
  projectIds: string[];
}

export interface ExperienceBullet {
  label: string;
  text: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  payrollTitle?: string;
  company: string;
  location: string;
  period: string;
  type: string;
  concurrent?: boolean;
  isCurrent?: boolean;
  description: ExperienceBullet[];
  technologies: string[];
}

export type ProjectStatus = "PROD" | "R&D SPIKE" | "POC" | "ALPHA";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  organization: string;
  period: string;
  status: ProjectStatus;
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
    linkedin: string;
    summary: string;
    stats: {
      label: string;
      value: string;
      highlight?: boolean;
    }[];
  };
  skills: SkillCategory[];
  certifications: CertificationItem[];
  architectureLayers: ArchitectureLayer[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
}

export const PLATFORM_PROJECT_IDS = [
  "baremetal-k8s",
  "ha-cluster-spike",
  "otel-collector",
] as const;

export const WORKLOAD_PROJECT_IDS = [
  "legacy-app-rescue",
  "visits-modernization",
] as const;

export const portfolioData: PortfolioData = {
  personal: {
    name: "Hariharan K Sriram",
    fullName: "Hariharan Kurathallvar Sriram",
    title: "Platform Engineer | Cloud-Native Infrastructure & Distributed Systems",
    organization: "UKRI STFC (ISIS Neutron and Muon Source)",
    location: "Oxfordshire / Didcot, United Kingdom",
    linkedin: "https://linkedin.com/in/hariharan-kurathallvar-sriram",
    summary:
      "Platform Engineer with 4+ years of production experience at UKRI STFC (ISIS Neutron and Muon Source). Builds and operates bare-metal Kubernetes clusters, ArgoCD GitOps delivery, self-hosted GitHub Actions ARC runners, the LGTM observability stack, and Vault/Cilium security controls to support scientific research systems.",
    stats: [
      { value: "4+ Years", label: "UKRI STFC (ISIS) · Since Sept 2022", highlight: false },
      { value: "5 Clusters", label: "Single-Zone Bare-Metal K8s (Dev & Prod)", highlight: true },
      { value: "20+ Apps", label: "ArgoCD & GitHub Actions ARC", highlight: false },
      { value: "Kubestronaut", label: "CKA · CKAD · CKS · KCSA · KCNA", highlight: true },
    ],
  },
  skills: [
    {
      category: "Orchestration & Compute",
      skills: [
        "Kubernetes (Bare-Metal, Kubeadm, Cluster API, Node Lifecycle)",
        "Docker",
        "Containerd",
        "Longhorn (Distributed Block Storage, Snapshots)",
        "OpenStack",
      ],
    },
    {
      category: "Cloud, Security & Networking",
      skills: [
        "Cilium (eBPF CNI, Cluster Mesh, Network Policies)",
        "HAProxy (DNS Round-Robin, L4/L7 Load Balancing, Health Checks)",
        "HashiCorp Vault (Dynamic Secrets, Transit Encryption)",
        "Zero-Trust Architecture",
        "mTLS",
      ],
    },
    {
      category: "Infrastructure as Code & GitOps",
      skills: [
        "ArgoCD (Declarative CD, ApplicationSets)",
        "Terraform",
        "Ansible",
        "GitHub Actions ARC (Actions Runner Controller)",
        "Helm",
        "Jenkins",
        "Linux (RHEL, Debian, Ubuntu)",
      ],
    },
    {
      category: "Observability & Telemetry",
      skills: [
        "LGTM Stack (Loki, Grafana, Tempo, Mimir)",
        "OpenTelemetry (OTel Collector, Trace Ingestion)",
        "Prometheus",
        "Distributed Tracing",
        "High-Cardinality Metrics",
        "Alertmanager",
        "Synthetic Monitoring",
      ],
    },
    {
      category: "Stateful Operators & Storage",
      skills: [
        "RabbitMQ Operator",
        "KeyDB Replication",
        "Distributed Storage Orchestration",
      ],
    },
    {
      category: "Languages & Scripting",
      skills: [
        "Go (Familiar)",
        "Bash/Shell",
        "Python",
        "TypeScript",
        "Java (8, 17)",
        "SQL",
      ],
    },
    {
      category: "Architectural Paradigms",
      skills: [
        "Internal Developer Platforms (IDP)",
        "Multi-Cluster Federation",
        "GitOps Workflows",
        "High-Availability Systems",
        "Microservices Resilience",
        "Domain-Driven Design (DDD)",
      ],
    },
  ],
  certifications: [
    {
      name: "Kubestronaut",
      issuer: "Cloud Native Computing Foundation (CNCF) / Linux Foundation",
      credlyUrl:
        "https://www.credly.com/badges/25c1db41-0f21-4486-8962-7d97df888aa4/public_url",
    },
    {
      name: "Certified Kubernetes Administrator (CKA)",
      issuer: "Cloud Native Computing Foundation (CNCF) / Linux Foundation",
      verificationId: "LF-8lrzl3qs48",
      credlyUrl:
        "https://www.credly.com/badges/55b0b90a-bf7c-4c71-a9d3-11c53442ff10/public_url",
    },
    {
      name: "Certified Kubernetes Application Developer (CKAD)",
      issuer: "Cloud Native Computing Foundation (CNCF) / Linux Foundation",
      verificationId: "LF-cmn2enott8",
      credlyUrl:
        "https://www.credly.com/badges/189c9d4a-55e2-4209-a2b1-281b6db91e2d/public_url",
    },
    {
      name: "Certified Kubernetes Security Specialist (CKS)",
      issuer: "Cloud Native Computing Foundation (CNCF) / Linux Foundation",
      verificationId: "LF-6znwkpf3f6",
      credlyUrl:
        "https://www.credly.com/badges/093c601d-7591-4164-bf9f-79addd6ff6be/public_url",
    },
    {
      name: "Kubernetes and Cloud Native Security Associate (KCSA)",
      issuer: "Cloud Native Computing Foundation (CNCF) / Linux Foundation",
      verificationId: "LF-nm6t9iee3g",
      credlyUrl:
        "https://www.credly.com/badges/752d07f2-14b5-47d4-9f6b-5156b0482403/public_url",
    },
    {
      name: "Kubernetes and Cloud Native Associate (KCNA)",
      issuer: "Cloud Native Computing Foundation (CNCF) / Linux Foundation",
      verificationId: "LF-xmar1yh2cl",
      credlyUrl:
        "https://www.credly.com/badges/eaf76615-4c6b-4216-ba1b-52c838034860/public_url",
    },
  ],
  architectureLayers: [
    {
      id: "compute",
      layerNumber: "01",
      name: "Compute, Storage & Stateful",
      summary:
        "Single-zone bare-metal Kubernetes on IT-provisioned machines, distributed block storage, multi-hypervisor evaluation, and stateful operators.",
      nodes: [
        "Kubeadm",
        "Cluster API",
        "Longhorn",
        "Docker",
        "Containerd",
        "OpenStack",
        "Proxmox",
        "Hyper-V",
        "Terraform",
        "Ansible",
        "RabbitMQ Operator",
        "KeyDB Replication",
      ],
      projectIds: ["baremetal-k8s", "ha-cluster-spike"],
    },
    {
      id: "networking",
      layerNumber: "02",
      name: "Networking & Security",
      summary:
        "eBPF networking, inter-pod isolation, dynamic secret injection, transit encryption, and load balancing.",
      nodes: [
        "Cilium (eBPF CNI)",
        "Cluster Mesh (Spike)",
        "Network Policies",
        "HAProxy",
        "HashiCorp Vault",
        "Zero-Trust",
        "mTLS",
      ],
      projectIds: ["baremetal-k8s", "ha-cluster-spike"],
    },
    {
      id: "gitops",
      layerNumber: "03",
      name: "GitOps & CI/CD",
      summary:
        "Declarative continuous delivery and self-hosted runners across 20+ applications and repositories.",
      nodes: [
        "ArgoCD",
        "ApplicationSets",
        "GitHub Actions ARC",
        "Helm",
        "Jenkins",
      ],
      projectIds: ["baremetal-k8s", "visits-modernization"],
    },
    {
      id: "observability",
      layerNumber: "04",
      name: "Observability & Telemetry",
      summary:
        "Unified log aggregation, high-cardinality metrics, and distributed tracing across clusters and services.",
      nodes: [
        "Loki",
        "Grafana",
        "Tempo",
        "Mimir",
        "OpenTelemetry Collector",
        "Prometheus",
        "Alertmanager",
      ],
      projectIds: ["baremetal-k8s", "otel-collector"],
    },
    {
      id: "workloads",
      layerNumber: "05",
      name: "Hosted & Modernized Workloads",
      summary:
        "Facility applications and services containerized and modernized on top of the platform.",
      nodes: [
        "Resource Allocation System",
        "Visits Facility Booking",
        "Safety Test & User Check",
      ],
      projectIds: ["legacy-app-rescue", "visits-modernization"],
    },
  ],
  experience: [
    {
      id: "ukri-mid",
      role: "Platform Engineer",
      payrollTitle: "Software Engineer",
      company: "UKRI STFC (ISIS Neutron and Muon Source)",
      location: "Didcot, Oxfordshire, United Kingdom",
      period: "Sept 2024 – Present",
      type: "Full-time",
      isCurrent: true,
      description: [
        {
          label: "Bare-Metal Cluster Architecture & Storage",
          text: "Architected, bootstrapped, and configured 5 single-zone bare-metal Kubernetes clusters across dev and prod environments (4 workload clusters: main & backup per environment, plus 1 separate infra cluster) on IT-provisioned machines: Kubeadm with Longhorn distributed block storage for the main and infra clusters, and single-node MicroK8s for the backups to keep failover simple to operate during an incident; eliminated vendor lock-in and provided resilient PVCs for stateful workloads.",
        },
        {
          label: "GitOps Continuous Delivery Engine",
          text: "Bootstrapped an enterprise GitOps delivery engine with ArgoCD and self-hosted CI/CD runners via GitHub Actions ARC across 20+ applications and repositories; eliminated manual deployment drift while maintaining Jenkins for legacy pipeline compatibility.",
        },
        {
          label: "Centralized Observability Stack (LGTM)",
          text: "Deployed and standardized the full LGTM telemetry stack (Loki, Grafana, Tempo, Mimir) across all 4 workload clusters and 20+ services; unified log aggregation, high-cardinality Prometheus metrics, and distributed tracing to streamline incident diagnosis.",
        },
        {
          label: "Multi-Cluster Mesh & High-Availability Evaluation",
          text: "Engineered a 3-cluster high-availability evaluation platform across OpenStack, Proxmox, and Hyper-V using Terraform, Ansible, Kubeadm, and Cilium Cluster Mesh; integrated HAProxy DNS round-robin routing with active health checks and stateful operators (RabbitMQ, KeyDB replication).",
        },
        {
          label: "Zero-Trust Security & Secrets Governance",
          text: "Hardened platform infrastructure by integrating HashiCorp Vault for dynamic secret injection and transit encryption; configured Cilium network policies and mTLS to enforce inter-pod isolation and protect scientific research endpoints.",
        },
        {
          label: "Internal Developer Platform (IDP) & Enablement",
          text: "Authored platform architecture documentation, established VM lifecycle maintenance protocols, and led technical workshops training 11–20 software engineers across 2–4 teams on bare-metal cluster creation, operations, and troubleshooting.",
        },
        {
          label: "Service Modernization & Rapid Delivery",
          text: "Productionized a resource allocation and cost award system facing a hard 3-month shutdown deadline to replace legacy tooling; refactored a monolithic prototype into modular TypeScript/Express services with 9 normalized SQL tables, 20 API endpoints, Zod validation, OpenAPI specs, and containerized deployment manifests.",
        },
      ],
      technologies: [
        "Kubernetes",
        "Kubeadm",
        "Longhorn",
        "ArgoCD",
        "GitHub Actions ARC",
        "Jenkins",
        "LGTM Stack",
        "Prometheus",
        "Terraform",
        "Ansible",
        "Cilium",
        "HAProxy",
        "RabbitMQ",
        "KeyDB",
        "HashiCorp Vault",
        "mTLS",
        "TypeScript",
        "Express",
        "SQL",
        "Zod",
        "OpenAPI",
      ],
    },
    {
      id: "mishmash",
      role: "Software Engineer",
      company: "mishmash.io (STFC External Industrial Placement)",
      location: "United Kingdom",
      period: "Jul 2024 – Sept 2024",
      type: "2-Month External Placement",
      concurrent: true,
      description: [
        {
          label: "External Placement",
          text: "Selected for a 2-month external industrial placement at mishmash.io, an initiative led by STFC to support early-stage startups with technical engineering expertise.",
        },
        {
          label: "OpenTelemetry Collector PoC",
          text: "Researched, built, and demonstrated a Proof of Concept integrating mishmash.io’s custom OpenTelemetry collector for microservice trace and metric collection.",
        },
        {
          label: "Telemetry Pipeline Integration",
          text: "Demonstrated end-to-end telemetry export and observability pipeline integration.",
        },
      ],
      technologies: [
        "OpenTelemetry",
        "Microservices",
        "Telemetry Pipelines",
        "Observability",
      ],
    },
    {
      id: "ukri-grad",
      role: "Associate Platform Engineer",
      payrollTitle: "Graduate Software Engineer",
      company: "UKRI STFC (ISIS Neutron and Muon Source)",
      location: "Didcot, Oxfordshire, United Kingdom",
      period: "Sept 2022 – Sept 2024",
      type: "Full-time",
      description: [
        {
          label: "Infrastructure Automation & Cluster API",
          text: "Authored Bash and Python automation scripts for management VM instantiation and dependency bootstrapping for Kubernetes Cluster API setup, streamlining automated cluster lifecycle provisioning.",
        },
        {
          label: "Containerization & CI/CD Pipeline Standardization",
          text: "Containerized core operational services using Docker, authored declarative Kubernetes deployment and service manifests, and replaced manual deployment procedures with automated CI/CD pipelines.",
        },
        {
          label: "Microservices Architecture & Notification Engine",
          text: "Engineered a greenfield Spring Boot microservice to broadcast system-wide alerts across microfrontends, packaged as a containerized service to standardize cross-app notifications.",
        },
        {
          label: "API Parallelization & Shared Maven Architecture",
          text: "Built Java 17 REST APIs running in parallel with legacy Java SOAP services, extracting common business logic into a shared Maven domain core to eliminate duplicate code.",
        },
        {
          label: "Runtime Modernization & Vulnerability Remediation",
          text: "Migrated backend runtimes across 3 core facility access applications (Visits, Safety Test, User Check) from Java 8 to Java 17, eliminating critical CVE vulnerabilities and modernizing execution performance.",
        },
        {
          label: "Automated Contract Testing",
          text: "Introduced automated endpoint contract testing suites using REST Assured, increasing regression test coverage across core microservice endpoints and preventing regressions prior to deployment.",
        },
      ],
      technologies: [
        "Bash",
        "Python",
        "Kubernetes",
        "Cluster API",
        "Docker",
        "CI/CD",
        "Spring Boot",
        "Java 17",
        "REST",
        "SOAP",
        "Maven",
        "REST Assured",
      ],
    },
  ],
  projects: [
    {
      id: "baremetal-k8s",
      title: "Bare-Metal Kubernetes & GitOps Platform",
      subtitle: "On-Premises Internal Developer Platform",
      organization: "UKRI STFC (ISIS)",
      period: "Sept 2024 – Present",
      status: "PROD",
      description:
        "Architected and operated 5 single-zone bare-metal Kubernetes clusters across dev and prod on IT-provisioned machines, eliminating external cloud hosting spend and vendor lock-in. Main and infra clusters run Kubeadm and Longhorn; backups run single-node MicroK8s, so there is less to manage in a crisis.",
      highlights: [
        "GitOps continuous delivery with ArgoCD & GitHub Actions ARC across 20+ apps and repositories",
        "LGTM stack (Loki, Grafana, Tempo, Mimir) across all 4 workload clusters and 20+ services",
        "Hardened with HashiCorp Vault dynamic secrets, Cilium network policies, and mTLS",
      ],
      technologies: [
        "Kubernetes",
        "Kubeadm",
        "Longhorn",
        "ArgoCD",
        "LGTM Stack",
        "ARC",
        "Vault",
      ],
      tag: "Platform / IDP",
    },
    {
      id: "ha-cluster-spike",
      title: "Multi-Cluster HA Failover Evaluation",
      subtitle: "3-Cluster Multi-Hypervisor Benchmark",
      organization: "UKRI STFC (ISIS)",
      period: "2024",
      status: "R&D SPIKE",
      description:
        "Engineered a 3-cluster HA evaluation platform across OpenStack, Proxmox, and Hyper-V to benchmark multi-hypervisor meshing vs. maintainable single-zone operations.",
      highlights: [
        "Automated infrastructure provisioning using Terraform & Ansible",
        "Cross-node networking and routing via Cilium Cluster Mesh & HAProxy health checks",
        "Evaluated stateful operators (RabbitMQ, KeyDB replication); steered org toward single-zone bare-metal",
      ],
      technologies: [
        "Terraform",
        "Ansible",
        "OpenStack",
        "Proxmox",
        "Hyper-V",
        "Cilium Mesh",
        "HAProxy",
      ],
      tag: "Evaluation Spike",
    },
    {
      id: "otel-collector",
      title: "OpenTelemetry Microservice Collector PoC",
      subtitle: "End-to-End Telemetry Export & Observability",
      organization: "mishmash.io",
      period: "Jul 2024 – Sept 2024",
      status: "POC",
      description:
        "Researched, built, and demonstrated a Proof of Concept integrating custom OpenTelemetry collectors across distributed startup microservices.",
      highlights: [
        "End-to-end trace and metric collection pipeline",
        "Integrated custom OTel exporters with backend observability dashboards",
      ],
      technologies: ["OpenTelemetry", "Microservices", "Metrics & Traces"],
      tag: "Observability",
    },
    {
      id: "legacy-app-rescue",
      title: "Resource Allocation & Legacy Rescue",
      subtitle: "Modular Rewrite Under 3-Month Shutdown Deadline",
      organization: "UKRI STFC (ISIS)",
      period: "2024",
      status: "PROD",
      description:
        "Productionized a resource allocation and cost award system facing a hard 3-month shutdown deadline by refactoring a monolithic prototype into modular TypeScript/Express services.",
      highlights: [
        "9 normalized SQL tables, 20 API endpoints, Zod validation, and OpenAPI specs",
        "Containerized deployment manifests aligned with platform GitOps workflows",
        "Rescued critical experiment allocation tooling within the shutdown window",
      ],
      technologies: [
        "TypeScript",
        "Express",
        "SQL",
        "Zod",
        "OpenAPI",
        "Containers",
      ],
      tag: "Modernized Service",
    },
    {
      id: "visits-modernization",
      title: "Visits & Facility Access Continuity",
      subtitle: "Parallel REST/SOAP Migration & Java 17 Upgrade",
      organization: "UKRI STFC (ISIS)",
      period: "2022 – 2024",
      status: "PROD",
      description:
        "De-risked a 10-year-old facility access platform by building Java 17 REST APIs in parallel with legacy SOAP services and upgrading 3 core apps (Visits, Safety Test, User Check).",
      highlights: [
        "Extracted shared domain logic into a common Maven core to remove duplicate code",
        "Upgraded Java 8 to Java 17 runtimes across 3 core apps, eliminating critical CVEs",
        "Added automated REST Assured contract testing suites prior to deployment",
      ],
      technologies: [
        "Java 17",
        "REST/SOAP",
        "Maven",
        "REST Assured",
        "Docker",
        "Kubernetes",
      ],
      tag: "Runtime Modernization",
    },
  ],
  education: [
    {
      institution: "University of Strathclyde",
      degree:
        "Master of Science (MSc) in Advanced Computer Science with Software Engineering",
      location: "Glasgow, United Kingdom",
      period: "Sept 2021 – Sept 2022",
      details: [
        "Academic Standing: 2.1 Merit.",
        "Relevant Distributed Systems Coursework: Distributed Systems Architecture, Cloud Computing Infrastructure, Advanced Software Engineering Methodologies, Scalable Web Architectures, Systems Security.",
      ],
    },
    {
      institution: "Anna University",
      degree: "Bachelor of Engineering (B.Eng.) in Computer Science",
      location: "Chennai, India",
      period: "Jun 2016 – Dec 2020",
      details: [
        "Academic Standing: First Class.",
        "Foundational Systems Coursework: Operating Systems, Computer Networks, Database Management Systems (DBMS), Systems Programming, Object-Oriented Design, Data Structures & Algorithms.",
      ],
    },
  ],
};
