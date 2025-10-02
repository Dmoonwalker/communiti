import { useState, useEffect } from 'react';
import { authService } from '../services/authService';
import { profileService } from '../services/profileService';
import type { Profile, User } from '../models/index';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    // Get initial session
    authService.getSession().then(({ data: { session: currentSession } }) => {
      setSession(currentSession);
      setUser(currentSession?.user as User || null);
      
      if (currentSession?.user) {
        loadProfile(currentSession.user.id);
      } else {
        setLoading(false);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = authService.onAuthStateChange(
      async (event, authSession) => {
        console.log('Auth event:', event);
        setSession(authSession);
        setUser(authSession?.user as User || null);

        if (event === 'SIGNED_IN' && authSession?.user) {
          await loadProfile(authSession.user.id);
        } else if (event === 'SIGNED_OUT') {
          setProfile(null);
          setLoading(false);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const loadProfile = async (userId: string) => {
    try {
      const result = await profileService.getProfile(userId);
      if (result.success) {
        setProfile(result.profile);
      } else {
        console.log('Profile not found - user may need to complete setup');
        setProfile(null);
      }
    } catch (error) {
      console.error('Error loading profile:', error);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    const result = await authService.signIn(email, password);
    setLoading(false);
    return result;
  };

  const signUp = async (email: string, password: string, name: string, role: string) => {
    setLoading(true);
    const result = await authService.signUp(email, password, name, role);
    
    // If signup is successful and user is confirmed, create profile
    if (result.success && result.user && !result.needsVerification) {
      await profileService.createProfile(result.user.id, name, role);
    }
    
    setLoading(false);
    return result;
  };

  const signOut = async () => {
    setLoading(true);
    const result = await authService.signOut();
    setLoading(false);
    return result;
  };

  const resetPassword = async (email: string) => {
    return await authService.resetPassword(email);
  };

  const updateProfile = async (updates: Partial<Profile>) => {
    if (!user) return { success: false, error: 'No user logged in' };
    
    const result = await profileService.updateProfile(user.id, updates);
    if (result.success) {
      setProfile(result.profile);
    }
    return result;
  };

  return {
    user,
    profile,
    session,
    loading,
    signIn,
    signUp,
    signOut,
    resetPassword,
    updateProfile,
    refreshProfile: () => user && loadProfile(user.id),
  };
};
