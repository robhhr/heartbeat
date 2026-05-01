import type {APIRoute} from 'astro'
import {readFile, writeFile, mkdir} from 'node:fs/promises'
import {existsSync} from 'node:fs'

const DATA_DIR = process.env.DATA_DIR || './data'
const STATUS_FILE = `${DATA_DIR}/status.json`

export async function getStatus() {
  try {
    const raw = await readFile(STATUS_FILE, 'utf-8')
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export const GET: APIRoute = async () => {
  const status = await getStatus()
  if (!status) {
    return new Response(JSON.stringify({message: null, ts: null}), {
      headers: {'Content-Type': 'application/json'},
    })
  }
  return new Response(JSON.stringify(status), {
    headers: {'Content-Type': 'application/json'},
  })
}

export const POST: APIRoute = async ({request}) => {
  const secret = process.env.HEARTBEAT_SECRET
  const auth = request.headers.get('Authorization')

  if (!secret || auth !== `Bearer ${secret}`) {
    return new Response(JSON.stringify({error: 'unauthorized'}), {
      status: 401,
      headers: {'Content-Type': 'application/json'},
    })
  }

  let body: {message?: string}
  try {
    body = await request.json()
  } catch {
    return new Response(JSON.stringify({error: 'invalid json'}), {
      status: 400,
      headers: {'Content-Type': 'application/json'},
    })
  }

  const message = body.message || 'alive'
  const status = {message, ts: Math.floor(Date.now() / 1000)}

  if (!existsSync(DATA_DIR)) {
    await mkdir(DATA_DIR, {recursive: true})
  }
  await writeFile(STATUS_FILE, JSON.stringify(status, null, 2))

  return new Response(JSON.stringify(status), {
    headers: {'Content-Type': 'application/json'},
  })
}
