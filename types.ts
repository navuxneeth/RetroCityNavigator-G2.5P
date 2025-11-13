
export interface Location {
  latitude: number;
  longitude: number;
}

export interface Source {
  uri: string;
  title: string;
}

export interface Guide {
  id: string;
  city: string;
  topic: string;
  content: string;
  sources: Source[];
  createdAt: string;
}
