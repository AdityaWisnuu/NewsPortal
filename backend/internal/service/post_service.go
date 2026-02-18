package service

import (
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"time"

	"github.com/AdityaWisnuu/NewsPortal/backend/internal/config"
	"github.com/AdityaWisnuu/NewsPortal/backend/internal/models"
	"github.com/AdityaWisnuu/NewsPortal/backend/internal/repository"
	"github.com/AdityaWisnuu/NewsPortal/backend/pkg/utils"
	"github.com/microcosm-cc/bluemonday"
	"gorm.io/gorm"
)

// PostService handles post business logic
type PostService struct {
	postRepo     *repository.PostRepository
	categoryRepo *repository.CategoryRepository
	tagRepo      *repository.TagRepository
	auditRepo    *repository.AuditLogRepository
	sanitizer    *bluemonday.Policy
	cfg          *config.Config
}

// NewPostService creates a new post service
func NewPostService(
	postRepo *repository.PostRepository,
	categoryRepo *repository.CategoryRepository,
	tagRepo *repository.TagRepository,
	auditRepo *repository.AuditLogRepository,
	cfg *config.Config,
) *PostService {
	// Create strict sanitization policy
	sanitizer := bluemonday.StrictPolicy()

	return &PostService{
		postRepo:     postRepo,
		categoryRepo: categoryRepo,
		tagRepo:      tagRepo,
		auditRepo:    auditRepo,
		sanitizer:    sanitizer,
		cfg:          cfg,
	}
}

// CreatePostRequest represents post creation data
type CreatePostRequest struct {
	Title           string   `json:"title"`
	Content         string   `json:"content"`
	Excerpt         string   `json:"excerpt"`
	FeaturedImage   string   `json:"featured_image"`
	CategoryIDs     []uint   `json:"category_ids"`
	TagNames        []string `json:"tag_names"`
	SEOTitle        string   `json:"seo_title"`
	MetaDescription string   `json:"meta_description"`
	OGImage         string   `json:"og_image"`
	Status          string   `json:"status"` // DRAFT or PENDING
}

// UpdatePostRequest represents post update data
type UpdatePostRequest struct {
	Title           *string  `json:"title"`
	Content         *string  `json:"content"`
	Excerpt         *string  `json:"excerpt"`
	FeaturedImage   *string  `json:"featured_image"`
	CategoryIDs     *[]uint  `json:"category_ids"`
	TagNames        *[]string `json:"tag_names"`
	SEOTitle        *string  `json:"seo_title"`
	MetaDescription *string  `json:"meta_description"`
	OGImage         *string  `json:"og_image"`
}

// CreatePost creates a new post
func (s *PostService) CreatePost(req *CreatePostRequest, authorID uint, authorRole models.UserRole) (*models.Post, error) {
	// Validate input
	if req.Title == "" {
		return nil, errors.New("title is required")
	}
	if req.Content == "" {
		return nil, errors.New("content is required")
	}

	// Sanitize content
	sanitizedContent := s.sanitizer.Sanitize(req.Content)

	// Generate slug
	slug := utils.GenerateSlug(req.Title)

	// Determine status
	status := models.StatusDraft
	if req.Status == string(models.StatusPending) {
		status = models.StatusPending
	}

	// Only EDITOR and ADMIN can directly publish
	if req.Status == string(models.StatusPublished) && 
	   (authorRole == models.RoleAdmin || authorRole == models.RoleEditor) {
		status = models.StatusPublished
	}

	// Create post
	post := &models.Post{
		Title:           req.Title,
		Slug:            slug,
		Content:         sanitizedContent,
		Excerpt:         req.Excerpt,
		FeaturedImage:   req.FeaturedImage,
		Status:          status,
		AuthorID:        authorID,
		SEOTitle:        req.SEOTitle,
		MetaDescription: req.MetaDescription,
		OGImage:         req.OGImage,
	}

	if status == models.StatusPublished {
		now := time.Now()
		post.PublishedAt = &now
	}

	// Handle categories
	if len(req.CategoryIDs) > 0 {
		for _, catID := range req.CategoryIDs {
			cat, err := s.categoryRepo.FindByID(catID)
			if err == nil {
				post.Categories = append(post.Categories, *cat)
			}
		}
	}

	// Handle tags
	if len(req.TagNames) > 0 {
		for _, tagName := range req.TagNames {
			tagSlug := utils.GenerateSlug(tagName)
			tag, err := s.tagRepo.FindOrCreate(tagName, tagSlug)
			if err == nil {
				post.Tags = append(post.Tags, *tag)
			}
		}
	}

	// Save post
	if err := s.postRepo.Create(post); err != nil {
		return nil, fmt.Errorf("failed to create post: %w", err)
	}

	// Create audit log
	auditLog := &models.AuditLog{
		PostID: post.ID,
		UserID: authorID,
		Action: models.ActionCreate,
		Comment: fmt.Sprintf("Post created with status: %s", status),
	}
	_ = s.auditRepo.Create(auditLog)

	return post, nil
}

