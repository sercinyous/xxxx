export interface UserMetrics {
  id: string;
  username: string;
  name: string;
  profile_image_url: string;
  description: string;
  public_metrics: {
    followers_count: number;
    following_count: number;
    tweet_count: number;
    listed_count: number;
  };
  created_at: string;
}

export interface TweetMetrics {
  id: string;
  text: string;
  created_at: string;
  public_metrics: {
    retweet_count: number;
    reply_count: number;
    like_count: number;
    quote_count: number;
    impression_count: number;
    bookmark_count: number;
  };
}

export interface HistoricalData {
  date: string;
  followers: number;
  impressions: number;
  likes: number;
  retweets: number;
  tweets: number;
}

export interface CompetitorData {
  username: string;
  name: string;
  profile_image_url: string;
  followers: number;
  engagement_rate: number;
  avg_impressions: number;
  tweet_frequency: number;
}

export interface AnalyticsData {
  user: UserMetrics;
  tweets: TweetMetrics[];
  historical: HistoricalData[];
  growth: {
    followers_change: number;
    followers_percent: number;
    impressions_change: number;
    engagement_rate: number;
  };
}
