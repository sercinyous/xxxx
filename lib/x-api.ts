import { TwitterApi } from 'twitter-api-v2';
import type { UserMetrics, TweetMetrics, AnalyticsData, HistoricalData } from '@/types';

export class XApiClient {
  private client: TwitterApi;

  constructor(bearerToken: string) {
    this.client = new TwitterApi(bearerToken);
  }

  async getUserByUsername(username: string): Promise<UserMetrics | null> {
    try {
      const user = await this.client.v2.userByUsername(username, {
        'user.fields': [
          'id',
          'name',
          'username',
          'profile_image_url',
          'description',
          'public_metrics',
          'created_at',
        ],
      });

      if (!user.data) return null;

      const metrics = user.data.public_metrics;

      return {
        id: user.data.id,
        username: user.data.username,
        name: user.data.name,
        profile_image_url: user.data.profile_image_url || '',
        description: user.data.description || '',
        public_metrics: {
          followers_count: metrics?.followers_count ?? 0,
          following_count: metrics?.following_count ?? 0,
          tweet_count: metrics?.tweet_count ?? 0,
          listed_count: metrics?.listed_count ?? 0,
        },
        created_at: user.data.created_at || '',
      };
    } catch (error) {
      console.error('Error fetching user:', error);
      return null;
    }
  }

  async getUserTweets(userId: string, maxResults = 100): Promise<TweetMetrics[]> {
    try {
      const tweets = await this.client.v2.userTimeline(userId, {
        max_results: maxResults,
        'tweet.fields': ['created_at', 'public_metrics', 'text'],
      });

      return tweets.data.data?.map((tweet) => ({
        id: tweet.id,
        text: tweet.text,
        created_at: tweet.created_at || '',
        public_metrics: {
          retweet_count: tweet.public_metrics?.retweet_count || 0,
          reply_count: tweet.public_metrics?.reply_count || 0,
          like_count: tweet.public_metrics?.like_count || 0,
          quote_count: tweet.public_metrics?.quote_count || 0,
          impression_count: tweet.public_metrics?.impression_count || 0,
          bookmark_count: tweet.public_metrics?.bookmark_count || 0,
        },
      })) || [];
    } catch (error) {
      console.error('Error fetching tweets:', error);
      return [];
    }
  }

  async getFullAnalytics(username: string): Promise<AnalyticsData | null> {
    const user = await this.getUserByUsername(username);
    if (!user) return null;

    const tweets = await this.getUserTweets(user.id);

    // Calculate metrics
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
    const engagementRate =
      totalImpressions > 0 ? (totalEngagements / totalImpressions) * 100 : 0;

    // Generate historical data from tweets
    const historical = this.generateHistoricalData(tweets);

    return {
      user,
      tweets,
      historical,
      growth: {
        followers_change: 0, // Would need stored data for comparison
        followers_percent: 0,
        impressions_change: totalImpressions,
        engagement_rate: engagementRate,
      },
    };
  }

  private generateHistoricalData(tweets: TweetMetrics[]): HistoricalData[] {
    const dailyData: Record<string, HistoricalData> = {};

    tweets.forEach((tweet) => {
      const date = tweet.created_at.split('T')[0];
      if (!dailyData[date]) {
        dailyData[date] = {
          date,
          followers: 0,
          impressions: 0,
          likes: 0,
          retweets: 0,
          tweets: 0,
        };
      }
      dailyData[date].impressions += tweet.public_metrics.impression_count;
      dailyData[date].likes += tweet.public_metrics.like_count;
      dailyData[date].retweets += tweet.public_metrics.retweet_count;
      dailyData[date].tweets += 1;
    });

    return Object.values(dailyData).sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }
}

export function createXClient(bearerToken: string): XApiClient {
  return new XApiClient(bearerToken);
}
