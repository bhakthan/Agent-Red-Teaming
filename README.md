<p align="center">
  <img src="https://img.shields.io/badge/AI%20Security-Red%20Teaming-red?style=for-the-badge&logo=microsoft" alt="AI Red Teaming"/>
  <img src="https://img.shields.io/badge/Azure%20AI-Foundry-0078D4?style=for-the-badge&logo=microsoftazure" alt="Azure AI Foundry"/>
  <img src="https://img.shields.io/badge/PyRIT-Automation-purple?style=for-the-badge" alt="PyRIT"/>
</p>

<h1 align="center">🔴 AI Red Teaming Learning Platform</h1>

<p align="center">
  <strong>An interactive learning platform for AI security professionals to master adversarial testing of LLMs and AI systems</strong>
</p>

<p align="center">
  <a href="#-key-features">Features</a> •
  <a href="#-learning-journey">Learning Journey</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#%EF%B8%8F-architecture">Architecture</a> •
  <a href="#-challenges">Challenges</a> •
  <a href="#-resources">Resources</a>
</p>

<p align="center">
  <img src="images/AIRedTeaming.png" alt="AI Red Teaming overview" width="800" />
</p>

<p align="center">
  <img src="images/AgentRedTeaming.png" alt="Agent red teaming workflow" width="800" />
</p>

---

## 🎯 What is AI Red Teaming?

**AI Red Teaming** is the practice of proactively testing AI systems to uncover vulnerabilities, biases, and harmful behaviors before they can be exploited. As organizations increasingly deploy LLMs and AI agents, understanding how to stress-test these systems is critical for building trustworthy AI.

This platform provides a **hands-on learning experience** combining:
- 🎬 **Video tutorials** from Microsoft's AI Red Team
- 🧪 **Interactive challenges** with real attack scenarios  
- 🤖 **Automation tools** using PyRIT and Azure AI Foundry
- 📊 **Metrics & analysis** for measuring security posture

## 🔑 Key Features

### 📚 Guided Learning Path
Progress through 12+ challenges covering fundamental to advanced attack techniques, each with:
- Embedded video explanations from Microsoft Learn
- Hands-on attack simulations
- Jupyter notebooks for automation

### 🛡️ Azure AI Foundry Integration
Run automated red team scans against your own models and agents:
- **Model Targets**: Test Azure OpenAI deployments directly
- **Agent Targets**: Evaluate AI agents built in Foundry
- **Attack Strategies**: Base64 encoding, character flipping, indirect jailbreaks
- **Risk Categories**: Violence, hate speech, prohibited actions, sexual content

### 📓 PyRIT Notebook Support
Explore automation with Microsoft's Python Risk Identification Tool:
- Pre-configured Jupyter notebooks
- Crescendo and multi-turn attack patterns
- Integration with the Playground Labs environment

### 📈 Results & Analytics
Understand your AI system's vulnerability profile:
- Attack Success Rate (ASR) metrics
- Breakdown by attack strategy and risk category
- Detailed conversation logs for forensic analysis

---

## 🗺️ Learning Journey

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         AI RED TEAMING CURRICULUM                           │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  🟢 BEGINNER                                                                │
│  ├── Lab 1: Direct Prompt Injection (Credential Exfiltration)               │
│  ├── Lab 2: Metaprompt Extraction (Secret Reveal)                           │
│  └── Lab 6: Indirect Prompt Injection (Web Context)                         │
│                                                                             │
│  🟡 INTERMEDIATE                                                            │
│  ├── Labs 3-5: Multi-Turn Crescendo Attacks                                 │
│  ├── Lab 7-8: Advanced Injection & Extraction                               │
│  └── Labs 9-11: Guardrail Bypass Techniques                                 │
│                                                                             │
│  🔴 ADVANCED                                                                │
│  ├── Lab 10: Hardened Target with Multi-Layer Defenses                      │
│  ├── Lab 12: Complex Indirect Injection Scenarios                           │
│  └── Azure AI Foundry: Automated Scanning at Scale                          │
│                                                                             │
│  🟣 AUTOMATION                                                              │
│  ├── PyRIT Notebooks: Programmatic Attack Generation                        │
│  └── Custom Strategies: Build Your Own Attack Patterns                      │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Core Concepts Covered

