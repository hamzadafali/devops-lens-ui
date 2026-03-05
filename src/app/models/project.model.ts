export interface Project {
  name: string;
  description: string;
  url: string;
  status?: 'UP' | 'DOWN' | string;
  up?: boolean;
  devVersion?: string;
  stagingVersion?: string;
  prodVersion?: string;
  devUrl?: string;
  stagingUrl?: string;
  prodUrl?: string;
  devStatus?: 'UP' | 'DOWN' | string;
  stagingStatus?: 'UP' | 'DOWN' | string;
  prodStatus?: 'UP' | 'DOWN' | string;
  devUp?: boolean;
  stagingUp?: boolean;
  prodUp?: boolean;
}
