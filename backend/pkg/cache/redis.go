package cache

import (
	"context"
	"encoding/json"
	"fmt"
	"time"

	"github.com/redis/go-redis/v9"
)

// RedisClient wraps Redis operations
type RedisClient struct {
	client *redis.Client
}

// NewRedisClient creates a new Redis client
func NewRedisClient(addr, password string, db int) (*RedisClient, error) {
	client := redis.NewClient(&redis.Options{
		Addr:     addr,
		Password: password,
		DB:       db,
	})

	// Test connection
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	if err := client.Ping(ctx).Err(); err != nil {
		return nil, fmt.Errorf("failed to connect to Redis: %w", err)
	}

	return &RedisClient{client: client}, nil
}

// Close closes the Redis connection
func (r *RedisClient) Close() error {
	return r.client.Close()
}

// Get retrieves a value from Redis
func (r *RedisClient) Get(ctx context.Context, key string) (string, error) {
	val, err := r.client.Get(ctx, key).Result()
	if err == redis.Nil {
		return "", fmt.Errorf("key does not exist")
	}
	return val, err
}

// Set stores a value in Redis with expiration
func (r *RedisClient) Set(ctx context.Context, key string, value interface{}, expiration time.Duration) error {
	return r.client.Set(ctx, key, value, expiration).Err()
}

// Delete removes a key from Redis
func (r *RedisClient) Delete(ctx context.Context, keys ...string) error {
	return r.client.Del(ctx, keys...).Err()
}

// Increment increments a counter in Redis
func (r *RedisClient) Increment(ctx context.Context, key string) (int64, error) {
	return r.client.Incr(ctx, key).Result()
}

// IncrementBy increments a counter by a specific amount
func (r *RedisClient) IncrementBy(ctx context.Context, key string, value int64) (int64, error) {
	return r.client.IncrBy(ctx, key, value).Result()
}

// Decrement decrements a counter in Redis
func (r *RedisClient) Decrement(ctx context.Context, key string) (int64, error) {
	return r.client.Decr(ctx, key).Result()
}

// GetInt64 retrieves an integer value from Redis
func (r *RedisClient) GetInt64(ctx context.Context, key string) (int64, error) {
	val, err := r.client.Get(ctx, key).Int64()
	if err == redis.Nil {
		return 0, nil
	}
	return val, err
}

// SetJSON stores a JSON-encoded value in Redis
func (r *RedisClient) SetJSON(ctx context.Context, key string, value interface{}, expiration time.Duration) error {
	jsonData, err := json.Marshal(value)
	if err != nil {
		return fmt.Errorf("failed to marshal JSON: %w", err)
	}
	return r.client.Set(ctx, key, jsonData, expiration).Err()
}

// GetJSON retrieves and decodes a JSON value from Redis
func (r *RedisClient) GetJSON(ctx context.Context, key string, dest interface{}) error {
	val, err := r.client.Get(ctx, key).Result()
	if err == redis.Nil {
		return fmt.Errorf("key does not exist")
	}
	if err != nil {
		return err
	}

	return json.Unmarshal([]byte(val), dest)
}

// Exists checks if a key exists in Redis
func (r *RedisClient) Exists(ctx context.Context, keys ...string) (int64, error) {
	return r.client.Exists(ctx, keys...).Result()
}

// Expire sets an expiration on a key
func (r *RedisClient) Expire(ctx context.Context, key string, expiration time.Duration) error {
	return r.client.Expire(ctx, key, expiration).Err()
}

// Keys returns all keys matching a pattern
func (r *RedisClient) Keys(ctx context.Context, pattern string) ([]string, error) {
	return r.client.Keys(ctx, pattern).Result()
}

// HSet sets a field in a hash
func (r *RedisClient) HSet(ctx context.Context, key string, field string, value interface{}) error {
	return r.client.HSet(ctx, key, field, value).Err()
}

// HGet gets a field from a hash
func (r *RedisClient) HGet(ctx context.Context, key string, field string) (string, error) {
	val, err := r.client.HGet(ctx, key, field).Result()
	if err == redis.Nil {
		return "", fmt.Errorf("field does not exist")
	}
	return val, err
}

// HGetAll gets all fields from a hash
func (r *RedisClient) HGetAll(ctx context.Context, key string) (map[string]string, error) {
	return r.client.HGetAll(ctx, key).Result()
}

// HIncrBy increments a field in a hash
func (r *RedisClient) HIncrBy(ctx context.Context, key string, field string, incr int64) (int64, error) {
	return r.client.HIncrBy(ctx, key, field, incr).Result()
}

// --- Analytics-specific helpers ---

// IncrementViewCount increments the view count for a post
func (r *RedisClient) IncrementViewCount(ctx context.Context, postID uint) error {
	key := fmt.Sprintf("post:views:%d", postID)
	return r.client.Incr(ctx, key).Err()
}

// GetViewCount retrieves the view count for a post
func (r *RedisClient) GetViewCount(ctx context.Context, postID uint) (int64, error) {
	key := fmt.Sprintf("post:views:%d", postID)
	return r.GetInt64(ctx, key)
}

// GetAllViewCounts retrieves all post view counts
func (r *RedisClient) GetAllViewCounts(ctx context.Context) (map[uint]int64, error) {
	keys, err := r.client.Keys(ctx, "post:views:*").Result()
	if err != nil {
		return nil, err
	}

	viewCounts := make(map[uint]int64)
	for _, key := range keys {
		var postID uint
		fmt.Sscanf(key, "post:views:%d", &postID)
		
		count, err := r.GetInt64(ctx, key)
		if err != nil {
			continue
		}
		viewCounts[postID] = count
	}

	return viewCounts, nil
}

// DeleteViewCount removes the view count for a post
func (r *RedisClient) DeleteViewCount(ctx context.Context, postID uint) error {
	key := fmt.Sprintf("post:views:%d", postID)
	return r.client.Del(ctx, key).Err()
}

// GetTrendingPosts retrieves trending posts based on view counts
func (r *RedisClient) GetTrendingPosts(ctx context.Context, limit int) ([]uint, error) {
	viewCounts, err := r.GetAllViewCounts(ctx)
	if err != nil {
		return nil, err
	}

	// Convert to slice for sorting
	type postView struct {
		PostID uint
		Views  int64
	}

	posts := make([]postView, 0, len(viewCounts))
	for postID, views := range viewCounts {
		posts = append(posts, postView{PostID: postID, Views: views})
	}

	// Simple sorting (bubble sort for small datasets)
	for i := 0; i < len(posts); i++ {
		for j := i + 1; j < len(posts); j++ {
			if posts[j].Views > posts[i].Views {
				posts[i], posts[j] = posts[j], posts[i]
			}
		}
	}

	// Return top N post IDs
	result := make([]uint, 0, limit)
	for i := 0; i < limit && i < len(posts); i++ {
		result = append(result, posts[i].PostID)
	}

	return result, nil
}
