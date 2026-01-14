import { NextRequest, NextResponse } from 'next/server';
import { createXClient } from '@/lib/x-api';
import type { CompetitorData } from '@/types';

export async function POST(request: NextRequest) {
  try {
    let body;
    try {
      body = await request.json();
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid JSON in request body' },
        { status: 400 }
      );
    }

    const { usernames, token } = body;

    if (!usernames || !Array.isArray(usernames)) {
      return NextResponse.json(
        { error: 'Usernames array is required' },
        { status: 400 }
      );
    }

    const bearerToken = token || process.env.X_BEARER_TOKEN;

    // If no API key, return mock data
    if (!bearerToken) {
      const mockCompetitors: CompetitorData[] = usernames.map((username: string) => ({
        username,
        name: username.charAt(0).toUpperCase() + username.slice(1),
        profile_image_url: `https://api.dicebear.com/7.x/initials/svg?seed=${username}`,
        followers: Math.floor(Math.random() * 100000) + 10000,
        engagement_rate: Math.random() * 5 + 0.5,
        avg_impressions: Math.floor(Math.random() * 50000) + 5000,
        tweet_frequency: Math.random() * 3 + 0.5,
      }));
      return NextResponse.json(mockCompetitors);
    }

    const client = createXClient(bearerToken);
    const competitors: CompetitorData[] = [];

    for (const username of usernames) {
      const analytics = await client.getFullAnalytics(username);
      if (analytics) {
        const totalImpressions = analytics.tweets.reduce(
          (sum, t) => sum + t.public_metrics.impression_count,
          0
        );
        const avgImpressions = analytics.tweets.length > 0
          ? totalImpressions / analytics.tweets.length
          : 0;

        // Calculate tweet frequency (tweets per day in the period)
        const dates = analytics.tweets.map(t => new Date(t.created_at).getTime());
        const dateRange = dates.length > 1
          ? (Math.max(...dates) - Math.min(...dates)) / (1000 * 60 * 60 * 24)
          : 1;
        const tweetFrequency = analytics.tweets.length / Math.max(dateRange, 1);

        competitors.push({
          username: analytics.user.username,
          name: analytics.user.name,
          profile_image_url: analytics.user.profile_image_url,
          followers: analytics.user.public_metrics.followers_count,
          engagement_rate: analytics.growth.engagement_rate,
          avg_impressions: avgImpressions,
          tweet_frequency: tweetFrequency,
        });
      }
    }

    return NextResponse.json(competitors);
  } catch (error) {
    console.error('Competitor API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch competitor data' },
      { status: 500 }
    );
  }
}
