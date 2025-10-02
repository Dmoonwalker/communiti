// Database types for Supabase
// Generated to match the exact schema provided
export interface Database {
  public: {
    Tables: {
      // ==================== PROFILES ====================
      profiles: {
        Row: {
          user_id: string;
          name: string;
          role: 'academic' | 'artisan' | 'expert';
          bio: string | null;
          avatar_url: string | null;
          location: string | null;
          created_at: string;
        };
        Insert: {
          user_id: string;
          name: string;
          role: 'academic' | 'artisan' | 'expert';
          bio?: string | null;
          avatar_url?: string | null;
          location?: string | null;
          created_at?: string;
        };
        Update: {
          name?: string;
          role?: 'academic' | 'artisan' | 'expert';
          bio?: string | null;
          avatar_url?: string | null;
          location?: string | null;
        };
      };

      // ==================== SPACES ====================
      spaces: {
        Row: {
          space_id: string;
          owner_id: string;
          name: string;
          description: string | null;
          visibility: 'public' | 'private';
          created_at: string;
          pitch: string | null;
          problem: string | null;
          solution: string | null;
          impact: string | null;
          pitch_video_url: string | null;
          cover_image_url: string | null;
          project_images: string[] | null;
        };
        Insert: {
          space_id?: string;
          owner_id: string;
          name: string;
          description?: string | null;
          visibility?: 'public' | 'private';
          created_at?: string;
          pitch?: string | null;
          problem?: string | null;
          solution?: string | null;
          impact?: string | null;
          pitch_video_url?: string | null;
          cover_image_url?: string | null;
          project_images?: string[] | null;
        };
        Update: {
          owner_id?: string;
          name?: string;
          description?: string | null;
          visibility?: 'public' | 'private';
          pitch?: string | null;
          problem?: string | null;
          solution?: string | null;
          impact?: string | null;
          pitch_video_url?: string | null;
          cover_image_url?: string | null;
          project_images?: string[] | null;
        };
      };

      // ==================== SPACE MEMBERS ====================
      space_members: {
        Row: {
          id: string;
          space_id: string;
          user_id: string;
          role: 'member' | 'viewer';
          status: 'pending' | 'accepted' | 'rejected';
          joined_at: string;
        };
        Insert: {
          id?: string;
          space_id: string;
          user_id: string;
          role?: 'member' | 'viewer';
          status?: 'pending' | 'accepted' | 'rejected';
          joined_at?: string;
        };
        Update: {
          role?: 'member' | 'viewer';
          status?: 'pending' | 'accepted' | 'rejected';
        };
      };

      // ==================== POSTS ====================
      posts: {
        Row: {
          post_id: string;
          user_id: string;
          context_type: 'space';
          context_id: string;
          content: string | null;
          media_urls: string[] | null;
          created_at: string;
        };
        Insert: {
          post_id?: string;
          user_id: string;
          context_type: 'space';
          context_id: string;
          content?: string | null;
          media_urls?: string[] | null;
          created_at?: string;
        };
        Update: {
          content?: string | null;
          media_urls?: string[] | null;
        };
      };

      // ==================== RESEARCH ====================
      space_research: {
        Row: {
          research_id: string;
          space_id: string;
          user_id: string;
          title: string;
          abstract: string | null;
          authors: string[] | null;
          dataset_url: string | null;
          file_url: string | null;
          created_at: string;
        };
        Insert: {
          research_id?: string;
          space_id: string;
          user_id: string;
          title: string;
          abstract?: string | null;
          authors?: string[] | null;
          dataset_url?: string | null;
          file_url?: string | null;
          created_at?: string;
        };
        Update: {
          title?: string;
          abstract?: string | null;
          authors?: string[] | null;
          dataset_url?: string | null;
          file_url?: string | null;
        };
      };

      // ==================== INNOVATIONS ====================
      innovations: {
        Row: {
          innovation_id: string;
          space_id: string;
          user_id: string;
          title: string;
          description: string | null;
          problem: string | null;
          solution: string | null;
          target_market: string | null;
          impact: string | null;
          pitch_video_url: string | null;
          created_at: string;
        };
        Insert: {
          innovation_id?: string;
          space_id: string;
          user_id: string;
          title: string;
          description?: string | null;
          problem?: string | null;
          solution?: string | null;
          target_market?: string | null;
          impact?: string | null;
          pitch_video_url?: string | null;
          created_at?: string;
        };
        Update: {
          title?: string;
          description?: string | null;
          problem?: string | null;
          solution?: string | null;
          target_market?: string | null;
          impact?: string | null;
          pitch_video_url?: string | null;
        };
      };

      // ==================== PROTOTYPES ====================
      innovation_prototypes: {
        Row: {
          prototype_id: string;
          innovation_id: string;
          version: string;
          title: string | null;
          description: string | null;
          prototype_type: 'image' | 'video' | '3d' | 'other' | null;
          file_url: string | null;
          specs: any | null;
          media_urls: string[] | null;
          created_at: string;
        };
        Insert: {
          prototype_id?: string;
          innovation_id: string;
          version?: string;
          title?: string | null;
          description?: string | null;
          prototype_type?: 'image' | 'video' | '3d' | 'other' | null;
          file_url?: string | null;
          specs?: any | null;
          media_urls?: string[] | null;
          created_at?: string;
        };
        Update: {
          version?: string;
          title?: string | null;
          description?: string | null;
          prototype_type?: 'image' | 'video' | '3d' | 'other' | null;
          file_url?: string | null;
          specs?: any | null;
          media_urls?: string[] | null;
        };
      };

      // ==================== EVALUATIONS ====================
      space_evaluations: {
        Row: {
          eval_id: string;
          space_id: string;
          user_id: string;
          target_type: 'research' | 'innovation' | 'post';
          target_id: string;
          feasibility: number | null;
          novelty: number | null;
          sustainability: number | null;
          comments: string | null;
          created_at: string;
        };
        Insert: {
          eval_id?: string;
          space_id: string;
          user_id: string;
          target_type: 'research' | 'innovation' | 'post';
          target_id: string;
          feasibility?: number | null;
          novelty?: number | null;
          sustainability?: number | null;
          comments?: string | null;
          created_at?: string;
        };
        Update: {
          feasibility?: number | null;
          novelty?: number | null;
          sustainability?: number | null;
          comments?: string | null;
        };
      };

      // ==================== FILES ====================
      space_files: {
        Row: {
          file_id: string;
          space_id: string;
          user_id: string;
          title: string | null;
          description: string | null;
          file_url: string;
          created_at: string;
        };
        Insert: {
          file_id?: string;
          space_id: string;
          user_id: string;
          title?: string | null;
          description?: string | null;
          file_url: string;
          created_at?: string;
        };
        Update: {
          title?: string | null;
          description?: string | null;
          file_url?: string;
        };
      };

      // ==================== CONTRACTS ====================
      space_contracts: {
        Row: {
          space_id: string;
          file_url: string;
          created_at: string;
        };
        Insert: {
          space_id: string;
          file_url: string;
          created_at?: string;
        };
        Update: {
          file_url?: string;
        };
      };

      // ==================== CONTRACT ACCEPTANCE ====================
      space_contract_acceptance: {
        Row: {
          id: string;
          space_id: string;
          user_id: string;
          accepted_at: string;
        };
        Insert: {
          id?: string;
          space_id: string;
          user_id: string;
          accepted_at?: string;
        };
      };

      // ==================== TASKS ====================
      space_tasks: {
        Row: {
          task_id: string;
          space_id: string;
          created_by: string;
          assigned_to: string;
          title: string;
          description: string | null;
          status: 'todo' | 'in_progress' | 'done';
          due_date: string | null;
          created_at: string;
        };
        Insert: {
          task_id?: string;
          space_id: string;
          created_by: string;
          assigned_to: string;
          title: string;
          description?: string | null;
          status?: 'todo' | 'in_progress' | 'done';
          due_date?: string | null;
          created_at?: string;
        };
        Update: {
          assigned_to?: string;
          title?: string;
          description?: string | null;
          status?: 'todo' | 'in_progress' | 'done';
          due_date?: string | null;
        };
      };

      // ==================== LEDGER ====================
      space_ledger: {
        Row: {
          entry_id: string;
          space_id: string;
          user_id: string;
          action: string;
          target_id: string | null;
          created_at: string;
        };
        Insert: {
          entry_id?: string;
          space_id: string;
          user_id: string;
          action: string;
          target_id?: string | null;
          created_at?: string;
        };
      };
    };
  };
}