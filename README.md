<p align="center">
  <img src="assets/logo.png" alt="Portfolio Builder Logo" width="620" />
</p>

<h2 align="center">Turn Any Resume into a Live Portfolio in Seconds</h2>

<p align="center">
  <em>Universal Client-Side Resume Extractor • 10 Portfolio Design Systems • 1-Click AWS S3 Cloud Hosting</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/AWS-S3_Static_Hosting-FF9900?logo=amazons3&logoColor=white" alt="AWS S3" />
  <img src="https://img.shields.io/badge/AWS-CloudFront_CDN-8C4FFF?logo=amazoncloudfront&logoColor=white" alt="AWS CloudFront" />
  <img src="https://img.shields.io/badge/Templates-10_Unique_Styles-6366F1" alt="10 Styles" />
  <img src="https://img.shields.io/badge/Privacy-100%25_Client--Side-10B981" alt="Private" />
  <img src="https://img.shields.io/badge/Live_Demo-Active_on_AWS-00f5a0" alt="Live Demo" />
  <img src="https://img.shields.io/badge/License-MIT-blue" alt="License" />
</p>

<p align="center">
  <a href="https://d1drfvvtwkpz1z.cloudfront.net/index.html"><strong>⚡ View High-Speed CloudFront CDN</strong></a> &nbsp;&nbsp;•&nbsp;&nbsp;
  <a href="https://portfolio-builder-2026.s3.us-east-1.amazonaws.com/index.html"><strong>🚀 View S3 Direct App</strong></a> &nbsp;&nbsp;•&nbsp;&nbsp;
  <a href="#-table-of-contents"><strong>📑 Documentation</strong></a> &nbsp;&nbsp;•&nbsp;&nbsp;
  <a href="#4-the-10-portfolio-uiux-design-systems"><strong>🎨 10 Portfolio Styles</strong></a>
</p>

---

## 🔗 Live Links & Demo

