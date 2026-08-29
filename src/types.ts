export interface Speech {
  id: string;
  title: string;
  excerpt: string;
  quote?: string;
  category: string;
  date: string;
  year?: string;
  month?: string;
  duration?: string;
  speaker?: string;
  audioUrl?: string;
  imageUrl?: string;
  isFeatured?: boolean;
  content?: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  quote?: string;
  author?: {
    name: string;
    date: string;
    avatar?: string;
  };
  heroImage?: string;
  tags: string[];
  relatedArticles?: {
    id: string;
    title: string;
    excerpt: string;
    imageUrl?: string;
  }[];
}

export interface Announcement {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  tag?: string;
  isFeatured?: boolean;
  imageUrl?: string;
  icon?: string;
  content?: string;
}

export interface MediaItem {
  id: string;
  title: string;
  speaker: string;
  duration: string;
  type: 'audio' | 'video';
  coverImage?: string;
  category?: string;
  audioUrl?: string;
  videoUrl?: string;
  date?: string;
}

export interface AdminRow {
  id: string;
  title: string;
  category: string;
  status: string;
  date: string;
  reads: string;
}

export type ActiveTab = 'home' | 'speeches' | 'article' | 'multimedia' | 'dashboard' | 'about';

export interface ToastMessage {
  id: string;
  message: string;
  type?: 'success' | 'info' | 'error';
}
