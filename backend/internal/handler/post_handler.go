package handler

import (
	"context"
	"strconv"

	"github.com/AdityaWisnuu/NewsPortal/backend/internal/middleware"
	"github.com/AdityaWisnuu/NewsPortal/backend/internal/models"
	"github.com/AdityaWisnuu/NewsPortal/backend/internal/service"
	"github.com/AdityaWisnuu/NewsPortal/backend/pkg/cache"
	"github.com/gofiber/fiber/v2"
)

// PostHandler handles post endpoints
type PostHandler struct {
	postService *service.PostService
	redis       *cache.RedisClient
}

// NewPostHandler creates a new post handler
func NewPostHandler(postService *service.PostService, redis *cache.RedisClient) *PostHandler {
	return &PostHandler{
		postService: postService,
		redis:       redis,
	}
}

// CreatePost handles post creation
func (h *PostHandler) CreatePost(c *fiber.Ctx) error {
	userID, ok := middleware.GetUserID(c)
	if !ok {
		return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{
			"error": "Authentication required",
		})
	}

	userRole, _ := middleware.GetUserRole(c)

	var req service.CreatePostRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Invalid request body",
		})
	}

	post, err := h.postService.CreatePost(&req, userID, models.UserRole(userRole))
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": err.Error(),
		})
	}

	return c.Status(fiber.StatusCreated).JSON(post)
}

// UpdatePost handles post updates
func (h *PostHandler) UpdatePost(c *fiber.Ctx) error {
	userID, ok := middleware.GetUserID(c)
	if !ok {
		return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{
			"error": "Authentication required",
		})
	}

	postID, err := strconv.ParseUint(c.Params("id"), 10, 32)
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Invalid post ID",
		})
	}

	var req service.UpdatePostRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Invalid request body",
		})
	}

	// Check permissions
	post, err := h.postService.GetPost(c.Params("id"))
	if err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{
			"error": "Post not found",
		})
	}

	if !middleware.CanEditPost(c, post.AuthorID) {
		return c.Status(fiber.StatusForbidden).JSON(fiber.Map{
			"error": "You don't have permission to edit this post",
		})
	}

	updatedPost, err := h.postService.UpdatePost(uint(postID), &req, userID)
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": err.Error(),
		})
	}

	return c.JSON(updatedPost)
}

// UpdatePostStatus handles status updates (editorial workflow)
func (h *PostHandler) UpdatePostStatus(c *fiber.Ctx) error {
	userID, ok := middleware.GetUserID(c)
	if !ok {
		return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{
			"error": "Authentication required",
		})
	}

	// Only EDITOR and ADMIN can change status
	if !middleware.CanPublishPost(c) {
		return c.Status(fiber.StatusForbidden).JSON(fiber.Map{
			"error": "Only editors and admins can change post status",
		})
	}

	postID, err := strconv.ParseUint(c.Params("id"), 10, 32)
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Invalid post ID",
		})
	}

	var req struct {
		Status string `json:"status"`
	}
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Invalid request body",
		})
	}

	post, err := h.postService.UpdatePostStatus(uint(postID), models.PostStatus(req.Status), userID)
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": err.Error(),
		})
	}

	return c.JSON(post)
}

// GetPost handles retrieving a single post
func (h *PostHandler) GetPost(c *fiber.Ctx) error {
	slug := c.Params("slug")

	post, err := h.postService.GetPost(slug)
	if err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{
			"error": "Post not found",
		})
	}

	// Increment view count in Redis (async)
	if post.Status == models.StatusPublished {
		go h.redis.IncrementViewCount(context.Background(), post.ID)
	}

	return c.JSON(post)
}

// ListPosts handles listing published posts
func (h *PostHandler) ListPosts(c *fiber.Ctx) error {
	page, _ := strconv.Atoi(c.Query("page", "1"))
	limit, _ := strconv.Atoi(c.Query("limit", "10"))
	categorySlug := c.Query("category", "")
	tagSlug := c.Query("tag", "")

	if page < 1 {
		page = 1
	}
	if limit < 1 || limit > 100 {
		limit = 10
	}

	posts, total, err := h.postService.ListPublishedPosts(page, limit, categorySlug, tagSlug)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": "Failed to fetch posts",
		})
	}

	return c.JSON(fiber.Map{
		"posts": posts,
		"pagination": fiber.Map{
			"page":       page,
			"limit":      limit,
			"total":      total,
			"totalPages": (total + int64(limit) - 1) / int64(limit),
		},
	})
}

// GetTrending handles retrieving trending posts
func (h *PostHandler) GetTrending(c *fiber.Ctx) error {
	limit, _ := strconv.Atoi(c.Query("limit", "5"))
	if limit < 1 || limit > 20 {
		limit = 5
	}

	// Get trending post IDs from Redis
	postIDs, err := h.redis.GetTrendingPosts(c.Context(), limit)
	if err != nil || len(postIDs) == 0 {
		return c.JSON(fiber.Map{
			"posts": []interface{}{},
		})
	}

	// Fetch post details from database
	posts, err := h.postService.postRepo.FindByIDs(postIDs)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": "Failed to fetch trending posts",
		})
	}

	return c.JSON(fiber.Map{
		"posts": posts,
	})
}

// ListMyPosts handles listing current user's posts
func (h *PostHandler) ListMyPosts(c *fiber.Ctx) error {
	userID, ok := middleware.GetUserID(c)
	if !ok {
		return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{
			"error": "Authentication required",
		})
	}

	page, _ := strconv.Atoi(c.Query("page", "1"))
	limit, _ := strconv.Atoi(c.Query("limit", "10"))

	if page < 1 {
		page = 1
	}
	if limit < 1 || limit > 100 {
		limit = 10
	}

	posts, total, err := h.postService.ListPostsByAuthor(userID, page, limit)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": "Failed to fetch your posts",
		})
	}

	return c.JSON(fiber.Map{
		"posts": posts,
		"pagination": fiber.Map{
			"page":       page,
			"limit":      limit,
			"total":      total,
			"totalPages": (total + int64(limit) - 1) / int64(limit),
		},
	})
}

// SetupPostRoutes configures post routes
func SetupPostRoutes(api fiber.Router, handler *PostHandler, jwtMiddleware, editorMiddleware fiber.Handler) {
	posts := api.Group("/posts")

	// Public routes
	posts.Get("/", handler.ListPosts)
	posts.Get("/trending", handler.GetTrending)
	posts.Get("/:slug", handler.GetPost)

	// Protected routes
	posts.Post("/", jwtMiddleware, handler.CreatePost)
	posts.Patch("/:id", jwtMiddleware, handler.UpdatePost)
	posts.Get("/my/posts", jwtMiddleware, handler.ListMyPosts)

	// Editorial routes (EDITOR/ADMIN only)
	posts.Patch("/:id/status", jwtMiddleware, editorMiddleware, handler.UpdatePostStatus)
}
