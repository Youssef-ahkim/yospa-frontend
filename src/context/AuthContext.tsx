'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { apiFetch, ApiError, getSafeRedirectPath, setOnUnauthorizedHandler, setOnDeactivatedHandler } from '@/lib/api';
import { Role, User, Spa } from '@/types';
export type { Role, User, Spa };

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (user: User, redirectTo?: string) => void;
  logout: () => Promise<void>;
}

const AUTH_CHANNEL_NAME = 'yospa_auth';

type AuthSyncMessage = { type: 'login' } | { type: 'logout' };

function broadcastAuthEvent(message: AuthSyncMessage) {
  if (typeof window === 'undefined' || typeof BroadcastChannel === 'undefined') return;
  try {
    const channel = new BroadcastChannel(AUTH_CHANNEL_NAME);
    channel.postMessage(message);
    channel.close();
  } catch {
    // Ignore BroadcastChannel errors in restricted contexts
  }
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();

  // Handler for 401s notified by apiFetch.
  // AuthContext is the single owner of clearing state and redirecting once.
  const handleUnauthorized = useCallback((currentPath?: string) => {
    setUser(null);
    setIsLoading(false);

    if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
      const rawPath = currentPath || (window.location.pathname + window.location.search);
      const safeNext = getSafeRedirectPath(rawPath);
      router.replace(`/login?expired=1&next=${encodeURIComponent(safeNext)}`);
    }
  }, [router]);

  // Handler for 403 Account Deactivated.
  const handleDeactivated = useCallback(() => {
    setUser(null);
    setIsLoading(false);

    if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
      router.replace('/login?deactivated=1');
    }
  }, [router]);

  // Register the auth callbacks with apiFetch
  useEffect(() => {
    setOnUnauthorizedHandler(handleUnauthorized);
    setOnDeactivatedHandler(handleDeactivated);
    return () => {
      setOnUnauthorizedHandler(null);
      setOnDeactivatedHandler(null);
    };
  }, [handleUnauthorized, handleDeactivated]);

  // Initial session validation on mount via HttpOnly cookie
  useEffect(() => {
    let active = true;

    apiFetch<User>('/user', { skipUnauthorizedHandler: true })
      .then((userData) => {
        if (active) {
          setUser(userData);
        }
      })
      .catch((err: unknown) => {
        if (!active) return;
        if (err instanceof ApiError && err.status === 429) {
          return;
        }
        setUser(null);
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  // Multi-tab sync via BroadcastChannel (no secrets stored in localStorage)
  useEffect(() => {
    if (typeof window === 'undefined' || typeof BroadcastChannel === 'undefined') return;

    const channel = new BroadcastChannel(AUTH_CHANNEL_NAME);
    const handleMessage = (event: MessageEvent<AuthSyncMessage>) => {
      const payload = event.data;
      if (!payload || typeof payload !== 'object') return;

      if (payload.type === 'logout') {
        setUser(null);
        setIsLoading(false);
        if (window.location.pathname !== '/login' && window.location.pathname !== '/') {
          const currentPath = window.location.pathname + window.location.search;
          const safeNext = getSafeRedirectPath(currentPath);
          router.replace(`/login?next=${encodeURIComponent(safeNext)}`);
        }
      } else if (payload.type === 'login') {
        setIsLoading(true);
        apiFetch<User>('/user', { skipUnauthorizedHandler: true })
          .then((userData) => {
            setUser(userData);
          })
          .catch(() => {
            setUser(null);
          })
          .finally(() => {
            setIsLoading(false);
          });
      }
    };

    channel.addEventListener('message', handleMessage);
    return () => {
      channel.removeEventListener('message', handleMessage);
      channel.close();
    };
  }, [router]);

  const login = (newUser: User, redirectTo?: string) => {
    setUser(newUser);
    setIsLoading(false);
    broadcastAuthEvent({ type: 'login' });
    const destination = getSafeRedirectPath(redirectTo, newUser.role);
    router.replace(destination);
  };

  const logout = async () => {
    try {
      await apiFetch('/logout', { method: 'POST', skipUnauthorizedHandler: true });
    } catch {
      // Ignore network errors on logout, state must be cleared regardless
    } finally {
      setUser(null);
      setIsLoading(false);
      broadcastAuthEvent({ type: 'logout' });
      router.replace('/login');
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
