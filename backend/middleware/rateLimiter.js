import rateLimit from 'express-rate-limit';

/**
 * Strict Rate Limiter for Authentication routes (signup/login)
 * Mitigates Brute-Force and Credential Stuffing attacks.
 * Limit: 5 requests per 15 minutes per IP.
 */
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes window
  max: 5, // Limit each IP to 5 requests per window
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  message: {
    status: 429,
    message: 'Too many login or signup attempts from this IP. Please try again after 15 minutes.',
  },
});

/**
 * General Rate Limiter for standard API endpoints
 * Prevents Application-Layer Denial of Service (DoS) and scraping abuse.
 * Limit: 100 requests per 15 minutes per IP.
 */
export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes window
  max: 100, // Limit each IP to 100 requests per window
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 429,
    message: 'Too many requests from this IP, please try again later.',
  },
});
