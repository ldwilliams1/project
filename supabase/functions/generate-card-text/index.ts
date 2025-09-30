import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

interface GenerateTextRequest {
  cardId: string;
  recipientName: string;
  relationship?: string;
  occasion: string;
  additionalDetails?: string;
  tone?: 'heartfelt' | 'funny' | 'formal' | 'casual';
  isEdit?: boolean;
  originalText?: string;
  editInstruction?: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const openaiApiKey = Deno.env.get('OPENAI_API_KEY');
    if (!openaiApiKey) {
      return new Response(
        JSON.stringify({ error: 'OpenAI API key not configured' }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: 'Missing authorization header' }),
        {
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        {
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const body: GenerateTextRequest = await req.json();
    const {
      cardId,
      recipientName,
      relationship,
      occasion,
      additionalDetails,
      tone = 'heartfelt',
      isEdit = false,
      originalText,
      editInstruction,
    } = body;

    let systemPrompt = '';
    let userPrompt = '';

    if (isEdit && originalText && editInstruction) {
      systemPrompt = 'You are a greeting card message editor. Revise the provided message according to the user\'s instruction while preserving the core meaning and sentiment. Keep it concise (2-4 sentences).';
      userPrompt = `Original message: "${originalText}"\n\nEdit instruction: ${editInstruction}\n\nProvide only the revised message, nothing else.`;
    } else {
      systemPrompt = `You are a creative greeting card message writer. Write personalized, ${tone} messages for greeting cards. Keep messages concise (2-4 sentences), heartfelt, and always mention the recipient's name. Match the tone and occasion perfectly.`;
      
      const relationshipText = relationship ? ` who is your ${relationship}` : '';
      const detailsText = additionalDetails ? ` Additional context: ${additionalDetails}` : '';
      
      userPrompt = `Write a ${tone} ${occasion} message for ${recipientName}${relationshipText}.${detailsText}\n\nProvide only the greeting message, nothing else.`;
    }

    const openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openaiApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        max_tokens: 150,
        temperature: 0.8,
      }),
    });

    if (!openaiResponse.ok) {
      const error = await openaiResponse.text();
      console.error('OpenAI API error:', error);
      return new Response(
        JSON.stringify({ error: 'Failed to generate text' }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const openaiData = await openaiResponse.json();
    const messageText = openaiData.choices[0].message.content.trim();

    const { error: updateError } = await supabase
      .from('cards')
      .update({
        message_text: messageText,
        updated_at: new Date().toISOString(),
      })
      .eq('id', cardId)
      .eq('user_id', user.id);

    if (updateError) {
      console.error('Update error:', updateError);
      return new Response(
        JSON.stringify({ error: 'Failed to update card' }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        messageText: messageText,
        cardId: cardId,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Internal server error' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});