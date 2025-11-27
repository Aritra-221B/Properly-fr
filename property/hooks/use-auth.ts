import { useCallback } from 'react';
import { useAuthContext } from '@/app/auth/AuthProvider';
import { loginAction, signupAction, logoutAction } from '@/app/actions/auth';
import type { LoginCredentials, SignupCredentials } from '@/types/auth';
import { useRouter } from 'next/navigation';

export function useAuth() {
  const { user, loading, session } = useAuthContext();
  const router = useRouter();

  const signup = useCallback(async (credentials: SignupCredentials) => {
    const result = await signupAction(credentials);
    if (!result.success || !result.user) {
      throw new Error(result.error || 'Signup failed');
    }
    // Refresh to update auth state from cookie
    router.refresh();
    return result.user;
  }, [router]);

  const login = useCallback(async (credentials: LoginCredentials) => {
    const result = await loginAction(credentials);
    if (!result.success || !result.user) {
      throw new Error(result.error || 'Login failed');
    }
    // Refresh to update auth state from cookie
    router.refresh();
    return { user: result.user };
  }, [router]);

  const signOut = useCallback(async () => {
    await logoutAction();
    router.refresh();
    router.push('/auth/login');
  }, [router]);

  return {
    user,
    loading,
    session,
    isAuthenticated: !!user,
    signup,
    login,
    logout: signOut,
  };
}