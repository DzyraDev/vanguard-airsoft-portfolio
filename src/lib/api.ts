import {
  MissionReport,
  OperatorProfile,
  WeaponHotspot,
  WeaponReplica,
} from '../data/communityData';

export interface ApiWeapon {
  id: number;
  slug: string;
  code: string;
  name: string;
  platform: string;
  category: WeaponReplica['category'];
  system: WeaponReplica['system'];
  fps: number;
  maxFps: number;
  rps: number;
  effectiveRange: number;
  weight: string;
  caliber: string;
  barrelLength: string;
  description: string;
  silhouetteType: WeaponReplica['silhouetteType'];
  imageUrl: string;
  hotspotsJson: string;
  sortOrder: number;
}

export interface ApiEvent {
  id: number;
  slug: string;
  code: string;
  title: string;
  type: MissionReport['type'];
  date: string;
  location: string;
  participants: number;
  maxParticipants: number;
  objective: string;
  summary: string;
  status: string;
  duration: string;
  weather: string;
  result: string;
  highlightsJson: string;
  isFeatured: boolean;
}

export interface ApiMember {
  id: number;
  callsign: string;
  fullName: string;
  whatsapp: string;
  city: string;
  role: string;
  division: string;
  gearStatus: 'OWN' | 'RENTAL' | string;
  primaryReplica: string;
  specialty: string;
  badgeCode: string;
  yearsActive: number;
  killsConfirmed: string;
  status: 'PENDING' | 'ACTIVE' | 'INACTIVE' | 'REJECTED' | string;
  notes: string;
  createdAt?: string;
}

export interface ApiContentBlock {
  id: number;
  sectionKey: string;
  groupName: string;
  code: string;
  title: string;
  subtitle: string;
  body: string;
  sortOrder: number;
  updatedAt?: string;
}

export interface ApiAuditLog {
  id: number;
  actor: string;
  action: string;
  targetType: string;
  targetInfo: string;
  createdAt: string;
}

export interface BootstrapResponse {
  weapons: ApiWeapon[];
  events: ApiEvent[];
  operators: ApiMember[];
  contents: ApiContentBlock[];
  stats: {
    activeOperators: number;
    totalOperations: number;
  };
}

export interface AdminOverviewResponse {
  metrics: {
    totalMembers: number;
    activeMembers: number;
    pendingRecruits: number;
    totalEvents: number;
    totalWeapons: number;
    totalContents: number;
  };
  pendingQueue: ApiMember[];
  recentLogs: ApiAuditLog[];
}

const TOKEN_KEY = 'vanguard_admin_token';

export function getAuthToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAuthToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearAuthToken() {
  localStorage.removeItem(TOKEN_KEY);
}

async function request<T>(path: string, options: RequestInit = {}, auth = false): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  if (auth) {
    const token = getAuthToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  const res = await fetch(path, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `HTTP ${res.status}`);
  }
  return data as T;
}

// Public API
export const fetchBootstrap = () => request<BootstrapResponse>('/api/bootstrap');

