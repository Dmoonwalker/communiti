import { supabase } from '../config/supabase';

export class AuthService {
  
  async signUp(email: string, password: string, name: string, role: string) {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name, role }
        }
      });
      
      if (error) throw error;
      
      // Check if user needs email verification
      if (data.user && !data.user.email_confirmed_at) {
        return { success: true, needsVerification: true };
      }
      
      return { success: true, user: data.user };
    } catch (error: any) {
      console.error('SignUp error:', error);
      return { success: false, error: error.message };
    }
  }

  async signIn(email: string, password: string) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      if (error) throw error;
      return { success: true, user: data.user };
    } catch (error: any) {
      console.error('SignIn error:', error);
      return { success: false, error: error.message };
    }
  }

  async signOut() {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      return { success: true };
    } catch (error: any) {
      console.error('SignOut error:', error);
      return { success: false, error: error.message };
    }
  }

  async resetPassword(email: string) {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) throw error;
      return { success: true };
    } catch (error: any) {
      console.error('Reset password error:', error);
      return { success: false, error: error.message };
    }
  }

  getCurrentUser() {
    return supabase.auth.getUser();
  }

  getSession() {
    return supabase.auth.getSession();
  }

  onAuthStateChange(callback: (event: string, session: any) => void) {
    return supabase.auth.onAuthStateChange(callback);
  }
}

// Export singleton instance
export const authService = new AuthService();

