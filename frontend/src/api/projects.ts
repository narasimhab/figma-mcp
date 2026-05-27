import axios from 'axios';

export interface Project {
  id: number;
  name: string;
  description: string;
  status: string;
  ownerName: string;
  dueDate: string;
  progress: number;
}

const baseURL = (import.meta as any).env?.VITE_API_BASE_URL || '/api';

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export async function fetchProjects(): Promise<Project[]> {
  const response = await api.get<Project[]>('/projects');
  return response.data;
}
