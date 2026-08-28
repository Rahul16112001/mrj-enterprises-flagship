export type ProjectCategory = 'flagship' | 'lab' | 'open-source' | 'experiment';

export interface ArchitectureNode {
  id: string;
  name: string;
  role: string;
  tech: string[];
  description: string;
  latency?: string;
  connections: string[];
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: string;
  liveUrl?: string;
  githubUrl?: string;
  problem: string;
  solution: string;
  architectureDiagram: {
    steps: {
      layer: string;
      title: string;
      tech: string;
      description: string;
    }[];
  };
  engineeringHighlights: string[];
  keyFeatures: {
    title: string;
    description: string;
    icon?: string;
  }[];
  techStack: {
    category: string;
    items: string[];
  }[];
  metrics?: {
    label: string;
    value: string;
    verified: boolean;
  }[];
  interfaceDetails: {
    title: string;
    description: string;
    previewType: 'video-stream' | 'phone-audio' | 'order-matrix' | 'terminal';
  };
}

export interface TechItem {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'mobile' | 'ai' | 'infrastructure';
  iconName: string;
  description: string;
  usedIn: string[];
  level: 'Core' | 'Production' | 'Specialized';
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  topics?: string[];
  category?: ProjectCategory;
}

export interface ArchitectureLayer {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  technologies: string[];
  role: string;
  latencyBudget?: string;
  resilienceModel: string;
  keyProtocols: string[];
}

export interface InquiryFormData {
  projectType: string;
  stage: string;
  needs: string[];
  budget: string;
  timeline: string;
  name: string;
  email: string;
  company: string;
  message: string;
}
