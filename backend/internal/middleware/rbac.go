package middleware

import (
	"github.com/gofiber/fiber/v2"
)

// Role-based access control roles
const (
	RoleAdmin       = "ADMIN"
	RoleEditor      = "EDITOR"
	RoleAuthor      = "AUTHOR"
	RoleContributor = "CONTRIBUTOR"
)

// RequireRole middleware ensures user has one of the required roles
func RequireRole(allowedRoles ...string) fiber.Handler {
	return func(c *fiber.Ctx) error {
		userRole, ok := c.Locals("userRole").(string)
		if !ok {
			return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{
				"error": "Authentication required",
			})
		}

		// Check if user has one of the allowed roles
		for _, role := range allowedRoles {
			if userRole == role {
				return c.Next()
			}
		}

		return c.Status(fiber.StatusForbidden).JSON(fiber.Map{
			"error":   "Insufficient permissions",
			"message": "You don't have permission to perform this action",
		})
	}
}

// RequireAdmin restricts access to admins only
func RequireAdmin() fiber.Handler {
	return RequireRole(RoleAdmin)
}

// RequireEditor restricts access to editors and admins
func RequireEditor() fiber.Handler {
	return RequireRole(RoleAdmin, RoleEditor)
}

// RequireAuthor restricts access to authors, editors, and admins
func RequireAuthor() fiber.Handler {
	return RequireRole(RoleAdmin, RoleEditor, RoleAuthor)
}

// RequireAuthenticated ensures user is authenticated (any role)
func RequireAuthenticated() fiber.Handler {
	return func(c *fiber.Ctx) error {
		userID, ok := c.Locals("userID").(uint)
		if !ok || userID == 0 {
			return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{
				"error": "Authentication required",
			})
		}
		return c.Next()
	}
}

// CanPublishPost checks if user can publish posts
// Only EDITOR and ADMIN can publish posts
func CanPublishPost(c *fiber.Ctx) bool {
	role, ok := c.Locals("userRole").(string)
	if !ok {
		return false
	}
	return role == RoleAdmin || role == RoleEditor
}

// CanEditPost checks if user can edit a specific post
func CanEditPost(c *fiber.Ctx, authorID uint) bool {
	userID, ok := c.Locals("userID").(uint)
	if !ok {
		return false
	}

	role, ok := c.Locals("userRole").(string)
	if !ok {
		return false
	}

	// Admin and Editor can edit any post
	if role == RoleAdmin || role == RoleEditor {
		return true
	}

	// Author/Contributor can only edit their own posts
	return userID == authorID
}

// CanDeletePost checks if user can delete a specific post
func CanDeletePost(c *fiber.Ctx, authorID uint) bool {
	userID, ok := c.Locals("userID").(uint)
	if !ok {
		return false
	}

	role, ok := c.Locals("userRole").(string)
	if !ok {
		return false
	}

	// Only Admin and Editor can delete posts
	if role == RoleAdmin || role == RoleEditor {
		return true
	}

	// Authors can delete their own unpublished posts
	if role == RoleAuthor && userID == authorID {
		return true
	}

	return false
}
