-- Reference SQL Schema for VANGUARD TACTICAL OPS (PostgreSQL)
-- Note: Backend also runs GORM AutoMigrate + initial seeding on startup.

CREATE TABLE IF NOT EXISTS admin_users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(64) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    full_name VARCHAR(120) NOT NULL,
    role VARCHAR(40) NOT NULL DEFAULT 'COMMANDER',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS weapon_replicas (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(80) UNIQUE NOT NULL,
    code VARCHAR(80) NOT NULL,
    name VARCHAR(120) NOT NULL,
    platform VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    system_type VARCHAR(20) NOT NULL,
    fps INT NOT NULL,
    max_fps INT NOT NULL DEFAULT 450,
    rps INT NOT NULL,
    effective_range INT NOT NULL,
    weight VARCHAR(30) NOT NULL,
    caliber VARCHAR(50) NOT NULL,
    barrel_length VARCHAR(40) NOT NULL,
    description TEXT NOT NULL,
    silhouette_type VARCHAR(30) NOT NULL DEFAULT 'mk18',
    image_url TEXT DEFAULT '',
    hotspots_json JSONB NOT NULL DEFAULT '[]'::jsonb,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS mission_events (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(80) UNIQUE NOT NULL,
    code VARCHAR(60) NOT NULL,
    title VARCHAR(160) NOT NULL,
    event_type VARCHAR(60) NOT NULL,
    event_date VARCHAR(60) NOT NULL,
    location VARCHAR(180) NOT NULL,
    participants INT NOT NULL DEFAULT 0,
    max_participants INT NOT NULL DEFAULT 100,
    objective TEXT NOT NULL,
    summary TEXT NOT NULL,
    status VARCHAR(40) NOT NULL DEFAULT 'UPCOMING',
    duration VARCHAR(60) NOT NULL DEFAULT '',
    weather VARCHAR(80) NOT NULL DEFAULT '',
    result VARCHAR(100) NOT NULL DEFAULT '',
    highlights_json JSONB NOT NULL DEFAULT '[]'::jsonb,
    is_featured BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS members (
    id SERIAL PRIMARY KEY,
    callsign VARCHAR(60) NOT NULL,
    full_name VARCHAR(120) NOT NULL,
    whatsapp VARCHAR(40) DEFAULT '',
    city VARCHAR(80) NOT NULL DEFAULT 'Jakarta / Jabodetabek',
    role VARCHAR(100) NOT NULL,
    division VARCHAR(80) NOT NULL DEFAULT 'RECRUIT POOL',
    gear_status VARCHAR(30) NOT NULL DEFAULT 'OWN',
    primary_replica VARCHAR(120) DEFAULT '',
    specialty TEXT DEFAULT '',
    badge_code VARCHAR(30) DEFAULT '',
    years_active INT NOT NULL DEFAULT 1,
    kills_confirmed VARCHAR(60) DEFAULT 'NEW RECRUIT',
    status VARCHAR(30) NOT NULL DEFAULT 'PENDING',
    notes TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS content_blocks (
    id SERIAL PRIMARY KEY,
    section_key VARCHAR(80) UNIQUE NOT NULL,
    group_name VARCHAR(40) NOT NULL,
    code VARCHAR(40) DEFAULT '',
    title VARCHAR(180) NOT NULL,
    subtitle VARCHAR(255) DEFAULT '',
    body TEXT NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS audit_logs (
    id SERIAL PRIMARY KEY,
    actor VARCHAR(80) NOT NULL,
    action VARCHAR(80) NOT NULL,
    target_type VARCHAR(60) NOT NULL,
    target_info TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
