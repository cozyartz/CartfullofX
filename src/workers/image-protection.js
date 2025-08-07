/**
 * Cloudflare Worker for Image Protection
 * Protects images from hotlinking, unauthorized access, and theft
 */

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;

    // Only handle image requests
    if (!isImageRequest(pathname)) {
      return new Response('Not Found', { status: 404 });
    }

    try {
      // Check referer and validate request
      const isAuthorized = await validateRequest(request, env);

      if (!isAuthorized) {
        // Log unauthorized access attempt
        await logUnauthorizedAccess(request, env);

        // Return watermarked "stolen" image or block entirely
        return createBlockedResponse(pathname);
      }

      // Fetch the original image
      const originalResponse = await fetchOriginalImage(request, env);

      if (!originalResponse.ok) {
        return new Response('Image not found', { status: 404 });
      }

      // Add security headers and return protected image
      return addSecurityHeaders(originalResponse, env);
    } catch (error) {
      console.error('Image protection error:', error);
      return new Response('Internal Server Error', { status: 500 });
    }
  }
};

/**
 * Check if the request is for an image
 */
function isImageRequest(pathname) {
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg'];
  return imageExtensions.some((ext) => pathname.toLowerCase().endsWith(ext));
}

/**
 * Validate if the request is authorized
 */
async function validateRequest(request, env) {
  const referer = request.headers.get('Referer') || '';
  const userAgent = request.headers.get('User-Agent') || '';
  const ip = request.headers.get('CF-Connecting-IP');

  // Allow requests from allowed referers
  const allowedReferers = env.ALLOWED_REFERERS?.split(',') || [];
  const isValidReferer = allowedReferers.some(
    (domain) => referer.includes(domain) || referer === ''
  );

  // Block known scrapers and bots (except legitimate ones)
  const suspiciousBots = [
    'wget',
    'curl',
    'python-requests',
    'scrapy',
    'bot',
    'spider',
    'crawl',
    'harvest',
    'extract',
    'grab'
  ];

  const isSuspiciousBot = suspiciousBots.some((bot) =>
    userAgent.toLowerCase().includes(bot)
  );

  // Allow legitimate bots (Google, social media crawlers, etc.)
  const legitimateBots = [
    'googlebot',
    'bingbot',
    'slurp',
    'duckduckbot',
    'facebookexternalhit',
    'twitterbot',
    'linkedinbot',
    'discordbot',
    'telegrambot'
  ];

  const isLegitimateBot = legitimateBots.some((bot) =>
    userAgent.toLowerCase().includes(bot)
  );

  // Rate limiting check
  const isRateLimited = await checkRateLimit(ip, env);

  if (isRateLimited) {
    return false;
  }

  // Check if it's a direct access (no referer) from suspicious source
  if (!referer && isSuspiciousBot && !isLegitimateBot) {
    return false;
  }

  // Allow if valid referer or legitimate bot
  return isValidReferer || isLegitimateBot;
}

/**
 * Rate limiting implementation
 */
async function checkRateLimit(ip, env) {
  if (!env.IMAGE_ACCESS_LOG || !ip) return false;

  const key = `rate_limit:${ip}`;
  const now = Date.now();
  const windowSize = 60 * 1000; // 1 minute window
  const maxRequests = 100; // 100 requests per minute

  try {
    const data = await env.IMAGE_ACCESS_LOG.get(key);
    const requests = data ? JSON.parse(data) : [];

    // Remove old requests outside the window
    const recentRequests = requests.filter((time) => now - time < windowSize);

    if (recentRequests.length >= maxRequests) {
      return true; // Rate limited
    }

    // Add current request
    recentRequests.push(now);

    // Store updated requests with TTL
    await env.IMAGE_ACCESS_LOG.put(
      key,
      JSON.stringify(recentRequests),
      { expirationTtl: 120 } // 2 minutes TTL
    );

    return false;
  } catch (error) {
    console.error('Rate limiting error:', error);
    return false; // Don't block on error
  }
}

/**
 * Log unauthorized access attempts
 */
async function logUnauthorizedAccess(request, env) {
  if (!env.IMAGE_ACCESS_LOG) return;

  const logEntry = {
    timestamp: new Date().toISOString(),
    ip: request.headers.get('CF-Connecting-IP'),
    userAgent: request.headers.get('User-Agent'),
    referer: request.headers.get('Referer'),
    url: request.url,
    country: request.cf?.country
  };

  const key = `unauthorized:${Date.now()}:${Math.random()
    .toString(36)
    .substr(2, 9)}`;

  try {
    await env.IMAGE_ACCESS_LOG.put(
      key,
      JSON.stringify(logEntry),
      { expirationTtl: 86400 } // Keep logs for 24 hours
    );
  } catch (error) {
    console.error('Logging error:', error);
  }
}

/**
 * Create a response for blocked requests
 */
function createBlockedResponse(pathname) {
  // Return a 1x1 transparent pixel or a "blocked" image
  const transparentPixel = new Uint8Array([
    0x47,
    0x49,
    0x46,
    0x38,
    0x39,
    0x61,
    0x01,
    0x00,
    0x01,
    0x00,
    0xf0,
    0x00,
    0x00,
    0x00,
    0x00,
    0x00,
    0x00,
    0x00,
    0x00,
    0x21,
    0xf9,
    0x04,
    0x01,
    0x00,
    0x00,
    0x00,
    0x00,
    0x2c,
    0x00,
    0x00,
    0x00,
    0x00,
    0x01,
    0x00,
    0x01,
    0x00,
    0x00,
    0x02,
    0x02,
    0x04,
    0x01,
    0x00,
    0x3b
  ]);

  return new Response(transparentPixel, {
    status: 200,
    headers: {
      'Content-Type': 'image/gif',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      Expires: '0',
      'X-Blocked-Reason': 'Unauthorized access detected'
    }
  });
}

/**
 * Fetch the original image from origin
 */
async function fetchOriginalImage(request, env) {
  const url = new URL(request.url);

  // Construct the origin URL (your actual image storage)
  const originUrl = `https://cartfullofx.pages.dev${url.pathname}`;

  const response = await fetch(originUrl, {
    headers: {
      // Forward necessary headers but remove others
      Accept: request.headers.get('Accept') || 'image/*',
      'Accept-Encoding': request.headers.get('Accept-Encoding') || ''
    }
  });

  return response;
}

/**
 * Add security headers to the response
 */
function addSecurityHeaders(response, env) {
  const headers = new Headers(response.headers);

  // Security headers
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'SAMEORIGIN');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

  // Cache control for legitimate requests
  headers.set('Cache-Control', `public, max-age=${env.MAX_IMAGE_AGE || 3600}`);

  // Add custom header to identify protected images
  headers.set('X-Image-Protection', 'CartFullOfX-Protected');

  // Content Security Policy for images
  headers.set('Content-Security-Policy', "default-src 'none'; img-src 'self'");

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}
