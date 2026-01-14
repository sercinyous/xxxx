'use client';

import { useState } from 'react';
import { Plus, X, Users, TrendingUp, Eye, Calendar, Search, Trophy, Target } from 'lucide-react';
import { formatNumber, cn } from '@/lib/utils';
import type { CompetitorData } from '@/types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
} from 'recharts';

interface CompetitorAnalysisProps {
  competitors: CompetitorData[];
  onAddCompetitor: (username: string) => void;
  onRemoveCompetitor: (username: string) => void;
  userMetrics?: {
    followers: number;
    engagement_rate: number;
    avg_impressions: number;
    tweet_frequency: number;
  };
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="text-x-secondary text-xs mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm font-medium" style={{ color: entry.color }}>
            {entry.name}: {typeof entry.value === 'number' ? formatNumber(entry.value) : entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function CompetitorAnalysis({
  competitors,
  onAddCompetitor,
  onRemoveCompetitor,
  userMetrics,
}: CompetitorAnalysisProps) {
  const [newUsername, setNewUsername] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [activeView, setActiveView] = useState<'cards' | 'chart' | 'radar'>('cards');

  const handleAdd = () => {
    if (newUsername.trim()) {
      onAddCompetitor(newUsername.trim().replace('@', ''));
      setNewUsername('');
      setShowAddForm(false);
    }
  };

  // Prepare chart data
  const chartData = competitors.map((c) => ({
    name: c.username,
    Takipçi: c.followers,
    Görüntülenme: c.avg_impressions,
  }));

  // Prepare radar data for comparison
  const maxFollowers = Math.max(...competitors.map((c) => c.followers), userMetrics?.followers || 0);
  const maxEngagement = Math.max(...competitors.map((c) => c.engagement_rate), userMetrics?.engagement_rate || 0);
  const maxImpressions = Math.max(...competitors.map((c) => c.avg_impressions), userMetrics?.avg_impressions || 0);
  const maxFrequency = Math.max(...competitors.map((c) => c.tweet_frequency), userMetrics?.tweet_frequency || 0);

  const radarData = [
    {
      metric: 'Takipçi',
      Sen: userMetrics ? (userMetrics.followers / maxFollowers) * 100 : 0,
      ...Object.fromEntries(
        competitors.map((c) => [c.username, (c.followers / maxFollowers) * 100])
      ),
    },
    {
      metric: 'Etkileşim',
      Sen: userMetrics ? (userMetrics.engagement_rate / maxEngagement) * 100 : 0,
      ...Object.fromEntries(
        competitors.map((c) => [c.username, (c.engagement_rate / maxEngagement) * 100])
      ),
    },
    {
      metric: 'Görüntülenme',
      Sen: userMetrics ? (userMetrics.avg_impressions / maxImpressions) * 100 : 0,
      ...Object.fromEntries(
        competitors.map((c) => [c.username, (c.avg_impressions / maxImpressions) * 100])
      ),
    },
    {
      metric: 'Tweet Sıklığı',
      Sen: userMetrics ? (userMetrics.tweet_frequency / maxFrequency) * 100 : 0,
      ...Object.fromEntries(
        competitors.map((c) => [c.username, (c.tweet_frequency / maxFrequency) * 100])
      ),
    },
  ];

  const colors = ['#1d9bf0', '#794bc4', '#00ba7c', '#ff7a00', '#f4212e'];

  // Find the leader in each category
  const findLeader = (metric: 'followers' | 'engagement_rate' | 'avg_impressions') => {
    const sorted = [...competitors].sort((a, b) => b[metric] - a[metric]);
    return sorted[0]?.username || '-';
  };

  return (
    <div className="glass-card rounded-2xl p-6 opacity-0 animate-slide-up" style={{ animationDelay: '500ms' }}>
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-semibold mb-1 flex items-center gap-2">
            <Target className="w-5 h-5 text-x-orange" />
            Rakip Analizi
          </h2>
          <p className="text-x-secondary text-sm">
            {competitors.length} rakip takip ediliyor
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* View toggle */}
          <div className="flex items-center gap-1 bg-x-gray rounded-lg p-1">
            <button
              onClick={() => setActiveView('cards')}
              className={cn(
                'px-3 py-1.5 rounded-md text-sm font-medium transition-all',
                activeView === 'cards' ? 'bg-x-blue text-white' : 'text-x-secondary hover:text-white'
              )}
            >
              Kartlar
            </button>
            <button
              onClick={() => setActiveView('chart')}
              className={cn(
                'px-3 py-1.5 rounded-md text-sm font-medium transition-all',
                activeView === 'chart' ? 'bg-x-blue text-white' : 'text-x-secondary hover:text-white'
              )}
            >
              Grafik
            </button>
            <button
              onClick={() => setActiveView('radar')}
              className={cn(
                'px-3 py-1.5 rounded-md text-sm font-medium transition-all',
                activeView === 'radar' ? 'bg-x-blue text-white' : 'text-x-secondary hover:text-white'
              )}
            >
              Radar
            </button>
          </div>

          {/* Add competitor button */}
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 px-4 py-2 bg-x-blue hover:bg-x-blue/80 text-white rounded-lg font-medium transition-all btn-hover"
          >
            <Plus className="w-4 h-4" />
            Rakip Ekle
          </button>
        </div>
      </div>

      {/* Add competitor form */}
      {showAddForm && (
        <div className="mb-6 p-4 bg-x-gray rounded-xl border border-x-border animate-scale-in">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-x-secondary" />
              <input
                type="text"
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                placeholder="Kullanıcı adı girin (@olmadan)"
                className="w-full pl-10 pr-4 py-3 bg-x-dark border border-x-border rounded-lg text-x-text placeholder:text-x-secondary focus:border-x-blue transition-colors"
              />
            </div>
            <button
              onClick={handleAdd}
              className="px-6 py-3 bg-x-green hover:bg-x-green/80 text-white rounded-lg font-medium transition-all"
            >
              Ekle
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              className="p-3 bg-x-dark hover:bg-x-border rounded-lg transition-all"
            >
              <X className="w-5 h-5 text-x-secondary" />
            </button>
          </div>
        </div>
      )}

      {/* Quick stats */}
      {competitors.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="p-4 bg-x-gray/50 rounded-xl border border-x-border/50">
            <div className="flex items-center gap-2 text-x-secondary text-sm mb-2">
              <Trophy className="w-4 h-4 text-yellow-500" />
              En Çok Takipçi
            </div>
            <p className="text-lg font-semibold">@{findLeader('followers')}</p>
          </div>
          <div className="p-4 bg-x-gray/50 rounded-xl border border-x-border/50">
            <div className="flex items-center gap-2 text-x-secondary text-sm mb-2">
              <TrendingUp className="w-4 h-4 text-x-green" />
              En Yüksek Etkileşim
            </div>
            <p className="text-lg font-semibold">@{findLeader('engagement_rate')}</p>
          </div>
          <div className="p-4 bg-x-gray/50 rounded-xl border border-x-border/50">
            <div className="flex items-center gap-2 text-x-secondary text-sm mb-2">
              <Eye className="w-4 h-4 text-x-purple" />
              En Çok Görüntülenme
            </div>
            <p className="text-lg font-semibold">@{findLeader('avg_impressions')}</p>
          </div>
        </div>
      )}

      {/* Content based on view */}
      {activeView === 'cards' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {competitors.map((competitor, index) => (
            <div
              key={competitor.username}
              className="group relative p-4 bg-x-gray/50 rounded-xl border border-x-border/50 hover:border-x-blue/50 transition-all card-hover"
            >
              {/* Remove button */}
              <button
                onClick={() => onRemoveCompetitor(competitor.username)}
                className="absolute top-3 right-3 p-1.5 bg-x-dark rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-x-red/20"
              >
                <X className="w-4 h-4 text-x-secondary hover:text-x-red" />
              </button>

              {/* Profile */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-full bg-x-border flex items-center justify-center text-lg font-bold"
                  style={{ backgroundColor: colors[index % colors.length] + '20', color: colors[index % colors.length] }}
                >
                  {competitor.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold">{competitor.name}</p>
                  <p className="text-x-secondary text-sm">@{competitor.username}</p>
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-x-dark/50 rounded-lg">
                  <div className="flex items-center gap-1.5 text-x-secondary text-xs mb-1">
                    <Users className="w-3.5 h-3.5" />
                    Takipçi
                  </div>
                  <p className="font-semibold">{formatNumber(competitor.followers)}</p>
                </div>
                <div className="p-3 bg-x-dark/50 rounded-lg">
                  <div className="flex items-center gap-1.5 text-x-secondary text-xs mb-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Etkileşim
                  </div>
                  <p className="font-semibold text-x-green">{competitor.engagement_rate.toFixed(2)}%</p>
                </div>
                <div className="p-3 bg-x-dark/50 rounded-lg">
                  <div className="flex items-center gap-1.5 text-x-secondary text-xs mb-1">
                    <Eye className="w-3.5 h-3.5" />
                    Ort. Görüntülenme
                  </div>
                  <p className="font-semibold">{formatNumber(competitor.avg_impressions)}</p>
                </div>
                <div className="p-3 bg-x-dark/50 rounded-lg">
                  <div className="flex items-center gap-1.5 text-x-secondary text-xs mb-1">
                    <Calendar className="w-3.5 h-3.5" />
                    Tweet/Gün
                  </div>
                  <p className="font-semibold">{competitor.tweet_frequency.toFixed(1)}</p>
                </div>
              </div>
            </div>
          ))}

          {/* Empty state */}
          {competitors.length === 0 && (
            <div className="col-span-full text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-x-gray flex items-center justify-center">
                <Users className="w-8 h-8 text-x-secondary" />
              </div>
              <p className="text-x-secondary">Henüz rakip eklenmedi</p>
              <p className="text-x-secondary text-sm">Yukarıdaki butona tıklayarak rakip ekleyin</p>
            </div>
          )}
        </div>
      )}

      {activeView === 'chart' && competitors.length > 0 && (
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2f2f2f" />
              <XAxis dataKey="name" stroke="#71767b" tick={{ fill: '#71767b' }} />
              <YAxis stroke="#71767b" tick={{ fill: '#71767b' }} tickFormatter={formatNumber} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="Takipçi" fill="#1d9bf0" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Görüntülenme" fill="#794bc4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {activeView === 'radar' && competitors.length > 0 && userMetrics && (
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData}>
              <PolarGrid stroke="#2f2f2f" />
              <PolarAngleAxis dataKey="metric" tick={{ fill: '#71767b', fontSize: 12 }} />
              <PolarRadiusAxis tick={{ fill: '#71767b', fontSize: 10 }} />
              <Radar name="Sen" dataKey="Sen" stroke="#1d9bf0" fill="#1d9bf0" fillOpacity={0.3} />
              {competitors.slice(0, 3).map((c, i) => (
                <Radar
                  key={c.username}
                  name={c.username}
                  dataKey={c.username}
                  stroke={colors[i + 1]}
                  fill={colors[i + 1]}
                  fillOpacity={0.2}
                />
              ))}
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
