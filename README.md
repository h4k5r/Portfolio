# hari.engineer

The portfolio of Hariharan Kurathallvar Sriram, Platform Engineer. Live at [hari.engineer](https://hari.engineer).

The main feature is an interactive 3D view of the Kubernetes platforms described on the site. You can inspect each cluster, take it offline, and watch traffic fail over or return a 503.

| Page | What it shows |
|---|---|
| `/` | Experience, projects, infrastructure stack and certifications |
| `/systems/self-managed-k8s` | The 5-cluster production and development platform. Main and infra clusters run Kubeadm; backups run single-node MicroK8s so they are easier to operate in a crisis. |
| `/systems/ha-cluster-evaluation` | A 3-cluster high-availability evaluation across OpenStack, Proxmox and Hyper-V |

The failover demo is a simulation in the browser. It is not connected to any real cluster.

## Run it locally

You need Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run lint` | Checks the code with ESLint |
| `npm run build` | Type checks and builds for production |
| `npm start` | Serves the production build |

## Built with

Next.js 16 (App Router), React 19, TypeScript, Three.js and MUI.

## Where to change things

| To change | Edit |
|---|---|
| Experience, projects, certifications and other text | `src/data/portfolioData.ts` |
| Clusters, connections and notes in the 3D explorer | `src/data/clusterTopologies.ts` |
| Site address and name | `src/data/site.ts` |
| Colours and type | `src/theme/theme.ts` and `src/app/globals.css` (some components also set colours directly) |
| Home page order | `src/components/BentoGrid/BentoGrid.tsx` |
| 3D explorer | `src/components/ClusterExplorer3D/` |
| Redirects from old addresses | `next.config.ts` |

### Updating the CV

The download button serves `public/hariharan-sriram-cv.pdf`. The CV source is kept outside this repository, so replace the file by hand when the CV changes. Use the public version, which leaves out the phone number and email address.

## Notes for contributors and coding agents

Read `AGENTS.md` first. This version of Next.js differs from older releases, and its documentation is bundled in `node_modules/next/dist/docs/`.
