
export interface MediaItem {
  type: 'image' | 'video';
  url: string;
  poster?: string;
  aspectRatio?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string; // e.g., "Various artists", "Music Video"
  description: string;
  thumbnail: string;
  desktopThumbnail?: string;
  previewImage: string;
  videoUrl?: string;
  gallery?: MediaItem[]; // Support for multiple media items
  position: { top: string; left: string; right?: string; bottom?: string }; // Percentage based position
  mobileOrder?: number;
}

export interface DockItem {
  label: string;
  iconType: 'chatgpt' | 'gemini' | 'claude' | 'deepseek' | 'random-photo' | 'ae' | 'ps' | 'ai' | 'warning' | 'notes' | 'photos' | 'insta' | 'netease' | 'mail' | 'trash' | 'terminal' | 'solar';
}
