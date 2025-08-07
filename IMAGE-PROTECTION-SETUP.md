# Cloudflare Image Protection Setup

This document explains how to deploy and configure the Cloudflare Workers image protection for Cart Full of X.

## Prerequisites

1. **Cloudflare Account**: Ensure you have a Cloudflare account with your domain configured
2. **Wrangler CLI**: Install the Wrangler CLI tool
   ```bash
   npm install -g wrangler
   ```
3. **Authentication**: Authenticate with your Cloudflare account
   ```bash
   wrangler auth
   ```

## Setup Steps

### 1. Create KV Namespace

First, create a KV namespace for tracking image access logs:

```bash
# Create production KV namespace
wrangler kv:namespace create "IMAGE_ACCESS_LOG"

# Create preview KV namespace
wrangler kv:namespace create "IMAGE_ACCESS_LOG" --preview
```

Copy the namespace IDs from the output and update `wrangler.toml`:

```toml
[[kv_namespaces]]
binding = "IMAGE_ACCESS_LOG"
id = "your-production-kv-namespace-id"
preview_id = "your-preview-kv-namespace-id"
```

### 2. Update Domain Configuration

Update the `wrangler.toml` file with your actual domain:

```toml
[env.production]
routes = [
  { pattern = "cartfullofx.com/static/*", zone_name = "cartfullofx.com" },
  { pattern = "www.cartfullofx.com/static/*", zone_name = "cartfullofx.com" },
  { pattern = "cartfullofx.com/images/*", zone_name = "cartfullofx.com" },
  { pattern = "www.cartfullofx.com/images/*", zone_name = "cartfullofx.com" }
]
```

**Important**: Replace `cartfullofx.com` with your actual domain name.

### 3. Deploy the Worker

Deploy to development first:
```bash
wrangler deploy --env development
```

Deploy to production:
```bash
wrangler deploy --env production
```

### 4. Configure Cloudflare DNS (if needed)

If you're using Cloudflare Pages or another origin server, ensure your DNS is properly configured:

1. Go to Cloudflare Dashboard → DNS
2. Ensure your domain points to your origin server
3. The Worker will automatically intercept image requests based on the routes

### 5. Test the Protection

Test the image protection:

```bash
# This should work (from allowed referer)
curl -H "Referer: https://cartfullofx.com/" https://cartfullofx.com/static/xlogo640.png

# This should be blocked (no referer)
curl https://cartfullofx.com/static/xlogo640.png

# This should be blocked (unauthorized referer)
curl -H "Referer: https://unauthorized-site.com/" https://cartfullofx.com/static/xlogo640.png
```

## Configuration Options

### Environment Variables

The worker uses these environment variables (configured in `wrangler.toml`):

- `ALLOWED_REFERERS`: Comma-separated list of allowed domains
- `WATERMARK_TEXT`: Text for watermarking (future feature)
- `MAX_IMAGE_AGE`: Cache control max-age in seconds

### Rate Limiting

The worker implements rate limiting:
- **100 requests per minute** per IP address
- Uses KV storage to track request counts
- Automatically cleans up old entries

### Logging

Unauthorized access attempts are logged to KV storage with:
- Timestamp
- IP address
- User agent
- Referer
- Country (from Cloudflare)
- Requested URL

View logs with:
```bash
wrangler kv:key list --binding IMAGE_ACCESS_LOG
wrangler kv:key get "unauthorized:..." --binding IMAGE_ACCESS_LOG
```

## Security Features

### 1. Referer Validation
- Only allows requests from specified domains
- Blocks direct hotlinking attempts

### 2. Bot Detection
- Blocks suspicious scrapers and downloaders
- Allows legitimate bots (Google, social media crawlers)

### 3. Rate Limiting
- Prevents abuse and bulk downloading
- IP-based throttling with sliding window

### 4. Response Headers
- Adds security headers to all responses
- Prevents embedding in unauthorized frames
- Sets appropriate cache controls

### 5. Blocked Request Handling
- Returns 1x1 transparent GIF for blocked requests
- Logs all unauthorized access attempts
- Provides audit trail for security monitoring

## Monitoring

Monitor your image protection:

1. **Cloudflare Analytics**: Check Worker analytics in Cloudflare dashboard
2. **KV Logs**: Query unauthorized access logs
3. **Rate Limiting**: Monitor rate limit hits

### Query Unauthorized Access Logs

```bash
# List all unauthorized access logs
wrangler kv:key list --binding IMAGE_ACCESS_LOG --prefix "unauthorized:"

# Get specific log entry
wrangler kv:key get "unauthorized:2024-01-01..." --binding IMAGE_ACCESS_LOG
```

## Troubleshooting

### Images Not Loading
1. Check if the domain in `wrangler.toml` matches your actual domain
2. Verify the origin URL in the worker code points to your image storage
3. Ensure KV namespace is properly configured

### Worker Not Triggering
1. Verify routes are correctly configured
2. Check that your domain is using Cloudflare DNS (orange cloud)
3. Ensure worker is deployed to the correct environment

### Performance Issues
1. Monitor Worker CPU time in Cloudflare dashboard
2. Check KV operation counts
3. Consider adjusting rate limits if needed

## Cost Considerations

- **Worker Requests**: 100,000 free requests per day
- **KV Operations**: 100,000 free reads/writes per day
- **KV Storage**: 1GB free storage

For most personal blogs, this should stay within free tier limits.

## Next Steps

1. Deploy the worker using the commands above
2. Update the KV namespace IDs in `wrangler.toml`
3. Test the protection with various scenarios
4. Monitor logs for the first few days to ensure proper operation
5. Consider adding watermarking for blocked requests (future enhancement)