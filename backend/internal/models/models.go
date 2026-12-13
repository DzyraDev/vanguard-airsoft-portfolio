package models

import "time"

type AdminUser struct {
	ID           uint      `gorm:"primaryKey" json:"id"`
	Username     string    `gorm:"size:64;uniqueIndex;not null" json:"username"`
	PasswordHash string    `gorm:"type:text;not null" json:"-"`
	FullName     string    `gorm:"size:120;not null" json:"fullName"`
	Role         string    `gorm:"size:40;not null;default:'COMMANDER'" json:"role"`
	CreatedAt    time.Time `json:"createdAt"`
}

type WeaponReplica struct {
	ID             uint      `gorm:"primaryKey" json:"id"`
	Slug           string    `gorm:"size:80;uniqueIndex;not null" json:"slug"`
	Code           string    `gorm:"size:80;not null" json:"code"`
	Name           string    `gorm:"size:120;not null" json:"name"`
	Platform       string    `gorm:"size:100;not null" json:"platform"`
	Category       string    `gorm:"size:50;not null" json:"category"`
	System         string    `gorm:"column:system_type;size:20;not null" json:"system"`
	FPS            int       `gorm:"not null" json:"fps"`
	MaxFPS         int       `gorm:"not null;default:450" json:"maxFps"`
	RPS            int       `gorm:"not null" json:"rps"`
	EffectiveRange int       `gorm:"not null" json:"effectiveRange"`
	Weight         string    `gorm:"size:30;not null" json:"weight"`
	Caliber        string    `gorm:"size:50;not null" json:"caliber"`
	BarrelLength   string    `gorm:"size:40;not null" json:"barrelLength"`
	Description    string    `gorm:"type:text;not null" json:"description"`
	SilhouetteType string    `gorm:"size:30;not null;default:'mk18'" json:"silhouetteType"`
	ImageURL       string    `gorm:"type:text;default:''" json:"imageUrl"`
	HotspotsJSON   string    `gorm:"type:jsonb;not null;default:'[]'" json:"hotspotsJson"`
	SortOrder      int       `gorm:"not null;default:0" json:"sortOrder"`
	CreatedAt      time.Time `json:"createdAt"`
	UpdatedAt      time.Time `json:"updatedAt"`
}

type MissionEvent struct {
	ID              uint      `gorm:"primaryKey" json:"id"`
	Slug            string    `gorm:"size:80;uniqueIndex;not null" json:"slug"`
	Code            string    `gorm:"size:60;not null" json:"code"`
	Title           string    `gorm:"size:160;not null" json:"title"`
	Type            string    `gorm:"column:event_type;size:60;not null" json:"type"`
	Date            string    `gorm:"column:event_date;size:60;not null" json:"date"`
	Location        string    `gorm:"size:180;not null" json:"location"`
	Participants    int       `gorm:"not null;default:0" json:"participants"`
	MaxParticipants int       `gorm:"not null;default:100" json:"maxParticipants"`
	Objective       string    `gorm:"type:text;not null" json:"objective"`
	Summary         string    `gorm:"type:text;not null" json:"summary"`
	Status          string    `gorm:"size:40;not null;default:'UPCOMING'" json:"status"`
	Duration        string    `gorm:"size:60;not null;default:''" json:"duration"`
	Weather         string    `gorm:"size:80;not null;default:''" json:"weather"`
	Result          string    `gorm:"size:100;not null;default:''" json:"result"`
	HighlightsJSON  string    `gorm:"type:jsonb;not null;default:'[]'" json:"highlightsJson"`
	IsFeatured      bool      `gorm:"not null;default:false" json:"isFeatured"`
	CreatedAt       time.Time `json:"createdAt"`
	UpdatedAt       time.Time `json:"updatedAt"`
}

type Member struct {
	ID             uint      `gorm:"primaryKey" json:"id"`
	Callsign       string    `gorm:"size:60;not null" json:"callsign"`
	FullName       string    `gorm:"size:120;not null" json:"fullName"`
	WhatsApp       string    `gorm:"column:whatsapp;size:40;default:''" json:"whatsapp"`
	City           string    `gorm:"size:80;not null;default:'Jakarta / Jabodetabek'" json:"city"`
	Role           string    `gorm:"size:100;not null" json:"role"`
	Division       string    `gorm:"size:80;not null;default:'RECRUIT POOL'" json:"division"`
	GearStatus     string    `gorm:"size:30;not null;default:'OWN'" json:"gearStatus"`
	PrimaryReplica string    `gorm:"size:120;default:''" json:"primaryReplica"`
	Specialty      string    `gorm:"type:text;default:''" json:"specialty"`
	BadgeCode      string    `gorm:"size:30;default:''" json:"badgeCode"`
	YearsActive    int       `gorm:"not null;default:1" json:"yearsActive"`
	KillsConfirmed string    `gorm:"size:60;default:'NEW RECRUIT'" json:"killsConfirmed"`
	Status         string    `gorm:"size:30;not null;default:'PENDING'" json:"status"`
	Notes          string    `gorm:"type:text;default:''" json:"notes"`
	CreatedAt      time.Time `json:"createdAt"`
	UpdatedAt      time.Time `json:"updatedAt"`
}

type ContentBlock struct {
	ID         uint      `gorm:"primaryKey" json:"id"`
	SectionKey string    `gorm:"size:80;uniqueIndex;not null" json:"sectionKey"`
	GroupName  string    `gorm:"size:40;not null" json:"groupName"`
	Code       string    `gorm:"size:40;default:''" json:"code"`
	Title      string    `gorm:"size:180;not null" json:"title"`
	Subtitle   string    `gorm:"size:255;default:''" json:"subtitle"`
	Body       string    `gorm:"type:text;not null" json:"body"`
	SortOrder  int       `gorm:"not null;default:0" json:"sortOrder"`
	UpdatedAt  time.Time `json:"updatedAt"`
}

type AuditLog struct {
	ID         uint      `gorm:"primaryKey" json:"id"`
	Actor      string    `gorm:"size:80;not null" json:"actor"`
	Action     string    `gorm:"size:80;not null" json:"action"`
	TargetType string    `gorm:"size:60;not null" json:"targetType"`
	TargetInfo string    `gorm:"type:text;not null" json:"targetInfo"`
	CreatedAt  time.Time `json:"createdAt"`
}