export const submitEnlistment = (payload: {
  callsign: string;
  fullName?: string;
  whatsapp: string;
  city: string;
  role: string;
  gearStatus: 'OWN' | 'RENTAL';
}) =>
  request<{ message: string; member: ApiMember }>('/api/enlist', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

// Auth API
export const loginAdmin = (username: string, password: string) =>
  request<{ token: string; user: { id: number; username: string; fullName: string; role: string } }>(
    '/api/auth/login',
    {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }
  );

export const fetchMe = () =>
  request<{ id: number; username: string; fullName: string; role: string }>('/api/auth/me', {}, true);

// Admin API
export const fetchOverview = () => request<AdminOverviewResponse>('/api/admin/overview', {}, true);
export const fetchAuditLogs = () => request<ApiAuditLog[]>('/api/admin/logs', {}, true);

export const fetchAdminEvents = () => request<ApiEvent[]>('/api/admin/events', {}, true);
export const createAdminEvent = (payload: Partial<ApiEvent>) =>
  request<ApiEvent>('/api/admin/events', { method: 'POST', body: JSON.stringify(payload) }, true);
export const updateAdminEvent = (id: number, payload: Partial<ApiEvent>) =>
  request<ApiEvent>(`/api/admin/events/${id}`, { method: 'PUT', body: JSON.stringify(payload) }, true);
export const deleteAdminEvent = (id: number) =>
  request<{ deleted: boolean }>(`/api/admin/events/${id}`, { method: 'DELETE' }, true);

export const fetchAdminMembers = (status = 'ALL') =>
  request<ApiMember[]>(`/api/admin/members?status=${encodeURIComponent(status)}`, {}, true);
export const createAdminMember = (payload: Partial<ApiMember>) =>
  request<ApiMember>('/api/admin/members', { method: 'POST', body: JSON.stringify(payload) }, true);
export const updateAdminMember = (id: number, payload: Partial<ApiMember>) =>
  request<ApiMember>(`/api/admin/members/${id}`, { method: 'PUT', body: JSON.stringify(payload) }, true);
export const updateMemberStatus = (id: number, status: string, division?: string) =>
  request<ApiMember>(
    `/api/admin/members/${id}/status`,
    { method: 'PATCH', body: JSON.stringify({ status, division }) },
    true
  );
export const deleteAdminMember = (id: number) =>
  request<{ deleted: boolean }>(`/api/admin/members/${id}`, { method: 'DELETE' }, true);

export const fetchAdminWeapons = () => request<ApiWeapon[]>('/api/admin/weapons', {}, true);
export const createAdminWeapon = (payload: Partial<ApiWeapon>) =>
  request<ApiWeapon>('/api/admin/weapons', { method: 'POST', body: JSON.stringify(payload) }, true);
export const updateAdminWeapon = (id: number, payload: Partial<ApiWeapon>) =>
  request<ApiWeapon>(`/api/admin/weapons/${id}`, { method: 'PUT', body: JSON.stringify(payload) }, true);
export const deleteAdminWeapon = (id: number) =>
  request<{ deleted: boolean }>(`/api/admin/weapons/${id}`, { method: 'DELETE' }, true);

export const fetchAdminContents = () => request<ApiContentBlock[]>('/api/admin/contents', {}, true);
export const createAdminContent = (payload: Partial<ApiContentBlock>) =>
  request<ApiContentBlock>('/api/admin/contents', { method: 'POST', body: JSON.stringify(payload) }, true);
export const updateAdminContent = (id: number, payload: Partial<ApiContentBlock>) =>
  request<ApiContentBlock>(`/api/admin/contents/${id}`, { method: 'PUT', body: JSON.stringify(payload) }, true);
export const deleteAdminContent = (id: number) =>
  request<{ deleted: boolean }>(`/api/admin/contents/${id}`, { method: 'DELETE' }, true);

// Mapping helpers for Public Portfolio
export function mapApiWeapon(w: ApiWeapon): WeaponReplica & { imageUrl?: string } {
  let hotspots: WeaponHotspot[] = [];
  try {
    hotspots = JSON.parse(w.hotspotsJson || '[]');
  } catch {
    hotspots = [];
  }
  return {
    id: w.slug || String(w.id),
    code: w.code,
    name: w.name,
    platform: w.platform,
    category: w.category,
    system: w.system,
    fps: w.fps,
    maxFps: w.maxFps,
    rps: w.rps,
    effectiveRange: w.effectiveRange,
    weight: w.weight,
    caliber: w.caliber,
    barrelLength: w.barrelLength,
    description: w.description,
    silhouetteType: w.silhouetteType,
    imageUrl: w.imageUrl,
    hotspots,
  };
}

export function mapApiEvent(ev: ApiEvent): MissionReport {
  let highlights: string[] = [];
  try {
    highlights = JSON.parse(ev.highlightsJson || '[]');
  } catch {
    highlights = [];
  }
  return {
    id: ev.slug || String(ev.id),
    code: ev.code,
    title: ev.title,
    type: ev.type,
    date: ev.date,
    location: ev.location,
    participants: ev.participants,
    objective: ev.objective,
    summary: ev.summary,
    status: ev.status === 'ARCHIVED' ? 'ARCHIVED' : 'MISSION ACCOMPLISHED',
    metrics: {
      duration: ev.duration || '-',
      weather: ev.weather || '-',
      result: ev.result || ev.status,
    },
    highlights,
  };
}

export function mapApiOperator(m: ApiMember): OperatorProfile {
  return {
    id: String(m.id),
    callsign: m.callsign,
    realName: m.fullName,
    role: m.role,
    division: m.division,
    yearsActive: m.yearsActive,
    primaryReplica: m.primaryReplica || 'Custom AEG',
    specialty: m.specialty || 'Tactical Operations',
    killsConfirmed: m.killsConfirmed || 'VERIFIED',
    badgeCode: m.badgeCode || `OP-${String(m.id).padStart(2, '0')}`,
  };
}