// UpdatePost updates an existing post
func (s *PostService) UpdatePost(postID uint, req *UpdatePostRequest, userID uint) (*models.Post, error) {
	post, err := s.postRepo.FindByID(postID)
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, errors.New("post not found")
		}
		return nil, err
	}

	// Update fields if provided
	if req.Title != nil {
		post.Title = *req.Title
		post.Slug = utils.GenerateSlug(*req.Title)
	}
	if req.Content != nil {
		post.Content = s.sanitizer.Sanitize(*req.Content)
	}
	if req.Excerpt != nil {
		post.Excerpt = *req.Excerpt
	}
	if req.FeaturedImage != nil {
		post.FeaturedImage = *req.FeaturedImage
	}
	if req.SEOTitle != nil {
		post.SEOTitle = *req.SEOTitle
	}
	if req.MetaDescription != nil {
		post.MetaDescription = *req.MetaDescription
	}
	if req.OGImage != nil {
		post.OGImage = *req.OGImage
	}

	// Update categories
	if req.CategoryIDs != nil {
		post.Categories = nil
		for _, catID := range *req.CategoryIDs {
			cat, err := s.categoryRepo.FindByID(catID)
			if err == nil {
				post.Categories = append(post.Categories, *cat)
			}
		}
	}

	// Update tags
	if req.TagNames != nil {
		post.Tags = nil
		for _, tagName := range *req.TagNames {
			tagSlug := utils.GenerateSlug(tagName)
			tag, err := s.tagRepo.FindOrCreate(tagName, tagSlug)
			if err == nil {
				post.Tags = append(post.Tags, *tag)
			}
		}
	}

	// Save changes
	if err := s.postRepo.Update(post); err != nil {
		return nil, fmt.Errorf("failed to update post: %w", err)
	}

	// Create audit log
	auditLog := &models.AuditLog{
		PostID: post.ID,
		UserID: userID,
		Action: models.ActionEdit,
		Comment: "Post updated",
	}
	_ = s.auditRepo.Create(auditLog)

	return post, nil
}

// UpdatePostStatus updates the status of a post (Editorial workflow)
func (s *PostService) UpdatePostStatus(postID uint, newStatus models.PostStatus, userID uint) (*models.Post, error) {
	post, err := s.postRepo.FindByID(postID)
	if err != nil {
		return nil, err
	}

	oldStatus := post.Status
	post.Status = newStatus

	// Set published_at when publishing
	if newStatus == models.StatusPublished && post.PublishedAt == nil {
		now := time.Now()
		post.PublishedAt = &now
	}

	if err := s.postRepo.Update(post); err != nil {
		return nil, fmt.Errorf("failed to update post status: %w", err)
	}

	// Create audit log
	var action models.AuditAction
	switch newStatus {
	case models.StatusPublished:
		action = models.ActionPublish
	case models.StatusRejected:
		action = models.ActionReject
	default:
		action = models.ActionEdit
	}

	auditLog := &models.AuditLog{
		PostID: post.ID,
		UserID: userID,
		Action: action,
		Comment: fmt.Sprintf("Status changed from %s to %s", oldStatus, newStatus),
	}
	_ = s.auditRepo.Create(auditLog)

	// Trigger ISR revalidation if published
	if newStatus == models.StatusPublished {
		go s.triggerISRRevalidation(post.Slug)
	}

	return post, nil
}

// triggerISRRevalidation sends a webhook to Next.js to revalidate the page
func (s *PostService) triggerISRRevalidation(slug string) {
	url := fmt.Sprintf("%s/api/revalidate", s.cfg.Frontend.URL)
	
	payload := map[string]string{
		"secret": s.cfg.Frontend.RevalidateSecret,
		"path":   fmt.Sprintf("/posts/%s", slug),
	}

	jsonData, err := json.Marshal(payload)
	if err != nil {
		return
	}

	client := &http.Client{Timeout: 10 * time.Second}
	resp, err := client.Post(url, "application/json", bytes.NewBuffer(jsonData))
	if err != nil {
		// Log error but don't fail the request
		fmt.Printf("Failed to trigger ISR revalidation: %v\n", err)
		return
	}
	defer resp.Body.Close()
}

// DeletePost soft deletes a post
func (s *PostService) DeletePost(postID uint) error {
	return s.postRepo.Delete(postID)
}

// GetPost retrieves a single post
func (s *PostService) GetPost(slug string) (*models.Post, error) {
	return s.postRepo.FindBySlug(slug)
}

// ListPublishedPosts retrieves published posts with pagination
func (s *PostService) ListPublishedPosts(page, limit int, categorySlug, tagSlug string) ([]models.Post, int64, error) {
	offset := (page - 1) * limit
	return s.postRepo.ListPublished(offset, limit, categorySlug, tagSlug)
}

// ListPostsByAuthor retrieves posts by author
func (s *PostService) ListPostsByAuthor(authorID uint, page, limit int) ([]models.Post, int64, error) {
	offset := (page - 1) * limit
	return s.postRepo.ListByAuthor(authorID, offset, limit)
}

// ListPostsByStatus retrieves posts by status
func (s *PostService) ListPostsByStatus(status models.PostStatus, page, limit int) ([]models.Post, int64, error) {
	offset := (page - 1) * limit
	return s.postRepo.ListByStatus(status, offset, limit)
}

// GetPostsByIDs retrieves posts by multiple IDs (for trending posts)
func (s *PostService) GetPostsByIDs(ids []uint) ([]models.Post, error) {
	return s.postRepo.FindByIDs(ids)
}
