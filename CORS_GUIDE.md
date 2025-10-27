# CORS Configuration Guide

This guide explains how to bypass CORS policy issues in your Payload CMS + Next.js application.

## Solutions Implemented

### 1. Next.js Global CORS Configuration
The `next.config.mjs` file now includes global CORS headers for all API routes:

```javascript
async headers() {
  return [
    {
      source: '/api/:path*',
      headers: [
        { key: 'Access-Control-Allow-Credentials', value: 'true' },
        { key: 'Access-Control-Allow-Origin', value: '*' },
        { key: 'Access-Control-Allow-Methods', value: 'GET,OPTIONS,PATCH,DELETE,POST,PUT' },
        { key: 'Access-Control-Allow-Headers', value: 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization' },
      ],
    },
  ]
}
```

### 2. Reusable CORS Utility
Created `src/lib/cors.ts` with:
- Environment-specific origin configuration
- Reusable CORS headers function
- Preflight request handling

### 3. Custom Route CORS Handling
Updated `src/app/my-route/route.ts` to demonstrate proper CORS handling for custom API routes.

## Environment Variables

Add these to your `.env` file for production:

```env
# For production, specify allowed origins
FRONTEND_URL=https://yourdomain.com,https://www.yourdomain.com

# For development, localhost origins are automatically allowed
NODE_ENV=development
```

## Usage Examples

### Basic API Route with CORS
```typescript
import { handleCors } from '../../lib/cors'

export const GET = async (request: Request) => {
  const corsResult = handleCors(request)
  
  if (corsResult instanceof Response) {
    return corsResult // Handles OPTIONS preflight
  }
  
  return Response.json({ data: 'example' }, {
    headers: corsResult
  })
}

export const OPTIONS = async (request: Request) => {
  return handleCors(request)
}
```

### Custom CORS Configuration
```typescript
import { handleCors, CorsOptions } from '../../lib/cors'

const customCorsOptions: CorsOptions = {
  origin: ['https://specific-domain.com'],
  methods: ['GET', 'POST'],
  credentials: true
}

export const POST = async (request: Request) => {
  const corsResult = handleCors(request, customCorsOptions)
  // ... rest of your logic
}
```

## Testing CORS

### 1. Browser Console Test
```javascript
fetch('http://localhost:3000/api/my-route', {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
  },
})
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error('CORS Error:', error))
```

### 2. cURL Test
```bash
# Test preflight request
curl -X OPTIONS \
  -H "Origin: http://localhost:3000" \
  -H "Access-Control-Request-Method: GET" \
  -H "Access-Control-Request-Headers: Content-Type" \
  http://localhost:3000/api/my-route

# Test actual request
curl -X GET \
  -H "Origin: http://localhost:3000" \
  -H "Content-Type: application/json" \
  http://localhost:3000/api/my-route
```

## Security Considerations

1. **Production**: Replace `'*'` with specific domains
2. **Credentials**: Only enable when necessary
3. **Headers**: Only allow necessary headers
4. **Methods**: Only allow required HTTP methods

## Troubleshooting

### Common Issues:
1. **Preflight failures**: Ensure OPTIONS method is handled
2. **Credentials with wildcard origin**: Use specific origins when credentials=true
3. **Missing headers**: Check that all required headers are allowed

### Debug Steps:
1. Check browser Network tab for CORS errors
2. Verify headers in response
3. Test with different origins
4. Check server logs for errors
