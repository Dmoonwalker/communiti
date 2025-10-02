import { useState } from 'react';
import { profileService } from '../services/profileService';
import type { Profile, Post, Innovation, Education, Research, Media } from '../models/index';

export class ProfileViewModel {
  // Profile state
  profile: Profile | null = null;
  profileLoading: boolean = false;
  profileError: string | null = null;

  // Posts state
  posts: Post[] = [];
  postsLoading: boolean = false;
  postsError: string | null = null;

  // Innovations state
  innovations: Innovation[] = [];
  innovationsLoading: boolean = false;
  innovationsError: string | null = null;

  // Education state
  education: Education[] = [];
  educationLoading: boolean = false;
  educationError: string | null = null;

  // Research state
  research: Research[] = [];
  researchLoading: boolean = false;
  researchError: string | null = null;

  // Media state
  media: Media[] = [];
  mediaLoading: boolean = false;
  mediaError: string | null = null;

  constructor(private setState: (state: any) => void) {}

  // ==================== PROFILE METHODS ====================

  async loadProfile(userId: string) {
    this.profileLoading = true;
    this.profileError = null;
    this.setState({});

    const result = await profileService.getProfile(userId);
    
    this.profileLoading = false;
    if (result.success) {
      this.profile = result.profile;
    } else {
      this.profileError = result.error || 'Failed to load profile';
    }
    this.setState({});
  }

  // 🚀 NEW: Load everything in a single query!
  async loadFullProfile(userId: string) {
    console.log('👤 VIEWMODEL LOAD FULL PROFILE - Starting for user:', userId);
    
    this.profileLoading = true;
    this.postsLoading = true;
    this.innovationsLoading = true;
    this.educationLoading = true;
    this.researchLoading = true;
    this.mediaLoading = true;
    
    // Clear all errors
    this.profileError = null;
    this.postsError = null;
    this.innovationsError = null;
    this.educationError = null;
    this.researchError = null;
    this.mediaError = null;
    
    this.setState({});

    const result = await profileService.getFullProfile(userId);
    console.log('👤 VIEWMODEL LOAD FULL PROFILE - Service result:', result);
    
    // Update all loading states
    this.profileLoading = false;
    this.postsLoading = false;
    this.innovationsLoading = false;
    this.educationLoading = false;
    this.researchLoading = false;
    this.mediaLoading = false;
    
    if (result.success && result.profile) {
      const fullProfile = result.profile;
      console.log('👤 VIEWMODEL LOAD FULL PROFILE - Processing profile data:', fullProfile);
      
      // Extract profile data
      this.profile = {
        user_id: fullProfile.user_id,
        name: fullProfile.name,
        role: fullProfile.role,
        bio: fullProfile.bio,
        avatar_url: fullProfile.avatar_url,
        location: fullProfile.location,
        created_at: fullProfile.created_at,
      };
      
      // Extract related data (cast to appropriate types)
      this.posts = (fullProfile.profile_posts || []) as any[];
      this.innovations = (fullProfile.profile_innovations || []) as any[];
      this.education = (fullProfile.profile_education || []) as any[];
      this.research = (fullProfile.profile_research || []) as any[];
      this.media = (fullProfile.profile_media || []) as any[];
      
      console.log('✅ VIEWMODEL FULL PROFILE LOADED:', {
        posts: this.posts.length,
        innovations: this.innovations.length,
        education: this.education.length,
        research: this.research.length,
        media: this.media.length
      });
      
    } else {
      console.error('👤 VIEWMODEL LOAD FULL PROFILE - Failed:', result.error);
      this.profileError = result.error || 'Failed to load full profile';
    }
    
    this.setState({});
  }

  async updateProfile(userId: string, updates: Partial<Profile>) {
    const result = await profileService.updateProfile(userId, updates);
    
    if (result.success) {
      this.profile = result.profile;
      this.setState({});
      return true;
    } else {
      this.profileError = result.error || 'Failed to update profile';
      this.setState({});
      return false;
    }
  }

  // ==================== POSTS METHODS ====================

  async createPost(userId: string, content: string, mediaUrls: string[] = [], sectorTags: string[] = []) {
    console.log('📝 VIEWMODEL CREATE POST - Starting:', { userId, content, mediaUrls, sectorTags });
    const result = await profileService.createPost(userId, content, mediaUrls, sectorTags);
    console.log('📝 VIEWMODEL CREATE POST - Service result:', result);
    
    if (result.success) {
      console.log('📝 VIEWMODEL CREATE POST - Success, updating state');
      // Add the new post to the beginning of the list
      this.posts = [result.post, ...this.posts];
      this.setState({});
      return true;
    } else {
      console.error('📝 VIEWMODEL CREATE POST - Failed:', result.error);
      this.postsError = result.error || 'Failed to create post';
      this.setState({});
      return false;
    }
  }

  async deletePost(postId: string) {
    const result = await profileService.deletePost(postId);
    
    if (result.success) {
      // Remove the post from the list
      this.posts = this.posts.filter(post => post.post_id !== postId);
      this.setState({});
      return true;
    } else {
      this.postsError = result.error || 'Failed to delete post';
      this.setState({});
      return false;
    }
  }

  // ==================== INNOVATIONS METHODS ====================

