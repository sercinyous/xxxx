import { NextRequest, NextResponse } from 'next/server';
import { createXClient } from '@/lib/x-api';
import { generateMockAnalytics } from '@/lib/mock-data';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const username = searchParams.get('username');
  const useMock = searchParams.get('mock') === 'true';
  const bearerToken = searchParams.get('token') || process.env.X_BEARER_TOKEN;

  if (!username) {
    return NextResponse.json(
      { error: 'Username is required' },
      { status: 400 }
    );
  }

  // Use mock data if requested or if no API key
  if (useMock || !bearerToken) {
    const mockData = generateMockAnalytics(username);
    return NextResponse.json(mockData);
  }

  try {
    const client = createXClient(bearerToken);
    const analytics = await client.getFullAnalytics(username);

    if (!analytics) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(analytics);
  } catch (error) {
    console.error('API Error:', error);
    // Fall back to mock data on error
    const mockData = generateMockAnalytics(username);
    return NextResponse.json({ ...mockData, _isMock: true });
  }
}
