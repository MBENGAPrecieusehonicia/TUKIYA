'use client';

import { useState, useEffect } from 'react';
import { demoUsers } from '@/lib/database';
import type { SessionPayload } from '@/lib/auth';

function safeJsonParse(jsonString: string | null): any {
  if (!jsonString || jsonString.trim() === '') {
    return null;
  }
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    console.error('[v0] JSON.parse error:', error);
    return null;
  }
}

export function getClientSession(): SessionPayload | null {
  if (typeof window !== 'undefined') {
    try {
      const sessionData = localStorage.getItem('tukiya-session');
      if (!sessionData) return null;
      return safeJsonParse(sessionData);
    } catch {
      return null;
    }
  }
  return null;
}

export function createClientSession(user: any) {
  if (typeof window !== 'undefined') {
    const sessionData = {
      sub: user.id,
      role: user.role,
      username: user.username,
      user: user,
    };
    localStorage.setItem('tukiya-session', JSON.stringify(sessionData));
    localStorage.setItem('currentUser', JSON.stringify(user));
  }
}

export function clearSession() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('currentAdmin');
    localStorage.removeItem('currentDirector');
    localStorage.removeItem('currentTeacher');
    localStorage.removeItem('currentStudent');
    localStorage.removeItem('tukiya-session');
  }
}

export class AuthService {
  static authenticate(username: string, password: string) {
    return demoUsers.find(
      (user) => (user.username === username || user.email === username) && user.password === password
    );
  }

  static getRouteForRole(role: string): string {
    switch (role) {
      case 'admin':
        return '/admin-dashboard';
      case 'director':
        return '/director-dashboard';
      case 'teacher':
        return '/teacher-dashboard';
      case 'student':
        return '/student-dashboard';
      default:
        return '/';
    }
  }

  static isValidRole(role: string): boolean {
    return ['admin', 'director', 'teacher', 'student'].includes(role);
  }

  static getCurrentUser() {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('currentUser');
      return userData ? safeJsonParse(userData) : null;
    }
    return null;
  }

  static logout() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('currentUser');
      localStorage.removeItem('currentAdmin');
      localStorage.removeItem('currentDirector');
      localStorage.removeItem('currentTeacher');
      localStorage.removeItem('currentStudent');
      localStorage.removeItem('tukiya-session');
    }
  }
}

export function useAuthHook() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      try {
        const userData = localStorage.getItem('currentUser');
        if (userData) {
          const parsedUser = safeJsonParse(userData);
          if (parsedUser) {
            setUser(parsedUser);
          }
        }
      } catch (error) {
        console.error('[v0] Error checking auth:', error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  return { user, loading, isAuthenticated: !!user };
}
