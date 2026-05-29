import {
    fetchVisitsForUser,
    removeVisitForUser,
    saveVisitForUser,
    updateVisitForUser,
} from '../services/visit.service';
import { Visit, VisitStatus } from '../types/visit';

export async function apiFetchVisits(userId: string): Promise<Visit[]> {
  return fetchVisitsForUser(userId);
}

export async function apiCreateVisit(userId: string, visit: Visit): Promise<Visit> {
  await saveVisitForUser(userId, visit);
  return visit;
}

export async function apiUpdateVisit(userId: string, visitId: string, patch: Partial<Visit>): Promise<Visit> {
  await updateVisitForUser(userId, visitId, patch);
  return {
    id: visitId,
    ...patch,
  } as Visit;
}

export async function apiDeleteVisit(userId: string, visitId: string): Promise<void> {
  await removeVisitForUser(userId, visitId);
}

export async function apiSearchVisits(
  userId: string,
  query: string,
  status: 'todos' | VisitStatus = 'todos'
): Promise<Visit[]> {
  const visits = await fetchVisitsForUser(userId);

  return visits.filter((visit) => {
    const matchesQuery = query
      ? [visit.companyName, visit.responsibleName, visit.notes, visit.email]
          .filter(Boolean)
          .some((field) => field?.toLowerCase().includes(query.toLowerCase()))
      : true;

    const matchesStatus = status === 'todos' || visit.status === status;

    return matchesQuery && matchesStatus;
  });
}
