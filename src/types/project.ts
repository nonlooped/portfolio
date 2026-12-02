export interface Project {
  slug: string;
  name: string;
  category: string;
  description: string;
  github: string;
  website?: string;
  stack: string[];
  featured: boolean;
}
