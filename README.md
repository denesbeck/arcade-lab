# Arcade Lab

Personal site and technical blog of **Denes Beck**, a Senior DevEx/Platform Engineer based in Budapest, Hungary.

Live at [arcade-lab.io](https://arcade-lab.io)

## Overview

A retro, arcade-inspired site set in a monospace pixel font (DepartureMono). It covers platform engineering, cloud infrastructure, and developer tooling through project write-ups and an MDX blog.

This repository holds everything behind it:

- **`app/`**: the Next.js site, including an AI chat widget and an interactive terminal
- **`mcp-server/`**: an MCP server exposing the site's content as tools, which the chat widget also uses
- **`lambda/`**: the contact form backend and its layers
- **`terraform/`**: the AWS, Cloudflare, and Vercel configuration

## Pages

| Route | What's there |
|---|---|
| `/` | Intro, tech stack, featured work, and latest posts |
| `/work` | Active and archived projects, with highlights, tech stack, and related posts |
| `/blog` | Technical posts with tag filtering, read time, and recommendations |
| `/about` | Bio, skills, and certifications, laid out as an RPG character sheet |
| `/contact` | Contact form protected by Cloudflare Turnstile |
| `/terminal` | The site as a shell: `ls`, `cd`, `whoami`, `open`, and more. It also powers the 404 page |
| `/feed.xml` | RSS feed |

## Tech Stack

| Category | Technologies |
|---|---|
| Framework | Next.js (App Router, Turbopack), React, TypeScript |
| Styling | Tailwind CSS, MUI |
| Content | MDX, remark-gfm, rehype-highlight, Mermaid |
| Backend | AWS Lambda, SES, SSM Parameter Store, Cloudflare Turnstile |
| AI | Claude API, Model Context Protocol SDK |
| Testing and code quality | Vitest, Biome, Husky, lint-staged |
| CI/CD | GitHub Actions, GitGuardian, SonarCloud |
| Infrastructure | Terraform on HCP Terraform, Vercel |
| Analytics | Vercel Analytics, Vercel Speed Insights |

## Getting Started

### Prerequisites

- Node.js and npm (CI's Node version is set in `.github/workflows/main.yml`)
- Docker, needed only when committing dependency changes (see [Lockfile sync](#lockfile-sync))

### Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Most of the site works without any env vars; the chat widget and contact form need theirs set.

The contact form also needs a Vercel OIDC token to assume its AWS role. With access to the Vercel project, pull one into a separate file so `.env.local` isn't overwritten:

```bash
vercel link
vercel env pull .env.development.local
```

The token is short-lived, so pull again when it expires.

### Environment variables

| Variable | Purpose |
|---|---|
| `ANTHROPIC_API_KEY` | Claude API key for the chat widget |
| `AWS_REGION` | Region of the contact Lambda |
| `AWS_ROLE_ARN` | IAM role the site assumes via Vercel OIDC to invoke the Lambda |
| `CHAT_LOG_SECRET` | Key for hashing visitor IPs in the chat logs; the visitor ID is left out when unset |
| `CONTACT_LAMBDA` | Name of the contact Lambda function |
| `NEXT_PUBLIC_DOMAIN` | Public domain, used in metadata, the sitemap, and the RSS feed |
| `NEXT_PUBLIC_TS_SITE_KEY` | Cloudflare Turnstile site key |
| `NEXT_PUBLIC_SHOW_ALL_BLOG_POSTS` | Set to `1` locally to preview hidden and future-dated posts |

Except for the local-only preview flag, Terraform manages these in `terraform/vercel.tf`. They target the **production** environment only, so preview deployments and a default `vercel env pull` don't receive them.

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint with Biome and apply safe fixes |
| `npm run format` | Format with Biome |
| `npm test` | Run the site and MCP server tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage |
| `npm run lock:sync` | Update the lockfile inside a Linux container |

The pre-commit hook runs Biome on staged files.

### Lockfile sync

CI's `npm ci` needs Linux-only optional dependencies that npm on macOS can drop from `package-lock.json`. When `package.json` or the lockfile is staged, the pre-commit hook runs `lock:sync` in Docker and stages the result, so Docker must be running.

Never delete and regenerate `package-lock.json` on macOS.

## Writing a Blog Post

1. Add the post as an `.mdx` file in `app/blog/_config/markdown/`.
2. Add its entry (slug, title, description, date, tags) to `app/blog/_config/metadata.ts`.
3. Add its cover in `app/blog/_config/data.tsx`.

Posts dated in the future stay unpublished until that date. If you retire a slug, add a redirect in `app/blog/_config/redirects.ts`. For Claude Code users, the `new-post` skill in `.claude/skills/` covers the full process.

## MCP Server

`mcp-server/` is a [Model Context Protocol](https://modelcontextprotocol.io/) server that runs locally over stdio. It is not deployed on its own.

| Tool | Description |
|---|---|
| `search_blog_posts` | Search posts by keyword across titles, descriptions, and tags |
| `get_blog_post` | Get the full content of a post by ID |
| `list_blog_posts` | List published posts, optionally by tag |
| `get_about_info` | Get bio, skills, certifications, and social links |
| `list_projects` | List projects, optionally by status |
| `list_tags` | List all blog tags |

Install its dependencies:

```bash
cd mcp-server
npm install
```

Then add it to your MCP client configuration:

```json
{
  "mcpServers": {
    "arcade-lab": {
      "command": "npx",
      "args": ["tsx", "src/index.ts"],
      "cwd": "/path/to/arcade-lab/mcp-server"
    }
  }
}
```

Blog metadata is shared with the site. Personal info and projects are mirrored in `mcp-server/src/data/`, so update them there too when they change in `app/`.

## Chat Widget

The floating widget on every page has two tabs: an AI assistant and the same terminal as `/terminal`.

The assistant calls `/api/chat`, where Claude answers using the MCP server's tool definitions. Tools run server-side and responses stream back as they are generated. Requests are rate limited per IP and globally, and each session has a message cap. Questions are logged with a keyed hash of the visitor's IP address, never the address itself.

## Project Structure

```
app/
├── (home)/, about/, blog/, contact/, terminal/, work/   # Pages
├── api/chat/            # Chat API route
├── feed.xml/            # RSS feed
├── _components/         # Shared UI, including ChatWidget
├── _config/             # Navigation and site stats
└── _hooks/              # Shared hooks
mcp-server/src/
├── index.ts             # Server entry point
├── tools.ts             # Tool definitions and execution, shared with /api/chat
├── search.ts            # Blog search
└── data/                # Blog, about, and project data
lambda/
├── functions/contact/   # Contact form handler
├── layers/              # Shared dependencies
└── scripts/             # Deploy helpers
terraform/
├── vercel.tf            # Vercel project and env vars
├── modules/core/        # Lambda, S3, SES, SSM, Cloudflare DNS
├── modules/iam/         # Roles and OIDC providers
└── policies/            # IAM policies applied by hand
public/                  # Fonts, logos, and blog images
```

Underscore-prefixed directories sit next to the routes that use them and are excluded from Next.js routing.

## Infrastructure and Deployment

```mermaid
graph LR
    DEV[git push]

    DEV --> CI[GitHub Actions<br/>main.yml]
    DEV --> VRC[Vercel<br/>Next.js site]
    DEV -->|lambda/**| LDA[GitHub Actions<br/>deploy-lambda.yml]
    DEV -->|terraform/**| TF[HCP Terraform]

    LDA -->|OIDC| AWS[AWS<br/>Lambda, S3, SES, SSM, IAM]
    TF -->|OIDC| AWS
    TF -->|API token| CF[Cloudflare DNS]
    TF -->|API token| VRC
    VRC -->|OIDC| AWS
```

- **Site**: Vercel deploys `main` to production. Separately, `main.yml` runs tests, Biome, npm audit, GitGuardian, and SonarCloud on pushes to `main` and on pull requests.
- **Lambda**: `deploy-lambda.yml` runs on any branch when `lambda/**` changes. The branch determines the alias: `main` → `prod`, `release/*` → `staging`, `test/*` → `test`, everything else → `dev`. Functions whose code and config hashes are unchanged are skipped.
- **Infrastructure**: HCP Terraform plans and applies changes in `terraform/`. It creates the Lambda function, while `deploy-lambda.yml` owns its code and configuration.

### IAM roles

All access to AWS uses short-lived credentials via OIDC, with no static AWS keys.

| Role | Assumed by | Used for |
|---|---|---|
| `HCPTerraformPlanRole` | HCP Terraform | Read-only plans |
| `HCPTerraformRole` | HCP Terraform | Applying infrastructure changes |
| `ArcadeLabDeployRole` | GitHub Actions | Deploying Lambda code and layers |
| `ArcadeLabInvokerRole` | Vercel | Invoking the contact Lambda from the site |
| `ArcadeLabContactRole` | AWS Lambda | Reading parameters and sending email |

The `ArcadeLab*` roles are managed by Terraform and capped by a permissions boundary. The boundary and the HCP Terraform roles are applied by hand; see [`terraform/policies/README.md`](terraform/policies/README.md).
