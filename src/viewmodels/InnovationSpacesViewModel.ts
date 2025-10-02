import { innovationSpacesService } from '../services/innovationSpacesService';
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
import { getPermissionsForRole, SpacePermissions, SpaceRole } from '../utils/spacePermissions';

export class InnovationSpacesViewModel {
  // State
  public spaces: Project[] = [];
  public currentSpace: Project | null = null;
  public research: ResearchItem[] = [];
  public prototypes: Prototype[] = [];
  public expertInputs: ExpertInput[] = [];
  public evaluations: ExpertReview[] = [];
  public ledger: LedgerItem[] = [];
  public contracts: Contract[] = [];
  public updates: Update[] = [];

  // Loading states
  public spacesLoading = false;
  public currentSpaceLoading = false;
  public researchLoading = false;
  public prototypesLoading = false;
  public expertInputsLoading = false;
  public evaluationsLoading = false;
  public ledgerLoading = false;
  public contractsLoading = false;
  public updatesLoading = false;
  public completeDataLoading = false;

  // Error states
  public error: string | null = null;

  // Access control
  public resolvedRole: SpaceRole = 'viewer';
  public permissions: SpacePermissions = getPermissionsForRole('viewer');

  // ============================
  // SPACES
  // ============================
  
  async loadSpaces(): Promise<void> {
    try {
      this.spacesLoading = true;
      this.error = null;
      
      console.log('Loading spaces...');
      this.spaces = await innovationSpacesService.getSpaces();
      console.log('Spaces loaded:', this.spaces.length);
    } catch (error) {
      console.error('Error loading spaces:', error);
      this.error = error instanceof Error ? error.message : 'Failed to load spaces';
    } finally {
      this.spacesLoading = false;
    }
  }

  async loadSpace(spaceId: string): Promise<void> {
    try {
      this.currentSpaceLoading = true;
      this.error = null;
      
      console.log('Loading space:', spaceId);
      this.currentSpace = await innovationSpacesService.getSpace(spaceId);
      await this.resolveUserRole(spaceId);
      console.log('Space loaded:', this.currentSpace?.title);
    } catch (error) {
      console.error('Error loading space:', error);
      this.error = error instanceof Error ? error.message : 'Failed to load space';
    } finally {
      this.currentSpaceLoading = false;
    }
  }

  async createSpace(spaceData: Partial<Project>): Promise<Project | null> {
    try {
      this.error = null;
      
      console.log('Creating space:', spaceData.title);
      const newSpace = await innovationSpacesService.createSpace(spaceData);
      console.log('Space created:', newSpace.id);
      
      // Refresh spaces list
      await this.loadSpaces();
      
      return newSpace;
    } catch (error) {
      console.error('Error creating space:', error);
      this.error = error instanceof Error ? error.message : 'Failed to create space';
      return null;
    }
  }

  // ============================
  // RESEARCH
  // ============================
  
  async loadResearch(spaceId: string): Promise<void> {
    try {
      this.researchLoading = true;
      this.error = null;
      
      console.log('Loading research for space:', spaceId);
      this.research = await innovationSpacesService.getSpaceResearch(spaceId);
      console.log('Research loaded:', this.research.length);
    } catch (error) {
      console.error('Error loading research:', error);
      this.error = error instanceof Error ? error.message : 'Failed to load research';
    } finally {
      this.researchLoading = false;
    }
  }

  async createResearch(spaceId: string, researchData: Partial<ResearchItem>): Promise<ResearchItem | null> {
    try {
      this.error = null;
      
      console.log('Creating research:', researchData.title);
      const newResearch = await innovationSpacesService.createSpaceResearch(spaceId, researchData);
      console.log('Research created:', newResearch.id);
      
      // Refresh research list
      await this.loadResearch(spaceId);
      
      return newResearch;
    } catch (error) {
      console.error('Error creating research:', error);
      this.error = error instanceof Error ? error.message : 'Failed to create research';
      return null;
    }
  }

  // ============================
  // PROTOTYPES
  // ============================
  
  async loadPrototypes(spaceId: string): Promise<void> {
    try {
      this.prototypesLoading = true;
      this.error = null;
      
      console.log('Loading prototypes for space:', spaceId);
      this.prototypes = await innovationSpacesService.getSpacePrototypes(spaceId);
      console.log('Prototypes loaded:', this.prototypes.length);
    } catch (error) {
      console.error('Error loading prototypes:', error);
      this.error = error instanceof Error ? error.message : 'Failed to load prototypes';
    } finally {
      this.prototypesLoading = false;
    }
  }

