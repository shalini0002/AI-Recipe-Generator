import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key is not configured' },
        { status: 500 }
      );
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are a professional chef and recipe creator. Generate detailed, practical recipes based on user requests. 
          Always respond with a JSON object containing the following structure:
          {
            "title": "Recipe Title",
            "ingredients": ["ingredient 1", "ingredient 2", ...],
            "instructions": ["step 1", "step 2", ...],
            "cookingTime": "X minutes",
            "difficulty": "Easy/Medium/Hard",
            "servings": "X servings"
          }
          
          Make sure the recipe is:
          - Practical and achievable
          - Includes specific measurements
          - Has clear, step-by-step instructions
          - Provides realistic cooking time and difficulty level
          - Serves a reasonable number of people (2-6 servings typically)`
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 512,
    });

    const responseContent = completion.choices[0]?.message?.content;
    
    if (!responseContent) {
      throw new Error('No response from OpenAI');
    }

    // Try to parse the JSON response
    let recipe;
    try {
      recipe = JSON.parse(responseContent);
    } catch {
      // If parsing fails, create a fallback recipe
      recipe = {
        title: "Custom Recipe",
        ingredients: ["Ingredients will be listed here"],
        instructions: ["Instructions will be provided"],
        cookingTime: "30 minutes",
        difficulty: "Medium",
        servings: "4 servings"
      };
    }

    // Validate the recipe structure
    if (!recipe.title || !recipe.ingredients || !recipe.instructions) {
      throw new Error('Invalid recipe structure');
    }

    return NextResponse.json({ recipe });

  } catch (error: unknown) {
    console.error('Error generating recipe:', error);

    type OpenAIErrorShape = {
      type?: string;
      code?: string;
      status?: number;
      statusCode?: number;
      error?: {
        type?: string;
        code?: string;
      };
    };

    const openAiErr = error as OpenAIErrorShape;
    const openAiErrorType: string | undefined = openAiErr?.type || openAiErr?.error?.type;
    const openAiErrorCode: string | undefined = openAiErr?.code || openAiErr?.error?.code;
    const statusFromError: number | undefined = openAiErr?.status || openAiErr?.statusCode;

    // Handle quota and rate limit errors explicitly
    if (
      statusFromError === 429 ||
      openAiErrorCode === 'insufficient_quota' ||
      openAiErrorType === 'insufficient_quota' ||
      openAiErrorType === 'rate_limit_exceeded'
    ) {
      return NextResponse.json(
        {
          error: 'OpenAI quota or rate limit exceeded. Add billing/credits to your OpenAI account or try again later.',
          code: openAiErrorCode || openAiErrorType || 'rate_limited'
        },
        { status: 429 }
      );
    }

    // Model not found or deprecation
    if (openAiErrorType === 'model_not_found') {
      return NextResponse.json(
        { error: 'The requested model is unavailable. Please update to a supported model.' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to generate recipe' },
      { status: 500 }
    );
  }
} 