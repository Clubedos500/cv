import { Job, User, UserRole } from "../types";

// Seed Data
const MOCK_JOBS: Job[] = [
  {
    id: '1',
    title: 'Jovem Aprendiz - Administrativo',
    company: 'TechCorp Solutions',
    city: 'São Paulo, SP',
    type: 'Apprentice',
    salary_min: 1200,
    salary_max: 1400,
    min_age: 16,
    description: 'Auxiliar nas rotinas administrativas, organização de arquivos e atendimento telefônico.',
    tags: ['Sem experiência', 'Manhã'],
    posted_at: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Estágio em Marketing Digital',
    company: 'Creative Agency',
    city: 'Remoto',
    type: 'Internship',
    salary_min: 1500,
    salary_max: 1800,
    min_age: 18,
    description: 'Apoio na gestão de redes sociais e criação de conteúdo.',
    tags: ['Marketing', 'Redes Sociais'],
    posted_at: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Atendente de Loja',
    company: 'Fashion Retail',
    city: 'Rio de Janeiro, RJ',
    type: 'Full-time',
    salary_min: 1800,
    salary_max: 2000,
    min_age: 18,
    description: 'Atendimento ao cliente, organização de loja e caixa.',
    tags: ['Vendas', 'Shopping'],
    posted_at: new Date().toISOString()
  }
];

export const JobService = {
  getAll: async (): Promise<Job[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(MOCK_JOBS), 500);
    });
  },
  getById: async (id: string): Promise<Job | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(MOCK_JOBS.find(j => j.id === id)), 300);
    });
  }
};

export const AuthService = {
  login: async (email: string): Promise<User> => {
    // Mock login - accepts any email
    const isMinor = false; // Simulating logic based on mock db
    return {
      id: 'user-123',
      email,
      full_name: 'Usuário Demo',
      role: UserRole.CANDIDATE,
      birthdate: '2000-01-01',
      is_minor: isMinor,
      consent_status: isMinor ? 'approved' : undefined
    };
  },
  register: async (data: any): Promise<User> => {
    // Calculate age
    const birth = new Date(data.birthdate);
    const ageDifMs = Date.now() - birth.getTime();
    const ageDate = new Date(ageDifMs); // miliseconds from epoch
    const age = Math.abs(ageDate.getUTCFullYear() - 1970);
    
    return {
      id: crypto.randomUUID(),
      email: data.email,
      full_name: data.full_name,
      role: UserRole.CANDIDATE,
      birthdate: data.birthdate,
      is_minor: age < 18,
      consent_status: age < 18 ? 'pending' : undefined
    };
  }
};