  async createInnovation(userId: string, innovationData: any) {
    const result = await profileService.createInnovation(userId, innovationData);
    
    if (result.success) {
      this.innovations = [result.innovation, ...this.innovations];
      this.setState({});
      return true;
    } else {
      this.innovationsError = result.error || 'Failed to create innovation';
      this.setState({});
      return false;
    }
  }

  // ==================== EDUCATION METHODS ====================

  async loadEducation(userId: string) {
    this.educationLoading = true;
    this.educationError = null;
    this.setState({});

    const result = await profileService.getEducation(userId);
    
    this.educationLoading = false;
    if (result.success) {
      this.education = result.education || [];
    } else {
      this.educationError = result.error || 'Failed to load education';
    }
    this.setState({});
  }

  async createEducation(userId: string, educationData: any) {
    console.log('🎓 VIEWMODEL CREATE EDUCATION - Starting:', { userId, educationData });
    const result = await profileService.createEducation(userId, educationData);
    console.log('🎓 VIEWMODEL CREATE EDUCATION - Service result:', result);
    
    if (result.success) {
      console.log('🎓 VIEWMODEL CREATE EDUCATION - Success, updating state');
      this.education = [result.education, ...this.education];
      this.setState({});
      return true;
    } else {
      console.error('🎓 VIEWMODEL CREATE EDUCATION - Failed:', result.error);
      this.educationError = result.error || 'Failed to add education';
      this.setState({});
      return false;
    }
  }

  // ==================== RESEARCH METHODS ====================

  async createResearch(userId: string, researchData: any) {
    console.log('🔬 VIEWMODEL CREATE RESEARCH - Starting:', { userId, researchData });
    const result = await profileService.createResearch(userId, researchData);
    console.log('🔬 VIEWMODEL CREATE RESEARCH - Service result:', result);
    
    if (result.success) {
      console.log('🔬 VIEWMODEL CREATE RESEARCH - Success, updating state');
      this.research = [result.research, ...this.research];
      this.setState({});
      return true;
    } else {
      console.error('🔬 VIEWMODEL CREATE RESEARCH - Failed:', result.error);
      this.researchError = result.error || 'Failed to add research';
      this.setState({});
      return false;
    }
  }

  // ==================== MEDIA METHODS ====================

  async loadMedia(userId: string) {
    this.mediaLoading = true;
    this.mediaError = null;
    this.setState({});

    const result = await profileService.getMedia(userId);
    
    this.mediaLoading = false;
    if (result.success) {
      this.media = result.media || [];
    } else {
      this.mediaError = result.error || 'Failed to load media';
    }
    this.setState({});
  }

  async createMedia(userId: string, mediaData: any) {
    const result = await profileService.createMedia(userId, mediaData);
    
    if (result.success) {
      this.media = [result.media, ...this.media];
      this.setState({});
      return true;
    } else {
      this.mediaError = result.error || 'Failed to add media';
      this.setState({});
      return false;
    }
  }

  // ==================== UTILITY METHODS ====================

  async loadAll(userId: string) {
    // Use the single query method instead
    await this.loadFullProfile(userId);
  }

  // Helper methods to get counts from nested data
  getPostLikesCount(post: any): number {
    return post.profile_post_likes?.length || 0;
  }

  getPostCommentsCount(post: any): number {
    return post.profile_post_comments?.length || 0;
  }

  isPostLikedByUser(post: any, userId: string): boolean {
    return post.profile_post_likes?.some((like: any) => like.user_id === userId) || false;
  }

  getPostComments(post: any): any[] {
    return post.profile_post_comments || [];
  }

  // ==================== LIKES & COMMENTS ====================

  async likePost(postId: string, userId: string) {
    const result = await profileService.likePost(postId, userId);
    
    if (result.success) {
      // Update the post in our posts array with the new like
      const postIndex = this.posts.findIndex(p => p.post_id === postId);
      if (postIndex !== -1) {
        const post = this.posts[postIndex] as any;
        if (!post.profile_post_likes) {
          post.profile_post_likes = [];
        }
        post.profile_post_likes.push(result.like);
        this.setState({});
      }
      return true;
    } else {
      this.postsError = result.error || 'Failed to like post';
      this.setState({});
      return false;
    }
  }

  async unlikePost(postId: string, userId: string) {
    const result = await profileService.unlikePost(postId, userId);
    
    if (result.success) {
      // Remove the like from the post in our posts array
      const postIndex = this.posts.findIndex(p => p.post_id === postId);
      if (postIndex !== -1) {
        const post = this.posts[postIndex] as any;
        if (post.profile_post_likes) {
          post.profile_post_likes = post.profile_post_likes.filter(
            (like: any) => like.user_id !== userId
          );
          this.setState({});
        }
      }
      return true;
    } else {
      this.postsError = result.error || 'Failed to unlike post';
      this.setState({});
      return false;
    }
  }

  clearErrors() {
    this.profileError = null;
    this.postsError = null;
    this.innovationsError = null;
    this.educationError = null;
    this.researchError = null;
    this.mediaError = null;
    this.setState({});
  }
}

// Hook to use the ProfileViewModel
export const useProfileViewModel = () => {
  const [, forceUpdate] = useState({});
  const setState = () => forceUpdate({});
  
  const [viewModel] = useState(() => new ProfileViewModel(setState));
  
  return viewModel;
};
