import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  ReticleCursor,
  TacticalBootSequence,
  TacticalScrollRail,
} from './components/TacticalCursorAndHUD';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ArsenalShowcase } from './components/ArsenalShowcase';
import { MissionsArchive } from './components/MissionsArchive';
import { SquadAndSafety } from './components/SquadAndSafety';
import { EnlistmentSection } from './components/EnlistmentSection';
import { AdminLogin } from './admin/AdminLogin';
import { AdminDashboard } from './admin/AdminDashboard';
import {
  MISSION_ARCHIVES,
  MissionReport,
  OPERATOR_ROSTER,
  OperatorProfile,
  SAFETY_CHARTER,
  WEAPON_ARSENAL,
  WeaponReplica,
} from './data/communityData';
import {
  fetchBootstrap,
  fetchMe,
  getAuthToken,
  mapApiEvent,
  mapApiOperator,
  mapApiWeapon,
} from './lib/api';

export function App() {
  const [booted, setBooted] = useState(false);
  const [isAdminRoute, setIsAdminRoute] = useState(
    () => window.location.pathname === '/admin' || window.location.hash === '#/admin'
  );
  const [adminUser, setAdminUser] = useState<{
    username: string;
    fullName: string;
    role: string;
  } | null>(null);

  // Live API Data with seamless static fallback
  const [apiOnline, setApiOnline] = useState(false);
  const [weapons, setWeapons] = useState<WeaponReplica[]>(WEAPON_ARSENAL);
  const [missions, setMissions] = useState<MissionReport[]>(MISSION_ARCHIVES);
  const [operators, setOperators] = useState<OperatorProfile[]>(OPERATOR_ROSTER);
  const [safetyRules, setSafetyRules] = useState(SAFETY_CHARTER);
  const [heroContent, setHeroContent] = useState<{
    code?: string;
    title?: string;
    subtitle?: string;
    body?: string;
  }>();
  const [homebaseText, setHomebaseText] = useState('Homebase: Kemang & Sentul');
  const [statsOverride, setStatsOverride] = useState<{
    activeOperators?: number;
    totalOperations?: number;
  }>();

  const loadPublicData = useCallback(async () => {
    try {
      const data = await fetchBootstrap();
      setApiOnline(true);
      if (data.weapons?.length) setWeapons(data.weapons.map(mapApiWeapon));
      if (data.events?.length) setMissions(data.events.map(mapApiEvent));
      if (data.operators?.length) setOperators(data.operators.map(mapApiOperator));
      if (data.stats) setStatsOverride(data.stats);

      if (data.contents?.length) {
        const hero = data.contents.find((c) => c.sectionKey === 'hero_main');
        if (hero) {
          setHeroContent({
            code: hero.code,
            title: hero.title,
            subtitle: hero.subtitle,
            body: hero.body,
          });
        }
        const homebase = data.contents.find((c) => c.sectionKey === 'homebase_info');
        if (homebase) {
          setHomebaseText(homebase.title);
        }
        const safety = data.contents
          .filter((c) => c.groupName === 'SAFETY')
          .map((c) => ({
            code: c.code || c.sectionKey,
            title: c.title,
            detail: c.body,
          }));
        if (safety.length) setSafetyRules(safety);
      }
    } catch {
      setApiOnline(false);
    }
  }, []);

  useEffect(() => {
    loadPublicData();
  }, [loadPublicData]);

  useEffect(() => {
    const onPopState = () => {
      setIsAdminRoute(
        window.location.pathname === '/admin' || window.location.hash === '#/admin'
      );
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (isAdminRoute && getAuthToken() && !adminUser) {
      fetchMe()
        .then((u) => setAdminUser(u))
        .catch(() => setAdminUser(null));
    }
  }, [isAdminRoute, adminUser]);

  const openAdmin = () => {
    window.history.pushState({}, '', '/admin');
    setIsAdminRoute(true);
  };

  const backToSite = () => {
    window.history.pushState({}, '', '/');
    setIsAdminRoute(false);
    loadPublicData();
  };

  if (isAdminRoute) {
    if (!adminUser) {
      return <AdminLogin onSuccess={(u) => setAdminUser(u)} onBackToSite={backToSite} />;
    }
    return (
      <AdminDashboard
        user={adminUser}
        onLogout={() => setAdminUser(null)}
        onBackToSite={backToSite}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#08090B] text-zinc-100 relative">
      <AnimatePresence>
        {!booted && <TacticalBootSequence onComplete={() => setBooted(true)} />}
      </AnimatePresence>

      <ReticleCursor />
      <TacticalScrollRail />
      <Navbar onOpenAdmin={openAdmin} apiOnline={apiOnline} />

      <main>
        <HeroSection heroContent={heroContent} statsOverride={statsOverride} />
        <ArsenalShowcase weapons={weapons} />
        <MissionsArchive missions={missions} />
        <SquadAndSafety operators={operators} safetyRules={safetyRules} />
        <EnlistmentSection homebaseText={homebaseText} />
      </main>
    </div>
  );
}

export default App;
