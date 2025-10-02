import { supabase } from '../config/supabase';

export class ProfileService {

  async createProfile(userId: string, name: string, role: string) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .insert({
          user_id: userId,
          name,
          role: role as 'academic' | 'artisan' | 'expert',
        })
        .select()
        .single();
      
      if (error) throw error;
      return { success: true, profile: data };
    } catch (error: any) {
      console.error('Create profile error:', error);
      return { success: false, error: error.message };
    }
  }

  async getProfile(userId: string) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .single();
      
      if (error) throw error;
      return { success: true, profile: data };
    } catch (error: any) {
      console.error('Get profile error:', error);
      return { success: false, error: error.message };
    }
  }

  async getFullProfile(userId: string) {
    console.log('👤 GET FULL PROFILE - Starting for user:', userId);
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select(`
          user_id,
          name,
          role,
          bio,
          avatar_url,
          location,
          created_at,

          profile_posts (
            post_id,
            content,
            media_urls,
            word_count,
            sector_tags,
            created_at,
            profile_post_likes (user_id),
            profile_post_comments (comment_id, user_id, content, created_at)
          ),

          profile_innovations (
            innovation_id,
            title,
            description,
            pitch_video_url,
            version,
            specs,
            media_urls,
            created_at
          ),

          profile_education (
            education_id,
            institution,
            degree,
            field_of_study,
            start_year,
            end_year
          ),

          profile_media (
            media_id,
            title,
            description,
            file_url,
            created_at
          ),

          profile_research (
            research_id,
            title,
            abstract,
            file_url,
            published_at
          )
        `)
        .eq('user_id', userId)
        .single();
      
      console.log('👤 GET FULL PROFILE - Supabase response:', { data, error });
      
      if (error) {
        console.error('👤 GET FULL PROFILE - Supabase error:', error);
        throw error;
      }
      
      console.log('👤 GET FULL PROFILE - Success, data counts:', {
        posts: data?.profile_posts?.length || 0,
        innovations: data?.profile_innovations?.length || 0,
        education: data?.profile_education?.length || 0,
        research: data?.profile_research?.length || 0,
        media: data?.profile_media?.length || 0,
      });
      
      return { success: true, profile: data };
    } catch (error: any) {
      console.error('👤 GET FULL PROFILE - Error caught:', error);
      return { success: false, error: error.message };
    }
  }

  async updateProfile(userId: string, updates: any) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('user_id', userId)
        .select()
        .single();
      
      if (error) throw error;
      return { success: true, profile: data };
    } catch (error: any) {
      console.error('Update profile error:', error);
      return { success: false, error: error.message };
    }
  }

  // ==================== EDUCATION ====================

  async getEducation(userId: string) {
    try {
      const { data, error } = await supabase
        .from('profile_education')
        .select('*')
        .eq('user_id', userId)
        .order('start_year', { ascending: false });
      
      if (error) throw error;
      return { success: true, education: data };
    } catch (error: any) {
      console.error('Get education error:', error);
      return { success: false, error: error.message };
    }
  }

  async createEducation(userId: string, educationData: any) {
    console.log('🎓 CREATE EDUCATION - Starting:', { userId, educationData });
    try {
      const { data, error } = await supabase
        .from('profile_education')
        .insert({
          user_id: userId,
          ...educationData,
        })
        .select()
        .single();
      
      console.log('🎓 CREATE EDUCATION - Supabase response:', { data, error });
      
      if (error) {
        console.error('🎓 CREATE EDUCATION - Supabase error:', error);
        throw error;
      }
      
      console.log('🎓 CREATE EDUCATION - Success:', data);
      return { success: true, education: data };
    } catch (error: any) {
      console.error('🎓 CREATE EDUCATION - Error caught:', error);
      return { success: false, error: error.message };
    }
  }

  async updateEducation(educationId: string, updates: any) {
    try {
      const { data, error } = await supabase
        .from('profile_education')
        .update(updates)
        .eq('education_id', educationId)
        .select()
        .single();
      
      if (error) throw error;
      return { success: true, education: data };
    } catch (error: any) {
      console.error('Update education error:', error);
      return { success: false, error: error.message };
    }
  }

  async deleteEducation(educationId: string) {
    try {
      const { error } = await supabase
        .from('profile_education')
        .delete()
        .eq('education_id', educationId);
      
      if (error) throw error;
      return { success: true };
    } catch (error: any) {
      console.error('Delete education error:', error);
      return { success: false, error: error.message };
    }
  }

  // ==================== POSTS ====================

  async createPost(userId: string, content: string, mediaUrls: string[] = [], sectorTags: string[] = []) {
    console.log('📝 CREATE POST - Starting:', { userId, content, mediaUrls, sectorTags });
    try {
      const { data, error } = await supabase
        .from('profile_posts')
        .insert({
          user_id: userId,
          content,
          media_urls: mediaUrls,
          sector_tags: sectorTags,
        })
        .select()
        .single();
      
      console.log('📝 CREATE POST - Supabase response:', { data, error });
      
      if (error) {
        console.error('📝 CREATE POST - Supabase error:', error);
        throw error;
      }
      
      console.log('📝 CREATE POST - Success:', data);
      return { success: true, post: data };
    } catch (error: any) {
      console.error('📝 CREATE POST - Error caught:', error);
      return { success: false, error: error.message };
    }
  }

  async updatePost(postId: string, updates: any) {
    try {
      const { data, error } = await supabase
        .from('profile_posts')
        .update(updates)
        .eq('post_id', postId)
        .select()
        .single();
      
      if (error) throw error;
      return { success: true, post: data };
    } catch (error: any) {
      console.error('Update post error:', error);
      return { success: false, error: error.message };
    }
  }

  async deletePost(postId: string) {
    try {
      const { error } = await supabase
        .from('profile_posts')
        .delete()
        .eq('post_id', postId);
      
      if (error) throw error;
      return { success: true };
    } catch (error: any) {
      console.error('Delete post error:', error);
      return { success: false, error: error.message };
    }
  }

  // ==================== INNOVATIONS ====================

  async createInnovation(userId: string, innovationData: any) {
    try {
      const { data, error } = await supabase
        .from('profile_innovations')
        .insert({
          user_id: userId,
          ...innovationData,
        })
        .select()
        .single();
      
      if (error) throw error;
      return { success: true, innovation: data };
    } catch (error: any) {
      console.error('Create innovation error:', error);
      return { success: false, error: error.message };
    }
  }

  async updateInnovation(innovationId: string, updates: any) {
    try {
      const { data, error } = await supabase
        .from('profile_innovations')
        .update(updates)
        .eq('innovation_id', innovationId)
        .select()
        .single();
      
      if (error) throw error;
      return { success: true, innovation: data };
    } catch (error: any) {
      console.error('Update innovation error:', error);
      return { success: false, error: error.message };
    }
  }

  async deleteInnovation(innovationId: string) {
    try {
      const { error } = await supabase
        .from('profile_innovations')
        .delete()
        .eq('innovation_id', innovationId);
      
      if (error) throw error;
      return { success: true };
    } catch (error: any) {
      console.error('Delete innovation error:', error);
      return { success: false, error: error.message };
    }
  }

  // ==================== RESEARCH ====================

  async createResearch(userId: string, researchData: any) {
    console.log('🔬 CREATE RESEARCH - Starting:', { userId, researchData });
    try {
      const { data, error } = await supabase
        .from('profile_research')
        .insert({
          user_id: userId,
          ...researchData,
        })
        .select()
        .single();
      
      console.log('🔬 CREATE RESEARCH - Supabase response:', { data, error });
      
      if (error) {
        console.error('🔬 CREATE RESEARCH - Supabase error:', error);
        throw error;
      }
      
      console.log('🔬 CREATE RESEARCH - Success:', data);
      return { success: true, research: data };
    } catch (error: any) {
      console.error('🔬 CREATE RESEARCH - Error caught:', error);
      return { success: false, error: error.message };
    }
  }

  async updateResearch(researchId: string, updates: any) {
    try {
      const { data, error } = await supabase
        .from('profile_research')
        .update(updates)
        .eq('research_id', researchId)
        .select()
        .single();
      
      if (error) throw error;
      return { success: true, research: data };
    } catch (error: any) {
      console.error('Update research error:', error);
      return { success: false, error: error.message };
    }
  }

  async deleteResearch(researchId: string) {
    try {
      const { error } = await supabase
        .from('profile_research')
        .delete()
        .eq('research_id', researchId);
      
      if (error) throw error;
      return { success: true };
    } catch (error: any) {
      console.error('Delete research error:', error);
      return { success: false, error: error.message };
    }
  }

  // ==================== LIKES & COMMENTS ====================

  async likePost(postId: string, userId: string) {
    try {
      const { data, error } = await supabase
        .from('profile_post_likes')
        .insert({
          post_id: postId,
          user_id: userId,
        })
        .select()
        .single();
      
      if (error) throw error;
      return { success: true, like: data };
    } catch (error: any) {
      console.error('Like post error:', error);
      return { success: false, error: error.message };
    }
  }

  async unlikePost(postId: string, userId: string) {
    try {
      const { error } = await supabase
        .from('profile_post_likes')
        .delete()
        .eq('post_id', postId)
        .eq('user_id', userId);
      
      if (error) throw error;
      return { success: true };
    } catch (error: any) {
      console.error('Unlike post error:', error);
      return { success: false, error: error.message };
    }
  }

  async createComment(postId: string, userId: string, content: string) {
    try {
      const { data, error } = await supabase
        .from('profile_post_comments')
        .insert({
          post_id: postId,
          user_id: userId,
          content,
        })
        .select()
        .single();
      
      if (error) throw error;
      return { success: true, comment: data };
    } catch (error: any) {
      console.error('Create comment error:', error);
      return { success: false, error: error.message };
    }
  }

  // ==================== MEDIA ====================

  async getMedia(userId: string) {
    try {
      const { data, error } = await supabase
        .from('profile_media')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return { success: true, media: data };
    } catch (error: any) {
      console.error('Get media error:', error);
      return { success: false, error: error.message };
    }
  }

  async createMedia(userId: string, mediaData: any) {
    try {
      const { data, error } = await supabase
        .from('profile_media')
        .insert({
          user_id: userId,
          ...mediaData,
        })
        .select()
        .single();
      
      if (error) throw error;
      return { success: true, media: data };
    } catch (error: any) {
      console.error('Create media error:', error);
      return { success: false, error: error.message };
    }
  }
}

// Export singleton instance
export const profileService = new ProfileService();
