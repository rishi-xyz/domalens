import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../src/database/client';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

// GET - Fetch user subscriptions
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    // Fetch subscriptions from database
    const subscriptions = await prisma.subscription.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json({ 
      subscriptions,
      count: subscriptions.length 
    });

  } catch (error) {
    console.error('Error fetching subscriptions:', error);
    return NextResponse.json(
      { error: 'Database connection failed. Please try again later.' },
      { status: 500 }
    );
  }
}

// POST - Create a new subscription
export async function POST(req: NextRequest) {
  try {
    const { domain, chatId } = await req.json();

    if (!domain) {
      return NextResponse.json(
        { error: 'Domain is required' },
        { status: 400 }
      );
    }

    // Check if subscription already exists for this domain
    const existingSubscription = await prisma.subscription.findFirst({
      where: {
        domain: domain
      }
    });

    if (existingSubscription) {
      return NextResponse.json(
        { error: 'Subscription already exists for this domain' },
        { status: 409 }
      );
    }

    // Create new subscription with empty chatId as requested
    const subscription = await prisma.subscription.create({
      data: {
        domain: domain,
        chatId: chatId || null // Empty chatId as requested
      }
    });

    return NextResponse.json({ 
      subscription,
      message: 'Subscription created successfully'
    });

  } catch (error) {
    console.error('Error creating subscription:', error);
    return NextResponse.json(
      { error: 'Database connection failed. Please try again later.' },
      { status: 500 }
    );
  }
}

// DELETE - Remove a subscription
export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const subscriptionId = searchParams.get('subscriptionId');

    if (!subscriptionId) {
      return NextResponse.json(
        { error: 'Subscription ID is required' },
        { status: 400 }
      );
    }

    await prisma.subscription.delete({
      where: {
        subscriptionId: subscriptionId
      }
    });

    return NextResponse.json({ 
      message: 'Subscription deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting subscription:', error);
    return NextResponse.json(
      { error: 'Database connection failed. Please try again later.' },
      { status: 500 }
    );
  }
}
