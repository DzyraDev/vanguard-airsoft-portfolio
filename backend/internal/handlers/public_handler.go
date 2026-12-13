package handlers

import (
	"fmt"
	"strings"

	"github.com/gofiber/fiber/v2"
	"gorm.io/gorm"

	"vanguard-ops-backend/internal/models"
)

type PublicHandler struct {
	DB *gorm.DB
}

func (h *PublicHandler) Health(c *fiber.Ctx) error {
	sqlDB, err := h.DB.DB()
	if err != nil || sqlDB.Ping() != nil {
		return c.Status(fiber.StatusServiceUnavailable).JSON(fiber.Map{
			"status":   "DEGRADED",
			"database": "DISCONNECTED",
		})
	}
	return c.JSON(fiber.Map{
		"status":   "ONLINE",
		"database": "POSTGRESQL CONNECTED",
	})
}

func (h *PublicHandler) Bootstrap(c *fiber.Ctx) error {
	var weapons []models.WeaponReplica
	h.DB.Order("sort_order ASC, id ASC").Find(&weapons)

	var events []models.MissionEvent
	h.DB.Order("id ASC").Find(&events)

	var operators []models.Member
	h.DB.Where("status = ?", "ACTIVE").Order("id ASC").Find(&operators)

	var contents []models.ContentBlock
	h.DB.Order("sort_order ASC, id ASC").Find(&contents)

	var totalActiveMembers int64
	h.DB.Model(&models.Member{}).Where("status = ?", "ACTIVE").Count(&totalActiveMembers)

	var totalEvents int64
	h.DB.Model(&models.MissionEvent{}).Count(&totalEvents)

	return c.JSON(fiber.Map{
		"weapons":   weapons,
		"events":    events,
		"operators": operators,
		"contents":  contents,
		"stats": fiber.Map{
			"activeOperators": totalActiveMembers,
			"totalOperations": totalEvents,
		},
	})
}

type enlistRequest struct {
	Callsign   string `json:"callsign"`
	FullName   string `json:"fullName"`
	WhatsApp   string `json:"whatsapp"`
	City       string `json:"city"`
	Role       string `json:"role"`
	GearStatus string `json:"gearStatus"`
}

func (h *PublicHandler) Enlist(c *fiber.Ctx) error {
	var req enlistRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Payload tidak valid"})
	}

	callsign := strings.ToUpper(strings.TrimSpace(req.Callsign))
	whatsapp := strings.TrimSpace(req.WhatsApp)
	if callsign == "" || whatsapp == "" {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Callsign dan nomor WhatsApp wajib diisi",
		})
	}

	fullName := strings.TrimSpace(req.FullName)
	if fullName == "" {
		fullName = callsign
	}
	city := strings.TrimSpace(req.City)
	if city == "" {
		city = "Jakarta / Jabodetabek"
	}
	role := strings.TrimSpace(req.Role)
	if role == "" {
		role = "POINTMAN / CQB"
	}
	gearStatus := strings.ToUpper(strings.TrimSpace(req.GearStatus))
	if gearStatus != "RENTAL" {
		gearStatus = "OWN"
	}

	replica := "Unit Pribadi (Chrono Pending)"
	if gearStatus == "RENTAL" {
		replica = "Paket Rental Pemula"
	}

	member := models.Member{
		Callsign:       callsign,
		FullName:       fullName,
		WhatsApp:       whatsapp,
		City:           city,
		Role:           role,
		Division:       "RECRUIT POOL",
		GearStatus:     gearStatus,
		PrimaryReplica: replica,
		Specialty:      "Pendaftar Trial Skirmish Online",
		BadgeCode:      "REC-NEW",
		YearsActive:    1,
		KillsConfirmed: "TRIAL QUEUE",
		Status:         "PENDING",
	}

	if err := h.DB.Create(&member).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": "Gagal menyimpan pendaftaran ke database",
		})
	}

	// Update badge code with ID
	member.BadgeCode = fmt.Sprintf("REC-%02d", member.ID)
	h.DB.Model(&member).Update("badge_code", member.BadgeCode)

	h.DB.Create(&models.AuditLog{
		Actor:      "PUBLIC_PORTAL",
		Action:     "NEW_ENLISTMENT",
		TargetType: "MEMBER",
		TargetInfo: fmt.Sprintf("%s (%s) mendaftar dari %s", member.Callsign, member.Role, member.City),
	})

	return c.Status(fiber.StatusCreated).JSON(fiber.Map{
		"message": "Pendaftaran berhasil disimpan ke database",
		"member":  member,
	})
}
