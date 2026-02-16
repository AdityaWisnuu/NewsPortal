package repository

import (
	"github.com/AdityaWisnuu/NewsPortal/backend/internal/models"
	"gorm.io/gorm"
)

// AnalyticsRepository handles database operations for analytics
type AnalyticsRepository struct {
	db *gorm.DB
}

// NewAnalyticsRepository creates a new analytics repository
func NewAnalyticsRepository(db *gorm.DB) *AnalyticsRepository {
	return &AnalyticsRepository{db: db}
}

// FindByPostID finds analytics by post ID
func (r *AnalyticsRepository) FindByPostID(postID uint) (*models.Analytics, error) {
	var analytics models.Analytics
	err := r.db.Where("post_id = ?", postID).First(&analytics).Error
	if err == gorm.ErrRecordNotFound {
		// Create new analytics record if it doesn't exist
		analytics = models.Analytics{PostID: postID}
		if err := r.db.Create(&analytics).Error; err != nil {
			return nil, err
		}
		return &analytics, nil
	}
	return &analytics, err
}

// UpdateViewCount updates the view count for a post
func (r *AnalyticsRepository) UpdateViewCount(postID uint, viewCount int64) error {
	return r.db.Model(&models.Analytics{}).
		Where("post_id = ?", postID).
		Updates(map[string]interface{}{
			"view_count": viewCount,
		}).Error
}

// IncrementViewCount increments the view count for a post
func (r *AnalyticsRepository) IncrementViewCount(postID uint) error {
	return r.db.Model(&models.Analytics{}).
		Where("post_id = ?", postID).
		Update("view_count", gorm.Expr("view_count + ?", 1)).Error
}

// BatchUpdateViewCounts updates view counts for multiple posts
func (r *AnalyticsRepository) BatchUpdateViewCounts(viewCounts map[uint]int64) error {
	return r.db.Transaction(func(tx *gorm.DB) error {
		for postID, count := range viewCounts {
			// Find or create analytics record
			var analytics models.Analytics
			err := tx.Where("post_id = ?", postID).First(&analytics).Error
			if err == gorm.ErrRecordNotFound {
				analytics = models.Analytics{PostID: postID, ViewCount: count}
				if err := tx.Create(&analytics).Error; err != nil {
					return err
				}
			} else if err != nil {
				return err
			} else {
				// Update existing record
				if err := tx.Model(&analytics).Update("view_count", count).Error; err != nil {
					return err
				}
			}
		}
		return nil
	})
}

// AuditLogRepository handles database operations for audit logs
type AuditLogRepository struct {
	db *gorm.DB
}

// NewAuditLogRepository creates a new audit log repository
func NewAuditLogRepository(db *gorm.DB) *AuditLogRepository {
	return &AuditLogRepository{db: db}
}

// Create creates a new audit log entry
func (r *AuditLogRepository) Create(log *models.AuditLog) error {
	return r.db.Create(log).Error
}

// FindByPostID retrieves audit logs for a specific post
func (r *AuditLogRepository) FindByPostID(postID uint) ([]models.AuditLog, error) {
	var logs []models.AuditLog
	err := r.db.Preload("User").
		Where("post_id = ?", postID).
		Order("created_at DESC").
		Find(&logs).Error
	return logs, err
}

// FindByUserID retrieves audit logs for a specific user
func (r *AuditLogRepository) FindByUserID(userID uint, offset, limit int) ([]models.AuditLog, int64, error) {
	var logs []models.AuditLog
	var total int64

	query := r.db.Model(&models.AuditLog{}).
		Preload("Post").
		Where("user_id = ?", userID)

	if err := query.Count(&total).Error; err != nil {
		return nil, 0, err
	}

	err := query.Order("created_at DESC").
		Offset(offset).
		Limit(limit).
		Find(&logs).Error

	return logs, total, err
}