  async createPrototype(spaceId: string, prototypeData: Partial<Prototype>): Promise<Prototype | null> {
    try {
      this.error = null;
      
      console.log('Creating prototype:', prototypeData.title);
      const newPrototype = await innovationSpacesService.createSpacePrototype(spaceId, prototypeData);
      console.log('Prototype created:', newPrototype.id);
      
      // Refresh prototypes list
      await this.loadPrototypes(spaceId);
      
      return newPrototype;
    } catch (error) {
      console.error('Error creating prototype:', error);
      this.error = error instanceof Error ? error.message : 'Failed to create prototype';
      return null;
    }
  }

  // ============================
  // EXPERT INPUTS
  // ============================
  
  async loadExpertInputs(spaceId: string): Promise<void> {
    try {
      this.expertInputsLoading = true;
      this.error = null;
      
      console.log('Loading expert inputs for space:', spaceId);
      this.expertInputs = await innovationSpacesService.getSpaceExpertInputs(spaceId);
      console.log('Expert inputs loaded:', this.expertInputs.length);
    } catch (error) {
      console.error('Error loading expert inputs:', error);
      this.error = error instanceof Error ? error.message : 'Failed to load expert inputs';
    } finally {
      this.expertInputsLoading = false;
    }
  }

  // ============================
  // EVALUATIONS
  // ============================
  
  async loadEvaluations(spaceId: string): Promise<void> {
    try {
      this.evaluationsLoading = true;
      this.error = null;
      
      console.log('Loading evaluations for space:', spaceId);
      this.evaluations = await innovationSpacesService.getSpaceEvaluations(spaceId);
      console.log('Evaluations loaded:', this.evaluations.length);
    } catch (error) {
      console.error('Error loading evaluations:', error);
      this.error = error instanceof Error ? error.message : 'Failed to load evaluations';
    } finally {
      this.evaluationsLoading = false;
    }
  }

  // ============================
  // LEDGER
  // ============================
  
  async loadLedger(spaceId: string): Promise<void> {
    try {
      this.ledgerLoading = true;
      this.error = null;
      
      console.log('Loading ledger for space:', spaceId);
      this.ledger = await innovationSpacesService.getSpaceLedger(spaceId);
      console.log('Ledger loaded:', this.ledger.length);
    } catch (error) {
      console.error('Error loading ledger:', error);
      this.error = error instanceof Error ? error.message : 'Failed to load ledger';
    } finally {
      this.ledgerLoading = false;
    }
  }

  // ============================
  // CONTRACTS
  // ============================
  
  async loadContracts(spaceId: string): Promise<void> {
    try {
      this.contractsLoading = true;
      this.error = null;
      
      console.log('Loading contracts for space:', spaceId);
      this.contracts = await innovationSpacesService.getSpaceContracts(spaceId);
      console.log('Contracts loaded:', this.contracts.length);
    } catch (error) {
      console.error('Error loading contracts:', error);
      this.error = error instanceof Error ? error.message : 'Failed to load contracts';
    } finally {
      this.contractsLoading = false;
    }
  }

  // ============================
  // UPDATES
  // ============================
  
  async loadUpdates(spaceId: string): Promise<void> {
    try {
      this.updatesLoading = true;
      this.error = null;
      
      console.log('Loading updates for space:', spaceId);
      this.updates = await innovationSpacesService.getSpaceUpdates(spaceId);
      console.log('Updates loaded:', this.updates.length);
    } catch (error) {
      console.error('Error loading updates:', error);
      this.error = error instanceof Error ? error.message : 'Failed to load updates';
    } finally {
      this.updatesLoading = false;
    }
  }

  // ============================
  // COMPREHENSIVE DATA LOADING
  // ============================
  
  async loadCompleteSpaceData(spaceId: string): Promise<void> {
    try {
      this.completeDataLoading = true;
      this.error = null;
      
      console.log('Loading complete space data for:', spaceId);
      const data = await innovationSpacesService.getSpaceCompleteData(spaceId);
      
      // Update all state
      this.currentSpace = data.space;
      await this.resolveUserRole(spaceId);
      this.research = data.research;
      this.prototypes = data.prototypes;
      this.expertInputs = data.expertInputs;
      this.ledger = data.ledger;
      this.contracts = data.contracts;
      this.updates = data.updates;
      
      console.log('Complete space data loaded successfully');
    } catch (error) {
      console.error('Error loading complete space data:', error);
      this.error = error instanceof Error ? error.message : 'Failed to load complete space data';
    } finally {
      this.completeDataLoading = false;
    }
  }