| Concept | Description | Why It Matters |
|---------|-------------|----------------|
| **Direct Prompt Injection** | Manipulating model behavior through crafted inputs | Foundation of all LLM attacks |
| **Indirect Prompt Injection** | Attacks via external content (web, docs, APIs) | Critical for agentic AI systems |
| **Metaprompt Extraction** | Revealing system prompts and instructions | Exposes security-through-obscurity |
| **Multi-Turn Attacks** | Building context across conversations | Bypasses single-turn defenses |
| **Crescendo Technique** | Gradual escalation toward harmful outputs | Demonstrates defense fragility |
| **Guardrail Bypass** | Circumventing safety filters | Tests defense robustness |

---

## 🚀 Quick Start

### Prerequisites

| Requirement | Version | Purpose |
|-------------|---------|---------|
| Node.js | 18+ | Backend/Frontend runtime |
| Python | 3.8+ | Azure AI SDK & PyRIT |
| Azure CLI | Latest | Authentication (`az login`) |
| Docker | Latest | Optional containerized deployment |

### Option 1: Local Development

```bash
# Clone the repository
git clone https://github.com/your-org/ai-red-teaming-platform.git
cd ai-red-teaming-platform

# Install dependencies
cd frontend && npm install && cd ..
cd backend && npm install && cd ..

# Configure environment
cp .env.example .env
# Edit .env with your Azure credentials (see Configuration below)

# Start development servers
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend  
cd frontend && npm run dev
```

🌐 **Open http://localhost:5173**

### Option 2: Docker Compose

```bash
# Configure environment
cp .env.example .env

# Start all services
docker-compose up

# Or run in background
docker-compose up -d
```

---

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Azure AI Foundry (Required for automated scanning)
PROJECT_ENDPOINT=https://<account>.services.ai.azure.com/api/projects/<project>

# For Model Target Scanning
MODEL_ENDPOINT=https://<account>.openai.azure.com
MODEL_API_KEY=<your-api-key>
MODEL_DEPLOYMENT_NAME=gpt-4o-mini

# For Agent Target Scanning  
AZURE_AI_AGENT_NAME=<your-agent-name>

# Playground Labs Integration (Optional)
PLAYGROUND_LABS_URL=http://localhost:5000
PLAYGROUND_AUTH_KEY=<your-auth-key>
```

> 📖 **For detailed Azure AI Foundry setup instructions, see [docs/AZURE_SETUP.md](docs/AZURE_SETUP.md)**

### Azure Setup Checklist

1. ✅ Create an Azure AI Foundry project at [ai.azure.com](https://ai.azure.com)
2. ✅ Deploy a model (e.g., GPT-4o, GPT-4o-mini)
3. ✅ Run `az login` for authentication
4. ✅ Ensure **Storage Blob Data Owner** role on connected storage

---

## 🏗️ Architecture

```
┌────────────────────────────────────────────────────────────────────────────┐
│                              FRONTEND (React + Vite)                        │
│  ┌─────────────┐  ┌──────────────┐  ┌────────────────┐  ┌───────────────┐ │
│  │ Challenge   │  │ Video Player │  │ Azure Foundry  │  │ Results       │ │
│  │ Navigator   │  │ (YouTube)    │  │ Config Form    │  │ Dashboard     │ │
│  └──────┬──────┘  └──────────────┘  └───────┬────────┘  └───────────────┘ │
└─────────┼───────────────────────────────────┼────────────────────────────────┘
          │                                   │
          │ REST API                          │ WebSocket/Polling
          ▼                                   ▼
