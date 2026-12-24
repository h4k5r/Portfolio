export type ClusterNodeLayout =
  | { kind: "kubeadm"; lb: number; cp: number; worker: number }
  | { kind: "microk8s" }
  | { kind: "proxy" }
  | { kind: "users" }
  | { kind: "devs" }
  | { kind: "external-s3" }
  | { kind: "external-db" };

export interface ClusterNodeSpec {
  id: string;
  label: string;
  environment: string;
  role: string;
  nodeSummary?: string;
  summary: string;
  components: string[];
  notes: string[];
  accentHex: string;
  baseColor: number;
  edgeColor: number;
  topAccent: number;
  pos: [number, number, number];
  size: [number, number, number];
  layers: number;
  layout?: ClusterNodeLayout;
  external?: boolean;
}

export interface ClusterLinkSpec {
  from: string;
  to: string;
  label: string;
  color: number;
  pulseCount: number;
  speed: number;
  bidirectional?: boolean;
  dashed?: boolean;
  laneZ?: number;
}

export interface LegendItem {
  label: string;
  detail: string;
  swatch:
    | "infra"
    | "prod"
    | "dev"
    | "openstack"
    | "proxmox"
    | "hyperv"
    | "users"
    | "devs"
    | "dns-rr"
    | "lb"
    | "cp"
    | "worker"
    | "microk8s"
    | "proxy"
    | "external"
    | "external-s3"
    | "external-db"
    | "cluster-plate"
    | "active-line"
    | "mesh-line"
    | "standby-line";
}

export interface ZonePlaneSpec {
  id: string;
  label: string;
  center: [number, number];
  size: [number, number];
  color: number;
  fillColor: number;
}

export interface ClusterTopologySpec {
  slug: "self-managed-k8s" | "ha-cluster-evaluation";
  title: string;
  shortLabel: string;
  status: "Production" | "Evaluation";
  statusColor: string;
  subtitle: string;
  overview: string;
  outcome?: string;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  frustumSize: number;
  baseSize: [number, number];
  zones?: ZonePlaneSpec[];
  legend: LegendItem[];
  clusters: ClusterNodeSpec[];
  links: ClusterLinkSpec[];
  sharedStrip?: {
    label: string;
    items: string[];
  };
}

export const CLUSTER_TOPOLOGIES: Record<
  ClusterTopologySpec["slug"],
  ClusterTopologySpec
