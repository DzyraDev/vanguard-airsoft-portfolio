package config

import (
	"os"

	"github.com/joho/godotenv"
)

type Config struct {
	Port          string
	DatabaseURL   string
	JWTSecret     string
	CORSOrigins   string
	AdminUsername string
	AdminPassword string
}

func Load() Config {
	_ = godotenv.Load()

	return Config{
		Port:          getEnv("PORT", "8090"),
		DatabaseURL:   getEnv("DATABASE_URL", "postgres://postgres:postgres@localhost:5432/vanguard_ops?sslmode=disable"),
		JWTSecret:     getEnv("JWT_SECRET", "vanguard-tactical-ops-super-secret-key-2026"),
		CORSOrigins:   getEnv("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173,http://[::1]:5173"),
		AdminUsername: getEnv("ADMIN_USERNAME", "commander"),
		AdminPassword: getEnv("ADMIN_PASSWORD", "vanguard2026"),
	}
}

func getEnv(key, fallback string) string {
	if val := os.Getenv(key); val != "" {
		return val
	}
	return fallback
}
