package main

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/gofiber/fiber/v2/middleware/logger"
	"github.com/gofiber/fiber/v2/middleware/recover"

	"vanguard-ops-backend/internal/config"
	"vanguard-ops-backend/internal/database"
	"vanguard-ops-backend/internal/handlers"
	"vanguard-ops-backend/internal/middleware"
)

func main() {
	cfg := config.Load()

	db, err := database.ConnectAndMigrate(cfg)
	if err != nil {
		log.Fatalf("Gagal terhubung ke PostgreSQL: %v", err)
	}
	log.Println("[DB] PostgreSQL connected & schema migrated successfully")

	app := fiber.New(fiber.Config{
		AppName: "VANGUARD TACTICAL OPS API v1.0",
	})

	app.Use(recover.New())
	app.Use(logger.New())
	app.Use(cors.New(cors.Config{
		AllowOrigins: cfg.CORSOrigins,
		AllowHeaders: "Origin, Content-Type, Accept, Authorization",
		AllowMethods: "GET, POST, PUT, PATCH, DELETE, OPTIONS",
	}))

	authHandler := &handlers.AuthHandler{DB: db, JWTSecret: cfg.JWTSecret}
	publicHandler := &handlers.PublicHandler{DB: db}
	adminHandler := &handlers.AdminHandler{DB: db}

	api := app.Group("/api")

	// Public Endpoints
	api.Get("/health", publicHandler.Health)
	api.Get("/bootstrap", publicHandler.Bootstrap)
	api.Post("/enlist", publicHandler.Enlist)

	// Auth Endpoints
	api.Post("/auth/login", authHandler.Login)
	api.Get("/auth/me", middleware.RequireAuth(cfg.JWTSecret), authHandler.Me)

	// Protected Admin Dashboard Endpoints
	admin := api.Group("/admin", middleware.RequireAuth(cfg.JWTSecret))
	admin.Get("/overview", adminHandler.Overview)
	admin.Get("/logs", adminHandler.ListAuditLogs)

	admin.Get("/events", adminHandler.ListEvents)
	admin.Post("/events", adminHandler.CreateEvent)
	admin.Put("/events/:id", adminHandler.UpdateEvent)
	admin.Delete("/events/:id", adminHandler.DeleteEvent)

	admin.Get("/members", adminHandler.ListMembers)
	admin.Post("/members", adminHandler.CreateMember)
	admin.Put("/members/:id", adminHandler.UpdateMember)
	admin.Patch("/members/:id/status", adminHandler.UpdateMemberStatus)
	admin.Delete("/members/:id", adminHandler.DeleteMember)

	admin.Get("/weapons", adminHandler.ListWeapons)
	admin.Post("/weapons", adminHandler.CreateWeapon)
	admin.Put("/weapons/:id", adminHandler.UpdateWeapon)
	admin.Delete("/weapons/:id", adminHandler.DeleteWeapon)

	admin.Get("/contents", adminHandler.ListContents)
	admin.Post("/contents", adminHandler.CreateContent)
	admin.Put("/contents/:id", adminHandler.UpdateContent)
	admin.Delete("/contents/:id", adminHandler.DeleteContent)

	log.Printf("[SERVER] Vanguard Go Fiber API listening on http://127.0.0.1:%s", cfg.Port)
	log.Fatal(app.Listen("127.0.0.1:" + cfg.Port))
}
