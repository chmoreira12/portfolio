import data from './portfolio.json';
import type { Portfolio, PersonalProject } from '../models/portfolio';

// JSON has no literal-union type for status; validate it at the data boundary.
function projectStatus(status: string): PersonalProject['status'] {
  if (status === 'Em desenvolvimento' || status === 'Planejado') return status;
  throw new Error('Status de projeto inválido');
}

export const portfolio: Portfolio = {
  ...data,
  projects: data.projects.map(project => ({ ...project, status: projectStatus(project.status) })),
};
