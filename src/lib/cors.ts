export interface CorsOptions {
  origin?: string | string[]
  methods?: string[]
  allowedHeaders?: string[]
  credentials?: boolean
}

// Environment-specific CORS configuration
const getCorsOrigin = () => {
  if (process.env.NODE_ENV === 'development') {
    return ['http://localhost:3000', 'http://localhost:3001', 'http://127.0.0.1:3000']
  }

  if (process.env.FRONTEND_URL) {
    return process.env.FRONTEND_URL.split(',').map((url) => url.trim())
  }

  return '*'
}

export const defaultCorsOptions: CorsOptions = {
  origin: getCorsOrigin(),
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'X-CSRF-Token',
    'X-Requested-With',
    'Accept',
    'Accept-Version',
    'Content-Length',
    'Content-MD5',
    'Date',
    'X-Api-Version',
  ],
  credentials: true,
}

export function getCorsHeaders(options: CorsOptions = defaultCorsOptions) {
  const headers: Record<string, string> = {}

  // Handle origin
  if (options.origin) {
    if (Array.isArray(options.origin)) {
      headers['Access-Control-Allow-Origin'] = options.origin.join(', ')
    } else {
      headers['Access-Control-Allow-Origin'] = options.origin
    }
  }

  // Handle methods
  if (options.methods) {
    headers['Access-Control-Allow-Methods'] = options.methods.join(', ')
  }

  // Handle headers
  if (options.allowedHeaders) {
    headers['Access-Control-Allow-Headers'] = options.allowedHeaders.join(', ')
  }

  // Handle credentials
  if (options.credentials) {
    headers['Access-Control-Allow-Credentials'] = 'true'
  }

  return headers
}

export function handleCors(
  request: Request,
  options: CorsOptions = defaultCorsOptions,
): Record<string, string> | Response {
  const corsHeaders = getCorsHeaders(options)

  // Handle preflight requests
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    })
  }

  return corsHeaders
}
