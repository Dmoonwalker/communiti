export interface Project {
  id: string;
  title: string;
  coverImage: string;
  status: string;
  statusColor: string;
  roles: string[];
  pitch: string;
  problem: string;
  solution: string;
  impact: string;
  isMember: boolean;
  ownerId?: string;
  tags?: string[];
}

export interface ResearchItem {
  id: string;
  title: string;
  abstract: string;
  author: string;
  date: string;
  type: string;
  fileUrl: string;
  thumbnailUrl?: string;
}

export interface Prototype {
  id: string;
  title: string;
  image: string;
  pitch: string;
  status: string;
}

export interface ExpertReview {
  id: string;
  expert_name: string;
  expert_title: string;
  expert_company: string;
  rating: number;
  comments: string;
  recommendation: 'accept' | 'reject' | 'revise';
  reviewed_at: string;
  category: 'technical' | 'business' | 'market' | 'funding';
}

export interface ExpertInput {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  type: 'review' | 'proposal' | 'mentorship' | 'agreement';
  reviews?: ExpertReview[];
}

export interface LedgerItem {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  avatarText: string;
}

export interface Contract {
  id: string;
  title: string;
  status: string;
  date: string;
}

export interface Message {
  id: string;
  text: string;
  time: string;
  avatarText: string;
  isMyMessage: boolean;
}

export interface Update {
  id: string;
  author: string;
  time: string;
  text: string;
  avatarText: string;
  likes: number;
  comments: number;
  tags?: string[];
}
