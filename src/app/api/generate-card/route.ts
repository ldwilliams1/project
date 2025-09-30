import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { details, styleId } = await request.json();

    // Generate image prompt based on card details
    const prompt = `Create a beautiful greeting card design for ${details.occasion} 
    for ${details.recipientName}. Relationship: ${details.relationship}. 
    Additional details: ${details.additionalDetails}. 
    Style: ${styleId}. Make it warm, personal, and aesthetically pleasing.`;

    const response = await openai.images.generate({
      model: 'dall-e-3',
      prompt,
      n: 1,
      size: '1024x1024',
      quality: 'standard',
    });

    const imageUrl = response.data[0]?.url;

    return NextResponse.json({
      success: true,
      imageUrl,
      prompt,
    });
  } catch (error) {
    console.error('Error generating card:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate card image' },
      { status: 500 }
    );
  }
}
