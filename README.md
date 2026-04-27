# 🚀 Merlin De L'Or Akenmoe – Personal Portfolio

[![CI/CD Pipeline](https://github.com/delor237/Kisisel-Portfoy/actions/workflows/ci.yml/badge.svg)](https://github.com/delor237/Kisisel-Portfoy/actions/workflows/ci.yml)
[![Uptime Status](https://img.shields.io/badge/Uptime-Monitoring-brightgreen)](https://betterstack.com)

A high-performance, professional personal portfolio built with **Next.js 16**, **Tailwind CSS v4**, and **ASP.NET** principles. Designed for scalability, security, and maximum performance.

---

## 🏗 Architecture & CI/CD Pipeline

```mermaid
graph TD
    subgraph Local Development
        Dev[Developer] --> Git[Git Commit]
    end

    subgraph GitHub CI/CD Pipeline
        Git --> GHA[GitHub Actions]
        GHA --> Lint[ESLint & Prettier]
        GHA --> Sec[Security Scans]
        subgraph Security Gates
            Sec --> Gitleaks[Gitleaks - Secrets]
            Sec --> Semgrep[Semgrep - SAST]
        end
        GHA --> Docker[Docker Multi-stage Build]
        Docker --> Trivy[Trivy - Image Scan]
        Trivy --> Push[Push to GHCR]
    end

    subgraph Production Deployment
        Push --> Fly[Fly.io Runtime]
        Fly --> Monitoring[Better Stack Uptime]
        Fly --> DNS[Cloudflare DNS + SSL]
    end

    subgraph Users
        DNS --> Audience[Global Users]
    end
```

---

## 🛠 Tech Stack

- **Frontend**: Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Lucide Icons.
- **Backend/Hygiene**: Custom Node.js server with structured JSON logging and graceful shutdown.
- **Infrastructure**: Docker (Multi-stage), GitHub Actions, Fly.io (Multi-region).
- **Security**: Semgrep, Trivy, Gitleaks, Strict SSL.
- **Observability**: Structured Logging, Better Stack Uptime Monitoring.

---

## 🤖 AI Usage Declaration

This project was built with the assistance of **Antigravity (AI Coding Assistant)**. The AI was utilized for:
- **Architectural Design**: Proposing the multi-stage Docker build and CI/CD security gates.
- **Frontend Development**: Generating the 7 core sections with a custom design system and responsive UI.
- **DevOps Automation**: Writing the GitHub Actions workflows and Fly.io deployment configurations.
- **Security Engineering**: Integrating SAST and container vulnerability scanning.

*Final code review, logic verification, and system integration were performed by Merlin De L'Or Akenmoe.*

---

## 🏃 Running Locally (Docker)

To run the project locally exactly as it would appear in production:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/delor237/Kisisel-Portfoy.git
   cd Kisisel-Portfoy
   ```

2. **Build and start the container**:
   ```bash
   docker-compose up -d --build
   ```

3. **Access the application**:
   Open [http://localhost:80](http://localhost:80) in your browser.
   *Note: Port 80 is used to simulate production traffic; you can also use port 3000.*

4. **Verify Health**:
   ```bash
   curl http://localhost/api/health
   ```

---

## 📡 Observability (Better Stack)

To connect the `/api/health` endpoint to **Better Stack**:
1. Log in to your [Better Stack Dashboard](https://betterstack.com/).
2. Create a new **Uptime Monitor**.
3. Set **URL to monitor** to: `https://your-name.dev/api/health` (or your Fly.io URL).
4. Set **Check interval** to `30 seconds`.
5. Configure **Alerting** to notify your email/Discord if the status is not `200 OK`.

---

## 🎥 Project Demo

Watch the 5-minute unlisted walkthrough of the project:
[📺 View Project Demo on YouTube](https://youtube.com/watch?v=PLACEHOLDER)

---

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