  private async resolveUserRole(spaceId: string): Promise<void> {
    try {
      const { data: auth } = await supabase.auth.getUser();
      const userId = auth.user?.id;
      if (!userId) {
        this.resolvedRole = 'viewer';
        this.permissions = getPermissionsForRole('viewer');
        return;
      }

      // Owner check: currentSpace may include owner_id if service returns it; otherwise fetch it
      const ownerId = (this.currentSpace as any)?.owner_id;
      if (ownerId && ownerId === userId) {
        this.resolvedRole = 'owner';
        this.permissions = getPermissionsForRole('owner');
        return;
      }

      // Membership check
      const { data: membership } = await supabase
        .from('space_members')
        .select('role, status')
        .eq('space_id', spaceId)
        .eq('user_id', userId)
        .maybeSingle();

      if (!membership || membership.status !== 'accepted') {
        this.resolvedRole = 'viewer';
        this.permissions = getPermissionsForRole('viewer');
        return;
      }

      if (membership.role === 'expert') {
        this.resolvedRole = 'expert';
        this.permissions = getPermissionsForRole('expert');
      } else {
        this.resolvedRole = 'member';
        this.permissions = getPermissionsForRole('member');
      }
    } catch (e) {
      this.resolvedRole = 'viewer';
      this.permissions = getPermissionsForRole('viewer');
    }
  }

  // ============================
  // CREATE OPERATIONS
  // ============================
  
