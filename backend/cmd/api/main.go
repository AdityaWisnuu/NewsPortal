package main

import (
	"fmt"
	"log"
	"os"
	"os/signal"
	"syscall"

	"github.com/AdityaWisnuu/NewsPortal/backend/internal/config"
	"github.com/AdityaWisnuu/NewsPortal/backend/internal/handler"
	"github.com/AdityaWisnuu/NewsPortal/backend/internal/middleware"
	"github.com/AdityaWisnuu/NewsPortal/backend/internal/models"
	"github.com/AdityaWisnuu/NewsPortal/backend/internal/repository"
	"github.com/AdityaWisnuu/NewsPortal/backend/internal/service"
	"github.com/AdityaWisnuu/NewsPortal/backend/internal/worker"
	"github.com/AdityaWisnuu/NewsPortal/backend/pkg/cache"
	"github.com/gofiber/fiber/v2"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
	"gorm.io/gorm/logger"
)

func main() {
	// Load configuration
	cfg, err := config.LoadConfig()
	if err != nil {
		log.Fatalf("Failed to load config: %v", err)
	}

	// Initialize database
	db, err := initDatabase(cfg)
	if err != nil {
		log.Fatalf("Failed to initialize database: %v", err)
	}

	// Initialize Redis
	redisClient, err := cache.NewRedisClient(cfg.Redis.Addr(), cfg.Redis.Password, cfg.Redis.DB)
	if err != nil {
		log.Fatalf("Failed to initialize Redis: %v", err)
	}
	defer redisClient.Close()

	// Initialize repositories
	userRepo := repository.NewUserRepository(db)
	postRepo := repository.NewPostRepository(db)
	categoryRepo := repository.NewCategoryRepository(db)
	tagRepo := repository.NewTagRepository(db)
	analyticsRepo := repository.NewAnalyticsRepository(db)
	auditRepo := repository.NewAuditLogRepository(db)

	// Initialize services
	authService := service.NewAuthService(userRepo, cfg)
	postService := service.NewPostService(postRepo, categoryRepo, tagRepo, auditRepo, cfg)

	// Initialize handlers
	authHandler := handler.NewAuthHandler(authService)
	postHandler := handler.NewPostHandler(postService, redisClient)

	// Initialize Fiber app
	app := fiber.New(fiber.Config{
		AppName:      "News-Noir Portal API",
		ServerHeader: "News-Noir",
		ErrorHandler: customErrorHandler,
	})

	// Setup global middleware
	middleware.SetupMiddleware(app, cfg.CORS.AllowedOrigins)

	// Health check
	app.Get("/health", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"status": "ok",
			"service": "news-noir-api",
		})
	})

	// API routes
	api := app.Group("/api/v1")

	// JWT middleware
	jwtMiddleware := middleware.JWTMiddleware(cfg)
	editorMiddleware := middleware.RequireEditor()

	// Setup routes
	handler.SetupAuthRoutes(api, authHandler, jwtMiddleware)
	handler.SetupPostRoutes(api, postHandler, jwtMiddleware, editorMiddleware)

	// Start analytics worker
	analyticsWorker := worker.NewAnalyticsWorker(redisClient, analyticsRepo, cfg.Worker.AnalyticsBatchInterval)
	analyticsWorker.Start()

	// Graceful shutdown
	go func() {
		sigChan := make(chan os.Signal, 1)
		signal.Notify(sigChan, os.Interrupt, syscall.SIGTERM)
		<-sigChan

		log.Println("Shutting down server...")
		analyticsWorker.Stop()
		app.Shutdown()
	}()

	// Start server
	addr := fmt.Sprintf("%s:%s", cfg.Server.Host, cfg.Server.Port)
	log.Printf("🚀 News-Noir Portal API starting on %s", addr)
	log.Printf("📝 Environment: %s", cfg.Server.Environment)

	if err := app.Listen(addr); err != nil {
		log.Fatalf("Failed to start server: %v", err)
	}
}

// initDatabase initializes the database connection and runs migrations
func initDatabase(cfg *config.Config) (*gorm.DB, error) {
	db, err := gorm.Open(postgres.Open(cfg.Database.DSN()), &gorm.Config{
		Logger: logger.Default.LogMode(logger.Info),
	})
	if err != nil {
		return nil, fmt.Errorf("failed to connect to database: %w", err)
	}

	// Auto-migrate models
	if err := db.AutoMigrate(
		&models.User{},
		&models.Post{},
		&models.Category{},
		&models.Tag{},
		&models.AuditLog{},
		&models.Analytics{},
	); err != nil {
		return nil, fmt.Errorf("failed to migrate database: %w", err)
	}

	log.Println("✅ Database connected and migrations completed")
	return db, nil
}

// customErrorHandler handles errors globally
func customErrorHandler(c *fiber.Ctx, err error) error {
	code := fiber.StatusInternalServerError

	if e, ok := err.(*fiber.Error); ok {
		code = e.Code
	}

	return c.Status(code).JSON(fiber.Map{
		"error": err.Error(),
	})
}
