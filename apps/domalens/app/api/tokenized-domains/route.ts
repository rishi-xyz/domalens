import { NextRequest, NextResponse } from 'next/server';
import { SubgraphService } from '../../../src/graphql';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function GET(req: NextRequest) {
  try {
    // Use the existing SubgraphService class
    const subgraphService = new SubgraphService();
    
    // Fetch tokenized names using the existing method
    const tokenizedNames = await subgraphService.getTokenizedNames(0, 5);

    return NextResponse.json({ 
      names: tokenizedNames,
      count: tokenizedNames.length 
    });

  } catch (error) {
    console.error('Error fetching tokenized domains:', error);
    return NextResponse.json(
      { error: 'Failed to fetch tokenized domains' },
      { status: 500 }
    );
  }
}
