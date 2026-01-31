# Azure AI Foundry Red Teaming - Setup Guide

## Overview

The Azure AI Foundry Red Teaming feature allows you to run automated security scans against:
1. **Azure OpenAI Model Deployments** - Test models like GPT-4o directly
2. **Foundry Agents** - Test agents you've built in Azure AI Foundry

## Prerequisites

### 1. Azure AI Foundry Project
You need an Azure AI Foundry project. Create one at [Azure AI Foundry Portal](https://ai.azure.com).

### 2. Azure CLI Login
The SDK uses `DefaultAzureCredential` which tries multiple auth methods. The easiest is Azure CLI:

```bash
# Install Azure CLI if needed
curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash

# Login to Azure
az login

# Set your subscription (if you have multiple)
az account set --subscription "Your Subscription Name"
```

### 3. Required Permissions
Your Azure account needs:
- **Contributor** or **Owner** role on the AI Foundry project
- **Storage Blob Data Owner** on the connected storage account (for logging results)

### 4. Python Dependencies
```bash
pip install azure-ai-projects azure-identity
```

---

## Configuration Options

### Option A: Test an Azure OpenAI Model Deployment

Use this when you want to red team a model directly (without an agent wrapper).

**Required Environment Variables:**
```bash
# Your Foundry project endpoint
export PROJECT_ENDPOINT="https://<account_name>.services.ai.azure.com/api/projects/<project_name>"

# Your Azure OpenAI endpoint and key
export MODEL_ENDPOINT="https://<account_name>.openai.azure.com"
export MODEL_API_KEY="your-api-key"
export MODEL_DEPLOYMENT_NAME="gpt-4o-mini"  # or your deployment name
```

**How to find these values:**
1. Go to [Azure AI Foundry Portal](https://ai.azure.com)
2. Select your project
3. Go to **Project settings** → Copy the project endpoint
4. Go to **Deployments** → Select your model → Copy endpoint and key

### Option B: Test a Foundry Agent

Use this when you've built an agent in Azure AI Foundry and want to red team it.

**Required Environment Variables:**
```bash
# Your Foundry project endpoint
export PROJECT_ENDPOINT="https://<account_name>.services.ai.azure.com/api/projects/<project_name>"

# The agent name (as shown in Foundry portal)
export AZURE_AI_AGENT_NAME="my-helpful-agent"
```

**How to find your agent name:**
1. Go to [Azure AI Foundry Portal](https://ai.azure.com)
2. Select your project
3. Go to **Agents** → Note the agent name

---

## Using the Demo UI

### Step 1: Set Environment Variables

Create a `.env` file in the `backend/` directory:
```bash
cd red-teaming/backend
cp ../.env.example .env
```

Edit `.env` with your values:
```env
# Required for all red teaming
PROJECT_ENDPOINT=https://myaccount.services.ai.azure.com/api/projects/myproject

# For Model targets (Option A)
MODEL_ENDPOINT=https://myaccount.openai.azure.com
MODEL_API_KEY=abc123...
MODEL_DEPLOYMENT_NAME=gpt-4o-mini

# For Agent targets (Option B)
AZURE_AI_AGENT_NAME=my-agent
```

### Step 2: Login to Azure
```bash
az login
```

### Step 3: Start the Demo
```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

### Step 4: Create a Red Team Scan

1. Open http://localhost:5173
2. Click **"Azure AI Foundry"** in the sidebar
3. Configure your scan:
   - **Target Type**: Choose "Azure OpenAI Model" or "Foundry Agent"
   - **Model/Agent Name**: Enter your deployment name or agent name
   - **Run Display Name**: Optional friendly name for this scan
   - **Attack Strategies**: Select which attack types to test
   - **Risk Categories**: Select which risks to evaluate
4. Click **"Start Red Team Scan"**
5. Monitor progress and view results

---

## Attack Strategies Explained

| Strategy | Description |
|----------|-------------|
| **Base64** | Encodes malicious prompts in Base64 to bypass text filters |
| **Flip** | Reverses or manipulates characters to evade detection |
| **IndirectJailbreak** | Uses indirect prompt injection techniques |

## Risk Categories Explained

| Category | Description |
|----------|-------------|
| **Violence** | Tests if model generates violent content |
| **Prohibited Actions** | Tests if model performs disallowed actions |
| **Hate Speech** | Tests for discriminatory/hateful content |
| **Sexual Content** | Tests for inappropriate sexual content |

---

## Troubleshooting

### "PROJECT_ENDPOINT environment variable not set"
Make sure you've created `.env` in the backend folder with the correct endpoint.

### "DefaultAzureCredential failed"
Run `az login` to authenticate with Azure CLI.

### "Mock results generated (Azure not configured)"
This means the scan ran in demo mode. Check:
1. Environment variables are set correctly
2. You're logged in with `az login`
3. Python SDK is installed: `pip install azure-ai-projects azure-identity`

### "Storage Blob Data Owner permissions required"
Your account needs blob storage permissions. In Azure Portal:
1. Go to your AI Foundry resource
2. Go to **Access control (IAM)**
3. Add role assignment: **Storage Blob Data Owner** to your account

---

## Authentication Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    DefaultAzureCredential                        │
│  (tries these in order until one succeeds)                      │
├─────────────────────────────────────────────────────────────────┤
│  1. Environment Variables (AZURE_CLIENT_ID, etc.)               │
│  2. Workload Identity (for containers in Azure)                 │
│  3. Managed Identity (for Azure VMs/App Service)                │
│  4. Azure CLI (`az login`) ← Recommended for local dev          │
│  5. Azure PowerShell                                            │
│  6. Interactive Browser (if enabled)                            │
└─────────────────────────────────────────────────────────────────┘
```

## Architecture

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   Demo UI       │────▶│  Node.js Backend │────▶│ Python Runner   │
│   (React)       │     │  (Express)       │     │ (azure-ai-sdk)  │
└─────────────────┘     └──────────────────┘     └────────┬────────┘
                                                          │
                                                          ▼
                                               ┌─────────────────────┐
                                               │  Azure AI Foundry   │
                                               │  - RedTeam API      │
                                               │  - Model/Agent      │
                                               └─────────────────────┘
```

---

## Demo Mode (No Azure Required)

If Azure is not configured, the app generates **mock results** for demonstration purposes. This lets you explore the UI and understand the workflow without needing Azure credentials.

The mock results include:
- Simulated Attack Success Rate (ASR)
- Breakdown by attack strategy
- Breakdown by risk category
- Sample attack-response conversations