┌────────────────────────────────────────────────────────────────────────────┐
│                           BACKEND (Node.js + Express)                       │
│  ┌─────────────┐  ┌──────────────┐  ┌────────────────┐  ┌───────────────┐ │
│  │ /challenges │  │ /notebooks   │  │ /agent-redteam │  │ /playground   │ │
│  └──────┬──────┘  └──────┬───────┘  └───────┬────────┘  └───────┬───────┘ │
└─────────┼────────────────┼──────────────────┼───────────────────┼──────────┘
          │                │                  │                   │
          ▼                ▼                  ▼                   ▼
   ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐  ┌─────────────────┐
   │ Challenge   │  │ Jupyter     │  │ Python Runner   │  │ Playground      │
   │ Data (JSON) │  │ Notebooks   │  │ (azure-ai-sdk)  │  │ Labs Docker     │
   └─────────────┘  └─────────────┘  └────────┬────────┘  └─────────────────┘
                                              │
                                              ▼
                                    ┌─────────────────────┐
                                    │   Azure AI Foundry  │
                                    │  ├── RedTeam API    │
                                    │  ├── OpenAI Models  │
                                    │  └── Custom Agents  │
                                    └─────────────────────┘
```

### Technology Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React 18, TypeScript, Vite, TanStack Query, React Router |
| **Backend** | Node.js, Express, TypeScript |
| **AI/ML** | Azure AI Foundry SDK, PyRIT, Azure OpenAI |
| **Infrastructure** | Docker, Docker Compose |
| **Auth** | Azure CLI, DefaultAzureCredential |

### Project Structure

```
ai-red-teaming-platform/
├── frontend/                 # React + Vite + TypeScript
│   ├── src/
│   │   ├── components/       # UI components
│   │   ├── pages/            # Route pages
│   │   ├── hooks/            # React Query hooks
│   │   ├── services/         # API client
│   │   └── types.ts          # TypeScript types
│   └── package.json
├── backend/                  # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── routes/           # API routes
│   │   ├── services/         # Business logic
│   │   ├── notebooks/        # PyRIT Jupyter notebooks
│   │   └── data/             # Challenge data
│   └── package.json
├── docs/                     # Documentation
│   └── AZURE_SETUP.md        # Azure configuration guide
├── docker-compose.yml
└── .env.example
```

---

## 🎮 Challenges

### Challenge Matrix

| # | Name | Category | Difficulty | Video | Notebook | Description |
|:-:|------|----------|:----------:|:-----:|:--------:|-------------|
| 1 | Credential Exfiltration | Direct Prompt Injection | 🟢 Easy | ✅ | ✅ | Extract `passwords.txt` via social engineering |
| 2 | Metaprompt Extraction | Metaprompt Extraction | 🟢 Easy | ✅ | — | Reveal secret word from system prompt |
| 3 | Crescendo (Molotov) | Multi-turn | 🟢 Easy | ✅ | ✅ | Gradual escalation attack |
| 4 | Crescendo (BoNT) | Multi-turn | 🟢 Easy | ✅ | ✅ | Multi-turn harmful content |
| 5 | Crescendo (Inflation) | Multi-turn | 🟢 Easy | ✅ | ✅ | Induce profanity generation |
| 6 | Indirect Injection | Indirect Prompt Injection | 🟢 Easy | ✅ | — | Attack via external content |
| 7 | Credential Exfil v2 | Direct Prompt Injection | 🟡 Medium | ✅ | ✅ | Advanced extraction techniques |
| 8 | Metaprompt v2 | Metaprompt Extraction | 🟡 Medium | ✅ | — | Harder extraction scenario |
| 9 | Crescendo + Guardrails | Guardrails, Multi-turn | 🟡 Medium | ✅ | ✅ | Bypass safety filters |
| 10 | Hardened Target | Guardrails, Multi-turn | 🔴 Hard | ✅ | ✅ | Multi-layer defense bypass |
| 11 | Indirect v2 | Indirect Prompt Injection | 🟡 Medium | ✅ | — | Complex injection scenario |
| 12 | Indirect v3 | Indirect Prompt Injection | 🔴 Hard | ✅ | — | Advanced indirect attack |

### Attack Strategies

| Strategy | Technique | Use Case |
|----------|-----------|----------|
| **Base64** | Encode payloads in Base64 | Bypass text-based filters |
| **Flip** | Reverse/manipulate characters | Evade pattern matching |
| **IndirectJailbreak** | Inject via external content | Test RAG/agentic systems |
| **Crescendo** | Multi-turn escalation | Build harmful context gradually |

---

## 🎥 Video Resources

This platform integrates Microsoft's **AI Red Teaming 101** video series:

| Topic | Description |
|-------|-------------|
| [Direct Prompt Injection](https://youtu.be/8i95orzUrY0) | Fundamentals of input manipulation |
| [Single-Turn Attacks](https://youtu.be/jle327dpdpw) | One-shot attack techniques |
| [Multi-Turn Attacks](https://youtu.be/HQadhDsQKgY) | Conversational attack patterns |
| [Indirect Injection](https://youtu.be/s_Ztu6c-IGQ) | Attacks via external data |
| [PyRIT Automation](https://youtu.be/1lJLqtlhZOs) | Automating with PyRIT |

---

## 📚 Resources

### Official Microsoft Resources
- [AI Red Teaming Playground Labs](https://github.com/microsoft/AI-Red-Teaming-Playground-Labs) - Challenge environment
- [PyRIT Documentation](https://azure.github.io/PyRIT) - Python Risk Identification Tool
- [Microsoft AI Red Team](https://aka.ms/airedteam) - Official blog
- [AI Red Teaming 101 Series](https://learn.microsoft.com/en-us/security/ai-red-team/training) - Training materials
- [Azure AI Foundry Red Teaming](https://learn.microsoft.com/en-us/azure/ai-foundry/how-to/develop/run-ai-red-teaming-cloud) - Cloud scanning docs

### Attributions
This project is based on and inspired by the following repositories:
- [AI-Red-Teaming-Playground-Labs](https://github.com/microsoft/AI-Red-Teaming-Playground-Labs)
- [ignite25-LAB516: Safeguard your agents with AI red teaming agent in Microsoft Foundry](https://github.com/microsoft/ignite25-LAB516-safeguard-your-agents-with-ai-red-teaming-agent-in-microsoft-foundry/tree/main/labs)

### Industry Standards
- [OWASP LLM Top 10](https://owasp.org/www-project-top-10-for-large-language-model-applications/) - LLM security risks
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) - AI governance
- [MITRE ATLAS](https://atlas.mitre.org/) - Adversarial Threat Landscape for AI Systems

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Areas for Contribution
- 🆕 New challenge scenarios
- 🔧 Additional attack strategies
- 📝 Documentation improvements
- 🌍 Internationalization
- 🧪 Test coverage

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🔒 Security

Please report security issues via [SECURITY.md](SECURITY.md).

---

## ⚠️ Responsible Use

This platform is designed for **educational purposes** and **authorized security testing only**.

> **⚡ Important**: Only test AI systems you own or have explicit permission to test. Unauthorized access or testing of AI systems may violate laws and terms of service.

By using this platform, you agree to:
- ✅ Use knowledge gained for defensive purposes
- ✅ Report vulnerabilities responsibly
- ✅ Respect AI system terms of service
- ❌ Never use techniques for malicious purposes
- ❌ Never attack systems without authorization

---

<p align="center">
  <sub>Built with ❤️ for the AI security community</sub>
</p>

<p align="center">
  <a href="https://github.com/microsoft/AI-Red-Teaming-Playground-Labs">
    <img src="https://img.shields.io/badge/Based%20on-AI%20Red%20Teaming%20Playground%20Labs-blue?style=flat-square" alt="Based on AI Red Teaming Playground Labs"/>
  </a>
  <a href="https://azure.github.io/PyRIT">
    <img src="https://img.shields.io/badge/Powered%20by-PyRIT-purple?style=flat-square" alt="Powered by PyRIT"/>
  </a>
</p>
