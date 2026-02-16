package repository

import (
	"github.com/AdityaWisnuu/NewsPortal/backend/internal/models"
	"gorm.io/gorm"
)

// PostRepository handles database operations for posts
type PostRepository struct {
	db *gorm.DB
}

// NewPostRepository creates a new post repository
func NewPostRepository(db *gorm.DB) *PostRepository {
	return &PostRepository{db: db}
}

// Create creates a new post
func (r *PostRepository) Create(post *models.Post) error {
	return r.db.Create(post).Error
}

// FindByID finds a post by ID with all relationships
func (r *PostRepository) FindByID(id uint) (*models.Post, error) {
	var post models.Post
	err := r.db.Preload("Author").
		Preload("Categories").
		Preload("Tags").
		Preload("Analytics").
		First(&post, id).Error
	if err != nil {
		return nil, err
	}
	return &post, nil
}

// FindBySlug finds a post by slug
func (r *PostRepository) FindBySlug(slug string) (*models.Post, error) {
	var post models.Post
	err := r.db.Preload("Author").
		Preload("Categories").
		Preload("Tags").
		Preload("Analytics").
		Where("slug = ?", slug).
		First(&post).Error
	if err != nil {
		return nil, err
	}
	return &post, nil
}

// Update updates a post
func (r *PostRepository) Update(post *models.Post) error {
	return r.db.Save(post).Error
}

// Delete soft deletes a post
func (r *PostRepository) Delete(id uint) error {
	return r.db.Delete(&models.Post{}, id).Error
}

// ListPublished retrieves published posts with pagination and filtering
func (r *PostRepository) ListPublished(offset, limit int, categorySlug, tagSlug string) ([]models.Post, int64, error) {
	var posts []models.Post
	var total int64

	query := r.db.Model(&models.Post{}).
		Preload("Author").
		Preload("Categories").
		Preload("Tags").
		Preload("Analytics").
		Where("status = ?", models.StatusPublished)

	// Filter by category
	if categorySlug != "" {
		query = query.Joins("JOIN post_categories ON post_categories.post_id = posts.id").
			Joins("JOIN categories ON categories.id = post_categories.category_id").
			Where("categories.slug = ?", categorySlug)
	}

	// Filter by tag
	if tagSlug != "" {
		query = query.Joins("JOIN post_tags ON post_tags.post_id = posts.id").
			Joins("JOIN tags ON tags.id = post_tags.tag_id").
			Where("tags.slug = ?", tagSlug)
	}

	// Get total count
	if err := query.Count(&total).Error; err != nil {
		return nil, 0, err
	}

	// Get paginated results ordered by published date
	err := query.Order("published_at DESC").
		Offset(offset).
		Limit(limit).
		Find(&posts).Error

	return posts, total, err
}

// ListByAuthor retrieves posts by author
func (r *PostRepository) ListByAuthor(authorID uint, offset, limit int) ([]models.Post, int64, error) {
	var posts []models.Post
	var total int64

	query := r.db.Model(&models.Post{}).
		Preload("Categories").
		Preload("Tags").
		Preload("Analytics").
		Where("author_id = ?", authorID)

	// Get total count
	if err := query.Count(&total).Error; err != nil {
		return nil, 0, err
	}

	// Get paginated results
	err := query.Order("created_at DESC").
		Offset(offset).
		Limit(limit).
		Find(&posts).Error

	return posts, total, err
}

// ListByStatus retrieves posts by status
func (r *PostRepository) ListByStatus(status models.PostStatus, offset, limit int) ([]models.Post, int64, error) {
	var posts []models.Post
	var total int64

	query := r.db.Model(&models.Post{}).
		Preload("Author").
		Preload("Categories").
		Preload("Tags").
		Where("status = ?", status)

	// Get total count
	if err := query.Count(&total).Error; err != nil {
		return nil, 0, err
	}

	// Get paginated results
	err := query.Order("created_at DESC").
		Offset(offset).
		Limit(limit).
		Find(&posts).Error

	return posts, total, err
}

// UpdateStatus updates the status of a post
func (r *PostRepository) UpdateStatus(id uint, status models.PostStatus) error {
	return r.db.Model(&models.Post{}).
		Where("id = ?", id).
		Update("status", status).Error
}

// FindByIDs retrieves posts by multiple IDs (for trending posts)
func (r *PostRepository) FindByIDs(ids []uint) ([]models.Post, error) {
	var posts []models.Post
	err := r.db.Preload("Author").
		Preload("Categories").
		Preload("Tags").
		Preload("Analytics").
		Where("id IN ? AND status = ?", ids, models.StatusPublished).
		Find(&posts).Error
	return posts, err
}

// Search searches posts by title or content
func (r *PostRepository) Search(query string, offset, limit int) ([]models.Post, int64, error) {
	var posts []models.Post
	var total int64

	searchQuery := r.db.Model(&models.Post{}).
		Preload("Author").
		Preload("Categories").
		Preload("Tags").
		Where("status = ? AND (title ILIKE ? OR excerpt ILIKE ?)", 
			models.StatusPublished, "%"+query+"%", "%"+query+"%")

	// Get total count
	if err := searchQuery.Count(&total).Error; err != nil {
		return nil, 0, err
	}

	// Get paginated results
	err := searchQuery.Order("published_at DESC").
		Offset(offset).
		Limit(limit).
		Find(&posts).Error

	return posts, total, err
}
