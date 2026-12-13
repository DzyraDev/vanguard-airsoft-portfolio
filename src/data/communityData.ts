export type WeaponCategory = 'ALL' | 'ASSAULT / CQB' | 'DMR / SNIPER' | 'SMG / PDW' | 'SIDEARM';

export interface WeaponHotspot {
  id: string;
  label: string;
  partName: string;
  spec: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  slot?: string;
  brand?: string;
  material?: string;
  weight?: string;
  mount?: string;
  detailDesc?: string;
  features?: string[];
}

export interface WeaponReplica {
  id: string;
  code: string;
  name: string;
  platform: string;
  category: Exclude<WeaponCategory, 'ALL'>;
  system: 'AEG' | 'GBBR' | 'HPA' | 'SPRING' | 'GBB';
  fps: number;
  maxFps: number;
  rps: number;
  effectiveRange: number; // meters
  weight: string;
  caliber: string;
  barrelLength: string;
  description: string;
  silhouetteType: 'mk18' | 'dmr' | 'mp5' | 'hi-capa';
  hotspots: WeaponHotspot[];
}

export interface MissionReport {
  id: string;
  code: string;
  title: string;
  type: 'MilSim' | 'CQB Tournament' | 'Night Ops' | 'Charity Skirmish';
  date: string;
  location: string;
  participants: number;
  objective: string;
  summary: string;
  status: 'MISSION ACCOMPLISHED' | 'ARCHIVED';
  metrics: {
    duration: string;
    weather: string;
    result: string;
  };
  highlights: string[];
}

export interface OperatorProfile {
  id: string;
  callsign: string;
  realName: string;
  role: string;
  division: string;
  yearsActive: number;
  primaryReplica: string;
  specialty: string;
  killsConfirmed: string;
  badgeCode: string;
}

export const COMMUNITY_STATS = [
  { label: 'OPERATOR AKTIF', value: 148, suffix: '+', code: 'STR-01' },
  { label: 'OPERASI MILSIM', value: 64, suffix: '', code: 'OPS-02' },
  { label: 'ARENA KERJASAMA', value: 12, suffix: ' ZONA', code: 'MAP-03' },
  { label: 'ZERO ACCIDENT', value: 100, suffix: '%', code: 'SAF-04' },
];