> = {
  "self-managed-k8s": {
    slug: "self-managed-k8s",
    title: "Self-managed Kubernetes & GitOps platform",
    shortLabel: "5-cluster platform",
    status: "Production",
    statusColor: "#34B27B",
    subtitle: "UKRI STFC (ISIS) · Single-zone 5-cluster topology",
    overview:
      "Five single-zone clusters on IT-provisioned machines across 3 separate zone planes: Prod and Dev each pair an 8-node Kubeadm main cluster (2 LB, 3 CP, 3 workers) with a single-node MicroK8s backup fronted by a reverse proxy, alongside a 10-node dedicated Infra cluster (2 LB, 3 CP, 5 workers). Each zone has its own isolated external S3 object storage and external database tier.",
    cameraPos: [17.4, 15.0, 22.8],
    cameraTarget: [0, 0, 0.28],
    frustumSize: 16.0,
    baseSize: [22.6, 15.8],
    zones: [
      {
        id: "infra",
        label: "Infra",
        center: [0, -4.8],
        size: [6.0, 4.3],
        color: 0x4c8dff,
        fillColor: 0x0d1117,
      },
      {
        id: "prod",
        label: "Prod",
        center: [-4.325, 1.97],
        size: [7.15, 6.55],
        color: 0x34b27b,
        fillColor: 0x0c110f,
      },
      {
        id: "dev",
        label: "Dev",
        center: [4.325, 1.97],
        size: [7.15, 6.55],
        color: 0x6e7785,
        fillColor: 0x0e1014,
      },
    ],
    legend: [
      { label: "Users (Villager)", detail: "Prod access only", swatch: "users" },
      { label: "Devs (Steve)", detail: "Dev & Infra access", swatch: "devs" },
      { label: "Infra", detail: "Shared infrastructure", swatch: "infra" },
      { label: "Prod", detail: "Production environment", swatch: "prod" },
      { label: "Dev", detail: "Development environment", swatch: "dev" },
      { label: "External S3", detail: "Object storage", swatch: "external-s3" },
      { label: "External DB", detail: "Database tier", swatch: "external-db" },
      { label: "Reverse proxy", detail: "Routes to main or backup", swatch: "proxy" },
      { label: "Load balancer", detail: "1 CP LB, 1 worker LB", swatch: "lb" },
      { label: "Control plane", detail: "3 small nodes", swatch: "cp" },
      { label: "Worker", detail: "Large compute/storage", swatch: "worker" },
      { label: "Backup (MicroK8s)", detail: "1 giant single node", swatch: "microk8s" },
      { label: "Active route", detail: "Solid line + live pulse", swatch: "active-line" },
      { label: "Failover standby", detail: "Dashed route", swatch: "standby-line" },
    ],
    clusters: [
      {
        id: "infra",
        label: "infra",
        environment: "Shared infrastructure",
        role: "Dedicated infrastructure cluster",
        nodeSummary: "10 nodes · 2 LB · 3 CP (small) · 5 workers (large)",
        summary:
          "Shared Kubeadm cluster with Cilium and Longhorn running GitOps delivery, self-hosted CI/CD runners, centralized LGTM observability, and secrets governance.",
        components: [
          "Kubeadm",
          "Cilium",
          "Longhorn",
          "ArgoCD",
          "ApplicationSets",
          "GitHub Actions ARC",
          "Jenkins (legacy)",
          "Loki / Grafana / Tempo / Mimir",
          "HashiCorp Vault",
          "Helm",
        ],
        notes: [
          "10 nodes total: 2 load balancers, 3 small control plane nodes, 5 large worker nodes.",
          "Connects outward to external S3 object storage and external databases.",
        ],
        accentHex: "#4C8DFF",
        baseColor: 0x16191d,
        edgeColor: 0x4c8dff,
        topAccent: 0x4c8dff,
        pos: [0, 0, -4.8],
        size: [5.0, 0.52, 3.4],
        layers: 2,
        layout: { kind: "kubeadm", lb: 2, cp: 3, worker: 5 },
      },
      {
        id: "infra-s3",
        label: "infra-s3",
        environment: "Infra external storage",
        role: "Dedicated Infra S3 storage",
        nodeSummary: "Isolated S3 tier for Infra",
        summary:
          "Dedicated external S3-compatible object storage isolated for the Infra cluster (telemetry, backups, and GitOps artifacts).",
        components: ["S3 object storage"],
        notes: [
          "Separate from Prod and Dev S3 object storage.",
        ],
        accentHex: "#D99B26",
        baseColor: 0x161410,
        edgeColor: 0xd99b26,
        topAccent: 0xd99b26,
        pos: [-5.0, 0, -4.8],
        size: [2.0, 0.44, 1.8],
        layers: 2,
        layout: { kind: "external-s3" },
        external: true,
      },
      {
        id: "infra-db",
        label: "infra-db",
        environment: "Infra external data tier",
        role: "Dedicated Infra databases",
        nodeSummary: "Isolated DB tier for Infra",
        summary:
          "Dedicated external database tier isolated for the Infra cluster.",
        components: ["External databases", "SQL"],
        notes: [
          "Separate from Prod and Dev external databases.",
        ],
        accentHex: "#2DB8B0",
        baseColor: 0x101616,
        edgeColor: 0x2db8b0,
        topAccent: 0x2db8b0,
        pos: [5.0, 0, -4.8],
        size: [2.0, 0.48, 1.8],
        layers: 3,
        layout: { kind: "external-db" },
        external: true,
      },
      {
        id: "prod-s3",
        label: "prod-s3",
        environment: "Prod external storage",
        role: "Dedicated Prod S3 storage",
        nodeSummary: "Isolated S3 tier for Prod",
        summary:
          "Dedicated external S3-compatible object storage isolated strictly for the Production environment.",
        components: ["S3 object storage"],
        notes: [
          "Isolated from Dev and Infra object storage.",
        ],
        accentHex: "#D99B26",
        baseColor: 0x161410,
        edgeColor: 0xd99b26,
        topAccent: 0xd99b26,
        pos: [-9.85, 0, -0.35],
        size: [2.0, 0.44, 1.8],
        layers: 2,
        layout: { kind: "external-s3" },
        external: true,
      },
      {
        id: "prod-db",
        label: "prod-db",
        environment: "Prod external data tier",
        role: "Dedicated Prod databases",
        nodeSummary: "Isolated DB tier for Prod",
        summary:
          "Dedicated external database tier isolated strictly for the Production environment.",
        components: ["External databases", "SQL"],
        notes: [
          "Isolated from Dev and Infra external databases.",
        ],
        accentHex: "#2DB8B0",
        baseColor: 0x101616,
        edgeColor: 0x2db8b0,
        topAccent: 0x2db8b0,
        pos: [-9.85, 0, 1.95],
        size: [2.0, 0.48, 1.8],
        layers: 3,
        layout: { kind: "external-db" },
        external: true,
      },
      {
        id: "dev-s3",
        label: "dev-s3",
        environment: "Dev external storage",
        role: "Dedicated Dev S3 storage",
        nodeSummary: "Isolated S3 tier for Dev",
        summary:
          "Dedicated external S3-compatible object storage isolated for the Development environment.",
        components: ["S3 object storage"],
        notes: [
          "Isolated from Prod and Infra object storage.",
        ],
        accentHex: "#D99B26",
        baseColor: 0x161410,
        edgeColor: 0xd99b26,
        topAccent: 0xd99b26,
        pos: [9.85, 0, -0.35],
        size: [2.0, 0.44, 1.8],
        layers: 2,
        layout: { kind: "external-s3" },
        external: true,
      },
      {
        id: "dev-db",
        label: "dev-db",
        environment: "Dev external data tier",
        role: "Dedicated Dev databases",
        nodeSummary: "Isolated DB tier for Dev",
        summary:
          "Dedicated external database tier isolated for the Development environment.",
        components: ["External databases", "SQL"],
        notes: [
          "Isolated from Prod and Infra external databases.",
        ],
        accentHex: "#2DB8B0",
        baseColor: 0x101616,
        edgeColor: 0x2db8b0,
        topAccent: 0x2db8b0,
        pos: [9.85, 0, 1.95],
        size: [2.0, 0.48, 1.8],
        layers: 3,
        layout: { kind: "external-db" },
        external: true,
      },
      {
        id: "prod-main",
        label: "prod-main",
        environment: "Production",
        role: "Primary production cluster (active)",
        nodeSummary: "8 nodes · 2 LB · 3 CP (small) · 3 workers (large)",
        summary:
          "Active 8-node single-zone production cluster running Kubeadm, Cilium, and Longhorn behind prod-proxy.",
        components: [
          "Kubeadm",
          "Cilium",
          "Longhorn",
          "Cilium Network Policies",
          "mTLS",
          "Mimir",
        ],
        notes: [
          "8 nodes total: 2 load balancers, 3 small control plane nodes, 3 large worker nodes.",
          "Selected as the active upstream behind prod-proxy.",
        ],
        accentHex: "#34B27B",
        baseColor: 0x121519,
        edgeColor: 0x34b27b,
        topAccent: 0x34b27b,
        pos: [-5.65, 0, 0.8],
        size: [3.6, 0.52, 3.3],
        layers: 2,
        layout: { kind: "kubeadm", lb: 2, cp: 3, worker: 3 },
      },
      {
        id: "prod-backup",
        label: "prod-backup",
        environment: "Production",
        role: "Backup production cluster (failover standby)",
        nodeSummary: "1 giant node · MicroK8s",
        summary:
          "Single giant node running MicroK8s as the paired standby failover target behind prod-proxy.",
        components: ["MicroK8s", "Single-node standby"],
        notes: [
          "Runs MicroK8s by choice: a standby should be easy to operate in a crisis, not add complex tooling to the problem.",
          "Standby upstream target behind prod-proxy (dashed route indicates failover path).",
        ],
        accentHex: "#34B27B",
        baseColor: 0x111418,
        edgeColor: 0x2b6e52,
        topAccent: 0x34b27b,
        pos: [-2.2, 0, 0.8],
        size: [2.0, 0.82, 2.5],
        layers: 3,
        layout: { kind: "microk8s" },
      },
      {
        id: "prod-proxy",
        label: "prod-proxy",
        environment: "Production ingress",
        role: "Production reverse proxy",
        nodeSummary: "Routes traffic → prod-main or prod-backup",
        summary:
          "Sits in front of the production environment and directs incoming traffic to either prod-main (active) or prod-backup (failover).",
        components: ["Reverse proxy", "Main / backup traffic routing"],
        notes: [
          "Solid line shows active traffic to prod-main; dashed line shows standby failover to prod-backup.",
        ],
        accentHex: "#34B27B",
        baseColor: 0x111514,
        edgeColor: 0x34b27b,
        topAccent: 0x34b27b,
        pos: [-3.93, 0, 4.35],
        size: [2.1, 0.26, 0.88],
        layers: 1,
        layout: { kind: "proxy" },
      },
      {
        id: "dev-backup",
        label: "dev-backup",
        environment: "Development",
        role: "Backup development cluster (failover standby)",
        nodeSummary: "1 giant node · MicroK8s",
        summary:
          "Single giant node running MicroK8s as the paired standby failover target behind dev-proxy.",
        components: ["MicroK8s", "Single-node standby"],
        notes: [
          "Runs MicroK8s by choice: a standby should be easy to operate in a crisis, not add complex tooling to the problem.",
          "Mirrors the production backup layout behind dev-proxy.",
        ],
        accentHex: "#8E95A0",
        baseColor: 0x101215,
        edgeColor: 0x49515e,
        topAccent: 0x8e95a0,
        pos: [2.2, 0, 0.8],
        size: [2.0, 0.82, 2.5],
        layers: 3,
        layout: { kind: "microk8s" },
      },
      {
        id: "dev-main",
        label: "dev-main",
        environment: "Development",
        role: "Primary development cluster (active)",
        nodeSummary: "8 nodes · 2 LB · 3 CP (small) · 3 workers (large)",
        summary:
          "Active 8-node single-zone development cluster running Kubeadm, Cilium, and Longhorn behind dev-proxy.",
        components: ["Kubeadm", "Cilium", "Longhorn", "ArgoCD-managed apps"],
        notes: [
          "8 nodes total: 2 load balancers, 3 small control plane nodes, 3 large worker nodes.",
          "Selected as the active upstream behind dev-proxy.",
        ],
        accentHex: "#8E95A0",
        baseColor: 0x121519,
        edgeColor: 0x6e7785,
        topAccent: 0x8e95a0,
        pos: [5.65, 0, 0.8],
        size: [3.6, 0.52, 3.3],
        layers: 2,
        layout: { kind: "kubeadm", lb: 2, cp: 3, worker: 3 },
      },
      {
        id: "dev-proxy",
        label: "dev-proxy",
        environment: "Development ingress",
        role: "Development reverse proxy",
        nodeSummary: "Routes traffic → dev-main or dev-backup",
        summary:
          "Sits in front of the development environment and directs incoming traffic to either dev-main (active) or dev-backup (failover).",
        components: ["Reverse proxy", "Main / backup traffic routing"],
        notes: [
          "Solid line shows active traffic to dev-main; dashed line shows standby failover to dev-backup.",
        ],
        accentHex: "#8E95A0",
        baseColor: 0x121519,
        edgeColor: 0x6e7785,
        topAccent: 0x8e95a0,
        pos: [3.93, 0, 4.35],
        size: [2.1, 0.26, 0.88],
        layers: 1,
        layout: { kind: "proxy" },
      },
      {
        id: "users",
        label: "users",
        environment: "External users",
        role: "End users (Prod access only)",
        nodeSummary: "Routes via prod-proxy only",
        summary:
          "External end users represented by a Minecraft Villager. Traffic is restricted to the production environment via prod-proxy.",
        components: ["Prod access only"],
        notes: [
          "Cannot directly access Dev or Infra clusters.",
        ],
        accentHex: "#7E5434",
        baseColor: 0x16120f,
        edgeColor: 0xbd8e72,
        topAccent: 0x7e5434,
        pos: [-3.93, 0, 6.95],
        size: [1.3, 0.52, 1.1],
        layers: 1,
        layout: { kind: "users" },
        external: true,
      },
      {
        id: "devs",
        label: "devs",
        environment: "Platform & dev team",
        role: "Developers (Dev & Infra access)",
        nodeSummary: "Routes to dev-proxy & infra",
        summary:
          "Internal developers and platform engineers represented by Minecraft Steve. Authorized to access the Dev environment (via dev-proxy) and the shared Infra cluster.",
        components: ["Dev access", "Infra access"],
        notes: [
          "Direct access to Infra runs up the open corridor between the Prod and Dev zone planes.",
        ],
        accentHex: "#009BA8",
        baseColor: 0x0f1618,
        edgeColor: 0x009ba8,
        topAccent: 0x009ba8,
        pos: [3.93, 0, 6.95],
        size: [1.3, 0.52, 1.1],
        layers: 1,
        layout: { kind: "devs" },
        external: true,
      },
    ],
    links: [
      {
        from: "infra",
        to: "infra-s3",
        label: "Dedicated Infra S3 storage",
        color: 0xd99b26,
        pulseCount: 1,
        speed: 0.22,
        bidirectional: true,
      },
      {
        from: "infra",
        to: "infra-db",
        label: "Dedicated Infra database traffic",
        color: 0x2db8b0,
        pulseCount: 1,
        speed: 0.2,
        bidirectional: true,
      },
      {
        from: "prod-s3",
        to: "prod-main",
        label: "Dedicated Prod S3 object storage",
        color: 0xd99b26,
        pulseCount: 1,
        speed: 0.18,
        bidirectional: true,
      },
      {
        from: "prod-s3",
        to: "prod-backup",
        label: "Dedicated Prod S3 object storage",
        color: 0x996e1c,
        pulseCount: 1,
        speed: 0.12,
        laneZ: -1.35,
      },
      {
        from: "prod-db",
        to: "prod-main",
        label: "Dedicated Prod database access",
        color: 0x2db8b0,
        pulseCount: 1,
        speed: 0.18,
        bidirectional: true,
      },
      {
        from: "prod-db",
        to: "prod-backup",
        label: "Dedicated Prod database access",
        color: 0x1f857f,
        pulseCount: 1,
        speed: 0.12,
        laneZ: 3.55,
      },
      {
        from: "dev-s3",
        to: "dev-main",
        label: "Dedicated Dev S3 object storage",
        color: 0xd99b26,
        pulseCount: 1,
        speed: 0.16,
        bidirectional: true,
      },
      {
        from: "dev-s3",
        to: "dev-backup",
        label: "Dedicated Dev S3 object storage",
        color: 0x996e1c,
        pulseCount: 1,
        speed: 0.12,
        laneZ: -1.35,
      },
      {
        from: "dev-db",
        to: "dev-main",
        label: "Dedicated Dev database access",
        color: 0x2db8b0,
        pulseCount: 1,
        speed: 0.16,
        bidirectional: true,
      },
      {
        from: "dev-db",
        to: "dev-backup",
        label: "Dedicated Dev database access",
        color: 0x1f857f,
        pulseCount: 1,
        speed: 0.12,
        laneZ: 3.55,
      },
      {
        from: "infra",
        to: "prod-main",
        label: "ArgoCD delivery & LGTM telemetry",
        color: 0x2e5fb8,
        pulseCount: 1,
        speed: 0.2,
        laneZ: -1.6,
      },
      {
        from: "infra",
        to: "prod-backup",
        label: "ArgoCD delivery & LGTM telemetry",
        color: 0x223859,
        pulseCount: 0,
        speed: 0,
        laneZ: -1.6,
      },
      {
        from: "infra",
        to: "dev-backup",
        label: "ArgoCD delivery & LGTM telemetry",
        color: 0x22262c,
        pulseCount: 0,
        speed: 0,
        laneZ: -1.6,
      },
      {
        from: "infra",
        to: "dev-main",
        label: "ArgoCD delivery, ARC runners & LGTM telemetry",
        color: 0x2e5fb8,
        pulseCount: 1,
        speed: 0.18,
        laneZ: -1.6,
      },
      {
        from: "users",
        to: "prod-proxy",
        label: "End users → prod-proxy (Prod only)",
        color: 0x34b27b,
        pulseCount: 1,
        speed: 0.28,
      },
      {
        from: "devs",
        to: "dev-proxy",
        label: "Developers → dev-proxy (Dev)",
        color: 0x8e95a0,
        pulseCount: 1,
        speed: 0.24,
      },
      {
        from: "devs",
        to: "infra",
        label: "Developers → infra (GitOps / observability)",
        color: 0x4c8dff,
        pulseCount: 1,
        speed: 0.2,
        laneZ: 5.75,
      },
      {
        from: "prod-proxy",
        to: "prod-main",
        label: "Active traffic route → prod-main",
        color: 0x34b27b,
        pulseCount: 1,
        speed: 0.26,
        bidirectional: true,
      },
      {
        from: "prod-proxy",
        to: "prod-backup",
        label: "Standby failover route → prod-backup",
        color: 0x2b6e52,
        pulseCount: 0,
        speed: 0,
        dashed: true,
      },
      {
        from: "dev-proxy",
        to: "dev-main",
        label: "Active traffic route → dev-main",
        color: 0x8e95a0,
        pulseCount: 1,
        speed: 0.22,
      },
      {
        from: "dev-proxy",
        to: "dev-backup",
        label: "Standby failover route → dev-backup",
        color: 0x49515e,
        pulseCount: 0,
        speed: 0,
        dashed: true,
      },
    ],
  },
  "ha-cluster-evaluation": {
    slug: "ha-cluster-evaluation",
    title: "Multi-cluster HA failover evaluation",
    shortLabel: "3-cluster HA evaluation",
    status: "Evaluation",
    statusColor: "#4C8DFF",
    subtitle: "UKRI STFC (ISIS) · 3-hypervisor benchmark (2026)",
    overview:
      "Evaluation platform spanning OpenStack, Proxmox, and Hyper-V — each running an 8-node Kubeadm cluster (2 LB, 3 CP, 3 workers) provisioned with Terraform and Ansible, joined via Cilium Cluster Mesh and fronted by DNS round-robin (no single central load balancer) with active health checks, connected to external S3 object storage and external databases.",
    outcome:
      "Outcome: run alongside the single-zone platform, the evaluation showed that multi-hypervisor meshing carried too much maintenance overhead, confirming the simpler single-zone design.",
    cameraPos: [12.4, 10.6, 16.4],
    cameraTarget: [0, 0, 0.8],
    frustumSize: 12.6,
    baseSize: [14.8, 13.2],
    legend: [
      { label: "Users", detail: "Client requests", swatch: "users" },
      { label: "DNS round-robin", detail: "Logical DNS layer", swatch: "dns-rr" },
      { label: "OpenStack", detail: "Hypervisor zone A", swatch: "openstack" },
      { label: "Proxmox", detail: "Hypervisor zone B", swatch: "proxmox" },
      { label: "Hyper-V", detail: "Hypervisor zone C", swatch: "hyperv" },
      { label: "External S3", detail: "Object storage", swatch: "external-s3" },
      { label: "External DB", detail: "Database tier", swatch: "external-db" },
      { label: "Load balancer", detail: "1 CP LB, 1 worker LB", swatch: "lb" },
      { label: "Control plane", detail: "3 small nodes", swatch: "cp" },
      { label: "Worker", detail: "3 large nodes", swatch: "worker" },
      { label: "Mesh link", detail: "Cilium Cluster Mesh", swatch: "mesh-line" },
      { label: "DNS route", detail: "Round-robin resolution", swatch: "standby-line" },
    ],
    sharedStrip: {
      label: "Shared evaluation layer",
      items: [
        "Terraform",
        "Ansible",
        "Cilium Cluster Mesh",
        "HAProxy",
        "RabbitMQ Operator",
        "KeyDB Replication",
        "HashiCorp Vault",
      ],
    },
    clusters: [
      {
        id: "openstack",
        label: "openstack",
        environment: "Hypervisor zone A",
        role: "OpenStack cluster",
        nodeSummary: "8 nodes · 2 LB · 3 CP (small) · 3 workers (large)",
        summary:
          "First 8-node cluster in the 3-cluster HA evaluation platform, automated via Terraform, Ansible, and Kubeadm and joined into the Cilium Cluster Mesh.",
        components: [
          "OpenStack",
          "Terraform",
          "Ansible",
          "Kubeadm",
          "Cilium Cluster Mesh",
          "HAProxy health checks",
          "RabbitMQ Operator",
          "KeyDB Replication",
        ],
        notes: [
          "8 nodes total: 2 load balancers, 3 small control plane nodes, 3 large worker nodes.",
          "Part of the 2026 evaluation (not production).",
        ],
        accentHex: "#ED1844",
        baseColor: 0x191013,
        edgeColor: 0xed1844,
        topAccent: 0xed1844,
        pos: [0, 0, -3.5],
        size: [3.6, 0.52, 3.3],
        layers: 2,
        layout: { kind: "kubeadm", lb: 2, cp: 3, worker: 3 },
      },
      {
        id: "ext-s3",
        label: "external-s3",
        environment: "External storage",
        role: "External S3 object storage",
        nodeSummary: "External managed / shared object store",
        summary:
          "External S3-compatible object storage sitting outside the hypervisor clusters, connected to OpenStack, Proxmox, and Hyper-V.",
        components: ["S3 object storage"],
        notes: [
          "External dependency shared across all 3 evaluation clusters.",
        ],
        accentHex: "#D99B26",
        baseColor: 0x161410,
        edgeColor: 0xd99b26,
        topAccent: 0xd99b26,
        pos: [-4.6, 0, -3.5],
        size: [2.2, 0.44, 1.9],
        layers: 2,
        layout: { kind: "external-s3" },
        external: true,
      },
      {
        id: "ext-db",
        label: "external-db",
        environment: "External data tier",
        role: "External databases",
        nodeSummary: "External database services",
        summary:
          "External database tier hosted outside the hypervisor clusters, connected to OpenStack, Proxmox, and Hyper-V.",
        components: ["External databases", "SQL"],
        notes: [
          "External dependency shared across all 3 evaluation clusters.",
        ],
        accentHex: "#2DB8B0",
        baseColor: 0x101616,
        edgeColor: 0x2db8b0,
        topAccent: 0x2db8b0,
        pos: [4.6, 0, -3.5],
        size: [2.2, 0.48, 1.9],
        layers: 3,
        layout: { kind: "external-db" },
        external: true,
      },
      {
        id: "proxmox",
        label: "proxmox",
        environment: "Hypervisor zone B",
        role: "Proxmox cluster",
        nodeSummary: "8 nodes · 2 LB · 3 CP (small) · 3 workers (large)",
        summary:
          "Second 8-node cluster across a distinct hypervisor backend, testing cross-cluster service discovery, failover routing, and stateful operator replication.",
        components: [
          "Proxmox",
          "Terraform",
          "Ansible",
          "Kubeadm",
          "Cilium Cluster Mesh",
          "HAProxy health checks",
          "RabbitMQ Operator",
          "KeyDB Replication",
        ],
        notes: [
          "8 nodes total: 2 load balancers, 3 small control plane nodes, 3 large worker nodes.",
          "Evaluated alongside OpenStack and Hyper-V for cross-hypervisor operational overhead.",
        ],
        accentHex: "#E57000",
        baseColor: 0x19130e,
        edgeColor: 0xe57000,
        topAccent: 0xe57000,
        pos: [-4.6, 0, 1.0],
        size: [3.6, 0.52, 3.3],
        layers: 2,
        layout: { kind: "kubeadm", lb: 2, cp: 3, worker: 3 },
      },
      {
        id: "hyper-v",
        label: "hyper-v",
        environment: "Hypervisor zone C",
        role: "Hyper-V cluster",
        nodeSummary: "8 nodes · 2 LB · 3 CP (small) · 3 workers (large)",
        summary:
          "Third 8-node cluster completing the 3-zone mesh evaluation across heterogeneous hypervisors with active HAProxy health checks and replicated stateful operators.",
        components: [
          "Hyper-V",
          "Terraform",
          "Ansible",
          "Kubeadm",
          "Cilium Cluster Mesh",
          "HAProxy health checks",
          "RabbitMQ Operator",
          "KeyDB Replication",
        ],
        notes: [
          "8 nodes total: 2 load balancers, 3 small control plane nodes, 3 large worker nodes.",
          "Heterogeneous tooling across three hypervisors informed the decision to standardize on single-zone production clusters.",
        ],
        accentHex: "#0078D4",
        baseColor: 0x0e141a,
        edgeColor: 0x0078d4,
        topAccent: 0x0078d4,
        pos: [4.6, 0, 1.0],
        size: [3.6, 0.52, 3.3],
        layers: 2,
        layout: { kind: "kubeadm", lb: 2, cp: 3, worker: 3 },
      },
      {
        id: "dns-rr",
        label: "dns-rr",
        environment: "DNS routing",
        role: "DNS round-robin (no single LB)",
        nodeSummary: "Resolves to healthy cluster endpoints",
        summary:
          "DNS round-robin resolves client requests to floating IPs across OpenStack, Proxmox, and Hyper-V instead of routing through a single central load balancer. Each floating IP points to an HAProxy load balancer with active health checks.",
        components: ["DNS round-robin", "Active health checks", "Per-cluster HAProxy"],
        notes: [
          "Logical DNS resolution layer — not a single load balancer appliance.",
          "Dashed lines represent DNS resolution to each cluster's endpoints.",
        ],
        accentHex: "#8E95A0",
        baseColor: 0x121519,
        edgeColor: 0x6e7785,
        topAccent: 0x8e95a0,
        pos: [0, 0, 4.3],
        size: [2.8, 0.26, 0.88],
        layers: 1,
        layout: { kind: "proxy" },
        external: true,
      },
      {
        id: "users",
        label: "users",
        environment: "External clients",
        role: "Incoming client traffic",
        nodeSummary: "Resolves via DNS round-robin",
        summary:
          "External users and clients whose requests are distributed across OpenStack, Proxmox, and Hyper-V through DNS round-robin.",
        components: ["Client traffic"],
        notes: [
          "Entry point into the 3-cluster HA evaluation topology.",
        ],
        accentHex: "#7E5434",
        baseColor: 0x16120f,
        edgeColor: 0xbd8e72,
        topAccent: 0x7e5434,
        pos: [0, 0, 6.25],
        size: [1.3, 0.52, 1.1],
        layers: 1,
        layout: { kind: "users" },
        external: true,
      },
    ],
    links: [
      {
        from: "ext-s3",
        to: "openstack",
        label: "External S3 object storage",
        color: 0xd99b26,
        pulseCount: 1,
        speed: 0.18,
        bidirectional: true,
      },
      {
        from: "ext-s3",
        to: "proxmox",
        label: "External S3 object storage",
        color: 0xd99b26,
        pulseCount: 1,
        speed: 0.16,
        bidirectional: true,
      },
      {
        from: "ext-s3",
        to: "hyper-v",
        label: "External S3 object storage",
        color: 0x996e1c,
        pulseCount: 1,
        speed: 0.14,
        laneZ: -1.65,
      },
      {
        from: "ext-db",
        to: "openstack",
        label: "External database access",
        color: 0x2db8b0,
        pulseCount: 1,
        speed: 0.18,
        bidirectional: true,
      },
      {
        from: "ext-db",
        to: "proxmox",
        label: "External database access",
        color: 0x1f857f,
        pulseCount: 1,
        speed: 0.14,
        laneZ: -1.35,
      },
      {
        from: "ext-db",
        to: "hyper-v",
        label: "External database access",
        color: 0x2db8b0,
        pulseCount: 1,
        speed: 0.16,
        bidirectional: true,
      },
      {
        from: "openstack",
        to: "proxmox",
        label: "Cilium Cluster Mesh",
        color: 0x4c8dff,
        pulseCount: 1,
        speed: 0.22,
        bidirectional: true,
        laneZ: -1.0,
      },
      {
        from: "openstack",
        to: "hyper-v",
        label: "Cilium Cluster Mesh",
        color: 0x4c8dff,
        pulseCount: 1,
        speed: 0.2,
        bidirectional: true,
        laneZ: -1.0,
      },
      {
        from: "proxmox",
        to: "hyper-v",
        label: "Cilium Cluster Mesh & replication",
        color: 0x4c8dff,
        pulseCount: 1,
        speed: 0.17,
        bidirectional: true,
      },
      {
        from: "users",
        to: "dns-rr",
        label: "Client traffic → DNS round-robin",
        color: 0xf2f4f7,
        pulseCount: 1,
        speed: 0.3,
      },
      {
        from: "dns-rr",
        to: "openstack",
        label: "DNS round-robin resolution → openstack",
        color: 0x8e95a0,
        pulseCount: 1,
        speed: 0.22,
        dashed: true,
      },
      {
        from: "dns-rr",
        to: "proxmox",
        label: "DNS round-robin resolution → proxmox",
        color: 0x8e95a0,
        pulseCount: 1,
        speed: 0.2,
        dashed: true,
        laneZ: 3.35,
      },
      {
        from: "dns-rr",
        to: "hyper-v",
        label: "DNS round-robin resolution → hyper-v",
        color: 0x8e95a0,
        pulseCount: 1,
        speed: 0.2,
        dashed: true,
        laneZ: 3.35,
      },
    ],
  },
};
