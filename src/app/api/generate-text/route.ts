import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { details } = await request.json();

    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a creative greeting card message writer. Write warm, personal, and heartfelt messages.',
        },
        {
          role: 'user',
          content: `Write a ${details.occasion} message for ${details.recipientName}. 
          Relationship: ${details.relationship}. 
          Additional context: ${details.additionalDetails}. 
          Keep it personal, warm, and under 200 words.`,
        },
      ],
      max_tokens: 300,
      temperature: 0.8,
    });

    const message = response.choices[0]?.message?.content || '';

    return NextResponse.json({
      success: true,
      message,
    });
  } catch (error) {
    console.error('Error generating text:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate message' },
      { status: 500 }
    );
  }
}