export const WEAPON_ARSENAL: WeaponReplica[] = [
  {
    id: 'mk18-mod1',
    code: 'UNIT-01 // CQB SPECIAL',
    name: 'VTO-18 MOD 1 CUSTOM',
    platform: 'MK18 / AR-15 AEG',
    category: 'ASSAULT / CQB',
    system: 'AEG',
    fps: 365,
    maxFps: 450,
    rps: 28,
    effectiveRange: 55,
    weight: '2.85 KG',
    caliber: '6mm BB (0.28g)',
    barrelLength: '10.3 INCH',
    description:
      'Konfigurasi utama tim Pointman untuk pertempuran jarak dekat (CQB) dan urban. Dilengkapi MOSFET programmable, trigger response instan, dan tracer unit UV untuk skenario malam.',
    silhouetteType: 'mk18',
    hotspots: [
      {
        id: 'optic',
        label: 'OPTIC',
        partName: 'EXPS3-0 Holographic Replica',
        spec: 'Reticle 1-MOA Dot + 68-MOA Ring, NV Compatible',
        x: 47,
        y: 25,
        slot: 'UPPER RECEIVER // OPTIC',
        brand: 'EvolutionGear EXPS3-0',
        material: 'CNC 6061-T6 Aluminum',
        weight: '312 G',
        mount: 'QD Picatinny MIL-STD-1913',
        detailDesc:
          'Optik holografik jarak dekat dengan jendela pandang lebar untuk akuisisi target secepat kilat saat manuver room clearing CQB dengan kedua mata terbuka.',
        features: [
          '20 tingkat kecerahan reticle siang & mode Night Vision',
          'Quick-Detach (QD) lever untuk lepas-pasang instan tanpa alat',
          'Lensa anti-glare dengan coating tahan benturan BB',
        ],
      },
      {
        id: 'laser',
        label: 'PEQ-15',
        partName: 'AN/PEQ-15 Tactical Aiming Module',
        spec: 'IR Illuminator + High-Vis Red/Green Laser',
        x: 68,
        y: 28,
        slot: 'TOP RAIL // LASER & ILLUMINATOR',
        brand: 'FMA / WADSN Full-Function',
        material: 'Reinforced Nylon Polymer',
        weight: '155 G',
        mount: 'Picatinny Rail + Pressure Switch',
        detailDesc:
          'Modul laser ganda dengan sakelar tekanan (tape switch) untuk pembidikan cepat di ruangan gelap atau saat menggunakan masker full-face tanpa harus menempelkan pipi ke popor.',
        features: [
          'Visible Green/Red Laser + IR Laser untuk skenario Night Ops',
          'Tersedia mode senter LED taktis 220 lumens',
          'Zeroing windage & elevation akurat dengan klik presisi',
        ],
      },
      {
        id: 'suppressor',
        label: 'TRACER',
        partName: 'SOCOM556 QD + Bifrost Tracer',
        spec: '14mm CCW Quick Detach + UV Glow Tracer Core',
        x: 89,
        y: 38,
        slot: 'MUZZLE // 14MM CCW',
        brand: 'Acetech / EMG SOCOM556',
        material: 'Anodized Aluminum Alloy',
        weight: '240 G',
        mount: '4-Prong Flash Hider Quick-Detach',
        detailDesc:
          'Peredam replika berisi modul UV Tracer berkecepatan tinggi yang menyinari Tracer BB saat melesat keluar laras sehingga lintasan tembakan terlihat jelas di kondisi minim cahaya.',
        features: [
          'Mendukung kecepatan tembak hingga 35 RPS tanpa miss-flash',
          'Efek simulasi muzzle flame RGB di ujung laras',
          'Baterai Li-Ion internal USB-C tahan hingga 20.000 tembakan',
        ],
      },
      {
        id: 'grip',
        label: 'FOREGRIP',
        partName: 'Magpul AFG-2 / BCM Tactical Foregrip',
        spec: 'Textured M-LOK / Picatinny • Ergonomic C-Clamp',
        x: 61,
        y: 58,
        slot: 'UNDER RAIL // FOREGRIP',
        brand: 'Magpul PTS / BCM Gunfighter',
        material: 'High-Impact Reinforced Polymer',
        weight: '72 G',
        mount: 'Picatinny Rail Lock Bolt',
        detailDesc:
          'Foregrip taktis bertekstur anti-selip yang membantu operator mengunci posisi tangan depan (C-clamp grip) agar perpindahan bidikan antar target di CQB lebih cepat dan stabil.',
        features: [
          'Profil ramping mengurangi risiko tersangkut di pintu/barikade CQB',
          'Tekstur agresif tetap mencengkeram walau memakai sarung tangan basah',
          'Ruang penyimpanan internal tahan air untuk baterai cadangan optik',
        ],
      },
      {
        id: 'gearbox',
        label: 'INTERNALS',
        partName: 'Gate Titan V2 + 13:1 CNC Gearset',
        spec: 'Brushless 35K Motor • 11.1V LiPo • 28 RPS',
        x: 49,
        y: 52,
        slot: 'INTERNAL // GEARBOX V2',
        brand: 'Gate Electronics + SHS CNC',
        material: '7075 CNC Gearbox Shell & Steel Gears',
        weight: '480 G',
        mount: 'Internal Drop-In V2',
        detailDesc:
          'Jantung mekanis AEG yang ditingkatkan menggunakan optical MOSFET terprogram untuk respon pelatuk instan (hair-trigger) serta pengaturan pre-cocking dan active braking.',
        features: [
          'Sensor optik 250 sensitivitas pelatuk dengan binary/burst setting',
          'Rasio gear 13:1 CNC untuk siklus tembak 28 RPS yang stabil',
          'Proteksi baterai LiPo & deteksi error via aplikasi GCS',
        ],
      },
    ],
  },
  {
    id: 'sr25-dmr',
    code: 'UNIT-02 // OVERWATCH',
    name: 'KAC SR-25 ECC PRECISION',
    platform: 'AR-10 DMR HPA',
    category: 'DMR / SNIPER',
    system: 'HPA',
    fps: 445,
    maxFps: 500,
    rps: 12,
    effectiveRange: 85,
    weight: '4.10 KG',
    caliber: '6mm BB (0.36g - 0.40g)',
    barrelLength: '16.0 INCH',
    description:
      'Unit Designated Marksman berdaya dorong HPA super konsisten (±1 FPS deviasi). Dirancang untuk mengunci koridor jarak menengah-jauh di skenario hutan dan MilSim terbuka.',
    silhouetteType: 'dmr',
    hotspots: [
      {
        id: 'scope',
        label: 'LPVO',
        partName: 'Vortex Razor 1-6x24 Tactical Scope',
        spec: 'Illuminated BDC Reticle • Anti-Reflect Killflash',
        x: 45,
        y: 22,
        slot: 'UPPER RAIL // LPVO OPTIC',
        brand: 'Holy Warrior Razor HD Gen II',
        material: 'Aircraft-Grade Aluminum',
        weight: '540 G',
        mount: 'Geissele Style 30mm Cantilever',
        detailDesc:
          'Teropong variabel 1x–6x yang memungkinkan DMR memantau area luas di perbesaran 1x lalu melakukan bidikan presisi hingga jarak 85 meter pada perbesaran 6x.',
        features: [
          'True 1x magnification + reticle serat optik menyala di siang terik',
          'Dilengkapi honeycomb killflash anti-pantulan & pelindung BB',
          'Turret lock presisi untuk kompensasi jarak & angin (BB 0.36g+)',
        ],
      },
      {
        id: 'hopup',
        label: 'BARREL',
        partName: 'PDI 6.01mm Stainless + R-Hop',
        spec: '455mm Precision Inner Barrel • Maxx CNC Chamber',
        x: 69,
        y: 37,
        slot: 'CHAMBER // PRECISION BARREL',
        brand: 'PDI Japan + Maxx Model M4P',
        material: 'SUS304 Cold-Hammered Stainless',
        weight: '195 G',
        mount: 'Rotary CNC Hop-Up Chamber',
        detailDesc:
          'Sistem inner barrel presisi tinggi berpasangan dengan patch R-Hop yang memberi backspin konsisten pada BB berat (0.36g–0.40g) agar lintasan tetap datar dan akurat.',
        features: [
          'Toleransi lubang dalam ±0.002mm meminimalkan vibrasi BB',
          'Maxx CNC Hop-Up dengan dial bernomor agar setting tidak bergeser',
          'Kompatibel sempurna untuk tembakan jarak 70–85 meter',
        ],
      },
      {
        id: 'bipod',
        label: 'STABILIZER',
        partName: 'Harris S-BRM Tactical Bipod',
        spec: 'Notched Legs 6-9" • Swivel Tilt Lock',
        x: 74,
        y: 59,
        slot: 'LOWER HANDGUARD // M-LOK',
        brand: 'Harris Style Steel Bipod',
        material: 'Heat-Treated Steel & Alloy',
        weight: '360 G',
        mount: 'M-LOK Direct Bipod Adapter',
        detailDesc:
          'Penyangga kaki pegas cepat untuk menjaga kestabilan posisi tiarap atau menembak dari balik cover beton/kayu tanpa menguras stamina operator.',
        features: [
          'Kaki bertingkat 6 hingga 9 inci dengan pegas lipat instan',
          'Mekanisme swivel tilt untuk menyesuaikan kontur tanah miring',
          'Ujung karet anti-selip di permukaan beton maupun tanah basah',
        ],
      },
      {
        id: 'hpa',
        label: 'ENGINE',
        partName: 'Wolverine Inferno Gen 2 HPA',
        spec: 'Semi-Locked DMR Spec • 115 PSI Regulated',
        x: 44,
        y: 50,
        slot: 'INTERNAL // HPA PNEUMATIC',
        brand: 'Wolverine Airsoft + PolarStar Reg',
        material: 'CNC Billet Aluminum Engine',
        weight: '290 G',
        mount: 'Drop-In Pneumatic Cylinder',
        detailDesc:
          'Penggerak udara bertekanan (High Pressure Air) tanpa suara gear mekanis, menghasilkan konsistensi FPS sangat rapat (±1 FPS) dan pelatuk semi-auto murni sesuai aturan DMR MilSim.',
        features: [
          'Deviasi kecepatan sangat kecil (±1 FPS) untuk akurasi maksimal',
          'Suara tembakan sangat senyap bila dipasangkan peredam busa',
          'Regulator bertutup segel tournament lock demi kepatuhan chrono',
        ],
      },
    ],
  },
  {
    id: 'mp5-sd6',
    code: 'UNIT-03 // BREACHER',
    name: 'HK MP5A5 TACTICAL PDW',
    platform: '9MM SMG GBBR',
    category: 'SMG / PDW',
    system: 'GBBR',
    fps: 335,
    maxFps: 450,
    rps: 22,
    effectiveRange: 45,
    weight: '2.40 KG',
    caliber: '6mm BB (0.25g)',
    barrelLength: '8.9 INCH',
    description:
      'Platform Gas Blowback (GBBR) dengan sensasi recoil realistis dan profil kompak untuk manuver cepat di lorong sempit serta bangunan bertingkat.',
    silhouetteType: 'mp5',
    hotspots: [
      {
        id: 'reddot',
        label: 'OPTIC',
        partName: 'Aimpoint T2 Micro Red Dot',
        spec: 'Low-Profile Claw Mount • 2 MOA Crisp Dot',
        x: 48,
        y: 24,
        slot: 'CLAW MOUNT // MICRO OPTIC',
        brand: 'SpecPrecision T2 Style',
        material: 'Hard-Anodized 6068 Aluminum',
        weight: '138 G',
        mount: 'MP5 Low-Profile Claw Rail',
        detailDesc:
          'Red dot ringkas yang dipasang tepat di atas receiver MP5 tanpa menghalangi keseimbangan berat, ideal untuk bidikan refleks cepat di koridor sempit.',
        features: [
          'Titik bidik 2 MOA super tajam bebas efek parallax',
          'Daya tahan baterai CR2032 hingga ribuan jam operasi',
          'Flip-up lens cover transparan anti pecahan BB',
        ],
      },
      {
        id: 'handguard',
        label: 'LIGHT',
        partName: 'SureFire Integrated WeaponLight Forend',
        spec: '600 Lumens Tactical Strobe Switch',
        x: 73,
        y: 44,
        slot: 'FOREND // TACTICAL LIGHT',
        brand: 'VFC / SureFire 628 Style',
        material: 'Glass-Filled Polymer & Aluminum Head',
        weight: '265 G',
        mount: 'Integrated MP5 Handguard Pin',
        detailDesc:
          'Handguard ikonik yang mengintegrasikan senter taktis 600 lumens langsung di bodi depan dengan tombol jempol ergonomis untuk identifikasi target di ruang gelap.',
        features: [
          'Output 600 lumens fokus untuk menyapu sudut gelap CQB',
          'Tombol momentary-on presisi pada sisi kiri genggaman',
          'Kaca kepala senter diperkuat polycarbonate pelindung BB',
        ],
      },
      {
        id: 'bolt',
        label: 'BLOWBACK',
        partName: 'CNC Steel Bolt Carrier Group',
        spec: 'Heavy Recoil Buffer • Green Gas / Top Gas',
        x: 50,
        y: 44,
        slot: 'INTERNAL // GAS BLOWBACK',
        brand: 'VFC / Crusader CNC Steel',
        material: 'CNC Machined QPQ Steel',
        weight: '340 G',
        mount: 'MP5 GBBR Upper Receiver',
        detailDesc:
          'Bolt baja CNC yang menghasilkan sensasi hentakan realistis (recoil impulse) setiap tarikan pelatuk sekaligus fitur empty-mag bolt stop seperti unit aslinya.',
        features: [
          'Suara "HK Slap" kokang logam autentik & kokoh',
          'Mendukung tekanan Green Gas maupun Red Gas cuaca dingin',
          'NPAS nozzle adjustable untuk menyetel FPS sesuai aturan CQB',
        ],
      },
    ],
  },
  {
    id: 'hicapa-custom',
    code: 'UNIT-04 // SECONDARY',
    name: '2011 COMBAT MASTER GBB',
    platform: 'HI-CAPA 5.1 CUSTOM',
    category: 'SIDEARM',
    system: 'GBB',
    fps: 315,
    maxFps: 450,
    rps: 18,
    effectiveRange: 30,
    weight: '0.98 KG',
    caliber: '6mm BB (0.25g)',
    barrelLength: '5.1 INCH',
    description:
      'Sidearm kompetisi SpeedQB & backup wajib saat masuk zona MED (Minimum Engagement Distance). Slide aluminium ringan CNC dengan siklus tembak sangat cepat.',
    silhouetteType: 'hi-capa',
    hotspots: [
      {
        id: 'rmr',
        label: 'MICRO DOT',
        partName: 'Trijicon RMR Type 2 Reflex',
        spec: '3.25 MOA Auto-Adjust LED • RMR Slide Cut',
        x: 41,
        y: 24,
        slot: 'SLIDE CUT // MICRO REFLEX',
        brand: 'SOTAC RMR Type 2',
        material: 'Forged Aluminum Housing',
        weight: '42 G',
        mount: 'Direct Hi-Capa Rear Sight Plate',
        detailDesc:
          'Micro reflex sight ultra-ringan yang dipasang langsung di atas slide pistol untuk transisi bidikan cepat tanpa perlu menyelaraskan pisir besi.',
        features: [
          'Bobot sangat ringan (42g) menjaga kecepatan siklus slide GBB',
          'Desain hood menyerap benturan samping saat masuk holster',
          'Titik merah 3.25 MOA jelas di dalam maupun luar ruangan',
        ],
      },
      {
        id: 'comp',
        label: 'THREADED',
        partName: 'Fluted Match Outer Barrel',
        spec: '11mm CW Adapter Ready for Micro Tracer',
        x: 74,
        y: 34,
        slot: 'BARREL // MATCH GRADE',
        brand: 'Airsoft Masterpiece CNC',
        material: 'CNC Stainless / Brass Coating',
        weight: '68 G',
        mount: 'Fixed Non-Tilting Outer Barrel',
        detailDesc:
          'Laras luar tipe fixed non-tilting dengan alur fluted untuk mengurangi gesekan slide sekaligus menyediakan ulir pemasangan micro tracer.',
        features: [
          'Desain fixed-barrel mencegah laras bergerak saat tembak cepat',
          'Ulir 11mm CW siap dipasang adapter 14mm CCW atau micro tracer',
          'Finishing titanium nitride tahan goresan ribuan siklus slide',
        ],
      },
      {
        id: 'tlr',
        label: 'TAC-LIGHT',
        partName: 'Streamlight TLR-1 HL',
        spec: '1000 Lumens CQB Strobe • Rail Key Lock',
        x: 68,
        y: 52,
        slot: 'UNDERFRAME // PISTOL RAIL',
        brand: 'WADSN / Streamlight Replica',
        material: '6000-Series Machined Aluminum',
        weight: '122 G',
        mount: 'Under-Barrel Picatinny Clamp',
        detailDesc:
          'Senter pistol berdaya tinggi dengan tuas ambidextrous yang kompatibel dengan Kydex light-bearing holster untuk pertempuran gedung gelap.',
        features: [
          'Sinar 1000 lumens dengan mode strobo disorientasi CQB',
          'Sakelar paddle kiri-kanan untuk operator tangan kanan/kiri',
          'Kunci penjepit rel tahan getaran recoil GBB',
        ],
      },
    ],
  },
];

