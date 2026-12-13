package database

import (
	"fmt"
	"log"
	"net/url"
	"regexp"
	"strings"

	"golang.org/x/crypto/bcrypt"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
	"gorm.io/gorm/logger"

	"vanguard-ops-backend/internal/config"
	"vanguard-ops-backend/internal/models"
)

var validDBName = regexp.MustCompile(`^[a-zA-Z0-9_]+$`)

func ensureDatabaseExists(dsn string) error {
	parsed, err := url.Parse(dsn)
	if err != nil {
		return nil
	}
	dbName := strings.TrimPrefix(parsed.Path, "/")
	if dbName == "" || dbName == "postgres" || !validDBName.MatchString(dbName) {
		return nil
	}

	adminURL := *parsed
	adminURL.Path = "/postgres"

	adminDB, err := gorm.Open(postgres.Open(adminURL.String()), &gorm.Config{
		Logger: logger.Default.LogMode(logger.Silent),
	})
	if err != nil {
		return err
	}

	sqlDB, err := adminDB.DB()
	if err != nil {
		return err
	}
	defer sqlDB.Close()

	var exists int
	adminDB.Raw("SELECT 1 FROM pg_database WHERE datname = ?", dbName).Scan(&exists)
	if exists == 0 {
		log.Printf("[DB] Database %q belum ada, membuat database baru...", dbName)
		if err := adminDB.Exec(fmt.Sprintf(`CREATE DATABASE "%s"`, dbName)).Error; err != nil {
			return err
		}
		log.Printf("[DB] Database %q berhasil dibuat", dbName)
	}
	return nil
}

func ConnectAndMigrate(cfg config.Config) (*gorm.DB, error) {
	if err := ensureDatabaseExists(cfg.DatabaseURL); err != nil {
		log.Printf("[WARN] Auto-create database check dilewati: %v", err)
	}

	db, err := gorm.Open(postgres.Open(cfg.DatabaseURL), &gorm.Config{
		Logger: logger.Default.LogMode(logger.Warn),
	})
	if err != nil {
		return nil, err
	}

	if err := db.AutoMigrate(
		&models.AdminUser{},
		&models.WeaponReplica{},
		&models.MissionEvent{},
		&models.Member{},
		&models.ContentBlock{},
		&models.AuditLog{},
	); err != nil {
		return nil, err
	}

	if err := seedInitialData(db, cfg); err != nil {
		log.Printf("[WARN] Seed warning: %v", err)
	}

	return db, nil
}

