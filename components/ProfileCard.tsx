'use client';

import { Calendar, Link2, MapPin, Users, UserPlus } from 'lucide-react';
import { formatNumber, formatDate } from '@/lib/utils';
import type { UserMetrics } from '@/types';

interface ProfileCardProps {
  user: UserMetrics;
}

export default function ProfileCard({ user }: ProfileCardProps) {
  return (
    <div className="glass-card rounded-2xl p-6 opacity-0 animate-fade-in" style={{ animationDelay: '50ms' }}>
      <div className="flex flex-col sm:flex-row items-start gap-4">
        {/* Avatar */}
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-x-blue to-x-purple p-0.5">
            <div className="w-full h-full rounded-full bg-x-dark flex items-center justify-center text-2xl font-bold">
              {user.name.charAt(0)}
            </div>
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-x-green rounded-full flex items-center justify-center border-2 border-x-dark">
            <div className="w-2 h-2 bg-white rounded-full" />
          </div>
        </div>

        {/* Info */}
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h2 className="text-xl font-bold">{user.name}</h2>
            <span className="px-2 py-0.5 bg-x-blue/10 text-x-blue text-xs font-medium rounded-full">
              Aktif
            </span>
          </div>
          <p className="text-x-secondary mb-2">@{user.username}</p>
          {user.description && (
            <p className="text-sm text-x-text/80 mb-3 line-clamp-2">{user.description}</p>
          )}
          
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-x-secondary">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>Katılım: {formatDate(user.created_at)}</span>
            </div>
          </div>
        </div>

        {/* Quick stats */}
        <div className="flex sm:flex-col gap-4 sm:gap-2 text-right">
          <div>
            <p className="text-2xl font-bold">{formatNumber(user.public_metrics.followers_count)}</p>
            <p className="text-xs text-x-secondary">Takipçi</p>
          </div>
          <div>
            <p className="text-2xl font-bold">{formatNumber(user.public_metrics.following_count)}</p>
            <p className="text-xs text-x-secondary">Takip</p>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-x-border/50">
        <div className="text-center p-3 bg-x-gray/30 rounded-xl">
          <Users className="w-5 h-5 text-x-blue mx-auto mb-2" />
          <p className="text-lg font-bold">{formatNumber(user.public_metrics.followers_count)}</p>
          <p className="text-xs text-x-secondary">Takipçi</p>
        </div>
        <div className="text-center p-3 bg-x-gray/30 rounded-xl">
          <UserPlus className="w-5 h-5 text-x-green mx-auto mb-2" />
          <p className="text-lg font-bold">{formatNumber(user.public_metrics.following_count)}</p>
          <p className="text-xs text-x-secondary">Takip</p>
        </div>
        <div className="text-center p-3 bg-x-gray/30 rounded-xl">
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-x-purple mx-auto mb-2">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          <p className="text-lg font-bold">{formatNumber(user.public_metrics.tweet_count)}</p>
          <p className="text-xs text-x-secondary">Tweet</p>
        </div>
        <div className="text-center p-3 bg-x-gray/30 rounded-xl">
          <Link2 className="w-5 h-5 text-x-orange mx-auto mb-2" />
          <p className="text-lg font-bold">{formatNumber(user.public_metrics.listed_count)}</p>
          <p className="text-xs text-x-secondary">Liste</p>
        </div>
      </div>
    </div>
  );
}