export const MISSION_ARCHIVES: MissionReport[] = [
  {
    id: 'op-black-horizon',
    code: 'OP-2026 // 09',
    title: 'OPERATION: BLACK HORIZON',
    type: 'Night Ops',
    date: '14 NOV 2026',
    location: 'Eks Pabrik Tekstil Karawang, Jawa Barat',
    participants: 112,
    objective: 'Infiltrasi sektor gudang B2 dan ekstraksi intel case sebelum 02:00 WIB.',
    summary:
      'Operasi malam penuh dengan pembatasan cahaya ketat, penggunaan tracer BB wajib, dan koordinasi radio multi-channel antar 4 regu taktis.',
    status: 'MISSION ACCOMPLISHED',
    metrics: {
      duration: '06 JAM 30 MNT',
      weather: '23°C // KABUT TIPIS',
      result: 'ALPHA TEAM WIN (3-1)',
    },
    highlights: [
      '100% penggunaan Tracer Unit + Bio-BB Ramah Lingkungan',
      'Komunikasi terenkripsi 4-band Baofeng antar Squad Leader',
      'Zero chrono violation & zero injury selama simulasi malam',
    ],
  },
  {
    id: 'op-iron-citadel',
    code: 'OP-2026 // 06',
    title: 'IRON CITADEL CQB CLASH',
    type: 'CQB Tournament',
    date: '22 AGU 2026',
    location: 'Vanguard Indoor Arena, Jakarta Selatan',
    participants: 64,
    objective: 'Kompetisi taktis 5v5 format Capture & Hold dengan batas maksimum 350 FPS.',
    summary:
      'Turnamen internal & undangan antar-klub Jabodetabek untuk menguji kecepatan room clearing, komunikasi sudut mati, dan sportivitas hit-call.',
    status: 'MISSION ACCOMPLISHED',
    metrics: {
      duration: '08 JAM',
      weather: 'INDOOR CLIMATE',
      result: 'SQUAD VANGUARD JUARA 1',
    },
    highlights: [
      '16 tim bertanding dalam format double elimination bracket',
      'Sistem wasit marshall bersertifikat dengan bodycam replay',
      'Penghargaan Best Sportsmanship diberikan kepada Team Specter',
    ],
  },
  {
    id: 'op-jade-viper',
    code: 'OP-2026 // 03',
    title: 'MILSIM: JADE VIPER II',
    type: 'MilSim',
    date: '18 MEI 2026',
    location: 'Hutan Pinus Cikole, Lembang, Bandung',
    participants: 180,
    objective: 'Kontrol 3 pos bukit strategis selama simulasi ketahanan medan 24 jam.',
    summary:
      'Skala besar gabungan 6 komunitas Jawa Barat & DKI Jakarta dengan sistem medic rule, ammo limit (mid-cap only), dan logistik lapangan.',
    status: 'MISSION ACCOMPLISHED',
    metrics: {
      duration: '24 JAM NON-STOP',
      weather: '17°C // HUJAN RINGAN',
      result: 'COALITION VICTORY',
    },
    highlights: [
      'Navigasi peta kontur & kompas tanpa GPS pada fase malam',
      'Kepatuhan penuh aturan Mid-Cap Magazine (max 120 BBs/mag)',
      'Pembersihan total area dan penanaman 50 bibit pohon pasca-event',
    ],
  },
  {
    id: 'op-mercy-tracer',
    code: 'OP-2025 // 12',
    title: 'CHARITY SKIRMISH: SOLIDARITAS',
    type: 'Charity Skirmish',
    date: '12 DES 2025',
    location: 'Tactical Field Sentul, Bogor',
    participants: 95,
    objective: 'Penggalangan dana bencana & edukasi keselamatan olahraga airsoft untuk pemula.',
    summary:
      'Event terbuka bagi pemain baru (rental gear tersedia) dengan sesi coaching safety, chrono check publik, dan lelang gear donasi.',
    status: 'ARCHIVED',
    metrics: {
      duration: '05 JAM',
      weather: '27°C // CERAH',
      result: 'TERKUMPUL RP 28.5 JUTA',
    },
    highlights: [
      '32 peserta baru lulus kelas Safety & Trigger Discipline',
      'Seluruh hasil tiket & lelang disalurkan ke PMI daerah',
      'Sesi foto bersama & pameran custom airsoft kit',
    ],
  },
];

