package models

import (
	"time"

	"gorm.io/gorm"
)

// UserRole defines user role types
type UserRole string

const (
	RoleAdmin       UserRole = "ADMIN"
	RoleEditor      UserRole = "EDITOR"
	RoleAuthor      UserRole = "AUTHOR"
	RoleContributor UserRole = "CONTRIBUTOR"
)

// PostStatus defines post status types
type PostStatus string

const (
	StatusDraft     PostStatus = "DRAFT"
	StatusPending   PostStatus = "PENDING"
	StatusPublished PostStatus = "PUBLISHED"
	StatusRejected  PostStatus = "REJECTED"
)

// AuditAction defines audit log action types
type AuditAction string

const (
	ActionCreate  AuditAction = "CREATE"
	ActionEdit    AuditAction = "EDIT"
	ActionApprove AuditAction = "APPROVE"
	ActionReject  AuditAction = "REJECT"
	ActionPublish AuditAction = "PUBLISH"
)

// User represents a user account (internal team or public contributor)
type User struct {
	ID         uint           `gorm:"primarykey" json:"id"`
	CreatedAt  time.Time      `json:"created_at"`
	UpdatedAt  time.Time      `json:"updated_at"`
	DeletedAt  gorm.DeletedAt `gorm:"index" json:"-"`
	Email      string         `gorm:"uniqueIndex;not null" json:"email"`
	Password   string         `gorm:"not null" json:"-"`
	Name       string         `gorm:"not null" json:"name"`
	Role       UserRole       `gorm:"type:varchar(20);not null;default:'CONTRIBUTOR'" json:"role"`
	IsVerified bool           `gorm:"default:false" json:"is_verified"`
	Avatar     string         `json:"avatar,omitempty"`
	Bio        string         `gorm:"type:text" json:"bio,omitempty"`

	// Relationships
	Posts      []Post      `gorm:"foreignKey:AuthorID" json:"posts,omitempty"`
	AuditLogs  []AuditLog  `gorm:"foreignKey:UserID" json:"-"`
	RefreshToken string    `json:"-"`
}

// Post represents a news article
type Post struct {
	ID              uint           `gorm:"primarykey" json:"id"`
	CreatedAt       time.Time      `json:"created_at"`
	UpdatedAt       time.Time      `json:"updated_at"`
	DeletedAt       gorm.DeletedAt `gorm:"index" json:"-"`
	Title           string         `gorm:"not null" json:"title"`
	Slug            string         `gorm:"uniqueIndex;not null" json:"slug"`
	Content         string         `gorm:"type:jsonb;not null" json:"content"` // Stored as JSON for rich content
	Excerpt         string         `gorm:"type:text" json:"excerpt"`
	FeaturedImage   string         `json:"featured_image,omitempty"`
	Status          PostStatus     `gorm:"type:varchar(20);not null;default:'DRAFT'" json:"status"`
	AuthorID        uint           `gorm:"not null" json:"author_id"`
	PublishedAt     *time.Time     `json:"published_at,omitempty"`
	
	// SEO Fields
	SEOTitle        string         `json:"seo_title,omitempty"`
	MetaDescription string         `gorm:"type:text" json:"meta_description,omitempty"`
	OGImage         string         `json:"og_image,omitempty"`

	// Relationships
	Author     User       `gorm:"foreignKey:AuthorID" json:"author"`
	Categories []Category `gorm:"many2many:post_categories;" json:"categories,omitempty"`
	Tags       []Tag      `gorm:"many2many:post_tags;" json:"tags,omitempty"`
	AuditLogs  []AuditLog `gorm:"foreignKey:PostID" json:"-"`
	Analytics  *Analytics `gorm:"foreignKey:PostID" json:"analytics,omitempty"`
}

// Category represents a content category
type Category struct {
	ID          uint           `gorm:"primarykey" json:"id"`
	CreatedAt   time.Time      `json:"created_at"`
	UpdatedAt   time.Time      `json:"updated_at"`
	DeletedAt   gorm.DeletedAt `gorm:"index" json:"-"`
	Name        string         `gorm:"uniqueIndex;not null" json:"name"`
	Slug        string         `gorm:"uniqueIndex;not null" json:"slug"`
	Description string         `gorm:"type:text" json:"description,omitempty"`
	Color       string         `json:"color,omitempty"` // Hex color for UI

	// Relationships
	Posts []Post `gorm:"many2many:post_categories;" json:"posts,omitempty"`
}

// Tag represents a content tag for SEO
type Tag struct {
	ID        uint           `gorm:"primarykey" json:"id"`
	CreatedAt time.Time      `json:"created_at"`
	UpdatedAt time.Time      `json:"updated_at"`
	DeletedAt gorm.DeletedAt `gorm:"index" json:"-"`
	Name      string         `gorm:"uniqueIndex;not null" json:"name"`
	Slug      string         `gorm:"uniqueIndex;not null" json:"slug"`

	// Relationships
	Posts []Post `gorm:"many2many:post_tags;" json:"posts,omitempty"`
}

// AuditLog tracks editorial actions for accountability
type AuditLog struct {
	ID        uint        `gorm:"primarykey" json:"id"`
	CreatedAt time.Time   `json:"created_at"`
	PostID    uint        `gorm:"index;not null" json:"post_id"`
	UserID    uint        `gorm:"index;not null" json:"user_id"`
	Action    AuditAction `gorm:"type:varchar(20);not null" json:"action"`
	Comment   string      `gorm:"type:text" json:"comment,omitempty"`
	Metadata  string      `gorm:"type:jsonb" json:"metadata,omitempty"` // Additional context

	// Relationships
	Post Post `gorm:"foreignKey:PostID" json:"post"`
	User User `gorm:"foreignKey:UserID" json:"user"`
}

// Analytics stores performance metrics for posts
type Analytics struct {
	ID             uint      `gorm:"primarykey" json:"id"`
	CreatedAt      time.Time `json:"created_at"`
	UpdatedAt      time.Time `json:"updated_at"`
	PostID         uint      `gorm:"uniqueIndex;not null" json:"post_id"`
	ViewCount      int64     `gorm:"default:0" json:"view_count"`
	UniqueVisitors int64     `gorm:"default:0" json:"unique_visitors"`
	LastViewedAt   *time.Time `json:"last_viewed_at,omitempty"`

	// Relationships
	Post Post `gorm:"foreignKey:PostID" json:"post"`
}

// TableName overrides for clarity
func (User) TableName() string {
	return "users"
}

func (Post) TableName() string {
	return "posts"
}

func (Category) TableName() string {
	return "categories"
}

func (Tag) TableName() string {
	return "tags"
}

func (AuditLog) TableName() string {
	return "audit_logs"
}

func (Analytics) TableName() string {
	return "analytics"
}