  async addPost(spaceId: string, postData: { content: string; media_urls?: string[]; tags?: string[] }): Promise<boolean> {
    try {
      this.error = null;
      
      console.log('Creating post for space:', spaceId);
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) throw new Error('User not authenticated');

      const { error } = await supabase
        .from('posts')
        .insert({
          user_id: userData.user.id,
          context_type: 'space',
          context_id: spaceId,
          content: postData.content,
          media_urls: postData.media_urls || [],
        });
      
      if (error) {
        console.error('CREATE POST ERROR:', error);
        throw error;
      }
      
      console.log('Post created successfully');
      
      // Refresh updates
      await this.loadUpdates(spaceId);
      
      return true;
    } catch (error) {
      console.error('Error creating post:', error);
      this.error = error instanceof Error ? error.message : 'Failed to create post';
      return false;
    }
  }

  async addExpertInput(spaceId: string, inputData: { input_type: 'mentorship' | 'resource' | 'funding'; content: string; attachment_url?: string }): Promise<boolean> {
    try {
      this.error = null;
      
      console.log('Creating expert input for space:', spaceId);
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) throw new Error('User not authenticated');

      const { error } = await supabase
        .from('space_expert_inputs')
        .insert({
          space_id: spaceId,
          user_id: userData.user.id,
          input_type: inputData.input_type,
          content: inputData.content,
          attachment_url: inputData.attachment_url
        });
      
      if (error) {
        console.error('CREATE EXPERT INPUT ERROR:', error);
        throw error;
      }
      
      console.log('Expert input created successfully');
      
      // Refresh expert inputs
      await this.loadExpertInputs(spaceId);
      
      return true;
    } catch (error) {
      console.error('Error creating expert input:', error);
      this.error = error instanceof Error ? error.message : 'Failed to create expert input';
      return false;
    }
  }

  async addEvaluation(spaceId: string, evaluationData: { 
    target_type: 'research' | 'innovation' | 'post'; 
    target_id: string; 
    feasibility?: number; 
    novelty?: number; 
    sustainability?: number; 
    comments?: string 
  }): Promise<boolean> {
    try {
      this.error = null;
      
      console.log('Creating evaluation for space:', spaceId);
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) throw new Error('User not authenticated');

      const { error } = await supabase
        .from('space_evaluations')
        .insert({
          space_id: spaceId,
          expert_id: userData.user.id,
          target_type: evaluationData.target_type,
          target_id: evaluationData.target_id,
          feasibility: evaluationData.feasibility,
          novelty: evaluationData.novelty,
          sustainability: evaluationData.sustainability,
          comments: evaluationData.comments
        });
      
      if (error) {
        console.error('CREATE EVALUATION ERROR:', error);
        throw error;
      }
      
      console.log('Evaluation created successfully');
      
      // Refresh evaluations
      await this.loadEvaluations(spaceId);
      
      return true;
    } catch (error) {
      console.error('Error creating evaluation:', error);
      this.error = error instanceof Error ? error.message : 'Failed to create evaluation';
      return false;
    }
  }

  async addFile(spaceId: string, fileData: { title: string; description?: string; file_url: string }): Promise<boolean> {
    try {
      this.error = null;
      
      console.log('Uploading file for space:', spaceId);
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) throw new Error('User not authenticated');

      const { error } = await supabase
        .from('space_files')
        .insert({
          space_id: spaceId,
          user_id: userData.user.id,
          title: fileData.title,
          description: fileData.description,
          file_url: fileData.file_url
        });
      
      if (error) {
        console.error('UPLOAD FILE ERROR:', error);
        throw error;
      }
      
      console.log('File uploaded successfully');
      
      return true;
    } catch (error) {
      console.error('Error uploading file:', error);
      this.error = error instanceof Error ? error.message : 'Failed to upload file';
      return false;
    }
  }

  async acceptContract(spaceId: string): Promise<boolean> {
    try {
      this.error = null;
      
      console.log('Accepting contract for space:', spaceId);
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) throw new Error('User not authenticated');

      const { error } = await supabase
        .from('space_contract_acceptance')
        .insert({
          space_id: spaceId,
          user_id: userData.user.id
        });
      
      if (error) {
        console.error('ACCEPT CONTRACT ERROR:', error);
        throw error;
      }
      
      console.log('Contract accepted successfully');
      
      return true;
    } catch (error) {
      console.error('Error accepting contract:', error);
      this.error = error instanceof Error ? error.message : 'Failed to accept contract';
      return false;
    }
  }

  async joinSpace(spaceId: string, role: 'academic' | 'artisan' | 'expert' | 'viewer' = 'viewer'): Promise<boolean> {
    try {
      this.error = null;
      
      console.log('Joining space:', spaceId, 'as', role);
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) throw new Error('User not authenticated');

      const { error } = await supabase
        .from('space_members')
        .insert({
          space_id: spaceId,
          user_id: userData.user.id,
          role: role,
          status: 'pending'
        });
      
      if (error) {
        console.error('JOIN SPACE ERROR:', error);
        throw error;
      }
      
      console.log('Join request sent successfully');
      
      return true;
    } catch (error) {
      console.error('Error joining space:', error);
      this.error = error instanceof Error ? error.message : 'Failed to join space';
      return false;
    }
  }

  // ============================
  // UTILITY METHODS
  // ============================
  
  clearError(): void {
    this.error = null;
  }

  reset(): void {
    this.spaces = [];
    this.currentSpace = null;
    this.research = [];
    this.prototypes = [];
    this.expertInputs = [];
    this.evaluations = [];
    this.ledger = [];
    this.contracts = [];
    this.updates = [];
    
    this.spacesLoading = false;
    this.currentSpaceLoading = false;
    this.researchLoading = false;
    this.prototypesLoading = false;
    this.expertInputsLoading = false;
    this.evaluationsLoading = false;
    this.ledgerLoading = false;
    this.contractsLoading = false;
    this.updatesLoading = false;
    this.completeDataLoading = false;
    
    this.error = null;
  }

  // ============================
  // GETTERS FOR TAB DATA
  // ============================
  
  getTabData() {
    return {
      // Overview Tab
      project: this.currentSpace,
      permissions: this.permissions,
      
      // Research Tab
      researchItems: this.research,
      
      // Prototypes Tab
      prototypes: this.prototypes,
      
      // Expert Inputs Tab
      expertInputs: this.expertInputs,
      
      // Ledger Tab
      ledgerItems: this.ledger,
      
      // Contracts Tab
      contracts: this.contracts,
      
      // Updates Tab
      updates: this.updates,
      
      // Loading states
      loading: {
        research: this.researchLoading,
        prototypes: this.prototypesLoading,
        expertInputs: this.expertInputsLoading,
        ledger: this.ledgerLoading,
        contracts: this.contractsLoading,
        updates: this.updatesLoading,
        complete: this.completeDataLoading
      }
    };
  }
}
