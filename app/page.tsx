'use client';

import { useState } from 'react';

export default function Home() {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedExample, setSelectedExample] = useState('');

  const examples = [
    {
      category: 'Contract Analysis',
      query: 'Analyze this non-compete clause: "Employee agrees not to compete with Company for 2 years within 50 miles after employment ends."',
    },
    {
      category: 'Legal Research',
      query: 'What is the doctrine of promissory estoppel and when does it apply?',
    },
    {
      category: 'Clause Generation',
      query: 'Generate a confidentiality clause for a software development agreement',
    },
    {
      category: 'Compliance Check',
      query: 'What are the GDPR requirements for collecting user email addresses?',
    },
    {
      category: 'Case Summary',
      query: 'Summarize the key principles from Hadley v. Baxendale regarding contract damages',
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResponse('');

    try {
      const res = await fetch('/api/legal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to process query');
      }

      setResponse(data.response);
    } catch (error) {
      setResponse(
        `Error: ${error instanceof Error ? error.message : 'An error occurred processing your query'}`
      );
    } finally {
      setLoading(false);
    }
  };

  const loadExample = (exampleQuery: string) => {
    setQuery(exampleQuery);
    setSelectedExample(exampleQuery);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            ⚖️ Legal AI Agent System
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Multi-agent legal AI system powered by LangChain and LangGraph.
            Featuring specialized agents for research, contract analysis, compliance, and more.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Query Section */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="query" className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-200">
                    Your Legal Query
                  </label>
                  <textarea
                    id="query"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ask about contracts, legal concepts, compliance requirements, or request clause generation..."
                    rows={6}
                    className="w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-600 rounded-lg
                             focus:ring-2 focus:ring-blue-500 focus:border-transparent
                             bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100
                             placeholder-slate-400 dark:placeholder-slate-500
                             transition-all duration-200"
                    disabled={loading}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading || !query.trim()}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white
                           py-3 px-6 rounded-lg font-semibold text-lg
                           hover:from-blue-700 hover:to-purple-700
                           disabled:opacity-50 disabled:cursor-not-allowed
                           transform transition-all duration-200 hover:scale-[1.02]
                           shadow-lg hover:shadow-xl"
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    '🔍 Analyze with AI Agents'
                  )}
                </button>
              </form>

              {/* Response Section */}
              {response && (
                <div className="mt-6 p-6 bg-slate-50 dark:bg-slate-700/50 rounded-lg border-2 border-slate-200 dark:border-slate-600">
                  <h3 className="text-lg font-semibold mb-3 text-slate-800 dark:text-slate-100">
                    Agent Response:
                  </h3>
                  <div className="prose dark:prose-invert max-w-none">
                    <pre className="whitespace-pre-wrap text-sm text-slate-700 dark:text-slate-200 font-sans">
                      {response}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Example Queries */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6">
              <h3 className="text-lg font-semibold mb-4 text-slate-800 dark:text-slate-100">
                📋 Example Queries
              </h3>
              <div className="space-y-2">
                {examples.map((example, idx) => (
                  <button
                    key={idx}
                    onClick={() => loadExample(example.query)}
                    className={`w-full text-left p-3 rounded-lg transition-all duration-200
                              ${selectedExample === example.query
                                ? 'bg-blue-100 dark:bg-blue-900/30 border-2 border-blue-500'
                                : 'bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 border-2 border-transparent'
                              }`}
                  >
                    <div className="font-semibold text-sm text-blue-600 dark:text-blue-400 mb-1">
                      {example.category}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                      {example.query}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Agent Info */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6">
              <h3 className="text-lg font-semibold mb-4 text-slate-800 dark:text-slate-100">
                🤖 Available Agents
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <span className="mr-2">🔍</span>
                  <span className="text-slate-600 dark:text-slate-300">
                    <strong>Legal Researcher:</strong> Case law & statutes
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">📄</span>
                  <span className="text-slate-600 dark:text-slate-300">
                    <strong>Contract Analyzer:</strong> Terms & risks
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✍️</span>
                  <span className="text-slate-600 dark:text-slate-300">
                    <strong>Clause Generator:</strong> Contract clauses
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✅</span>
                  <span className="text-slate-600 dark:text-slate-300">
                    <strong>Compliance Checker:</strong> Regulations
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">📚</span>
                  <span className="text-slate-600 dark:text-slate-300">
                    <strong>Case Summarizer:</strong> Legal decisions
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">💬</span>
                  <span className="text-slate-600 dark:text-slate-300">
                    <strong>User Interviewer:</strong> Clarifying questions
                  </span>
                </li>
              </ul>
            </div>

            {/* Disclaimer */}
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-200 dark:border-yellow-700 rounded-2xl p-6">
              <h3 className="text-sm font-semibold mb-2 text-yellow-800 dark:text-yellow-300">
                ⚠️ Important Notice
              </h3>
              <p className="text-xs text-yellow-700 dark:text-yellow-400">
                This system provides general legal information only and does not constitute legal advice.
                Always consult a qualified attorney for specific legal matters.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-slate-500 dark:text-slate-400">
          <p>Built with LangChain, LangGraph, Next.js, and OpenAI</p>
          <p className="mt-2">Production-quality multi-agent legal AI system</p>
        </footer>
      </div>
    </div>
  );
}
