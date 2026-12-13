# VANGUARD TACTICAL OPS // Full-Stack Airsoft Community Portfolio & CMS

Portofolio komunitas airsoftgun & MilSim interaktif bertema taktis/senjata, dilengkapi backend **Golang Fiber + PostgreSQL** dan **Vite Admin Command Center** untuk manajemen event, anggota/rekrutan, arsenal replika, konten website, kode etik, dan audit log.

## Arsitektur Proyek

- **Frontend & Admin Dashboard** (`/`, `/admin`) — React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion
- **Backend API** (`backend/`) — Go 1.24+, Fiber v2, GORM, PostgreSQL, JWT Auth + Bcrypt

## Cara Menjalankan

### 1. Siapkan Database PostgreSQL
Buat database baru bernama `vanguard_ops` di PostgreSQL (misal via Postgres.app atau `psql`):
```sql
CREATE DATABASE vanguard_ops;
```
Atur koneksi di `backend/.env` sesuai user/password PostgreSQL lokal Anda:
```env
PORT=8090
DATABASE_URL=postgres://postgres:postgres@localhost:5432/vanguard_ops?sslmode=disable
JWT_SECRET=vanguard-tactical-ops-super-secret-key-2026
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
ADMIN_USERNAME=commander
ADMIN_PASSWORD=vanguard2026
```

### 2. Jalankan Backend Go Fiber
Server otomatis melakukan **AutoMigrate** tabel dan **Initial Data Seeding** saat pertama kali dijalankan:
```bash
cd backend
go run ./cmd/server
```
API berjalan di `http://127.0.0.1:8090`.

### 3. Jalankan Frontend & Vite Admin Dashboard
```bash
npm install
npm run dev
```
- **Portofolio Publik**: `http://localhost:5173/`
- **Admin Command Dashboard**: `http://localhost:5173/admin` (atau klik tombol **ADMIN** di navbar)
  - Login default: `commander` / `vanguard2026`
