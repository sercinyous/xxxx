'use client';

import { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import { formatNumber, formatDateShort } from '@/lib/utils';
import type { HistoricalData } from '@/types';

interface AnalyticsChartProps {
  data: HistoricalData[];
}

type MetricType = 'followers' | 'impressions' | 'engagement';
type ChartType = 'area' | 'bar';

const metrics: { key: MetricType; label: string; color: string }[] = [
  { key: 'followers', label: 'Takipçi', color: '#1d9bf0' },
  { key: 'impressions', label: 'Görüntülenme', color: '#794bc4' },
  { key: 'engagement', label: 'Etkileşim', color: '#00ba7c' },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="text-x-secondary text-xs mb-2">{formatDateShort(label)}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm font-medium" style={{ color: entry.color }}>
            {entry.name}: {formatNumber(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AnalyticsChart({ data }: AnalyticsChartProps) {
  const [activeMetric, setActiveMetric] = useState<MetricType>('impressions');
  const [chartType, setChartType] = useState<ChartType>('area');

  // Transform data based on active metric
  const chartData = data.map((d) => ({
    date: d.date,
    value:
      activeMetric === 'followers'
        ? d.followers
        : activeMetric === 'impressions'
        ? d.impressions
        : d.likes + d.retweets,
  }));

  const activeColor = metrics.find((m) => m.key === activeMetric)?.color || '#1d9bf0';

  return (
    <div className="glass-card rounded-2xl p-6 opacity-0 animate-slide-up" style={{ animationDelay: '300ms' }}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-semibold mb-1">Performans Analizi</h2>
          <p className="text-x-secondary text-sm">Son 30 günlük veriler</p>
        </div>

        {/* Chart type toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setChartType('area')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              chartType === 'area'
                ? 'bg-x-blue text-white'
                : 'bg-x-gray text-x-secondary hover:text-white'
            }`}
          >
            Alan
          </button>
          <button
            onClick={() => setChartType('bar')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              chartType === 'bar'
                ? 'bg-x-blue text-white'
                : 'bg-x-gray text-x-secondary hover:text-white'
            }`}
          >
            Çubuk
          </button>
        </div>
      </div>

      {/* Metric selector */}
      <div className="flex flex-wrap gap-2 mb-6">
        {metrics.map((metric) => (
          <button
            key={metric.key}
            onClick={() => setActiveMetric(metric.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeMetric === metric.key
                ? 'text-white'
                : 'bg-x-gray text-x-secondary hover:text-white'
            }`}
            style={{
              backgroundColor: activeMetric === metric.key ? metric.color : undefined,
            }}
          >
            {metric.label}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'area' ? (
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={activeColor} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={activeColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2f2f2f" vertical={false} />
              <XAxis
                dataKey="date"
                tickFormatter={formatDateShort}
                stroke="#71767b"
                tick={{ fill: '#71767b', fontSize: 12 }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tickFormatter={formatNumber}
                stroke="#71767b"
                tick={{ fill: '#71767b', fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                width={60}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="value"
                name={metrics.find((m) => m.key === activeMetric)?.label}
                stroke={activeColor}
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorGradient)"
              />
            </AreaChart>
          ) : (
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2f2f2f" vertical={false} />
              <XAxis
                dataKey="date"
                tickFormatter={formatDateShort}
                stroke="#71767b"
                tick={{ fill: '#71767b', fontSize: 12 }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tickFormatter={formatNumber}
                stroke="#71767b"
                tick={{ fill: '#71767b', fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                width={60}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="value"
                name={metrics.find((m) => m.key === activeMetric)?.label}
                fill={activeColor}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
