export interface Video {
    id: string;
    title: string;
    thumbnail: string;
    duration: string;
    category: string;
    channelName?: string;
    description?: string;
  }

  export interface Category {
    id: string;
    name: string;
    videos: Video[];
  }