func seedInitialData(db *gorm.DB, cfg config.Config) error {
	// 1. Seed Admin User
	var adminCount int64
	db.Model(&models.AdminUser{}).Count(&adminCount)
	if adminCount == 0 {
		hash, err := bcrypt.GenerateFromPassword([]byte(cfg.AdminPassword), bcrypt.DefaultCost)
		if err != nil {
			return err
		}
		db.Create(&models.AdminUser{
			Username:     cfg.AdminUsername,
			PasswordHash: string(hash),
			FullName:     "Raka Pratama (VIPER-01)",
			Role:         "COMMANDER",
		})
	}

	// 2. Seed Weapon Arsenal
	var weaponCount int64
	db.Model(&models.WeaponReplica{}).Count(&weaponCount)
	if weaponCount == 0 {
		weapons := []models.WeaponReplica{
			{
				Slug:           "mk18-mod1",
				Code:           "UNIT-01 // CQB SPECIAL",
				Name:           "VTO-18 MOD 1 CUSTOM",
				Platform:       "MK18 / AR-15 AEG",
				Category:       "ASSAULT / CQB",
				System:         "AEG",
				FPS:            365,
				MaxFPS:         450,
				RPS:            28,
				EffectiveRange: 55,
				Weight:         "2.85 KG",
				Caliber:        "6mm BB (0.28g)",
				BarrelLength:   "10.3 INCH",
				Description:    "Konfigurasi utama tim Pointman untuk pertempuran jarak dekat (CQB) dan urban. Dilengkapi MOSFET programmable, trigger response instan, dan tracer unit UV untuk skenario malam.",
				SilhouetteType: "mk18",
				ImageURL:       "/images/rifle-mk18.jpg",
				SortOrder:      1,
				HotspotsJSON:   `[{"id":"optic","label":"OPTIC","partName":"EXPS3-0 Holographic Replica","spec":"Reticle 1-MOA Dot + 68-MOA Ring, NV Compatible","x":47,"y":25},{"id":"laser","label":"PEQ-15","partName":"AN/PEQ-15 Tactical Aiming Module","spec":"IR Illuminator + High-Vis Red/Green Laser","x":68,"y":28},{"id":"suppressor","label":"TRACER","partName":"SOCOM556 QD + Bifrost Tracer","spec":"14mm CCW Quick Detach + UV Glow Tracer Core","x":89,"y":38},{"id":"gearbox","label":"INTERNALS","partName":"Gate Titan V2 + 13:1 CNC Gearset","spec":"Brushless 35K Motor • 11.1V LiPo • 28 RPS","x":49,"y":52}]`,
			},
			{
				Slug:           "sr25-dmr",
				Code:           "UNIT-02 // OVERWATCH",
				Name:           "KAC SR-25 ECC PRECISION",
				Platform:       "AR-10 DMR HPA",
				Category:       "DMR / SNIPER",
				System:         "HPA",
				FPS:            445,
				MaxFPS:         500,
				RPS:            12,
				EffectiveRange: 85,
				Weight:         "4.10 KG",
				Caliber:        "6mm BB (0.36g - 0.40g)",
				BarrelLength:   "16.0 INCH",
				Description:    "Unit Designated Marksman berdaya dorong HPA super konsisten (±1 FPS deviasi). Dirancang untuk mengunci koridor jarak menengah-jauh di skenario hutan dan MilSim terbuka.",
				SilhouetteType: "dmr",
				ImageURL:       "/images/rifle-dmr.jpg",
				SortOrder:      2,
				HotspotsJSON:   `[{"id":"scope","label":"LPVO","partName":"Vortex Razor 1-6x24 Tactical Scope","spec":"Illuminated BDC Reticle • Anti-Reflect Killflash","x":45,"y":22},{"id":"hopup","label":"BARREL","partName":"PDI 6.01mm Stainless + R-Hop","spec":"455mm Precision Inner Barrel • Maxx CNC Chamber","x":69,"y":37},{"id":"bipod","label":"STABILIZER","partName":"Harris S-BRM Tactical Bipod","spec":"Notched Legs 6-9\" • Swivel Tilt Lock","x":74,"y":59},{"id":"hpa","label":"ENGINE","partName":"Wolverine Inferno Gen 2 HPA","spec":"Semi-Locked DMR Spec • 115 PSI Regulated","x":44,"y":50}]`,
			},
			{
				Slug:           "mp5-sd6",
				Code:           "UNIT-03 // BREACHER",
				Name:           "HK MP5A5 TACTICAL PDW",
				Platform:       "9MM SMG GBBR",
				Category:       "SMG / PDW",
				System:         "GBBR",
				FPS:            335,
				MaxFPS:         450,
				RPS:            22,
				EffectiveRange: 45,
				Weight:         "2.40 KG",
				Caliber:        "6mm BB (0.25g)",
				BarrelLength:   "8.9 INCH",
				Description:    "Platform Gas Blowback (GBBR) dengan sensasi recoil realistis dan profil kompak untuk manuver cepat di lorong sempit serta bangunan bertingkat.",
				SilhouetteType: "mp5",
				ImageURL:       "",
				SortOrder:      3,
				HotspotsJSON:   `[{"id":"reddot","label":"OPTIC","partName":"Aimpoint T2 Micro Red Dot","spec":"Low-Profile Claw Mount • 2 MOA Crisp Dot","x":48,"y":24},{"id":"handguard","label":"LIGHT","partName":"SureFire Integrated WeaponLight Forend","spec":"600 Lumens Tactical Strobe Switch","x":73,"y":44},{"id":"bolt","label":"BLOWBACK","partName":"CNC Steel Bolt Carrier Group","spec":"Heavy Recoil Buffer • Green Gas / Top Gas","x":50,"y":44}]`,
			},
			{
				Slug:           "hicapa-custom",
				Code:           "UNIT-04 // SECONDARY",
				Name:           "2011 COMBAT MASTER GBB",
				Platform:       "HI-CAPA 5.1 CUSTOM",
				Category:       "SIDEARM",
				System:         "GBB",
				FPS:            315,
				MaxFPS:         450,
				RPS:            18,
				EffectiveRange: 30,
				Weight:         "0.98 KG",
				Caliber:        "6mm BB (0.25g)",
				BarrelLength:   "5.1 INCH",
				Description:    "Sidearm kompetisi SpeedQB & backup wajib saat masuk zona MED (Minimum Engagement Distance). Slide aluminium ringan CNC dengan siklus tembak sangat cepat.",
				SilhouetteType: "hi-capa",
				ImageURL:       "",
				SortOrder:      4,
				HotspotsJSON:   `[{"id":"rmr","label":"MICRO DOT","partName":"Trijicon RMR Type 2 Reflex","spec":"3.25 MOA Auto-Adjust LED • RMR Slide Cut","x":41,"y":24},{"id":"comp","label":"THREADED","partName":"Fluted Match Outer Barrel","spec":"11mm CW Adapter Ready for Micro Tracer","x":74,"y":34},{"id":"tlr","label":"TAC-LIGHT","partName":"Streamlight TLR-1 HL","spec":"1000 Lumens CQB Strobe • Rail Key Lock","x":68,"y":52}]`,
			},
		}
		db.Create(&weapons)
	}

	// 3. Seed Mission Events
	var eventCount int64
	db.Model(&models.MissionEvent{}).Count(&eventCount)
	if eventCount == 0 {
		events := []models.MissionEvent{
			{
				Slug:            "op-black-horizon",
				Code:            "OP-2026 // 09",
				Title:           "OPERATION: BLACK HORIZON",
				Type:            "Night Ops",
				Date:            "14 NOV 2026",
				Location:        "Eks Pabrik Tekstil Karawang, Jawa Barat",
				Participants:    112,
				MaxParticipants: 120,
				Objective:       "Infiltrasi sektor gudang B2 dan ekstraksi intel case sebelum 02:00 WIB.",
				Summary:         "Operasi malam penuh dengan pembatasan cahaya ketat, penggunaan tracer BB wajib, dan koordinasi radio multi-channel antar 4 regu taktis.",
				Status:          "MISSION ACCOMPLISHED",
				Duration:        "06 JAM 30 MNT",
				Weather:         "23°C // KABUT TIPIS",
				Result:          "ALPHA TEAM WIN (3-1)",
				IsFeatured:      true,
				HighlightsJSON:  `["100% penggunaan Tracer Unit + Bio-BB Ramah Lingkungan","Komunikasi terenkripsi 4-band Baofeng antar Squad Leader","Zero chrono violation & zero injury selama simulasi malam"]`,
			},
			{
				Slug:            "op-iron-citadel",
				Code:            "OP-2026 // 06",
				Title:           "IRON CITADEL CQB CLASH",
				Type:            "CQB Tournament",
				Date:            "22 AGU 2026",
				Location:        "Vanguard Indoor Arena, Jakarta Selatan",
				Participants:    64,
				MaxParticipants: 80,
				Objective:       "Kompetisi taktis 5v5 format Capture & Hold dengan batas maksimum 350 FPS.",
				Summary:         "Turnamen internal & undangan antar-klub Jabodetabek untuk menguji kecepatan room clearing, komunikasi sudut mati, dan sportivitas hit-call.",
				Status:          "MISSION ACCOMPLISHED",
				Duration:        "08 JAM",
				Weather:         "INDOOR CLIMATE",
				Result:          "SQUAD VANGUARD JUARA 1",
				HighlightsJSON:  `["16 tim bertanding dalam format double elimination bracket","Sistem wasit marshall bersertifikat dengan bodycam replay","Penghargaan Best Sportsmanship diberikan kepada Team Specter"]`,
			},
			{
				Slug:            "op-jade-viper",
				Code:            "OP-2026 // 03",
				Title:           "MILSIM: JADE VIPER II",
				Type:            "MilSim",
				Date:            "18 MEI 2026",
				Location:        "Hutan Pinus Cikole, Lembang, Bandung",
				Participants:    180,
				MaxParticipants: 200,
				Objective:       "Kontrol 3 pos bukit strategis selama simulasi ketahanan medan 24 jam.",
				Summary:         "Skala besar gabungan 6 komunitas Jawa Barat & DKI Jakarta dengan sistem medic rule, ammo limit (mid-cap only), dan logistik lapangan.",
				Status:          "MISSION ACCOMPLISHED",
				Duration:        "24 JAM NON-STOP",
				Weather:         "17°C // HUJAN RINGAN",
				Result:          "COALITION VICTORY",
				HighlightsJSON:  `["Navigasi peta kontur & kompas tanpa GPS pada fase malam","Kepatuhan penuh aturan Mid-Cap Magazine (max 120 BBs/mag)","Pembersihan total area dan penanaman 50 bibit pohon pasca-event"]`,
			},
			{
				Slug:            "op-mercy-tracer",
				Code:            "OP-2025 // 12",
				Title:           "CHARITY SKIRMISH: SOLIDARITAS",
				Type:            "Charity Skirmish",
				Date:            "12 DES 2025",
				Location:        "Tactical Field Sentul, Bogor",
				Participants:    95,
				MaxParticipants: 100,
				Objective:       "Penggalangan dana bencana & edukasi keselamatan olahraga airsoft untuk pemula.",
				Summary:         "Event terbuka bagi pemain baru (rental gear tersedia) dengan sesi coaching safety, chrono check publik, dan lelang gear donasi.",
				Status:          "ARCHIVED",
				Duration:        "05 JAM",
				Weather:         "27°C // CERAH",
				Result:          "TERKUMPUL RP 28.5 JUTA",
				HighlightsJSON:  `["32 peserta baru lulus kelas Safety & Trigger Discipline","Seluruh hasil tiket & lelang disalurkan ke PMI daerah","Sesi foto bersama & pameran custom airsoft kit"]`,
			},
		}
		db.Create(&events)
	}

	// 4. Seed Members (4 Active Squad Operators + 2 Pending Recruits for Dashboard demo)
	var memberCount int64
	db.Model(&models.Member{}).Count(&memberCount)
	if memberCount == 0 {
		members := []models.Member{
			{
				Callsign:       "VIPER-01",
				FullName:       "Raka Pratama",
				WhatsApp:       "0812-8800-1101",
				City:           "Jakarta / Jabodetabek",
				Role:           "Squad Commander / Pointman",
				Division:       "ALPHA BREACHERS",
				GearStatus:     "OWN",
				PrimaryReplica: "VTO-18 MOD 1 AEG",
				Specialty:      "CQB Dynamic Entry & Tactical Comms",
				BadgeCode:      "CMD-01",
				YearsActive:    7,
				KillsConfirmed: "98% HIT-CALL HONOR",
				Status:         "ACTIVE",
			},
			{
				Callsign:       "KESTREL",
				FullName:       "Dimas Wijaya",
				WhatsApp:       "0813-7721-9044",
				City:           "Bandung / Lembang",
				Role:           "Designated Marksman",
				Division:       "RECON OVERWATCH",
				GearStatus:     "OWN",
				PrimaryReplica: "SR-25 ECC HPA",
				Specialty:      "Long-Range Ballistics & Camouflage",
				BadgeCode:      "DMR-04",
				YearsActive:    6,
				KillsConfirmed: "85M EFFECTIVE",
				Status:         "ACTIVE",
			},
			{
				Callsign:       "NOMAD",
				FullName:       "Nadia Kusuma",
				WhatsApp:       "0811-4432-8821",
				City:           "Jakarta / Jabodetabek",
				Role:           "Tactical Medic & Comms",
				Division:       "SUPPORT ELEMENT",
				GearStatus:     "OWN",
				PrimaryReplica: "HK MP5A5 GBBR",
				Specialty:      "Radio Relay & Field Triage Rules",
				BadgeCode:      "MED-07",
				YearsActive:    4,
				KillsConfirmed: "140+ REVIVES",
				Status:         "ACTIVE",
			},
			{
				Callsign:       "ANVIL",
				FullName:       "Bima Santoso",
				WhatsApp:       "0815-9910-4452",
				City:           "Jakarta / Jabodetabek",
				Role:           "Armorer & Tech Specialist",
				Division:       "ORDNANCE LAB",
				GearStatus:     "OWN",
				PrimaryReplica: "2011 Combat Master + MK18",
				Specialty:      "AEG Tuning, Chrono Marshall & HPA Tech",
				BadgeCode:      "TEC-02",
				YearsActive:    8,
				KillsConfirmed: "±1 FPS TUNING",
				Status:         "ACTIVE",
			},
			{
				Callsign:       "PHANTOM-11",
				FullName:       "Fajar Nugraha",
				WhatsApp:       "0812-3391-7712",
				City:           "Jakarta / Jabodetabek",
				Role:           "POINTMAN / CQB",
				Division:       "RECRUIT POOL",
				GearStatus:     "OWN",
				PrimaryReplica: "ARP-9 AEG",
				Specialty:      "Calon peserta trial skirmish Sabtu",
				BadgeCode:      "REC-11",
				YearsActive:    1,
				KillsConfirmed: "TRIAL QUEUE",
				Status:         "PENDING",
			},
			{
				Callsign:       "GHOST-08",
				FullName:       "Reza Mahendra",
				WhatsApp:       "0878-1120-5590",
				City:           "Bandung / Lembang",
				Role:           "PEMULA (RENTAL GEAR)",
				Division:       "RECRUIT POOL",
				GearStatus:     "RENTAL",
				PrimaryReplica: "Rental Package M4",
				Specialty:      "Membutuhkan sesi coaching safety awal",
				BadgeCode:      "REC-08",
				YearsActive:    1,
				KillsConfirmed: "TRIAL QUEUE",
				Status:         "PENDING",
			},
		}
		db.Create(&members)
	}

	// 5. Seed Content Blocks (Hero + Safety Charter + Community Settings)
	var contentCount int64
	db.Model(&models.ContentBlock{}).Count(&contentCount)
	if contentCount == 0 {
		contents := []models.ContentBlock{
			{
				SectionKey: "hero_main",
				GroupName:  "HERO",
				Code:       "SECTOR // JABODETABEK - BANDUNG",
				Title:      "PRESISI TAKTIS.",
				Subtitle:   "KEHORMATAN DI MEDAN.",
				Body:       "Vanguard Tactical Ops adalah komunitas airsoftgun & Military Simulation (MilSim) berbasis disiplin keselamatan tinggi, taktik CQB modern, dan rekayasa replika presisi. Bukan sekadar hobi—ini tentang kerja tim, sportivitas hit-call, dan brotherhood.",
				SortOrder:  1,
			},
			{
				SectionKey: "homebase_info",
				GroupName:  "SITE",
				Code:       "EST. 2019 // UNIT TERVERIFIKASI",
				Title:      "Homebase: Kemang & Sentul",
				Subtitle:   "@VANGUARD.OPS.ID",
				Body:       "Latihan rutin setiap Sabtu pagi (08:00 - 13:00 WIB) & Night Ops sebulan sekali. Wajib eye-pro standar ANSI Z87.1+.",
				SortOrder:  2,
			},
			{
				SectionKey: "roe_01",
				GroupName:  "SAFETY",
				Code:       "ROE-01",
				Title:      "EYE-PRO WAJIB MUTLAK",
				Subtitle:   "ZERO TOLERANCE",
				Body:       "Kacamata pelindung standar ANSI Z87.1+ / EN166B wajib terpasang sebelum memasuki staging & game zone. Lepas kacamata = diskualifikasi instan.",
				SortOrder:  10,
			},
			{
				SectionKey: "roe_02",
				GroupName:  "SAFETY",
				Code:       "ROE-02",
				Title:      "CHRONO & BATAS FPS KETAT",
				Subtitle:   "REGULASI KECEPATAN",
				Body:       "CQB maksimal 350 FPS (0.20g), Skirmish Outdoor maksimal 400 FPS, dan DMR/Bolt Sniper maksimal 450–500 FPS dengan MED 15–20 meter.",
				SortOrder:  11,
			},
			{
				SectionKey: "roe_03",
				GroupName:  "SAFETY",
				Code:       "ROE-03",
				Title:      "TRIGGER & MUZZLE DISCIPLINE",
				Subtitle:   "SAFE ZONE PROTOCOL",
				Body:       "Selalu pasang magazine-out & barrel sock di safe zone. Jari di luar pelatuk sampai sasaran teridentifikasi aman di arena.",
				SortOrder:  12,
			},
			{
				SectionKey: "roe_04",
				GroupName:  "SAFETY",
				Code:       "ROE-04",
				Title:      "KEJUJURAN HIT-CALL",
				Subtitle:   "HONOR SYSTEM",
				Body:       "Airsoft adalah olahraga kehormatan. Terkena BB di unit, gear, atau tubuh wajib berteriak \"HIT!\" dan mengangkat dead-rag merah dengan lantang.",
				SortOrder:  13,
			},
		}
		db.Create(&contents)
	}

	// 6. Seed Initial Audit Log
	var logCount int64
	db.Model(&models.AuditLog{}).Count(&logCount)
	if logCount == 0 {
		db.Create(&models.AuditLog{
			Actor:      "SYSTEM",
			Action:     "BOOTSTRAP_DB",
			TargetType: "DATABASE",
			TargetInfo: "Initial schema migration & tactical dataset seeded",
		})
	}

	return nil
}
