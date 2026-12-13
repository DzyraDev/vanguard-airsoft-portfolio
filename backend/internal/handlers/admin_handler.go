package handlers

import (
	"fmt"
	"strings"

	"github.com/gofiber/fiber/v2"
	"gorm.io/gorm"

	"vanguard-ops-backend/internal/models"
)

type AdminHandler struct {
	DB *gorm.DB
}

func (h *AdminHandler) actor(c *fiber.Ctx) string {
	if u, ok := c.Locals("username").(string); ok && u != "" {
		return u
	}
	return "ADMIN"
}

func (h *AdminHandler) logAction(c *fiber.Ctx, action, targetType, info string) {
	h.DB.Create(&models.AuditLog{
		Actor:      h.actor(c),
		Action:     action,
		TargetType: targetType,
		TargetInfo: info,
	})
}

// Overview returns telemetry summary + recent logs for dashboard home
func (h *AdminHandler) Overview(c *fiber.Ctx) error {
	var totalMembers, activeMembers, pendingRecruits, totalEvents, totalWeapons, totalContents int64
	h.DB.Model(&models.Member{}).Count(&totalMembers)
	h.DB.Model(&models.Member{}).Where("status = ?", "ACTIVE").Count(&activeMembers)
	h.DB.Model(&models.Member{}).Where("status = ?", "PENDING").Count(&pendingRecruits)
	h.DB.Model(&models.MissionEvent{}).Count(&totalEvents)
	h.DB.Model(&models.WeaponReplica{}).Count(&totalWeapons)
	h.DB.Model(&models.ContentBlock{}).Count(&totalContents)

	var pendingList []models.Member
	h.DB.Where("status = ?", "PENDING").Order("created_at DESC").Limit(5).Find(&pendingList)

	var recentLogs []models.AuditLog
	h.DB.Order("created_at DESC").Limit(12).Find(&recentLogs)

	return c.JSON(fiber.Map{
		"metrics": fiber.Map{
			"totalMembers":    totalMembers,
			"activeMembers":   activeMembers,
			"pendingRecruits": pendingRecruits,
			"totalEvents":     totalEvents,
			"totalWeapons":    totalWeapons,
			"totalContents":   totalContents,
		},
		"pendingQueue": pendingList,
		"recentLogs":   recentLogs,
	})
}

// ==================== EVENTS CRUD ====================

func (h *AdminHandler) ListEvents(c *fiber.Ctx) error {
	var events []models.MissionEvent
	h.DB.Order("id DESC").Find(&events)
	return c.JSON(events)
}

func (h *AdminHandler) CreateEvent(c *fiber.Ctx) error {
	var payload models.MissionEvent
	if err := c.BodyParser(&payload); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Payload event tidak valid"})
	}
	if strings.TrimSpace(payload.Title) == "" {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Judul event wajib diisi"})
	}
	if payload.Slug == "" {
		payload.Slug = makeSlug(payload.Title)
	}
	if payload.HighlightsJSON == "" {
		payload.HighlightsJSON = "[]"
	}
	if payload.Status == "" {
		payload.Status = "UPCOMING"
	}

	if err := h.DB.Create(&payload).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	h.logAction(c, "CREATE_EVENT", "EVENT", payload.Title)
	return c.Status(fiber.StatusCreated).JSON(payload)
}

func (h *AdminHandler) UpdateEvent(c *fiber.Ctx) error {
	id := c.Params("id")
	var existing models.MissionEvent
	if err := h.DB.First(&existing, id).Error; err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "Event tidak ditemukan"})
	}

	var payload models.MissionEvent
	if err := c.BodyParser(&payload); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Payload event tidak valid"})
	}

	existing.Code = payload.Code
	existing.Title = payload.Title
	existing.Type = payload.Type
	existing.Date = payload.Date
	existing.Location = payload.Location
	existing.Participants = payload.Participants
	existing.MaxParticipants = payload.MaxParticipants
	existing.Objective = payload.Objective
	existing.Summary = payload.Summary
	existing.Status = payload.Status
	existing.Duration = payload.Duration
	existing.Weather = payload.Weather
	existing.Result = payload.Result
	existing.IsFeatured = payload.IsFeatured
	if payload.HighlightsJSON != "" {
		existing.HighlightsJSON = payload.HighlightsJSON
	}

	if err := h.DB.Save(&existing).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	h.logAction(c, "UPDATE_EVENT", "EVENT", existing.Title)
	return c.JSON(existing)
}

func (h *AdminHandler) DeleteEvent(c *fiber.Ctx) error {
	id := c.Params("id")
	var existing models.MissionEvent
	if err := h.DB.First(&existing, id).Error; err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "Event tidak ditemukan"})
	}
	if err := h.DB.Delete(&existing).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	h.logAction(c, "DELETE_EVENT", "EVENT", existing.Title)
	return c.JSON(fiber.Map{"deleted": true})
}

