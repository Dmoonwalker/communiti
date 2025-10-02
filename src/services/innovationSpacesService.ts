import { supabase } from '../config/supabase';
import { 
  Project, 
  ResearchItem, 
  Prototype, 
  ExpertInput, 
  ExpertReview,
  LedgerItem, 
  Contract, 
  Update 
} from '../components/Innovation/types';

export class InnovationSpacesService {
  
  // ============================
  // SPACES (Projects)
  // ============================
  
  async getSpaces(): Promise<Project[]> {
    const { data, error } = await supabase
      .from('spaces')
      .select(`
        space_id,
        name,
        description,
        pitch,
        problem,
        solution,
        impact,
        visibility,
        status,
        tags,
        created_at,
        owner_id,
        space_members!inner(user_id, role, status)
      `)
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('GET SPACES ERROR:', error);
      throw error;
    }
    
    return data?.map(space => ({
      id: space.space_id,
      title: space.name,
      coverImage: '🚀', // Default emoji
      status: space.status || (space.visibility === 'public' ? 'Public' : 'Private'),
      statusColor: space.visibility === 'public' ? '#34B233' : '#722ED1',
      roles: space.space_members?.map((m: any) => m.role) || [],
      pitch: space.pitch || '',
      problem: space.problem || '',
      solution: space.solution || '',
      impact: space.impact || '',
      tags: space.tags || [],
      isMember: space.space_members?.some((m: any) => m.user_id === (supabase.auth.getUser() as any)?.data?.user?.id && m.status === 'accepted') || false
    })) || [];
  }

  async getUserSpaces(): Promise<Project[]> {
    const { data: auth } = await supabase.auth.getUser();
    const userId = auth.user?.id;
    if (!userId) return [];

    // 1) Spaces owned by the user
    const { data: owned, error: ownedErr } = await supabase
      .from('spaces')
      .select(`
        space_id,
        name,
        pitch,
        owner_id,
        visibility,
        status,
        tags
      `)
      .eq('owner_id', userId);
    if (ownedErr) {
      console.error('GET USER SPACES (owned) ERROR:', ownedErr);
    }

    // 2) Spaces where user is accepted member
    const { data: memberships, error: memErr } = await supabase
      .from('space_members')
      .select('space_id')
      .eq('user_id', userId)
      .eq('status', 'accepted');
    if (memErr) {
      console.error('GET USER SPACES (memberships) ERROR:', memErr);
    }

    const memberSpaceIds = (memberships || []).map((m: any) => m.space_id);
    let memberSpaces: any[] = [];
    if (memberSpaceIds.length > 0) {
      const { data: ms, error: msErr } = await supabase
        .from('spaces')
      .select(`
        space_id,
        name,
        pitch,
        owner_id,
        visibility,
        status,
        tags
      `)
        .in('space_id', memberSpaceIds);
      if (msErr) {
        console.error('GET USER SPACES (spaces from memberships) ERROR:', msErr);
      }
      memberSpaces = ms || [];
    }

    const merged = [...(owned || []), ...memberSpaces];

    return merged.map((space: any) => ({
      id: space.space_id,
      title: space.name,
      coverImage: '🚀',
      status: space.status || (space.visibility === 'public' ? 'Public' : 'Private'),
      statusColor: space.visibility === 'public' ? '#34B233' : '#722ED1',
      roles: [],
      pitch: space.pitch || '',
      problem: '',
      solution: '',
      impact: '',
      tags: space.tags || [],
      isMember: true,
    }));
  }

  async getSpace(spaceId: string): Promise<Project | null> {
    const { data, error } = await supabase
      .from('spaces')
      .select(`
        space_id,
        name,
        description,
        pitch,
        problem,
        solution,
        impact,
        visibility,
        status,
        tags,
        created_at,
        owner_id,
        space_members(user_id, role, status)
      `)
      .eq('space_id', spaceId)
      .single();
    
    if (error) {
      console.error('GET SPACE ERROR:', error);
      throw error;
    }
    
    if (!data) return null;
    
    return {
      id: data.space_id,
      title: data.name,
      coverImage: '🚀',
      status: (data as any).status || (data.visibility === 'public' ? 'Public' : 'Private'),
      statusColor: data.visibility === 'public' ? '#34B233' : '#722ED1',
      roles: data.space_members?.map((m: any) => m.role) || [],
      pitch: data.pitch || '',
      problem: data.problem || '',
      solution: data.solution || '',
      impact: data.impact || '',
      tags: (data as any).tags || [],
      // include owner for role resolution
      ownerId: data.owner_id,
      isMember: data.space_members?.some((m: any) => m.user_id === (supabase.auth.getUser() as any)?.data?.user?.id && m.status === 'accepted') || false
    };
  }

  async createSpace(spaceData: Partial<Project>): Promise<Project> {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('spaces')
      .insert({
        name: spaceData.title,
        description: spaceData.pitch,
        pitch: spaceData.pitch,
        problem: spaceData.problem,
        solution: spaceData.solution,
        impact: spaceData.impact,
        owner_id: userData.user.id,
        visibility: 'public'
      })
      .select()
      .single();
    
    if (error) {
      console.error('CREATE SPACE ERROR:', error);
      throw error;
    }
    
    return {
      id: data.space_id,
      title: data.name,
      coverImage: '🚀',
      status: (data as any).status || (data.visibility === 'public' ? 'Public' : 'Private'),
      statusColor: data.visibility === 'public' ? '#34B233' : '#722ED1',
      roles: [],
      pitch: data.pitch || '',
      problem: data.problem || '',
      solution: data.solution || '',
      impact: data.impact || '',
      tags: (data as any).tags || [],
      isMember: true
    };
  }

  // ============================
  // RESEARCH
  // ============================
  
  async getSpaceResearch(spaceId: string): Promise<ResearchItem[]> {
    const { data, error } = await supabase
      .from('space_research')
      .select(`
        research_id,
        title,
        abstract,
        authors,
        file_url,
        published_at,
        created_at,
        profiles!space_research_user_id_fkey(full_name:name)
      `)
      .eq('space_id', spaceId)
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('GET SPACE RESEARCH ERROR:', error);
      throw error;
    }
    
    return data?.map((research: any) => {
      const p = Array.isArray(research.profiles) ? research.profiles[0] : research.profiles;
      return {
        id: research.research_id,
        title: research.title,
        abstract: research.abstract || '',
        author: p?.full_name || 'Unknown Author',
        date: research.published_at || research.created_at,
        type: 'Document',
        fileUrl: research.file_url || '',
      };
    }) || [];
  }

  async createSpaceResearch(spaceId: string, researchData: Partial<ResearchItem>): Promise<ResearchItem> {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('space_research')
      .insert({
        space_id: spaceId,
        user_id: userData.user.id,
        title: researchData.title,
        abstract: researchData.abstract,
        file_url: researchData.fileUrl || researchData.title + '.pdf', // Placeholder
        published_at: researchData.date
      })
      .select()
      .single();
    
    if (error) {
      console.error('CREATE SPACE RESEARCH ERROR:', error);
      throw error;
    }
    
    return {
      id: data.research_id,
      title: data.title,
      abstract: data.abstract || '',
      author: 'You',
      date: data.published_at || data.created_at,
      type: 'Document',
      fileUrl: data.file_url || ''
    };
  }

  // ============================
  // PROTOTYPES (Innovations)
  // ============================
  
  async getSpacePrototypes(spaceId: string): Promise<Prototype[]> {
    // Fetch innovations for the space
    const { data: innovations, error: innovationsErr } = await supabase
      .from('innovations')
      .select(`
        innovation_id,
        title,
        description,
        created_at
      `)
      .eq('space_id', spaceId)
      .order('created_at', { ascending: false });
    if (innovationsErr) {
      console.error('GET SPACE INNOVATIONS ERROR:', innovationsErr);
      throw innovationsErr;
    }

    if (!innovations || innovations.length === 0) return [];

    // Map each innovation to a prototype-like card using latest prototype if available
    const innovationIds = innovations.map((i: any) => i.innovation_id);
    const { data: prototypes, error: protErr } = await supabase
      .from('innovation_prototypes')
      .select(`
        prototype_id,
        innovation_id,
        title,
        description,
        created_at
      `)
      .in('innovation_id', innovationIds)
      .order('created_at', { ascending: false });
    if (protErr) {
      console.error('GET INNOVATION PROTOTYPES ERROR:', protErr);
      throw protErr;
    }

    const latestByInnovation = new Map<string, any>();
    (prototypes || []).forEach((p: any) => {
      if (!latestByInnovation.has(p.innovation_id)) latestByInnovation.set(p.innovation_id, p);
    });

    return innovations.map((inv: any) => {
      const latest = latestByInnovation.get(inv.innovation_id);
      return {
        id: latest?.prototype_id || inv.innovation_id,
        title: latest?.title || inv.title,
        image: '💧',
        pitch: (latest?.description || inv.description || '').toString(),
        status: 'Prototype',
      };
    });
  }

  async createSpacePrototype(spaceId: string, prototypeData: Partial<Prototype>): Promise<Prototype> {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) throw new Error('User not authenticated');

    const { data: innovation, error: invErr } = await supabase
      .from('innovations')
      .insert({
        user_id: userData.user.id,
        space_id: spaceId,
        title: prototypeData.title,
        description: prototypeData.pitch,
      })
      .select()
      .single();
    if (invErr) {
      console.error('CREATE INNOVATION ERROR:', invErr);
      throw invErr;
    }

    const { data: proto, error: protErr } = await supabase
      .from('innovation_prototypes')
      .insert({
        innovation_id: innovation.innovation_id,
        title: prototypeData.title,
        description: prototypeData.pitch,
        prototype_type: 'other'
      })
      .select()
      .single();
    if (protErr) {
      console.error('CREATE PROTOTYPE ERROR:', protErr);
      throw protErr;
    }

    return {
      id: proto.prototype_id,
      title: proto.title,
      image: '💧',
      pitch: proto.description || '',
      status: 'Prototype'
    };
  }

  // ============================
  // EXPERT INPUTS
  // ============================
  
  async getSpaceExpertInputs(spaceId: string): Promise<ExpertInput[]> {
    // Table not defined in schema; return empty for now (evaluations will populate reviews UI)
    return [];
  }

  async getSpaceEvaluations(spaceId: string): Promise<ExpertReview[]> {
    const { data, error } = await supabase
      .from('space_evaluations')
      .select(`
        eval_id,
        user_id,
        target_type,
        target_id,
        feasibility,
        novelty,
        sustainability,
        comments,
        created_at,
        profiles!space_evaluations_user_id_fkey(full_name:name, role)
      `)
      .eq('space_id', spaceId)
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('GET SPACE EVALUATIONS ERROR:', error);
      throw error;
    }
    
    return data?.map((evaluation: any) => {
      const p = Array.isArray(evaluation.profiles) ? evaluation.profiles[0] : evaluation.profiles;
      return {
        id: evaluation.eval_id,
        expert_name: p?.full_name || 'Member',
        expert_title: p?.role || 'member',
        expert_company: 'Space Member',
        rating: Math.round(((evaluation.feasibility || 0) + (evaluation.novelty || 0) + (evaluation.sustainability || 0)) / 3),
        comments: evaluation.comments || '',
        recommendation: this.getRecommendationFromRating(Math.round(((evaluation.feasibility || 0) + (evaluation.novelty || 0) + (evaluation.sustainability || 0)) / 3)),
        reviewed_at: evaluation.created_at,
        category: this.getCategoryFromTargetType(evaluation.target_type),
      };
    }) || [];
  }

  // ============================
  // LEDGER
  // ============================
  
  async getSpaceLedger(spaceId: string): Promise<LedgerItem[]> {
    const { data, error } = await supabase
      .from('space_ledger')
      .select(`
        entry_id,
        user_id,
        action,
        created_at,
        profiles!space_ledger_user_id_fkey(full_name:name, role)
      `)
      .eq('space_id', spaceId)
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('GET SPACE LEDGER ERROR:', error);
      throw error;
    }
    
    return data?.map((item: any) => {
      const p = Array.isArray(item.profiles) ? item.profiles[0] : item.profiles;
      return {
        id: item.entry_id,
        title: this.getActivityTitle(item.action),
        subtitle: `${p?.full_name ?? 'Unknown'} • ${p?.role ?? 'member'}`,
        time: this.getTimeAgo(item.created_at),
        avatarText: this.getAvatarText(p?.full_name ?? 'Unknown'),
      };
    }) || [];
  }

  // ============================
  // CONTRACTS
  // ============================
  
  async getSpaceContracts(spaceId: string): Promise<Contract[]> {
    const { data, error } = await supabase
      .from('space_contracts')
      .select(`
        space_id,
        file_url,
        created_at
      `)
      .eq('space_id', spaceId);
    
    if (error) {
      console.error('GET SPACE CONTRACTS ERROR:', error);
      throw error;
    }
    
    return data?.map(contract => ({
      id: contract.space_id,
      title: '📄 Non-Disclosure Agreement',
      status: '✅ Signed by all parties',
      date: `Signed on ${new Date(contract.created_at).toLocaleDateString()}`
    })) || [];
  }

  // ============================
  // UPDATES (Posts)
  // ============================
  
  async getSpaceUpdates(spaceId: string): Promise<Update[]> {
    const { data, error } = await supabase
      .from('posts')
      .select(`
        post_id,
        content,
        created_at,
        media_urls,
        tags,
        profiles!posts_user_id_fkey(full_name:name)
      `)
      .eq('context_type', 'space')
      .eq('context_id', spaceId)
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('GET SPACE UPDATES ERROR:', error);
      throw error;
    }
    
    return data?.map((post: any) => {
      const p = Array.isArray(post.profiles) ? post.profiles[0] : post.profiles;
      return {
        id: post.post_id,
        author: p?.full_name || 'Unknown',
        time: this.getTimeAgo(post.created_at),
        text: post.content || '',
        avatarText: this.getAvatarText(p?.full_name || 'Unknown'),
        likes: 0,
        comments: 0,
        tags: post.tags || [],
      };
    }) || [];
  }

  // ============================
  // COMPREHENSIVE DATA FETCH
  // ============================
  
  async getSpaceCompleteData(spaceId: string) {
    try {
      console.log('FETCHING COMPLETE SPACE DATA FOR:', spaceId);
      
      const [space, research, prototypes, expertInputs, evaluations, ledger, contracts, updates] = await Promise.all([
        this.getSpace(spaceId),
        this.getSpaceResearch(spaceId),
        this.getSpacePrototypes(spaceId),
        this.getSpaceExpertInputs(spaceId),
        this.getSpaceEvaluations(spaceId),
        this.getSpaceLedger(spaceId),
        this.getSpaceContracts(spaceId),
        this.getSpaceUpdates(spaceId)
      ]);

      // Expert inputs currently don't have a direct link to evaluations.
      // Leave reviews empty to avoid invalid joins and lint errors.
      const expertInputsWithReviews = expertInputs.map(input => ({
        ...input,
        reviews: input.reviews || []
      }));

      console.log('COMPLETE SPACE DATA FETCHED:', {
        space: space?.title,
        research: research.length,
        prototypes: prototypes.length,
        expertInputs: expertInputsWithReviews.length,
        evaluations: evaluations.length,
        ledger: ledger.length,
        contracts: contracts.length,
        updates: updates.length
      });

      return {
        space,
        research,
        prototypes,
        expertInputs: expertInputsWithReviews,
        ledger,
        contracts,
        updates
      };
    } catch (error) {
      console.error('GET COMPLETE SPACE DATA ERROR:', error);
      throw error;
    }
  }

  // ============================
  // UTILITY METHODS
  // ============================
  
  private getInputTitle(inputType: string): string {
    switch (inputType) {
      case 'mentorship': return '🎓 Mentorship Notes';
      case 'resource': return '📚 Resource Sharing';
      case 'funding': return '💰 Funding Proposal';
      default: return '📝 Expert Input';
    }
  }

  private getRecommendationFromRating(rating: number): 'accept' | 'reject' | 'revise' {
    if (rating >= 8) return 'accept';
    if (rating >= 6) return 'revise';
    return 'reject';
  }

  private getCategoryFromTargetType(targetType: string): 'technical' | 'business' | 'market' | 'funding' {
    switch (targetType) {
      case 'research': return 'technical';
      case 'innovation': return 'business';
      case 'post': return 'market';
      default: return 'technical';
    }
  }

  private getActivityTitle(activityType: string): string {
    switch (activityType) {
      case 'membership_accepted': return 'New member joined';
      case 'post': return 'New post published';
      case 'prototype_upload': return 'Prototype uploaded';
      case 'research_upload': return 'Research paper uploaded';
      case 'expert_input': return 'Expert input provided';
      case 'evaluation': return 'Evaluation completed';
      case 'file_upload': return 'File uploaded';
      default: return 'Activity logged';
    }
  }

  private getTimeAgo(dateString: string): string {
    const now = new Date();
    const date = new Date(dateString);
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} days ago`;
    return date.toLocaleDateString();
  }

  private getAvatarText(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  }
}

export const innovationSpacesService = new InnovationSpacesService();

// Lightweight role service for UI permissions
export const spaceService = {
  async getUserRole(spaceId: string): Promise<{ role: 'owner' | 'member' | 'expert' | 'viewer' }> {
    const { data: auth } = await supabase.auth.getUser();
    const userId = auth.user?.id;
    if (!userId) return { role: 'viewer' };

    // Owner check
    const { data: space } = await supabase
      .from('spaces')
      .select('owner_id')
      .eq('space_id', spaceId)
      .single();

    if (space?.owner_id === userId) {
      return { role: 'owner' };
    }

    // Membership check
    const { data: member } = await supabase
      .from('space_members')
      .select('role, status')
      .eq('space_id', spaceId)
      .eq('user_id', userId)
      .maybeSingle();

    if (member?.status === 'accepted') {
      return { role: member.role === 'expert' ? 'expert' : 'member' };
    }

    return { role: 'viewer' };
  },
};
