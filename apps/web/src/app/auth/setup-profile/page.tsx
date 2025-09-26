'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function SetupProfilePage() {
  const [formData, setFormData] = useState({
    language: 'hi',
    theme: 'system',
    notifications: true
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Get user info from token
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/auth/login';
      return;
    }

    // TODO: Fetch user profile from API
    // For now, just proceed with setup
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/auth/login';
      return;
    }

    try {
      const response = await fetch('/api/auth/setup-profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        // Apply theme immediately
        if (formData.theme !== 'system') {
          document.documentElement.classList.toggle('dark', formData.theme === 'dark');
        }
        
        // Store preferences in localStorage
        localStorage.setItem('language', formData.language);
        localStorage.setItem('theme', formData.theme);
        
        // Redirect to chat
        window.location.href = '/chat';
      } else {
        setError(data.error || 'Failed to setup profile');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
      </div>

      <Card className="w-full max-w-lg bg-white/10 backdrop-blur-sm border-white/20 shadow-2xl">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="h-12 w-12 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">क</span>
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-white">Setup Your Profile</CardTitle>
          <CardDescription className="text-white/70">
            Customize your कायदा पंडित experience
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {error && (
            <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Language Selection */}
            <div>
              <label className="block text-sm font-medium text-white/90 mb-3">
                Preferred Language
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, language: 'hi' })}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    formData.language === 'hi'
                      ? 'border-purple-500 bg-purple-500/20 text-white'
                      : 'border-white/20 bg-white/5 text-white/70 hover:border-white/40'
                  }`}
                >
                  <div className="text-2xl mb-2">🇮🇳</div>
                  <div className="font-medium">हिंदी</div>
                  <div className="text-xs opacity-75">Hindi</div>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, language: 'en' })}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    formData.language === 'en'
                      ? 'border-purple-500 bg-purple-500/20 text-white'
                      : 'border-white/20 bg-white/5 text-white/70 hover:border-white/40'
                  }`}
                >
                  <div className="text-2xl mb-2">🇺🇸</div>
                  <div className="font-medium">English</div>
                  <div className="text-xs opacity-75">English</div>
                </button>
              </div>
            </div>

            {/* Theme Selection */}
            <div>
              <label className="block text-sm font-medium text-white/90 mb-3">
                Theme Preference
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, theme: 'light' })}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    formData.theme === 'light'
                      ? 'border-purple-500 bg-purple-500/20 text-white'
                      : 'border-white/20 bg-white/5 text-white/70 hover:border-white/40'
                  }`}
                >
                  <div className="text-2xl mb-2">☀️</div>
                  <div className="font-medium text-sm">Light</div>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, theme: 'dark' })}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    formData.theme === 'dark'
                      ? 'border-purple-500 bg-purple-500/20 text-white'
                      : 'border-white/20 bg-white/5 text-white/70 hover:border-white/40'
                  }`}
                >
                  <div className="text-2xl mb-2">🌙</div>
                  <div className="font-medium text-sm">Dark</div>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, theme: 'system' })}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    formData.theme === 'system'
                      ? 'border-purple-500 bg-purple-500/20 text-white'
                      : 'border-white/20 bg-white/5 text-white/70 hover:border-white/40'
                  }`}
                >
                  <div className="text-2xl mb-2">⚙️</div>
                  <div className="font-medium text-sm">System</div>
                </button>
              </div>
            </div>

            {/* Notifications */}
            <div>
              <label className="block text-sm font-medium text-white/90 mb-3">
                Notifications
              </label>
              <div className="flex items-center justify-between p-4 rounded-lg border border-white/20 bg-white/5">
                <div>
                  <div className="font-medium text-white">Enable Notifications</div>
                  <div className="text-sm text-white/70">Get updates about your legal queries</div>
                </div>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, notifications: !formData.notifications })}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    formData.notifications ? 'bg-purple-500' : 'bg-white/20'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      formData.notifications ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white py-3 text-lg"
            >
              {isLoading ? 'Setting up...' : 'Complete Setup'}
            </Button>
          </form>

          <div className="text-center text-sm text-white/70">
            You can change these settings later in your profile
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

