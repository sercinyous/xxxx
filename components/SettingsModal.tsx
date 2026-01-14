'use client';

import { useState, useEffect } from 'react';
import { X, Key, Eye, EyeOff, Check, AlertCircle } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (token: string) => void;
  currentToken: string;
}

export default function SettingsModal({
  isOpen,
  onClose,
  onSave,
  currentToken,
}: SettingsModalProps) {
  const [token, setToken] = useState(currentToken);
  const [showToken, setShowToken] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setToken(currentToken);
  }, [currentToken]);

  const handleSave = () => {
    onSave(token);
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 1500);
  };

  const handleClear = () => {
    setToken('');
    onSave('');
    localStorage.removeItem('x_bearer_token');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg mx-4 bg-x-dark border border-x-border rounded-2xl shadow-2xl animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-x-border">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-x-blue/10 rounded-xl">
              <Key className="w-5 h-5 text-x-blue" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">API Ayarları</h2>
              <p className="text-sm text-x-secondary">X API Bearer Token</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-x-gray rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-x-secondary" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Info box */}
          <div className="p-4 bg-x-blue/10 border border-x-blue/20 rounded-xl">
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-x-blue flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="text-x-text mb-2">
                  Bearer Token almak için:
                </p>
                <ol className="text-x-secondary space-y-1 list-decimal list-inside">
                  <li>
                    <a
                      href="https://developer.twitter.com/en/portal/dashboard"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-x-blue hover:underline"
                    >
                      Twitter Developer Portal
                    </a>
                    &apos;a git
                  </li>
                  <li>Proje/App oluştur veya mevcut olanı seç</li>
                  <li>&quot;Keys and tokens&quot; sekmesine git</li>
                  <li>Bearer Token&apos;ı kopyala</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Token input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-x-secondary">
              Bearer Token
            </label>
            <div className="relative">
              <input
                type={showToken ? 'text' : 'password'}
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="AAAAAAAAAAAAAAAAAAAAAA..."
                className="w-full px-4 py-3 pr-12 bg-x-gray border border-x-border rounded-xl text-x-text placeholder:text-x-secondary/50 focus:border-x-blue transition-colors font-mono text-sm"
              />
              <button
                type="button"
                onClick={() => setShowToken(!showToken)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 hover:bg-x-border rounded-lg transition-colors"
              >
                {showToken ? (
                  <EyeOff className="w-4 h-4 text-x-secondary" />
                ) : (
                  <Eye className="w-4 h-4 text-x-secondary" />
                )}
              </button>
            </div>
            <p className="text-xs text-x-secondary">
              Token tarayıcınızda yerel olarak saklanır, sunucuya gönderilmez.
            </p>
          </div>

          {/* Status indicator */}
          {currentToken && (
            <div className="flex items-center gap-2 p-3 bg-x-green/10 border border-x-green/20 rounded-xl">
              <Check className="w-4 h-4 text-x-green" />
              <span className="text-sm text-x-green">Token aktif</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-x-border">
          <button
            onClick={handleClear}
            className="px-4 py-2 text-x-red hover:bg-x-red/10 rounded-lg transition-colors text-sm font-medium"
          >
            Token&apos;ı Sil
          </button>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-x-gray hover:bg-x-border rounded-lg transition-colors text-sm font-medium"
            >
              İptal
            </button>
            <button
              onClick={handleSave}
              disabled={isSaved}
              className="px-6 py-2 bg-x-blue hover:bg-x-blue/80 disabled:bg-x-green text-white rounded-lg transition-all text-sm font-medium flex items-center gap-2"
            >
              {isSaved ? (
                <>
                  <Check className="w-4 h-4" />
                  Kaydedildi
                </>
              ) : (
                'Kaydet'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
