// Simple TypeScript models - no complex mapping needed

export interface Profile {
  user_id: string;
  name: string;
  role: 'academic' | 'artisan' | 'expert';
  bio?: string;
  avatar_url?: string;
  location?: string;
  professional_title?: string;
  email?: string;
  phone?: string;
  website?: string;
  linkedin?: string;
  github?: string;
  profile_visibility?: 'public' | 'connections' | 'private';
  show_online_status?: boolean;
  created_at: string;
}

export interface Post {
  post_id: string;
  user_id: string;
  content?: string;
  media_urls?: string[];
  word_count?: number;
  sector_tags?: string[];
  created_at: string;
  profiles?: {
    name: string;
    avatar_url?: string;
  };
}

export interface PostLike {
  like_id: string;
  post_id: string;
  user_id: string;
  created_at: string;
  profiles?: {
    name: string;
  };
}

export interface PostComment {
  comment_id: string;
  post_id: string;
  user_id: string;
  content: string;
  created_at: string;
  profiles?: {
    name: string;
    avatar_url?: string;
  };
}

export interface Innovation {
  innovation_id: string;
  user_id: string;
  title: string;
  description?: string;
  pitch_video_url?: string;
  version: string;
  specs?: any;
  media_urls?: string[];
  created_at: string;
  profiles?: {
    name: string;
    avatar_url?: string;
  };
}

export interface Education {
  education_id: string;
  user_id: string;
  institution: string;
  degree?: string;
  field_of_study?: string;
  start_year?: number;
  end_year?: number;
  created_at: string;
}

export interface Research {
  research_id: string;
  user_id: string;
  title: string;
  abstract?: string;
  file_url: string; // now required since it's always accessible
  published_at?: string;
  created_at: string;
}

export interface Media {
  media_id: string;
  user_id: string;
  title?: string;
  description?: string;
  file_url?: string;
  created_at: string;
}

export interface User {
  id: string;
  email: string;
  email_confirmed_at?: string;
  created_at: string;
}

export interface AuthResult {
  success: boolean;
  error?: string;
  user?: User;
  profile?: Profile;
  needsVerification?: boolean;
}

