/**
 * API Route for Legal AI Agent System
 * Handles incoming queries and orchestrates agent workflow
 */

import { NextRequest, NextResponse } from 'next/server';
import { executeLegalWorkflow } from '@/lib/workflow';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query } = body;

    // Validate input
    if (!query || typeof query !== 'string') {
      return NextResponse.json(
        { error: 'Query is required and must be a string' },
        { status: 400 }
      );
    }

    if (query.length > 5000) {
      return NextResponse.json(
        { error: 'Query is too long (max 5000 characters)' },
        { status: 400 }
      );
    }

    // Check for OpenAI API key
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        {
          error: 'OpenAI API key not configured',
          response: 'Demo Mode: The system would analyze your query using specialized legal AI agents.\n\nTo enable full functionality, set the OPENAI_API_KEY environment variable.\n\nYour query: ' + query
        },
        { status: 200 }
      );
    }

    // Execute the workflow
    const response = await executeLegalWorkflow(query);

    return NextResponse.json({
      response,
      success: true,
    });
  } catch (error) {
    console.error('Error processing legal query:', error);

    return NextResponse.json(
      {
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

// Health check endpoint
export async function GET() {
  return NextResponse.json({
    status: 'operational',
    agents: [
      'orchestrator',
      'researcher',
      'contract_analyzer',
      'clause_generator',
      'compliance_checker',
      'case_summarizer',
      'user_interviewer',
    ],
    version: '1.0.0',
  });
}