// ==================== MEMBERS & RECRUITS CRUD ====================

func (h *AdminHandler) ListMembers(c *fiber.Ctx) error {
	status := c.Query("status")
	q := h.DB.Order("id DESC")
	if status != "" && status != "ALL" {
		q = q.Where("status = ?", status)
	}
	var members []models.Member
	q.Find(&members)
	return c.JSON(members)
}

func (h *AdminHandler) CreateMember(c *fiber.Ctx) error {
	var payload models.Member
	if err := c.BodyParser(&payload); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Payload anggota tidak valid"})
	}
	if strings.TrimSpace(payload.Callsign) == "" || strings.TrimSpace(payload.FullName) == "" {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Callsign & nama lengkap wajib diisi"})
	}
	payload.Callsign = strings.ToUpper(strings.TrimSpace(payload.Callsign))
	if payload.Status == "" {
		payload.Status = "ACTIVE"
	}
	if err := h.DB.Create(&payload).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	h.logAction(c, "CREATE_MEMBER", "MEMBER", payload.Callsign)
	return c.Status(fiber.StatusCreated).JSON(payload)
}

func (h *AdminHandler) UpdateMember(c *fiber.Ctx) error {
	id := c.Params("id")
	var existing models.Member
	if err := h.DB.First(&existing, id).Error; err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "Anggota tidak ditemukan"})
	}

	var payload models.Member
	if err := c.BodyParser(&payload); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Payload anggota tidak valid"})
	}

	existing.Callsign = strings.ToUpper(strings.TrimSpace(payload.Callsign))
	existing.FullName = payload.FullName
	existing.WhatsApp = payload.WhatsApp
	existing.City = payload.City
	existing.Role = payload.Role
	existing.Division = payload.Division
	existing.GearStatus = payload.GearStatus
	existing.PrimaryReplica = payload.PrimaryReplica
	existing.Specialty = payload.Specialty
	existing.BadgeCode = payload.BadgeCode
	existing.YearsActive = payload.YearsActive
	existing.KillsConfirmed = payload.KillsConfirmed
	existing.Status = payload.Status
	existing.Notes = payload.Notes

	if err := h.DB.Save(&existing).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	h.logAction(c, "UPDATE_MEMBER", "MEMBER", fmt.Sprintf("%s -> %s", existing.Callsign, existing.Status))
	return c.JSON(existing)
}

func (h *AdminHandler) UpdateMemberStatus(c *fiber.Ctx) error {
	id := c.Params("id")
	var existing models.Member
	if err := h.DB.First(&existing, id).Error; err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "Anggota tidak ditemukan"})
	}

	var body struct {
		Status   string `json:"status"`
		Division string `json:"division"`
	}
	if err := c.BodyParser(&body); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Payload status tidak valid"})
	}

	existing.Status = strings.ToUpper(body.Status)
	if body.Division != "" {
		existing.Division = body.Division
	} else if existing.Status == "ACTIVE" && existing.Division == "RECRUIT POOL" {
		existing.Division = "ALPHA BREACHERS"
		existing.KillsConfirmed = "VERIFIED OPERATOR"
	}

	if err := h.DB.Save(&existing).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	h.logAction(c, "STATUS_CHANGE", "MEMBER", fmt.Sprintf("%s diset %s", existing.Callsign, existing.Status))
	return c.JSON(existing)
}

func (h *AdminHandler) DeleteMember(c *fiber.Ctx) error {
	id := c.Params("id")
	var existing models.Member
	if err := h.DB.First(&existing, id).Error; err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "Anggota tidak ditemukan"})
	}
	if err := h.DB.Delete(&existing).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	h.logAction(c, "DELETE_MEMBER", "MEMBER", existing.Callsign)
	return c.JSON(fiber.Map{"deleted": true})
}

// ==================== WEAPONS / ARSENAL CRUD ====================

func (h *AdminHandler) ListWeapons(c *fiber.Ctx) error {
	var weapons []models.WeaponReplica
	h.DB.Order("sort_order ASC, id ASC").Find(&weapons)
	return c.JSON(weapons)
}

func (h *AdminHandler) CreateWeapon(c *fiber.Ctx) error {
	var payload models.WeaponReplica
	if err := c.BodyParser(&payload); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Payload senjata tidak valid"})
	}
	if strings.TrimSpace(payload.Name) == "" {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Nama unit wajib diisi"})
	}
	if payload.Slug == "" {
		payload.Slug = makeSlug(payload.Name)
	}
	if payload.HotspotsJSON == "" {
		payload.HotspotsJSON = "[]"
	}
	if payload.MaxFPS == 0 {
		payload.MaxFPS = 450
	}
	if err := h.DB.Create(&payload).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	h.logAction(c, "CREATE_WEAPON", "ARSENAL", payload.Name)
	return c.Status(fiber.StatusCreated).JSON(payload)
}

