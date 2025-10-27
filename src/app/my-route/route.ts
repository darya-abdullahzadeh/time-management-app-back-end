import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { handleCors } from '../../lib/cors'

export const GET = async (request: Request) => {
  const corsResult = handleCors(request)

  // Check if handleCors returned a Response (for OPTIONS)
  if (corsResult instanceof Response) {
    return corsResult
  }

  const _payload = await getPayload({
    config: configPromise,
  })

  return Response.json(
    {
      message: 'This is an example of a custom route.',
    },
    {
      headers: corsResult,
    },
  )
}

export const OPTIONS = async (request: Request) => {
  return handleCors(request)
}
