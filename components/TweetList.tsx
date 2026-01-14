'use client';

import { Heart, Repeat2, MessageCircle, BarChart3, Bookmark, Quote } from 'lucide-react';
import { formatNumber, getTimeAgo, calculateEngagementRate } from '@/lib/utils';
import type { TweetMetrics } from '@/types';

interface TweetListProps {
  tweets: TweetMetrics[];
}

export default function TweetList({ tweets }: TweetListProps) {
  // Sort by impressions (most viral first)
  const sortedTweets = [...tweets].sort(
    (a, b) => b.public_metrics.impression_count - a.public_metrics.impression_count
  );

  return (
    <div className="glass-card rounded-2xl p-6 opacity-0 animate-slide-up" style={{ animationDelay: '400ms' }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold mb-1">En Popüler Tweetler</h2>
          <p className="text-x-secondary text-sm">Görüntülenmeye göre sıralandı</p>
        </div>
      </div>

      <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
        {sortedTweets.slice(0, 10).map((tweet, index) => {
          const engagement = calculateEngagementRate(
            tweet.public_metrics.like_count,
            tweet.public_metrics.retweet_count,
            tweet.public_metrics.reply_count,
            tweet.public_metrics.impression_count
          );

          return (
            <div
              key={tweet.id}
              className="group p-4 rounded-xl bg-x-gray/50 hover:bg-x-gray transition-all duration-200 border border-transparent hover:border-x-border"
            >
              {/* Rank badge */}
              <div className="flex items-start gap-3 mb-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-x-blue/10 text-x-blue flex items-center justify-center text-sm font-bold">
                  #{index + 1}
                </div>
                <p className="text-sm text-x-text leading-relaxed flex-1">{tweet.text}</p>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap items-center gap-4 ml-11">
                <div className="flex items-center gap-1.5 text-x-secondary">
                  <BarChart3 className="w-4 h-4" />
                  <span className="text-sm">{formatNumber(tweet.public_metrics.impression_count)}</span>
                </div>
                <div className="flex items-center gap-1.5 text-x-red">
                  <Heart className="w-4 h-4" />
                  <span className="text-sm">{formatNumber(tweet.public_metrics.like_count)}</span>
                </div>
                <div className="flex items-center gap-1.5 text-x-green">
                  <Repeat2 className="w-4 h-4" />
                  <span className="text-sm">{formatNumber(tweet.public_metrics.retweet_count)}</span>
                </div>
                <div className="flex items-center gap-1.5 text-x-blue">
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm">{formatNumber(tweet.public_metrics.reply_count)}</span>
                </div>
                <div className="flex items-center gap-1.5 text-x-orange">
                  <Bookmark className="w-4 h-4" />
                  <span className="text-sm">{formatNumber(tweet.public_metrics.bookmark_count)}</span>
                </div>
                <div className="flex items-center gap-1.5 text-x-purple">
                  <Quote className="w-4 h-4" />
                  <span className="text-sm">{formatNumber(tweet.public_metrics.quote_count)}</span>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between mt-3 ml-11 pt-3 border-t border-x-border/50">
                <span className="text-xs text-x-secondary">{getTimeAgo(tweet.created_at)}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-x-secondary">Etkileşim Oranı:</span>
                  <span
                    className={`text-xs font-medium ${
                      engagement > 3 ? 'text-x-green' : engagement > 1 ? 'text-x-orange' : 'text-x-secondary'
                    }`}
                  >
                    {engagement.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
