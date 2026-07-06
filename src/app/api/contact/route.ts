import { NextResponse } from 'next/server'

export const runtime = 'edge'
export const dynamic = 'force-dynamic'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: '请求格式不正确' }, { status: 400 })
    }

    const name = String(body.name ?? '').trim()
    const email = String(body.email ?? '').trim()
    const company = String(body.company ?? '').trim()
    const message = String(body.message ?? '').trim()

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: '姓名、邮箱与咨询内容均为必填项' },
        { status: 400 }
      )
    }
    if (name.length > 80 || company.length > 120) {
      return NextResponse.json({ error: '字段长度超出限制' }, { status: 400 })
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: '邮箱格式不正确' }, { status: 400 })
    }
    if (message.length > 2000) {
      return NextResponse.json({ error: '咨询内容过长（上限 2000 字）' }, { status: 400 })
    }

    console.info('[api/contact] submission received', {
      name,
      email,
      company: company || null,
      messageLength: message.length,
    })

    return NextResponse.json({ ok: true, id: 'preview-submission' })
  } catch (err) {
    console.error('[api/contact] error', err)
    return NextResponse.json({ error: '服务器内部错误，请稍后重试' }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({ service: 'YKS contact', status: 'online' })
}
