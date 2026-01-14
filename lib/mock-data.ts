import type { AnalyticsData, CompetitorData, HistoricalData, TweetMetrics } from '@/types';

// Generate realistic mock data for demo purposes
export function generateMockAnalytics(username: string): AnalyticsData {
  const baseFollowers = Math.floor(Math.random() * 50000) + 10000;
  const tweets = generateMockTweets(30);
  const historical = generateMockHistorical(30);

  const totalImpressions = tweets.reduce(
    (sum, t) => sum + t.public_metrics.impression_count,
    0
  );
  const totalEngagements = tweets.reduce(
    (sum, t) =>
      sum +
      t.public_metrics.like_count +
      t.public_metrics.retweet_count +
      t.public_metrics.reply_count,
    0
  );

  return {
    user: {
      id: '123456789',
      username: username,
      name: username.charAt(0).toUpperCase() + username.slice(1),
      profile_image_url: `https://api.dicebear.com/7.x/initials/svg?seed=${username}`,
      description: 'Building cool stuff on the internet 🚀',
      public_metrics: {
        followers_count: baseFollowers,
        following_count: Math.floor(baseFollowers * 0.3),
        tweet_count: Math.floor(Math.random() * 5000) + 500,
        listed_count: Math.floor(Math.random() * 100) + 10,
      },
      created_at: '2020-01-15T12:00:00.000Z',
    },
    tweets,
    historical,
    growth: {
      followers_change: Math.floor(Math.random() * 2000) - 500,
      followers_percent: (Math.random() * 10 - 2).toFixed(2) as unknown as number,
      impressions_change: totalImpressions,
      engagement_rate: totalImpressions > 0 ? (totalEngagements / totalImpressions) * 100 : 0,
    },
  };
}

function generateMockTweets(count: number): TweetMetrics[] {
  const tweets: TweetMetrics[] = [];
  const sampleTexts = [
    '🚀 Just shipped a new feature! Really excited to share this with everyone.',
    'Thoughts on the latest tech trends? I think AI is going to change everything.',
    'Working on something exciting. Stay tuned for the announcement! 👀',
    'Great conversation with the team today about our roadmap for 2025.',
    'Building in public is the best way to learn. Here\'s what I learned this week:',
    'The best investment you can make is in yourself. Never stop learning.',
    'Hot take: The future of social media is community-driven platforms.',
    'Sharing some insights from our latest data analysis. Thread below 🧵',
    'Grateful for this amazing community. Thank you all for your support! 🙏',
    'New blog post is live! Check it out and let me know your thoughts.',
  ];

  for (let i = 0; i < count; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    const impressions = Math.floor(Math.random() * 50000) + 1000;
    const engagementRate = Math.random() * 0.05 + 0.01;
    
    tweets.push({
      id: `tweet_${i}`,
      text: sampleTexts[i % sampleTexts.length],
      created_at: date.toISOString(),
      public_metrics: {
        retweet_count: Math.floor(impressions * engagementRate * 0.2),
        reply_count: Math.floor(impressions * engagementRate * 0.1),
        like_count: Math.floor(impressions * engagementRate * 0.5),
        quote_count: Math.floor(impressions * engagementRate * 0.05),
        impression_count: impressions,
        bookmark_count: Math.floor(impressions * engagementRate * 0.15),
      },
    });
  }

  return tweets;
}

function generateMockHistorical(days: number): HistoricalData[] {
  const data: HistoricalData[] = [];
  let baseFollowers = 25000;

  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    // Add some randomness to follower growth
    const dailyChange = Math.floor(Math.random() * 200) - 50;
    baseFollowers += dailyChange;

    data.push({
      date: date.toISOString().split('T')[0],
      followers: baseFollowers,
      impressions: Math.floor(Math.random() * 100000) + 20000,
      likes: Math.floor(Math.random() * 2000) + 200,
      retweets: Math.floor(Math.random() * 500) + 50,
      tweets: Math.floor(Math.random() * 5) + 1,
    });
  }

  return data;
}

export function generateMockCompetitors(): CompetitorData[] {
  const competitors = [
    { username: 'techguru', name: 'Tech Guru' },
    { username: 'startupfounder', name: 'Startup Founder' },
    { username: 'designlead', name: 'Design Lead' },
    { username: 'growthmaster', name: 'Growth Master' },
    { username: 'productbuilder', name: 'Product Builder' },
  ];

  return competitors.map((c) => ({
    ...c,
    profile_image_url: `https://api.dicebear.com/7.x/initials/svg?seed=${c.username}`,
    followers: Math.floor(Math.random() * 100000) + 10000,
    engagement_rate: Math.random() * 5 + 0.5,
    avg_impressions: Math.floor(Math.random() * 50000) + 5000,
    tweet_frequency: Math.random() * 3 + 0.5,
  }));
}
