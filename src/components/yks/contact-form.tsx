'use client'

import { useState, type FormEvent } from 'react'
import { Loader2, Send, CheckCircle2, AlertCircle } from 'lucide-react'

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string>('')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')
    setError('')
    const form = e.currentTarget
    const data = new FormData(form)
    const payload = {
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      company: String(data.get('company') || '').trim(),
      message: String(data.get('message') || '').trim(),
    }
    if (!payload.name || !payload.email || !payload.message) {
      setStatus('error')
      setError('请填写姓名、邮箱与咨询内容。')
      return
    }
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body?.error || '提交失败，请稍后重试。')
      }
      setStatus('success')
      form.reset()
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : '提交失败，请稍后重试。')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#4fd49a]/30 bg-[#4fd49a]/5 p-8 text-center">
        <CheckCircle2 className="h-12 w-12 text-[#4fd49a]" />
        <h3 className="font-serif-cn text-xl text-white">已收到您的咨询</h3>
        <p className="max-w-sm text-sm text-white/65">
          感谢您联系源筠昇智慧科技。我们的顾问将在 1 个工作日内通过邮件与您取得联系。
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-2 text-sm text-[#5ec8f0] underline-offset-4 hover:underline"
        >
          再发送一条咨询
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="姓名" name="name" placeholder="您的称呼" required />
        <Field
          label="邮箱"
          name="email"
          type="email"
          placeholder="you@company.com"
          required
        />
      </div>
      <Field label="公司（选填）" name="company" placeholder="公司或组织名称" />
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-white/80">咨询内容</span>
        <textarea
          name="message"
          required
          rows={4}
          placeholder="请简要描述您的业务场景与需求，例如：企业电子化转型、AI 智能化升级或 IT 架构咨询……"
          className="yks-scroll w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition-colors focus:border-[#5ec8f0]/60 focus:bg-white/[0.06]"
        />
      </label>

      {status === 'error' && (
        <p className="flex items-center gap-2 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5ec8f0] via-[#4fd49a] to-[#fbbf24] px-6 py-3.5 text-sm font-semibold text-[#04101c] transition-all hover:shadow-[0_0_32px_-6px_rgba(251,191,36,0.55)] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> 正在发送…
          </>
        ) : (
          <>
            <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            发送咨询
          </>
        )}
      </button>
      <p className="text-xs text-white/40">
        提交即表示您同意我们通过邮件回复您的咨询。我们承诺不会将信息用于其他用途。
      </p>
    </form>
  )
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
  required,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
  required?: boolean
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-white/80">
        {label}
        {required && <span className="ml-1 text-[#fbbf24]">*</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition-colors focus:border-[#5ec8f0]/60 focus:bg-white/[0.06]"
      />
    </label>
  )
}
