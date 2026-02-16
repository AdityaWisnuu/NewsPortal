package worker

import (
	"context"
	"fmt"
	"time"

	"github.com/AdityaWisnuu/NewsPortal/backend/internal/repository"
	"github.com/AdityaWisnuu/NewsPortal/backend/pkg/cache"
)

// AnalyticsWorker handles batch updates from Redis to PostgreSQL
type AnalyticsWorker struct {
	redis         *cache.RedisClient
	analyticsRepo *repository.AnalyticsRepository
	interval      time.Duration
	stopChan      chan struct{}
}

// NewAnalyticsWorker creates a new analytics worker
func NewAnalyticsWorker(
	redis *cache.RedisClient,
	analyticsRepo *repository.AnalyticsRepository,
	interval time.Duration,
) *AnalyticsWorker {
	return &AnalyticsWorker{
		redis:         redis,
		analyticsRepo: analyticsRepo,
		interval:      interval,
		stopChan:      make(chan struct{}),
	}
}

// Start begins the worker
func (w *AnalyticsWorker) Start() {
	ticker := time.NewTicker(w.interval)
	fmt.Printf("Analytics worker started (interval: %v)\n", w.interval)

	go func() {
		for {
			select {
			case <-ticker.C:
				w.syncAnalytics()
			case <-w.stopChan:
				ticker.Stop()
				fmt.Println("Analytics worker stopped")
				return
			}
		}
	}()
}

// Stop stops the worker
func (w *AnalyticsWorker) Stop() {
	close(w.stopChan)
}

// syncAnalytics performs the batch update from Redis to PostgreSQL
func (w *AnalyticsWorker) syncAnalytics() {
	ctx := context.Background()

	// Get all view counts from Redis
	viewCounts, err := w.redis.GetAllViewCounts(ctx)
	if err != nil {
		fmt.Printf("Error getting view counts from Redis: %v\n", err)
		return
	}

	if len(viewCounts) == 0 {
		return
	}

	fmt.Printf("Syncing %d post analytics to database...\n", len(viewCounts))

	// Batch update to PostgreSQL
	if err := w.analyticsRepo.BatchUpdateViewCounts(viewCounts); err != nil {
		fmt.Printf("Error updating analytics in database: %v\n", err)
		return
	}

	// Clear Redis counters after successful sync
	for postID := range viewCounts {
		if err := w.redis.DeleteViewCount(ctx, postID); err != nil {
			fmt.Printf("Error clearing view count for post %d: %v\n", postID, err)
		}
	}

	fmt.Printf("Successfully synced %d post analytics\n", len(viewCounts))
}
