import { NextRequest, NextResponse } from 'next/server';
import { generateIqraResponse } from '@/lib/ai-engine';

// API endpoint for chat interface
export async function POST(request: NextRequest) {
  try {
    const { message, history } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    const response = await generateIqraResponse(
      message,
      history || []
    );

    return NextResponse.json({
      success: true,
      response: response
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate response' },
      { status: 500 }
    );
  }
}