- ⚡ **High-Speed CDN Endpoint (AWS CloudFront HTTPS):** [https://d1drfvvtwkpz1z.cloudfront.net/index.html](https://d1drfvvtwkpz1z.cloudfront.net/index.html)
- 🚀 **Live Deployed App (AWS S3 Cloud):** [https://portfolio-builder-2026.s3.us-east-1.amazonaws.com/index.html](https://portfolio-builder-2026.s3.us-east-1.amazonaws.com/index.html)
- 🌐 **S3 Static Website Endpoint (HTTP):** [http://portfolio-builder-2026.s3-website-us-east-1.amazonaws.com](http://portfolio-builder-2026.s3-website-us-east-1.amazonaws.com)

---

## 📑 Table of Contents

- [🔗 Live Links & Demo](#-live-links--demo)
- [1. Project Overview](#1-project-overview)
- [2. System Architecture](#2-system-architecture)
  - [2.1 End-to-End Application Architecture](#21-end-to-end-application-architecture)
  - [2.2 Resume Parsing & Heuristic Bullet-Stitching Pipeline](#22-resume-parsing--heuristic-bullet-stitching-pipeline)
  - [2.3 AWS Cloud Deployment Architecture](#23-aws-cloud-deployment-architecture)
- [3. Application Walkthrough & Screenshots](#3-application-walkthrough--screenshots)
- [4. The 10 Portfolio UI/UX Design Systems](#4-the-10-portfolio-uiux-design-systems)
- [5. Profile Editing Studio & State Persistence](#5-profile-editing-studio--state-persistence)
- [6. AWS S3 Static Website Hosting](#6-aws-s3-static-website-hosting)
- [7. Local Development & Setup](#7-local-development--setup)
- [8. Repository File Structure](#8-repository-file-structure)
- [9. Technology Stack](#9-technology-stack)

---

## 1. Project Overview

Transforming a static text resume into a compelling digital web presence is essential for modern engineers, data scientists, and designers. Traditional portfolio builders require manual data entry, complex build tooling, or inflexible presets.

**AI Resume-to-Portfolio Builder** solves this by providing:
- **100% In-Browser Privacy**: All extraction happens client-side using `PDF.js` without transmitting personal documents to external third-party APIs.
- **Intelligent Heading vs. Bullet Point Separation**: Resolves PDF line-wrapping artifacts by merging continuation lines into unbroken bullet items while accurately isolating project titles and tech stacks.
- **10 Distinct Design Aesthetics**: Renders the same extracted data across 10 genuine styles (Cleanfolio, DevDark, Luxe, Brutalist, Aurora, Terminal, Popfolio, Swiss, Orbit, Bento).
- **Interactive Profile Studio**: A 5-tab live editor allowing users to modify contact info, skills, projects, and career history on the fly with `localStorage` persistence.
- **Turnkey AWS S3 Bundle**: A 1-click exporter bundling standalone HTML, scoped CSS, vector assets, and AWS S3 bucket policies.

---

## 2. System Architecture

### 2.1 End-to-End Application Architecture

The following diagram illustrates the complete data flow from resume ingestion to live rendering and AWS S3 static packaging:

```mermaid
flowchart TD
    subgraph Ingestion ["1. Resume Ingestion Layer"]
        A[User Uploads PDF / Pastes Text] --> B[PDF.js Canvas & Text Extractor]
        B --> C[Raw Line Buffer]
    end

    subgraph Parsing ["2. Heuristic Intelligence Engine (parser.js)"]
        C --> D[Artifacts Cleaner & Symbol Normalizer]
        D --> E[Multi-Line Bullet Stitcher - preprocessLines]
        E --> F[Strict Heading vs Point Classifier]
        F --> G[Section Segmenter: Skills, Projects, Experience, Education]
        G --> H[Normalized Profile Schema in Memory]
    end

    subgraph Selection ["3. Template Selector & Studio (templates.js / app.js)"]
        H --> I["Choose Your Portfolio Style (10 Designs)"]
        I --> J{User Action}
        J -->|Preview| K[Full-Screen Interactive Preview Modal]
        J -->|Select & Continue| L[Active Template Engine]
        J -->|Edit Credentials| M[5-Tab Profile Studio Dialog]
        M -->|Save Changes| H
    end

    subgraph Rendering ["4. Dynamic UI Layer (generator.js)"]
        L --> N[Injected into #portfolioRenderArea]
        N --> O[Live Interactive Portfolio Canvas]
    end

    subgraph Export ["5. Deployment & Cloud Hosting (exporter.js)"]
        O --> P[1-Click Standalone Exporter]
        P --> Q[Download ZIP Bundle for AWS S3]
        Q --> R[(AWS S3 Bucket - Static Website)]
        R --> S[Amazon CloudFront CDN Distribution]
        S --> T[End User Browser]
    end

    style Ingestion fill:#1e293b,stroke:#3b82f6,stroke-width:2px,color:#fff
    style Parsing fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#fff
    style Selection fill:#1e293b,stroke:#8b5cf6,stroke-width:2px,color:#fff
    style Rendering fill:#1e293b,stroke:#f59e0b,stroke-width:2px,color:#fff
    style Export fill:#1e293b,stroke:#ef4444,stroke-width:2px,color:#fff
```

---

### 2.2 Resume Parsing & Heuristic Bullet-Stitching Pipeline

In standard PDF documents, single bullet points wrap across line boundaries, emitting newline characters without bullet symbols. Our parser prevents wrapped fragments from becoming false project headings:

```mermaid
flowchart TD
    LineIn[Raw PDF Text Line] --> CheckHeader{Is Known Section Header?}
    CheckHeader -->|Yes| FlushBullet[Flush Active Bullet & Transition Section]
    CheckHeader -->|No| CheckBullet{Starts with Bullet Marker or Action Verb?}
    
    CheckBullet -->|Yes| StartNewBullet[Save Current Bullet & Start New Active Bullet]
    CheckBullet -->|No| CheckContinuation{Is Line a Continuation?}
    
    CheckContinuation -->|Starts with Lowercase| Merge[Append Line to Active Bullet]
    CheckContinuation -->|Starts with Conjunction/Preposition| Merge
    CheckContinuation -->|Previous line lacked terminal punctuation| Merge
    CheckContinuation -->|Previous line ended with hyphen| MergeHyphen[Un-hyphenate & Merge Word]
    
    CheckContinuation -->|False| NewHeading[Classify as New Project / Role Heading]
    NewHeading --> SplitTitleTech[Unfuse Glued Tech Stack e.g. AnalyticsPython -> Title + Tech]

    style CheckHeader fill:#334155,stroke:#94a3b8,color:#fff
    style CheckBullet fill:#334155,stroke:#94a3b8,color:#fff
    style CheckContinuation fill:#334155,stroke:#94a3b8,color:#fff
    style Merge fill:#065f46,stroke:#10b981,color:#fff
    style MergeHyphen fill:#065f46,stroke:#10b981,color:#fff
    style NewHeading fill:#1e3a8a,stroke:#3b82f6,color:#fff
```

---

### 2.3 AWS Cloud Deployment Architecture

The generated website is static, zero-dependency HTML, CSS, and SVG, making it optimal for serverless AWS hosting:

```mermaid
flowchart LR
    Client[End User Browser] -->|HTTPS :443| Route53[Amazon Route 53 DNS]
    Route53 --> CF[Amazon CloudFront CDN]
    CF -->|Origin Fetch| S3Bucket[(AWS S3 Bucket\nStatic Website Hosting)]
    
    subgraph AWSCloud ["AWS Cloud Infrastructure"]
        Route53
        CF
        S3Bucket
        Policy[S3 Bucket Policy\ns3:GetObject Allow]
        Policy -.-> S3Bucket
    end

    Dev[Developer / Candidate] -->|Uploads ZIP Contents| S3Bucket

    style AWSCloud fill:#0f172a,stroke:#ff9900,stroke-width:2px,color:#fff
    style S3Bucket fill:#1e293b,stroke:#ff9900,color:#fff
    style CF fill:#1e293b,stroke:#3b82f6,color:#fff
    style Route53 fill:#1e293b,stroke:#10b981,color:#fff
```

---

## 3. Application Walkthrough & Screenshots

Below are screenshots of the running platform showing each stage of the user journey:

### 3.1 Step 1: Landing Page & Resume Ingestion
Users drop any standard PDF resume or paste raw text. The parser extracts credentials locally in real time.

![Step 1: Landing Screen & Dropzone](assets/screenshots/01-landing-hero.png)

---

### 3.2 Step 2: "Choose Your Portfolio Style" Template Selection
After parsing, the user is presented with 10 visual design cards with miniature previews, tags, live full-screen modal previews, and one-click selection.

![Step 2: Template Selection - Top Tier Styles](assets/screenshots/02-template-selection-top.png)

![Step 2: Template Selection - Modern & Grid Styles](assets/screenshots/03-template-selection-bottom.png)

---

### 3.3 Step 3: Generated Live Portfolio
The user's resume data rendered in the selected template with interactive navigation, skill pills, and unbroken project cards.

![Step 3: Live Portfolio - Brutalist Style Hero & Skills](assets/screenshots/04-live-portfolio-brutalist-top.png)

![Step 3: Live Portfolio - Brutalist Style Projects & Contact](assets/screenshots/05-live-portfolio-brutalist-bottom.png)

---

### 3.4 Step 4: AWS CloudFront CDN Distribution (Global Edge Acceleration)
The application is accelerated globally via an Amazon CloudFront distribution (`d1drfvvtwkpz1z.cloudfront.net`), delivering sub-50ms static asset response times, automatic HTTPS encryption, and edge caching across worldwide PoPs (Points of Presence).

![Step 4: AWS CloudFront CDN Distribution](assets/screenshots/06-aws-cloudfront-cdn.png)

---

## 4. The 10 Portfolio UI/UX Design Systems

All 10 templates accept the identical resume profile data schema while providing completely distinct styling:

| # | Template Name | Target Audience | Visual Design Language |
|---|---|---|---|
| 1 | **Cleanfolio** | Software Engineers, Corporate | Crisp monochromatic white canvas, black typography, 1px subtle borders, executive minimalism. |
| 2 | **DevDark** | Backend, Systems, AI/ML | Deep midnight canvas (`#080c14`), neon green (`#00f5a0`) and cyan accents, monospace code pills, terminal telemetry. |
| 3 | **Luxe** | Product Leaders, Consultants | Warm cream palette (`#faf7f2`), editorial serif typography (`Playfair Display`), magazine asymmetrical layout. |
| 4 | **Brutalist** | Creative Developers, Hackers | High-contrast neo-brutalism, 4px solid black borders, hard drop-shadows (`6px 6px 0 #000`), bold uppercase typography. |
| 5 | **Aurora** | Modern SaaS, Full-Stack | Mesh gradient backdrop, frosted glassmorphic cards (`backdrop-filter: blur(16px)`), glowing circular badges. |
| 6 | **Terminal** | DevOps, Security, CLI Enthusiasts | CRT phosphorescent green monospace font (`JetBrains Mono`), simulated bash prompt, ASCII headers. |
| 7 | **Popfolio** | Students, Creative Engineers | Playful candy gradients (coral, grape, sunny orange), pillowy rounded cards (`border-radius: 24px`), colorful tags. |
| 8 | **Swiss** | UI/UX Designers, Architects | International Typographic Style with strict red, white, and black 12-column grid, bold sans-serif numerals. |
| 9 | **Orbit** | Web3, Graphics, Spatial Devs | Cosmic backdrop, interactive 3D perspective cards (`transform: perspective(1000px)`), spatial depth, glowing badges. |
| 10 | **Bento** | Product Engineers, Modern Tech | Apple/Linear-inspired modular bento-box grid with adaptive column spans (`col-8`, `col-4`, `col-6`, `col-12`). |

---

## 5. Profile Editing Studio & State Persistence

The **Edit Profile** button in the top navigation bar opens a comprehensive modal with 5 specialized tabs:

1. **Personal & Contact**: Edit Full Name, Professional Headline, About Me / Bio, Email, Phone, and Location.
2. **Social Links**: Manage GitHub, LinkedIn, LeetCode, and Personal Website URLs.
3. **Skills Editor**: Dynamic category repeaters allowing candidates to add, rename, or delete categories and update comma-separated skills.
4. **Projects Showcase**: Dynamic project cards to add new projects, update technologies, link to repositories, and edit multi-line bullets.
5. **Experience & Education**: Repeaters for career roles (Role, Dates, Bullets) and academic records (Degree, Institution, Dates, CGPA/Score, Coursework).

**Data Persistence**:
- Edits are committed to browser `localStorage` under `r2p_saved_profile`.
- Active template choice is stored under `r2p_active_template`.
- Refreshing the browser or switching templates never causes accidental data loss.

---

## 6. AWS S3 Static Website Hosting

The application provides a standalone export engine that packages the generated portfolio for AWS S3 static hosting without build steps:

### Deployment Steps:
1. **Click "Download Website (ZIP for AWS)"** in the top navigation bar.
2. **Create an S3 Bucket**:
   - Go to AWS S3 Console &rarr; **Create Bucket**.
   - Set bucket name (e.g., `portfolio-myname-cleanfolio`).
   - Uncheck **Block all public access** and acknowledge.
3. **Enable Static Website Hosting**:
   - Bucket **Properties** &rarr; **Static website hosting** &rarr; **Enable**.
   - Set Index document: `index.html`, Error document: `index.html`.
4. **Upload ZIP Files**:
   - Extract the ZIP and upload `index.html`, `css/`, and `assets/` to bucket root.
5. **Attach Public Bucket Policy**:
   - Bucket **Permissions** &rarr; **Bucket Policy**:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR_BUCKET_NAME/*"
    }
  ]
}
```
Access your portfolio via the generated S3 Website Endpoint!

---

### 6.1 Amazon CloudFront CDN Distribution (Global Edge Caching)

To provide global low-latency access, SSL/TLS HTTPS termination, and edge caching across worldwide PoPs (Points of Presence), an Amazon CloudFront distribution is deployed in front of the S3 static website hosting bucket:

- **Distribution Name:** `portfolio-builder-cdn`
- **Distribution ID:** `E25VQNPU1QN057`
- **Distribution Domain Name:** `d1drfvvtwkpz1z.cloudfront.net`
- **Origin:** AWS S3 Portfolio Static Hosting (`portfolio-builder-2026.s3.us-east-1.amazonaws.com`)
- **Price Class:** Use all edge locations (best performance)
- **Supported HTTP Protocols:** HTTP/2, HTTP/1.1, HTTP/1.0
- **Security & Encryption:** Automated AWS SSL/TLS Certificate with HTTPS enforcement
- **Live CDN URL:** [https://d1drfvvtwkpz1z.cloudfront.net/index.html](https://d1drfvvtwkpz1z.cloudfront.net/index.html)

---

## 7. Local Development & Setup

### Prerequisites
- Node.js (v18+) or Python (v3.8+)
- Any modern web browser (Chrome, Edge, Firefox, Safari)

### Quick Start
Clone the repository and serve the files locally:

```powershell
# Navigate to the project directory
cd static-resume-cloud

# Start local server with Python
python -m http.server 8080

# Or start with Node.js
npx serve -l 8080
```

Open **`http://localhost:8080`** in your browser.

---

## 8. Repository File Structure

```text
static-resume-cloud/
├── index.html                  # Main application shell (Landing, Template Selector, Portfolio, Modals)
├── README.md                   # Comprehensive project documentation
├── assets/
│   ├── icons/
│   │   └── avatar-default.svg  # Minimalist fallback avatar
│   └── screenshots/            # Verified application walkthrough screenshots
│       ├── 01-landing-hero.png
│       ├── 02-template-selection-top.png
│       ├── 03-template-selection-bottom.png
│       ├── 04-live-portfolio-brutalist-top.png
│       ├── 05-live-portfolio-brutalist-bottom.png
│       └── 06-aws-cloudfront-cdn.png
├── css/
│   ├── style.css               # Core design system & application layout
│   ├── templates.css           # Complete CSS for all 10 portfolio design systems
│   └── print.css               # Clean Harvard-standard print stylesheet for PDF exports
├── js/
│   ├── app.js                  # Main controller, view transitions, state management, modal handlers
│   ├── parser.js               # Universal resume extraction engine with bullet preprocessor
│   ├── templates.js            # 10 distinct template renderers (Cleanfolio to Bento)
│   ├── generator.js            # Generator bridge dispatching data to active template
│   ├── exporter.js             # Standalone AWS S3 ZIP packager
│   └── sample-data.js          # Built-in representative tech resume for 1-click testing
└── deploy/
    └── aws-s3-deploy.md        # Comprehensive AWS S3 + CloudFront deployment documentation
```

---

## 9. Technology Stack

- **Core Technologies**: HTML5 Semantic Architecture, CSS3 Custom Properties (Variables), Vanilla JavaScript (ES6+ Modules)
- **Document Ingestion**: [PDF.js](https://mozilla.github.io/pdf.js/) (v3.11.174) for client-side binary text stream extraction
- **Bundling & Packaging**: [JSZip](https://stuk.github.io/jszip/) (v3.10.1) for zero-backend client-side ZIP archive creation
- **Typography**: Google Fonts (`Plus Jakarta Sans`, `Space Grotesk`, `Playfair Display`, `JetBrains Mono`, `Cinzel`)
- **Hosting Target**: AWS S3 Static Website Hosting + Amazon CloudFront CDN Distribution