export const OPERATOR_ROSTER: OperatorProfile[] = [
  {
    id: 'op-1',
    callsign: 'VIPER-01',
    realName: 'Raka Pratama',
    role: 'Squad Commander / Pointman',
    division: 'ALPHA BREACHERS',
    yearsActive: 7,
    primaryReplica: 'VTO-18 MOD 1 AEG',
    specialty: 'CQB Dynamic Entry & Tactical Comms',
    killsConfirmed: '98% HIT-CALL HONOR',
    badgeCode: 'CMD-01',
  },
  {
    id: 'op-2',
    callsign: 'KESTREL',
    realName: 'Dimas Wijaya',
    role: 'Designated Marksman',
    division: 'RECON OVERWATCH',
    yearsActive: 6,
    primaryReplica: 'SR-25 ECC HPA',
    specialty: 'Long-Range Ballistics & Camouflage',
    killsConfirmed: '85M EFFECTIVE',
    badgeCode: 'DMR-04',
  },
  {
    id: 'op-3',
    callsign: 'NOMAD',
    realName: 'Nadia Kusuma',
    role: 'Tactical Medic & Comms',
    division: 'SUPPORT ELEMENT',
    yearsActive: 4,
    primaryReplica: 'HK MP5A5 GBBR',
    specialty: 'Radio Relay & Field Triage Rules',
    killsConfirmed: '140+ REVIVES',
    badgeCode: 'MED-07',
  },
  {
    id: 'op-4',
    callsign: 'ANVIL',
    realName: 'Bima Santoso',
    role: 'Armorer & Tech Specialist',
    division: 'ORDNANCE LAB',
    yearsActive: 8,
    primaryReplica: '2011 Combat Master + MK18',
    specialty: 'AEG Tuning, Chrono Marshall & HPA Tech',
    killsConfirmed: '±1 FPS TUNING',
    badgeCode: 'TEC-02',
  },
];

export const SAFETY_CHARTER = [
  {
    code: 'ROE-01',
    title: 'EYE-PRO WAJIB MUTLAK',
    detail:
      'Kacamata pelindung standar ANSI Z87.1+ / EN166B wajib terpasang sebelum memasuki staging & game zone. Lepas kacamata = diskualifikasi instan.',
  },
  {
    code: 'ROE-02',
    title: 'CHRONO & BATAS FPS KETAT',
    detail:
      'CQB maksimal 350 FPS (0.20g), Skirmish Outdoor maksimal 400 FPS, dan DMR/Bolt Sniper maksimal 450–500 FPS dengan MED 15–20 meter.',
  },
  {
    code: 'ROE-03',
    title: 'TRIGGER & MUZZLE DISCIPLINE',
    detail:
      'Selalu pasang magazine-out & barrel sock di safe zone. Jari di luar pelatuk sampai sasaran teridentifikasi aman di arena.',
  },
  {
    code: 'ROE-04',
    title: 'KEJUJURAN HIT-CALL',
    detail:
      'Airsoft adalah olahraga kehormatan. Terkena BB di unit, gear, atau tubuh wajib berteriak "HIT!" dan mengangkat dead-rag merah dengan lantang.',
  },
];
