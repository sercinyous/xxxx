'use client';

import { useState, useEffect, useCallback } from 'react';
import Header from '@/components/Header';
import ProfileCard from '@/components/ProfileCard';
import StatCard from '@/components/StatCard';
import AnalyticsChart from '@/components/AnalyticsChart';
import TweetList from '@/components/TweetList';
import CompetitorAnalysis from '@/components/CompetitorAnalysis';
import SettingsModal from '@/components/SettingsModal';
import { generateMockAnalytics, generateMockCompetitors } from '@/lib/mock-data';
import type { AnalyticsData, CompetitorData } from '@/types';
import {
  Users,
  Eye,
  Heart,
  TrendingUp,
  Repeat2,
  MessageCircle,
  Loader2,
  AlertCircle,
  Key,
} from 'lucide-react';

export default function Dashboard() {
  const [username, setUsername] = useState('demo');
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [competitors, setCompetitors] = useState<CompetitorData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'tweets' | 'competitors'>('overview');
  const [bearerToken, setBearerToken] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [isUsingMockData, setIsUsingMockData] = useState(false);

  // Load token from localStorage on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('x_bearer_token');
    if (savedToken) {
      setBearerToken(savedToken);
    }
  }, []);

  const handleSaveToken = (token: string) => {
    setBearerToken(token);
    if (token) {
      localStorage.setItem('x_bearer_token', token);
    } else {
      localStorage.removeItem('x_bearer_token');
    }
    // Refresh data with new token
    if (username) {
      fetchAnalytics(username, token);
    }
  };

  const fetchAnalytics = useCallback(async (user: string, token?: string) => {
    setIsLoading(true);
    setError(null);
    setIsUsingMockData(false);

    const activeToken = token ?? bearerToken;

    try {
      const url = activeToken 
        ? `/api/analytics?username=${user}&token=${encodeURIComponent(activeToken)}`
        : `/api/analytics?username=${user}&mock=true`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('Failed to fetch analytics');
      }

      const data = await response.json();
      
      if (data._isMock || !activeToken) {
        setIsUsingMockData(true);
      }
      
      setAnalytics(data);
    } catch (err) {
      console.error('Fetch error:', err);
      const mockData = generateMockAnalytics(user);
      setAnalytics(mockData);
      setIsUsingMockData(true);
    } finally {
      setIsLoading(false);
    }
  }, [bearerToken]);

  const fetchCompetitors = useCallback(async (usernames: string[]) => {
    if (usernames.length === 0) {
      setCompetitors([]);
      return;
    }

    try {
      const response = await fetch('/api/competitors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usernames, token: bearerToken }),
      });

      if (response.ok) {
        const data = await response.json();
        setCompetitors(data);
      }
    } catch (err) {
      const mockCompetitors = generateMockCompetitors().filter(c =>
        usernames.includes(c.username)
      );
      setCompetitors(mockCompetitors);
    }
  }, [bearerToken]);

  useEffect(() => {
    fetchAnalytics(username);
    const defaultCompetitors = generateMockCompetitors();
    setCompetitors(defaultCompetitors);
  }, [username, fetchAnalytics]);

  const handleUsernameChange = (newUsername: string) => {
    setUsername(newUsername);
    fetchAnalytics(newUsername);
  };

  const handleRefresh = () => {
    fetchAnalytics(username);
  };

  const handleAddCompetitor = (competitorUsername: string) => {
    if (!competitors.find(c => c.username === competitorUsername)) {
      const newCompetitor: CompetitorData = {
        username: competitorUsername,
        name: competitorUsername.charAt(0).toUpperCase() + competitorUsername.slice(1),
        profile_image_url: `https://api.dicebear.com/7.x/initials/svg?seed=${competitorUsername}`,
        followers: Math.floor(Math.random() * 100000) + 10000,
        engagement_rate: Math.random() * 5 + 0.5,
        avg_impressions: Math.floor(Math.random() * 50000) + 5000,
        tweet_frequency: Math.random() * 3 + 0.5,
      };
      setCompetitors([...competitors, newCompetitor]);
    }
  };

  const handleRemoveCompetitor = (competitorUsername: string) => {
    setCompetitors(competitors.filter(c => c.username !== competitorUsername));
  };

  const totalImpressions = analytics?.tweets.reduce(
    (sum, t) => sum + t.public_metrics.impression_count,
    0
  ) || 0;

  const totalLikes = analytics?.tweets.reduce(
    (sum, t) => sum + t.public_metrics.like_count,
    0
  ) || 0;

  const totalRetweets = analytics?.tweets.reduce(
    (sum, t) => sum + t.public_metrics.retweet_count,
    0
  ) || 0;

  const totalReplies = analytics?.tweets.reduce(
    (sum, t) => sum + t.public_metrics.reply_count,
    0
  ) || 0;

  const userMetricsForComparison = analytics ? {
    followers: analytics.user.public_metrics.followers_count,
    engagement_rate: analytics.growth.engagement_rate,
    avg_impressions: totalImpressions / Math.max(analytics.tweets.length, 1),
    tweet_frequency: analytics.tweets.length / 30,
  } : undefined;

  return (
    <div className="min-h-screen">
      <Header
        username={username}
        onUsernameChange={handleUsernameChange}
        onRefresh={handleRefresh}
        isLoading={isLoading}
        onOpenSettings={() => setShowSettings(true)}
        hasToken={!!bearerToken}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        onSave={handleSaveToken}
        currentToken={bearerToken}
      />

      {/* Mock data banner */}
      {isUsingMockData && !isLoading && (
        <div className="bg-x-orange/10 border-b border-x-orange/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center justify-center gap-3 text-sm">
              <Key className="w-4 h-4 text-x-orange" />
              <span className="text-x-orange">
                Demo veriler gösteriliyor. Gerçek veriler için{' '}
                <button
                  onClick={() => setShowSettings(true)}
                  className="underline hover:no-underline font-medium"
                >
                  API Token ekleyin
                </button>
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-x-blue animate-spin mb-4" />
            <p className="text-x-secondary">Veriler yükleniyor...</p>
          </div>
        )}

        {error && !isLoading && (
          <div className="flex flex-col items-center justify-center py-20">
            <AlertCircle className="w-12 h-12 text-x-red mb-4" />
            <p className="text-x-red mb-2">{error}</p>
            <button
              onClick={handleRefresh}
              className="px-4 py-2 bg-x-blue text-white rounded-lg"
            >
              Tekrar Dene
            </button>
          </div>
        )}

        {!isLoading && analytics && (
          <>
            <div className="mb-8">
              <ProfileCard user={analytics.user} />
            </div>

            <div className="flex items-center gap-1 mb-8 border-b border-x-border overflow-x-auto">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                  activeTab === 'overview'
                    ? 'text-x-blue tab-active'
                    : 'text-x-secondary hover:text-white'
                }`}
              >
                Genel Bakış
              </button>
              <button
                onClick={() => setActiveTab('tweets')}
                className={`px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                  activeTab === 'tweets'
                    ? 'text-x-blue tab-active'
                    : 'text-x-secondary hover:text-white'
                }`}
              >
                Tweet Analizi
              </button>
              <button
                onClick={() => setActiveTab('competitors')}
                className={`px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                  activeTab === 'competitors'
                    ? 'text-x-blue tab-active'
                    : 'text-x-secondary hover:text-white'
                }`}
              >
                Rakip Analizi
              </button>
            </div>

            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <StatCard
                    title="Takipçi"
                    value={analytics.user.public_metrics.followers_count}
                    change={analytics.growth.followers_percent}
                    icon={<Users className="w-5 h-5" />}
                    color="blue"
                    delay={100}
                  />
                  <StatCard
                    title="Görüntülenme"
                    value={totalImpressions}
                    icon={<Eye className="w-5 h-5" />}
                    color="purple"
                    delay={150}
                  />
                  <StatCard
                    title="Beğeni"
                    value={totalLikes}
                    icon={<Heart className="w-5 h-5" />}
                    color="red"
                    delay={200}
                  />
                  <StatCard
                    title="Etkileşim Oranı"
                    value={Number(analytics.growth.engagement_rate.toFixed(2))}
                    icon={<TrendingUp className="w-5 h-5" />}
                    color="green"
                    delay={250}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <StatCard
                    title="Retweet"
                    value={totalRetweets}
                    icon={<Repeat2 className="w-5 h-5" />}
                    color="green"
                    delay={300}
                  />
                  <StatCard
                    title="Yanıt"
                    value={totalReplies}
                    icon={<MessageCircle className="w-5 h-5" />}
                    color="blue"
                    delay={350}
                  />
                  <StatCard
                    title="Tweet Sayısı"
                    value={analytics.user.public_metrics.tweet_count}
                    icon={
                      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    }
                    color="orange"
                    delay={400}
                  />
                </div>

                <AnalyticsChart data={analytics.historical} />
              </div>
            )}

            {activeTab === 'tweets' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <TweetList tweets={analytics.tweets} />
                <div className="space-y-6">
                  <div className="glass-card rounded-2xl p-6 opacity-0 animate-slide-up" style={{ animationDelay: '200ms' }}>
                    <h3 className="text-lg font-semibold mb-4">Tweet Performans Özeti</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-x-gray/50 rounded-lg">
                        <span className="text-x-secondary">Toplam Tweet</span>
                        <span className="font-semibold">{analytics.tweets.length}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-x-gray/50 rounded-lg">
                        <span className="text-x-secondary">Ort. Görüntülenme</span>
                        <span className="font-semibold">
                          {Math.round(totalImpressions / Math.max(analytics.tweets.length, 1)).toLocaleString('tr-TR')}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-x-gray/50 rounded-lg">
                        <span className="text-x-secondary">Ort. Beğeni</span>
                        <span className="font-semibold">
                          {Math.round(totalLikes / Math.max(analytics.tweets.length, 1)).toLocaleString('tr-TR')}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-x-gray/50 rounded-lg">
                        <span className="text-x-secondary">Ort. Retweet</span>
                        <span className="font-semibold">
                          {Math.round(totalRetweets / Math.max(analytics.tweets.length, 1)).toLocaleString('tr-TR')}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="glass-card rounded-2xl p-6 opacity-0 animate-slide-up" style={{ animationDelay: '300ms' }}>
                    <h3 className="text-lg font-semibold mb-4">En İyi Performans Saati</h3>
                    <p className="text-x-secondary text-sm mb-4">
                      Tweetlerinizin en çok etkileşim aldığı saatler
                    </p>
                    <div className="grid grid-cols-4 gap-2">
                      {['09:00', '12:00', '18:00', '21:00'].map((time, i) => (
                        <div
                          key={time}
                          className={`text-center p-3 rounded-lg ${
                            i === 2 ? 'bg-x-blue/20 border border-x-blue' : 'bg-x-gray/50'
                          }`}
                        >
                          <p className="text-sm font-medium">{time}</p>
                          <p className="text-xs text-x-secondary">{i === 2 ? 'En İyi' : 'İyi'}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'competitors' && (
              <CompetitorAnalysis
                competitors={competitors}
                onAddCompetitor={handleAddCompetitor}
                onRemoveCompetitor={handleRemoveCompetitor}
                userMetrics={userMetricsForComparison}
              />
            )}
          </>
        )}
      </div>

      <footer className="border-t border-x-border/50 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-x-blue to-x-purple flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </div>
              <span className="text-sm text-x-secondary">X Analytics Panel</span>
            </div>
            <p className="text-xs text-x-secondary">
              X API v2 ile güçlendirilmiştir • Vercel&apos;de barındırılmaktadır
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