func (h *AdminHandler) UpdateWeapon(c *fiber.Ctx) error {
	id := c.Params("id")
	var existing models.WeaponReplica
	if err := h.DB.First(&existing, id).Error; err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "Unit senjata tidak ditemukan"})
	}
	var payload models.WeaponReplica
	if err := c.BodyParser(&payload); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Payload senjata tidak valid"})
	}

	existing.Code = payload.Code
	existing.Name = payload.Name
	existing.Platform = payload.Platform
	existing.Category = payload.Category
	existing.System = payload.System
	existing.FPS = payload.FPS
	existing.MaxFPS = payload.MaxFPS
	existing.RPS = payload.RPS
	existing.EffectiveRange = payload.EffectiveRange
	existing.Weight = payload.Weight
	existing.Caliber = payload.Caliber
	existing.BarrelLength = payload.BarrelLength
	existing.Description = payload.Description
	existing.SilhouetteType = payload.SilhouetteType
	existing.ImageURL = payload.ImageURL
	existing.SortOrder = payload.SortOrder
	if payload.HotspotsJSON != "" {
		existing.HotspotsJSON = payload.HotspotsJSON
	}

	if err := h.DB.Save(&existing).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	h.logAction(c, "UPDATE_WEAPON", "ARSENAL", existing.Name)
	return c.JSON(existing)
}

func (h *AdminHandler) DeleteWeapon(c *fiber.Ctx) error {
	id := c.Params("id")
	var existing models.WeaponReplica
	if err := h.DB.First(&existing, id).Error; err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "Unit senjata tidak ditemukan"})
	}
	if err := h.DB.Delete(&existing).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	h.logAction(c, "DELETE_WEAPON", "ARSENAL", existing.Name)
	return c.JSON(fiber.Map{"deleted": true})
}

// ==================== CONTENT & SAFETY CHARTER CRUD ====================

func (h *AdminHandler) ListContents(c *fiber.Ctx) error {
	var contents []models.ContentBlock
	h.DB.Order("sort_order ASC, id ASC").Find(&contents)
	return c.JSON(contents)
}

func (h *AdminHandler) CreateContent(c *fiber.Ctx) error {
	var payload models.ContentBlock
	if err := c.BodyParser(&payload); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Payload konten tidak valid"})
	}
	if strings.TrimSpace(payload.SectionKey) == "" || strings.TrimSpace(payload.Title) == "" {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Section key dan title wajib diisi"})
	}
	if err := h.DB.Create(&payload).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	h.logAction(c, "CREATE_CONTENT", "CONTENT", payload.SectionKey)
	return c.Status(fiber.StatusCreated).JSON(payload)
}

func (h *AdminHandler) UpdateContent(c *fiber.Ctx) error {
	id := c.Params("id")
	var existing models.ContentBlock
	if err := h.DB.First(&existing, id).Error; err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "Blok konten tidak ditemukan"})
	}
	var payload models.ContentBlock
	if err := c.BodyParser(&payload); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Payload konten tidak valid"})
	}

	existing.GroupName = payload.GroupName
	existing.Code = payload.Code
	existing.Title = payload.Title
	existing.Subtitle = payload.Subtitle
	existing.Body = payload.Body
	existing.SortOrder = payload.SortOrder

	if err := h.DB.Save(&existing).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	h.logAction(c, "UPDATE_CONTENT", "CONTENT", existing.SectionKey)
	return c.JSON(existing)
}

func (h *AdminHandler) DeleteContent(c *fiber.Ctx) error {
	id := c.Params("id")
	var existing models.ContentBlock
	if err := h.DB.First(&existing, id).Error; err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "Blok konten tidak ditemukan"})
	}
	if err := h.DB.Delete(&existing).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	h.logAction(c, "DELETE_CONTENT", "CONTENT", existing.SectionKey)
	return c.JSON(fiber.Map{"deleted": true})
}

func (h *AdminHandler) ListAuditLogs(c *fiber.Ctx) error {
	var logs []models.AuditLog
	h.DB.Order("created_at DESC").Limit(50).Find(&logs)
	return c.JSON(logs)
}

func makeSlug(input string) string {
	s := strings.ToLower(strings.TrimSpace(input))
	s = strings.ReplaceAll(s, ":", "")
	s = strings.ReplaceAll(s, " ", "-")
	return s
}
