export type Theme = 'Kesehatan' | 'Pengelolaan Sampah' | 'Smart City' | 'Transportasi Ramah Lingkungan';

export type Member = {
  name: string;
  role: string;
  contact: string;
};

export type Project = {
  id: string;
  title: string;
  theme: Theme;
  shortDescription: string;
  details: string;
  team: Member[];
  image: string;
  dataAiHint: string;
};
