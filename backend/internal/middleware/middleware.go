package middleware

import (
	"time"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/gofiber/fiber/v2/middleware/logger"
	"github.com/gofiber/fiber/v2/middleware/recover"
	"github.com/gofiber/fiber/v2/middleware/requestid"
)

// SetupMiddleware configures all global middleware
func SetupMiddleware(app *fiber.App, allowedOrigins string) {
	// Request ID for tracing
	app.Use(requestid.New())

	// Logger middleware
	app.Use(logger.New(logger.Config{
		Format:     "${time} | ${status} | ${latency} | ${ip} | ${method} | ${path} | ${error}\n",
		TimeFormat: "2006-01-02 15:04:05",
		TimeZone:   "Local",
	}))

	// Recover from panics
	app.Use(recover.New(recover.Config{
		EnableStackTrace: true,
	}))

	// CORS configuration
	app.Use(cors.New(cors.Config{
		AllowOrigins:     allowedOrigins,
		AllowMethods:     "GET,POST,PUT,PATCH,DELETE,OPTIONS",
		AllowHeaders:     "Origin, Content-Type, Accept, Authorization",
		AllowCredentials: true,
		MaxAge:           86400, // 24 hours
	}))

	// Security headers
	app.Use(func(c *fiber.Ctx) error {
		c.Set("X-Content-Type-Options", "nosniff")
		c.Set("X-Frame-Options", "DENY")
		c.Set("X-XSS-Protection", "1; mode=block")
		c.Set("Referrer-Policy", "strict-origin-when-cross-origin")
		return c.Next()
	})
}

// RateLimiter creates a simple rate limiting middleware
func RateLimiter(max int, window time.Duration) fiber.Handler {
	// In production, use Redis-based rate limiting
	// This is a simple in-memory implementation
	type client struct {
		count      int
		lastReset  time.Time
	}

	clients := make(map[string]*client)

	return func(c *fiber.Ctx) error {
		ip := c.IP()
		now := time.Now()

		if cl, exists := clients[ip]; exists {
			if now.Sub(cl.lastReset) > window {
				cl.count = 1
				cl.lastReset = now
			} else {
				cl.count++
				if cl.count > max {
					return c.Status(fiber.StatusTooManyRequests).JSON(fiber.Map{
						"error": "Rate limit exceeded. Please try again later.",
					})
				}
			}
		} else {
			clients[ip] = &client{
				count:     1,
				lastReset: now,
			}
		}

		return c.Next()
	}
}
