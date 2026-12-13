import React, { useEffect, useState } from 'react';
import {
  Activity,
  Calendar,
  Check,
  Crosshair,
  FileText,
  LogOut,
  Plus,
  RefreshCw,
  Shield,
  Trash2,
  Users,
  X,
  ArrowLeft,
  Pencil,
  History,
} from 'lucide-react';
import {
  AdminOverviewResponse,
  ApiAuditLog,
  ApiContentBlock,
  ApiEvent,
  ApiMember,
  ApiWeapon,
  clearAuthToken,
  createAdminContent,
  createAdminEvent,
  createAdminMember,
  createAdminWeapon,
  deleteAdminContent,
  deleteAdminEvent,
  deleteAdminMember,
  deleteAdminWeapon,
  fetchAdminContents,
  fetchAdminEvents,
  fetchAdminMembers,
  fetchAdminWeapons,
  fetchAuditLogs,
  fetchOverview,
  updateAdminContent,
  updateAdminEvent,
  updateAdminMember,
  updateAdminWeapon,
  updateMemberStatus,
} from '../lib/api';

type AdminTab = 'OVERVIEW' | 'EVENTS' | 'MEMBERS' | 'ARSENAL' | 'CONTENT' | 'LOGS';

interface AdminDashboardProps {
  user: { username: string; fullName: string; role: string };
  onLogout: () => void;
  onBackToSite: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  user,
  onLogout,
  onBackToSite,
}) => {
  const [tab, setTab] = useState<AdminTab>('OVERVIEW');
  const [overview, setOverview] = useState<AdminOverviewResponse | null>(null);
  const [events, setEvents] = useState<ApiEvent[]>([]);
  const [members, setMembers] = useState<ApiMember[]>([]);
  const [memberFilter, setMemberFilter] = useState<string>('ALL');
  const [weapons, setWeapons] = useState<ApiWeapon[]>([]);
  const [contents, setContents] = useState<ApiContentBlock[]>([]);
  const [logs, setLogs] = useState<ApiAuditLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Modal Form States
  const [editingEvent, setEditingEvent] = useState<Partial<ApiEvent> | null>(null);
  const [editingMember, setEditingMember] = useState<Partial<ApiMember> | null>(null);
  const [editingWeapon, setEditingWeapon] = useState<Partial<ApiWeapon> | null>(null);
  const [editingContent, setEditingContent] = useState<Partial<ApiContentBlock> | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const loadTabData = async (currentTab = tab, currentMemberFilter = memberFilter) => {
    setLoading(true);
    try {
      if (currentTab === 'OVERVIEW') {
        setOverview(await fetchOverview());
      } else if (currentTab === 'EVENTS') {
        setEvents(await fetchAdminEvents());
      } else if (currentTab === 'MEMBERS') {
        setMembers(await fetchAdminMembers(currentMemberFilter));
      } else if (currentTab === 'ARSENAL') {
        setWeapons(await fetchAdminWeapons());
      } else if (currentTab === 'CONTENT') {
        setContents(await fetchAdminContents());
      } else if (currentTab === 'LOGS') {
        setLogs(await fetchAuditLogs());
      }
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal memuat data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTabData(tab, memberFilter);
  }, [tab, memberFilter]);

  const handleLogout = () => {
    clearAuthToken();
    onLogout();
  };

  const handleQuickMemberStatus = async (id: number, status: 'ACTIVE' | 'REJECTED') => {
    try {
      await updateMemberStatus(id, status);
      notify(`Status anggota diperbarui ke ${status}`);
      loadTabData();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal update status');
    }
  };

  // ==================== SAVE HANDLERS ====================

  const saveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEvent) return;
    try {
      if (editingEvent.id) {
        await updateAdminEvent(editingEvent.id, editingEvent);
        notify('Event berhasil diperbarui');
      } else {
        await createAdminEvent(editingEvent);
        notify('Event baru ditambahkan');
      }
      setEditingEvent(null);
      loadTabData('EVENTS');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal menyimpan event');
    }
  };

  const removeEvent = async (id: number) => {
    if (!confirm('Hapus event ini dari database?')) return;
    await deleteAdminEvent(id);
    notify('Event dihapus');
    loadTabData('EVENTS');
  };

  const saveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMember) return;
    try {
      if (editingMember.id) {
        await updateAdminMember(editingMember.id, editingMember);
        notify('Data anggota diperbarui');
      } else {
        await createAdminMember(editingMember);
        notify('Operator baru ditambahkan');
      }
      setEditingMember(null);
      loadTabData('MEMBERS');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal menyimpan anggota');
    }
  };

  const removeMember = async (id: number) => {
    if (!confirm('Hapus anggota ini dari roster?')) return;
    await deleteAdminMember(id);
    notify('Anggota dihapus');
    loadTabData('MEMBERS');
  };

  const saveWeapon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingWeapon) return;
    try {
      if (editingWeapon.id) {
        await updateAdminWeapon(editingWeapon.id, editingWeapon);
        notify('Unit arsenal diperbarui');
      } else {
        await createAdminWeapon(editingWeapon);
        notify('Unit arsenal baru ditambahkan');
      }
      setEditingWeapon(null);
      loadTabData('ARSENAL');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal menyimpan unit');
    }
  };

  const removeWeapon = async (id: number) => {
    if (!confirm('Hapus unit arsenal ini?')) return;
    await deleteAdminWeapon(id);
    notify('Unit arsenal dihapus');
    loadTabData('ARSENAL');
  };

  const saveContent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingContent) return;
    try {
      if (editingContent.id) {
        await updateAdminContent(editingContent.id, editingContent);
        notify('Konten CMS diperbarui & langsung live');
      } else {
        await createAdminContent(editingContent);
        notify('Blok konten baru dibuat');
      }
      setEditingContent(null);
      loadTabData('CONTENT');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Gagal menyimpan konten');
    }
  };

  const removeContent = async (id: number) => {
    if (!confirm('Hapus blok konten ini?')) return;
    await deleteAdminContent(id);
    notify('Blok konten dihapus');
    loadTabData('CONTENT');
  };

  const TABS: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'OVERVIEW', label: 'OVERVIEW', icon: <Activity className="w-4 h-4" /> },
    { id: 'EVENTS', label: 'EVENT & OPS', icon: <Calendar className="w-4 h-4" /> },
    { id: 'MEMBERS', label: 'ANGGOTA & RECRUIT', icon: <Users className="w-4 h-4" /> },
    { id: 'ARSENAL', label: 'ARSENAL UNIT', icon: <Crosshair className="w-4 h-4" /> },
    { id: 'CONTENT', label: 'KONTEN & ROE', icon: <FileText className="w-4 h-4" /> },
    { id: 'LOGS', label: 'AUDIT LOG', icon: <History className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#08090B] text-zinc-100 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 bg-[#0C0E13] border-b lg:border-b-0 lg:border-r border-zinc-800 p-5 flex flex-col justify-between shrink-0">
        <div>
          <div className="flex items-center gap-3 pb-5 border-b border-zinc-800">
            <div className="w-9 h-9 bg-amber-500/15 border border-amber-500/40 flex items-center justify-center clip-tactical-sm">
              <Shield className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="font-display font-bold text-lg tracking-wider text-white">
                VANGUARD <span className="text-amber-400">CMS</span>
              </div>
              <div className="font-mono text-[10px] text-zinc-500">GO FIBER + POSTGRESQL</div>
            </div>
          </div>

          <nav className="mt-5 flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
            {TABS.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 font-mono text-xs tracking-wider transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-amber-500 text-zinc-950 font-bold clip-tactical-sm'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  {t.icon}
                  {t.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:block pt-5 border-t border-zinc-800 space-y-3">
          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-sm font-mono text-[11px]">
            <div className="text-amber-400 font-semibold">{user.fullName}</div>
            <div className="text-zinc-500 text-[10px]">ROLE: {user.role}</div>
          </div>

          <button
            onClick={onBackToSite}
            className="w-full flex items-center justify-center gap-2 py-2 border border-zinc-700 hover:border-amber-500 font-mono text-xs text-zinc-300 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            LIHAT WEBSITE PUBLIK
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2 border border-red-500/30 hover:bg-red-500/10 font-mono text-xs text-red-400 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            LOGOUT
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 overflow-y-auto">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-zinc-800">
          <div>
            <div className="font-mono text-[11px] tracking-[0.2em] text-amber-400">
              COMMAND CENTER // {tab}
            </div>
            <h1 className="font-display font-bold text-3xl text-white uppercase">
              {tab === 'OVERVIEW' && 'Ringkasan Komando & Antrean Rekrutmen'}
              {tab === 'EVENTS' && 'Manajemen Event, Skirmish & MilSim'}
              {tab === 'MEMBERS' && 'Manajemen Anggota & Calon Operator'}
              {tab === 'ARSENAL' && 'Manajemen Arsenal & Replika Unit'}
              {tab === 'CONTENT' && 'Manajemen Konten Website & Kode Etik'}
              {tab === 'LOGS' && 'Riwayat Aktivitas & Audit Log'}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => loadTabData()}
              className="p-2.5 border border-zinc-800 bg-zinc-950 hover:border-amber-500 text-zinc-300 cursor-pointer"
              title="Refresh Data"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-amber-400' : ''}`} />
            </button>
            <button
              onClick={onBackToSite}
              className="lg:hidden px-3 py-2 border border-zinc-700 font-mono text-xs text-zinc-200"
            >
              SITE
            </button>
            <button
              onClick={handleLogout}
              className="lg:hidden px-3 py-2 border border-red-500/40 font-mono text-xs text-red-400"
            >
              EXIT
            </button>
          </div>
        </div>

        {/* Toast */}
        {toast && (
          <div className="mb-5 px-4 py-3 bg-amber-500/15 border border-amber-500 text-amber-300 font-mono text-xs">
            [SYSTEM] {toast}
          </div>
        )}

        {/* TAB 1: OVERVIEW */}
        {tab === 'OVERVIEW' && overview && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard label="OPERATOR AKTIF" value={overview.metrics.activeMembers} accent="emerald" />
              <MetricCard label="ANTRIAN PENDING" value={overview.metrics.pendingRecruits} accent="amber" />
              <MetricCard label="TOTAL EVENT / OPS" value={overview.metrics.totalEvents} accent="zinc" />
              <MetricCard label="UNIT ARSENAL" value={overview.metrics.totalWeapons} accent="zinc" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Pending Recruits */}
              <div className="lg:col-span-7 bg-[#0E1117] border border-zinc-800 p-5 clip-tactical-sm">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display font-bold text-xl text-white">
                    ANTREAN PENDAFTAR BARU (PENDING)
                  </h2>
                  <button
                    onClick={() => setTab('MEMBERS')}
                    className="font-mono text-[11px] text-amber-400 hover:underline cursor-pointer"
                  >
                    KELOLA SEMUA →
                  </button>
                </div>

                {overview.pendingQueue.length === 0 ? (
                  <p className="text-sm text-zinc-500 font-mono py-6">
                    Tidak ada pendaftar pending saat ini.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {overview.pendingQueue.map((m) => (
                      <div
                        key={m.id}
                        className="p-3.5 bg-zinc-950 border border-zinc-800 flex flex-wrap items-center justify-between gap-3"
                      >
                        <div>
                          <div className="font-display font-bold text-lg text-white">
                            {m.callsign}{' '}
                            <span className="text-xs font-mono text-amber-400 ml-1">
                              [{m.gearStatus}]
                            </span>
                          </div>
                          <div className="font-mono text-[11px] text-zinc-400">
                            {m.role} • {m.city} • WA: {m.whatsapp}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleQuickMemberStatus(m.id, 'ACTIVE')}
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/50 text-emerald-300 font-mono text-[11px] cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" /> APPROVE
                          </button>
                          <button
                            onClick={() => handleQuickMemberStatus(m.id, 'REJECTED')}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/40 text-red-400 font-mono text-[11px] cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" /> TOLAK
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Recent Audit Feed */}
              <div className="lg:col-span-5 bg-[#0E1117] border border-zinc-800 p-5 clip-tactical-sm">
                <h2 className="font-display font-bold text-xl text-white mb-4">
                  AKTIVITAS TERBARU
                </h2>
                <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                  {overview.recentLogs.map((l) => (
                    <div
                      key={l.id}
                      className="p-2.5 bg-zinc-950 border border-zinc-800/80 font-mono text-[11px]"
                    >
                      <div className="flex items-center justify-between text-amber-400">
                        <span>{l.action}</span>
                        <span className="text-zinc-600 text-[10px]">{l.actor}</span>
                      </div>
                      <div className="text-zinc-300 mt-0.5">{l.targetInfo}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: EVENTS */}
        {tab === 'EVENTS' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                onClick={() =>
                  setEditingEvent({
                    code: 'OP-2026 // NEW',
                    title: '',
                    type: 'MilSim',
                    date: '20 DES 2026',
                    location: 'Sentul Tactical Field',
                    participants: 40,
                    maxParticipants: 100,
                    objective: '',
                    summary: '',
                    status: 'UPCOMING',
                    duration: '06 JAM',
                    weather: 'CERAH',
                    result: 'OPEN REGISTRATION',
                    highlightsJson: '["Chrono check wajib 08:00 WIB","Bio-BB Only"]',
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-display font-bold text-sm tracking-wider clip-tactical-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" /> TAMBAH EVENT BARU
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="p-5 bg-[#0E1117] border border-zinc-800 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] mb-2">
                      <span className="text-amber-400">{ev.code}</span>
                      <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-700 text-zinc-300">
                        {ev.type} • {ev.status}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-2xl text-white">{ev.title}</h3>
                    <p className="text-xs text-zinc-400 font-mono mt-1">
                      {ev.date} • {ev.location} • {ev.participants}/{ev.maxParticipants} OPS
                    </p>
                    <p className="text-sm text-zinc-300 mt-3">{ev.summary}</p>
                  </div>

                  <div className="flex items-center justify-end gap-2 mt-4 pt-3 border-t border-zinc-800">
                    <button
                      onClick={() => setEditingEvent(ev)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 border border-zinc-700 hover:border-amber-500 font-mono text-xs text-zinc-200 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" /> EDIT
                    </button>
                    <button
                      onClick={() => removeEvent(ev.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 border border-red-500/30 hover:bg-red-500/10 font-mono text-xs text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> HAPUS
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: MEMBERS */}
        {tab === 'MEMBERS' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {['ALL', 'PENDING', 'ACTIVE', 'REJECTED'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setMemberFilter(st)}
                    className={`px-3 py-1.5 font-mono text-xs border cursor-pointer ${
                      memberFilter === st
                        ? 'bg-amber-500 text-zinc-950 border-amber-500 font-bold'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-400'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <button
                onClick={() =>
                  setEditingMember({
                    callsign: '',
                    fullName: '',
                    whatsapp: '',
                    city: 'Jakarta / Jabodetabek',
                    role: 'POINTMAN / CQB',
                    division: 'ALPHA BREACHERS',
                    gearStatus: 'OWN',
                    primaryReplica: 'MK18 AEG',
                    specialty: 'CQB & Room Clearing',
                    badgeCode: 'OP-NEW',
                    yearsActive: 1,
                    killsConfirmed: 'VERIFIED OPERATOR',
                    status: 'ACTIVE',
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-display font-bold text-sm tracking-wider clip-tactical-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" /> TAMBAH OPERATOR
              </button>
            </div>

            <div className="overflow-x-auto bg-[#0E1117] border border-zinc-800">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800 font-mono text-[11px] text-zinc-400 bg-zinc-950">
                    <th className="p-3.5">CALLSIGN / NAMA</th>
                    <th className="p-3.5">DIVISI &amp; ROLE</th>
                    <th className="p-3.5">UNIT &amp; GEAR</th>
                    <th className="p-3.5">KONTAK</th>
                    <th className="p-3.5">STATUS</th>
                    <th className="p-3.5 text-right">AKSI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/80 text-sm">
                  {members.map((m) => (
                    <tr key={m.id} className="hover:bg-zinc-900/40">
                      <td className="p-3.5">
                        <div className="font-display font-bold text-lg text-white">
                          {m.callsign}
                        </div>
                        <div className="text-xs text-zinc-400">{m.fullName}</div>
                      </td>
                      <td className="p-3.5">
                        <div className="font-mono text-xs text-amber-400">{m.division}</div>
                        <div className="text-xs text-zinc-300">{m.role}</div>
                      </td>
                      <td className="p-3.5 font-mono text-xs text-zinc-300">
                        <div>{m.primaryReplica || '-'}</div>
                        <div className="text-zinc-500 text-[10px]">GEAR: {m.gearStatus}</div>
                      </td>
                      <td className="p-3.5 font-mono text-xs text-zinc-400">
                        <div>{m.whatsapp || '-'}</div>
                        <div className="text-[10px] text-zinc-500">{m.city}</div>
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`px-2 py-0.5 font-mono text-[10px] border ${
                            m.status === 'ACTIVE'
                              ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                              : m.status === 'PENDING'
                              ? 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                              : 'bg-red-500/10 border-red-500/40 text-red-400'
                          }`}
                        >
                          {m.status}
                        </span>
                      </td>
                      <td className="p-3.5 text-right space-x-1.5 whitespace-nowrap">
                        {m.status === 'PENDING' && (
                          <button
                            onClick={() => handleQuickMemberStatus(m.id, 'ACTIVE')}
                            className="px-2.5 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-mono text-[11px] cursor-pointer"
                          >
                            APPROVE
                          </button>
                        )}
                        <button
                          onClick={() => setEditingMember(m)}
                          className="px-2.5 py-1 border border-zinc-700 text-zinc-300 font-mono text-[11px] cursor-pointer"
                        >
                          EDIT
                        </button>
                        <button
                          onClick={() => removeMember(m.id)}
                          className="px-2.5 py-1 border border-red-500/30 text-red-400 font-mono text-[11px] cursor-pointer"
                        >
                          HAPUS
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: ARSENAL */}
        {tab === 'ARSENAL' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                onClick={() =>
                  setEditingWeapon({
                    code: 'UNIT-05 // CUSTOM',
                    name: '',
                    platform: 'AR-15 AEG',
                    category: 'ASSAULT / CQB',
                    system: 'AEG',
                    fps: 360,
                    maxFps: 450,
                    rps: 24,
                    effectiveRange: 50,
                    weight: '2.7 KG',
                    caliber: '6mm BB (0.28g)',
                    barrelLength: '10.5 INCH',
                    description: '',
                    silhouetteType: 'mk18',
                    sortOrder: weapons.length + 1,
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-display font-bold text-sm tracking-wider clip-tactical-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" /> TAMBAH UNIT ARSENAL
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {weapons.map((w) => (
                <div
                  key={w.id}
                  className="p-5 bg-[#0E1117] border border-zinc-800 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] mb-1">
                      <span className="text-amber-400">{w.code}</span>
                      <span className="text-zinc-400">
                        {w.system} • {w.category}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-2xl text-white">{w.name}</h3>
                    <div className="font-mono text-xs text-zinc-400 mt-1">
                      {w.fps} FPS • {w.rps} RPS • {w.effectiveRange}M • {w.weight}
                    </div>
                    <p className="text-sm text-zinc-300 mt-3">{w.description}</p>
                  </div>
                  <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-zinc-800">
                    <button
                      onClick={() => setEditingWeapon(w)}
                      className="px-3 py-1.5 border border-zinc-700 font-mono text-xs text-zinc-200 cursor-pointer"
                    >
                      EDIT
                    </button>
                    <button
                      onClick={() => removeWeapon(w.id)}
                      className="px-3 py-1.5 border border-red-500/30 font-mono text-xs text-red-400 cursor-pointer"
                    >
                      HAPUS
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: CONTENT & SAFETY CHARTER */}
        {tab === 'CONTENT' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-sm text-zinc-400">
                Perubahan teks di sini langsung memperbarui halaman portofolio publik via PostgreSQL.
              </p>
              <button
                onClick={() =>
                  setEditingContent({
                    sectionKey: `roe_${Date.now()}`,
                    groupName: 'SAFETY',
                    code: 'ROE-NEW',
                    title: '',
                    subtitle: 'ATURAN BARU',
                    body: '',
                    sortOrder: 20,
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-display font-bold text-sm tracking-wider clip-tactical-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" /> TAMBAH BLOK KONTEN / ROE
              </button>
            </div>

            <div className="space-y-3">
              {contents.map((c) => (
                <div
                  key={c.id}
                  className="p-5 bg-[#0E1117] border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[11px]">
                      <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/30 text-amber-400">
                        {c.groupName}
                      </span>
                      <span className="text-zinc-500">KEY: {c.sectionKey}</span>
                      <span className="text-zinc-400">{c.code}</span>
                    </div>
                    <h3 className="font-display font-bold text-xl text-white mt-1">
                      {c.title}{' '}
                      {c.subtitle && (
                        <span className="text-amber-400 text-base font-normal">— {c.subtitle}</span>
                      )}
                    </h3>
                    <p className="text-sm text-zinc-400 mt-1">{c.body}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setEditingContent(c)}
                      className="px-3 py-1.5 border border-zinc-700 font-mono text-xs text-zinc-200 cursor-pointer"
                    >
                      EDIT
                    </button>
                    {c.groupName === 'SAFETY' && (
                      <button
                        onClick={() => removeContent(c.id)}
                        className="px-3 py-1.5 border border-red-500/30 font-mono text-xs text-red-400 cursor-pointer"
                      >
                        HAPUS
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: AUDIT LOGS */}
        {tab === 'LOGS' && (
          <div className="bg-[#0E1117] border border-zinc-800 divide-y divide-zinc-800">
            {logs.map((l) => (
              <div key={l.id} className="p-4 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <div>
                  <span className="text-amber-400 font-bold mr-2">[{l.action}]</span>
                  <span className="text-zinc-200">{l.targetInfo}</span>
                </div>
                <div className="text-zinc-500 text-[11px]">
                  {l.actor} • {new Date(l.createdAt).toLocaleString('id-ID')}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* ==================== MODALS ==================== */}
      {editingEvent && (
        <Modal title={editingEvent.id ? 'EDIT EVENT / OPERASI' : 'EVENT BARU'} onClose={() => setEditingEvent(null)}>
          <form onSubmit={saveEvent} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <Field label="KODE" value={editingEvent.code || ''} onChange={(v) => setEditingEvent({ ...editingEvent, code: v })} />
              <Field label="TANGGAL" value={editingEvent.date || ''} onChange={(v) => setEditingEvent({ ...editingEvent, date: v })} />
            </div>
            <Field label="JUDUL EVENT *" value={editingEvent.title || ''} required onChange={(v) => setEditingEvent({ ...editingEvent, title: v })} />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[10px] text-zinc-400 mb-1">TIPE EVENT</label>
                <select
                  value={editingEvent.type || 'MilSim'}
                  onChange={(e) => setEditingEvent({ ...editingEvent, type: e.target.value as ApiEvent['type'] })}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 text-xs font-mono text-white"
                >
                  <option>MilSim</option>
                  <option>CQB Tournament</option>
                  <option>Night Ops</option>
                  <option>Charity Skirmish</option>
                </select>
              </div>
              <div>
                <label className="block font-mono text-[10px] text-zinc-400 mb-1">STATUS</label>
                <select
                  value={editingEvent.status || 'UPCOMING'}
                  onChange={(e) => setEditingEvent({ ...editingEvent, status: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 text-xs font-mono text-white"
                >
                  <option>UPCOMING</option>
                  <option>MISSION ACCOMPLISHED</option>
                  <option>ARCHIVED</option>
                </select>
              </div>
            </div>
            <Field label="LOKASI ARENA" value={editingEvent.location || ''} onChange={(v) => setEditingEvent({ ...editingEvent, location: v })} />
            <div className="grid grid-cols-3 gap-3">
              <Field label="PESERTA" type="number" value={String(editingEvent.participants ?? 0)} onChange={(v) => setEditingEvent({ ...editingEvent, participants: Number(v) })} />
              <Field label="DURASI" value={editingEvent.duration || ''} onChange={(v) => setEditingEvent({ ...editingEvent, duration: v })} />
              <Field label="HASIL" value={editingEvent.result || ''} onChange={(v) => setEditingEvent({ ...editingEvent, result: v })} />
            </div>
            <Field label="OBJEKTIF" value={editingEvent.objective || ''} onChange={(v) => setEditingEvent({ ...editingEvent, objective: v })} />
            <TextArea label="RINGKASAN LAPORAN" value={editingEvent.summary || ''} onChange={(v) => setEditingEvent({ ...editingEvent, summary: v })} />
            <button type="submit" className="w-full py-2.5 bg-amber-500 text-zinc-950 font-display font-bold tracking-wider cursor-pointer">
              SIMPAN EVENT
            </button>
          </form>
        </Modal>
      )}

      {editingMember && (
        <Modal title={editingMember.id ? 'EDIT ANGGOTA' : 'TAMBAH OPERATOR'} onClose={() => setEditingMember(null)}>
          <form onSubmit={saveMember} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <Field label="CALLSIGN *" required value={editingMember.callsign || ''} onChange={(v) => setEditingMember({ ...editingMember, callsign: v })} />
              <Field label="NAMA LENGKAP *" required value={editingMember.fullName || ''} onChange={(v) => setEditingMember({ ...editingMember, fullName: v })} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="DIVISI" value={editingMember.division || ''} onChange={(v) => setEditingMember({ ...editingMember, division: v })} />
              <Field label="ROLE TAKTIS" value={editingMember.role || ''} onChange={(v) => setEditingMember({ ...editingMember, role: v })} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="UNIT UTAMA" value={editingMember.primaryReplica || ''} onChange={(v) => setEditingMember({ ...editingMember, primaryReplica: v })} />
              <Field label="BADGE CODE" value={editingMember.badgeCode || ''} onChange={(v) => setEditingMember({ ...editingMember, badgeCode: v })} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="WHATSAPP" value={editingMember.whatsapp || ''} onChange={(v) => setEditingMember({ ...editingMember, whatsapp: v })} />
              <div>
                <label className="block font-mono text-[10px] text-zinc-400 mb-1">STATUS</label>
                <select
                  value={editingMember.status || 'ACTIVE'}
                  onChange={(e) => setEditingMember({ ...editingMember, status: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 text-xs font-mono text-white"
                >
                  <option>ACTIVE</option>
                  <option>PENDING</option>
                  <option>INACTIVE</option>
                  <option>REJECTED</option>
                </select>
              </div>
            </div>
            <Field label="SPESIALISASI" value={editingMember.specialty || ''} onChange={(v) => setEditingMember({ ...editingMember, specialty: v })} />
            <button type="submit" className="w-full py-2.5 bg-amber-500 text-zinc-950 font-display font-bold tracking-wider cursor-pointer">
              SIMPAN ANGGOTA
            </button>
          </form>
        </Modal>
      )}

      {editingWeapon && (
        <Modal title={editingWeapon.id ? 'EDIT UNIT ARSENAL' : 'TAMBAH UNIT ARSENAL'} onClose={() => setEditingWeapon(null)}>
          <form onSubmit={saveWeapon} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <Field label="KODE UNIT" value={editingWeapon.code || ''} onChange={(v) => setEditingWeapon({ ...editingWeapon, code: v })} />
              <Field label="NAMA UNIT *" required value={editingWeapon.name || ''} onChange={(v) => setEditingWeapon({ ...editingWeapon, name: v })} />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <Field label="PLATFORM" value={editingWeapon.platform || ''} onChange={(v) => setEditingWeapon({ ...editingWeapon, platform: v })} />
              <div>
                <label className="block font-mono text-[10px] text-zinc-400 mb-1">KATEGORI</label>
                <select
                  value={editingWeapon.category || 'ASSAULT / CQB'}
                  onChange={(e) => setEditingWeapon({ ...editingWeapon, category: e.target.value as ApiWeapon['category'] })}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 text-xs font-mono text-white"
                >
                  <option>ASSAULT / CQB</option>
                  <option>DMR / SNIPER</option>
                  <option>SMG / PDW</option>
                  <option>SIDEARM</option>
                </select>
              </div>
              <div>
                <label className="block font-mono text-[10px] text-zinc-400 mb-1">SISTEM</label>
                <select
                  value={editingWeapon.system || 'AEG'}
                  onChange={(e) => setEditingWeapon({ ...editingWeapon, system: e.target.value as ApiWeapon['system'] })}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 text-xs font-mono text-white"
                >
                  <option>AEG</option>
                  <option>HPA</option>
                  <option>GBBR</option>
                  <option>GBB</option>
                  <option>SPRING</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <Field label="FPS" type="number" value={String(editingWeapon.fps ?? 350)} onChange={(v) => setEditingWeapon({ ...editingWeapon, fps: Number(v) })} />
              <Field label="RPS" type="number" value={String(editingWeapon.rps ?? 22)} onChange={(v) => setEditingWeapon({ ...editingWeapon, rps: Number(v) })} />
              <Field label="JARAK (M)" type="number" value={String(editingWeapon.effectiveRange ?? 50)} onChange={(v) => setEditingWeapon({ ...editingWeapon, effectiveRange: Number(v) })} />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <Field label="BERAT" value={editingWeapon.weight || ''} onChange={(v) => setEditingWeapon({ ...editingWeapon, weight: v })} />
              <Field label="KALIBER" value={editingWeapon.caliber || ''} onChange={(v) => setEditingWeapon({ ...editingWeapon, caliber: v })} />
              <div>
                <label className="block font-mono text-[10px] text-zinc-400 mb-1">SILHOUETTE CAD</label>
                <select
                  value={editingWeapon.silhouetteType || 'mk18'}
                  onChange={(e) => setEditingWeapon({ ...editingWeapon, silhouetteType: e.target.value as ApiWeapon['silhouetteType'] })}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 text-xs font-mono text-white"
                >
                  <option value="mk18">mk18</option>
                  <option value="dmr">dmr</option>
                  <option value="mp5">mp5</option>
                  <option value="hi-capa">hi-capa</option>
                </select>
              </div>
            </div>
            <TextArea label="DESKRIPSI UNIT" value={editingWeapon.description || ''} onChange={(v) => setEditingWeapon({ ...editingWeapon, description: v })} />
            <button type="submit" className="w-full py-2.5 bg-amber-500 text-zinc-950 font-display font-bold tracking-wider cursor-pointer">
              SIMPAN UNIT ARSENAL
            </button>
          </form>
        </Modal>
      )}

      {editingContent && (
        <Modal title={editingContent.id ? 'EDIT BLOK KONTEN' : 'TAMBAH BLOK KONTEN'} onClose={() => setEditingContent(null)}>
          <form onSubmit={saveContent} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <Field label="GROUP (HERO / SITE / SAFETY)" value={editingContent.groupName || ''} onChange={(v) => setEditingContent({ ...editingContent, groupName: v })} />
              <Field label="KODE LABEL" value={editingContent.code || ''} onChange={(v) => setEditingContent({ ...editingContent, code: v })} />
            </div>
            <Field label="JUDUL *" required value={editingContent.title || ''} onChange={(v) => setEditingContent({ ...editingContent, title: v })} />
            <Field label="SUBJUDUL" value={editingContent.subtitle || ''} onChange={(v) => setEditingContent({ ...editingContent, subtitle: v })} />
            <TextArea label="ISI KONTEN *" value={editingContent.body || ''} onChange={(v) => setEditingContent({ ...editingContent, body: v })} />
            <button type="submit" className="w-full py-2.5 bg-amber-500 text-zinc-950 font-display font-bold tracking-wider cursor-pointer">
              SIMPAN KONTEN
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
};

const MetricCard: React.FC<{ label: string; value: number; accent: 'amber' | 'emerald' | 'zinc' }> = ({
  label,
  value,
  accent,
}) => (
  <div className="p-5 bg-[#0E1117] border border-zinc-800 clip-tactical-sm">
    <div className="font-mono text-[10px] tracking-widest text-zinc-500">{label}</div>
    <div
      className={`font-display font-bold text-4xl mt-1 ${
        accent === 'amber' ? 'text-amber-400' : accent === 'emerald' ? 'text-emerald-400' : 'text-white'
      }`}
    >
      {value}
    </div>
  </div>
);

const Modal: React.FC<{ title: string; onClose: () => void; children: React.ReactNode }> = ({
  title,
  onClose,
  children,
}) => (
  <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
    <div className="w-full max-w-xl bg-[#0E1117] border border-amber-500/40 p-6 clip-tactical max-h-[90vh] overflow-y-auto">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800">
        <h3 className="font-display font-bold text-xl text-white">{title}</h3>
        <button onClick={onClose} className="text-zinc-400 hover:text-amber-400 cursor-pointer">
          <X className="w-5 h-5" />
        </button>
      </div>
      {children}
    </div>
  </div>
);

const Field: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}> = ({ label, value, onChange, type = 'text', required = false }) => (
  <div>
    <label className="block font-mono text-[10px] text-zinc-400 mb-1">{label}</label>
    <input
      type={type}
      required={required}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 focus:border-amber-500 outline-none text-xs font-mono text-white"
    />
  </div>
);

const TextArea: React.FC<{ label: string; value: string; onChange: (v: string) => void }> = ({
  label,
  value,
  onChange,
}) => (
  <div>
    <label className="block font-mono text-[10px] text-zinc-400 mb-1">{label}</label>
    <textarea
      rows={3}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 focus:border-amber-500 outline-none text-xs font-mono text-white"
    />
  </div>
);
