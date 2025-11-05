# Legal AI Agent System

A production-quality, modular multi-agent Legal AI system built with **LangChain**, **LangGraph**, **Next.js**, and **OpenAI**. This system demonstrates advanced AI agent orchestration, specialized task routing, and real-world safety measures for legal information processing.

## 🎯 Overview

This system implements a sophisticated multi-agent architecture where an **Orchestrator Agent** analyzes incoming queries and routes them to specialized sub-agents:

- **Legal Researcher**: Finds relevant case law, statutes, and legal precedents
- **Contract Analyzer**: Analyzes contract terms, identifies risks, and spots red flags
- **Clause Generator**: Generates contract clauses and legal templates
- **Compliance Checker**: Verifies regulatory compliance requirements
- **Case Summarizer**: Summarizes legal cases and court decisions
- **User Interviewer**: Gathers detailed information through clarifying questions

## 🏗️ Architecture

### Agent System
- **BaseAgent**: Abstract base class providing common functionality (safety checks, LLM invocation, message formatting)
- **Specialized Agents**: Each agent inherits from BaseAgent and implements domain-specific logic
- **Orchestrator**: Routes queries and synthesizes multi-agent responses

### Workflow Orchestration (LangGraph)
- **State Graph**: Manages agent execution flow and state transitions
- **Conditional Routing**: Dynamic agent selection based on query analysis
- **Synthesis Node**: Combines responses from multiple agents

### Safety & Ethics
- Query safety validation
- Rejection of potentially illegal activity requests
- Mandatory legal disclaimers
- Confidentiality considerations
- Professional boundaries enforcement

## 📂 Project Structure

```
legal-ai-agent-system/
├── lib/
│   ├── agents/
│   │   ├── baseAgent.ts          # Base agent class with common functionality
│   │   ├── orchestrator.ts       # Main orchestrator and router
│   │   ├── researcher.ts         # Legal research agent
│   │   ├── contractAnalyzer.ts   # Contract analysis agent
│   │   ├── clauseGenerator.ts    # Clause generation agent
│   │   ├── complianceChecker.ts  # Compliance verification agent
│   │   ├── caseSummarizer.ts     # Case summarization agent
│   │   ├── interviewer.ts        # User interview agent
│   │   ├── types.ts              # TypeScript type definitions
│   │   ├── prompts.ts            # Agent system prompts
│   │   └── index.ts              # Agent factory and exports
│   └── workflow/
│       ├── graph.ts              # LangGraph workflow definition
│       └── index.ts              # Workflow exports
├── app/
│   ├── api/
│   │   └── legal/
│   │       └── route.ts          # API endpoint for queries
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Main UI
│   └── globals.css               # Global styles
├── package.json
├── tsconfig.json
├── next.config.mjs
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- OpenAI API key

### Installation

1. Clone and install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your OpenAI API key:
```
OPENAI_API_KEY=your_openai_api_key_here
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm start
```

## 💡 Usage Examples

### Contract Analysis
```
Query: "Analyze this non-compete clause: Employee agrees not to compete
with Company for 2 years within 50 miles after employment ends."

Response: [Contract Analyzer provides detailed risk assessment,
enforceability analysis, and recommendations]
```

### Legal Research
```
Query: "What is the doctrine of promissory estoppel and when does it apply?"

Response: [Legal Researcher explains concept, provides case law,
and discusses jurisdictional variations]
```

### Clause Generation
```
Query: "Generate a confidentiality clause for a software development agreement"

Response: [Clause Generator creates multiple clause options with explanations]
```

### Compliance Check
```
Query: "What are the GDPR requirements for collecting user email addresses?"

Response: [Compliance Checker outlines requirements, risks, and recommendations]
```

## 🔧 Technical Implementation

### Agent Communication Flow

1. **User Query** → Orchestrator Agent
2. **Orchestrator** → Analyzes query and determines routing
3. **Routing** → Specialized agent(s) execute
4. **Synthesis** → Orchestrator combines responses
5. **Response** → User receives comprehensive answer

### LangGraph State Management

```typescript
interface AgentState {
  messages: AgentMessage[];
  userQuery: string;
  context: string;
  currentAgent: string;
  routingDecision?: string;
  researchResults?: string;
  contractAnalysis?: string;
  // ... other agent results
  finalResponse?: string;
}
```

### Safety Mechanisms

- **Input validation**: Query length limits, type checking
- **Content filtering**: Illegal activity detection
- **Professional boundaries**: Clear disclaimers on all outputs
- **Error handling**: Graceful degradation and user feedback

## 🧪 Testing

The system includes comprehensive error handling and validation:

- Input sanitization
- Safety checks at multiple levels
- Graceful failure modes
- Detailed error messages

## 📊 Code Metrics

- **~500 lines** of core agent logic (excluding UI)
- **7 specialized agents** with distinct responsibilities
- **Modular architecture** with clear separation of concerns
- **Type-safe** implementation with TypeScript
- **Production-ready** error handling and logging

## 🔐 Security & Ethics

This system implements multiple safety layers:

1. **Query Safety Checks**: Validates requests before processing
2. **Illegal Activity Rejection**: Refuses assistance with unlawful activities
3. **Professional Disclaimers**: All responses include legal disclaimers
4. **Information-Only**: System provides information, not legal advice
5. **Privacy Considerations**: No data persistence or tracking

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (React, TypeScript)
- **AI Orchestration**: LangChain, LangGraph
- **LLM**: OpenAI GPT-4
- **Styling**: Tailwind CSS
- **Deployment**: Vercel-ready

## 📈 Future Enhancements

Potential extensions:
- Vector database integration for case law search
- Document upload and parsing
- Multi-turn conversations with memory
- Jurisdiction-specific routing
- Citation verification
- Integration with legal databases (Westlaw, LexisNexis)

## ⚖️ Legal Disclaimer

**IMPORTANT**: This system provides general legal information only and does not constitute legal advice. It is not a substitute for consultation with a qualified attorney. Users should always consult legal professionals for specific legal matters.

## 📄 License

This project is provided as-is for educational and demonstrative purposes.

## 🤝 Contributing

This is a demonstration project. For production use, additional features would be needed:
- Comprehensive testing suite
- Enhanced security measures
- Legal database integrations
- Jurisdiction-specific logic
- Professional legal review

---

**Built with**: LangChain • LangGraph • Next.js • TypeScript • OpenAI • Tailwind CSS