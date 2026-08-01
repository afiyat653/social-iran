import React, { useMemo, useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

type SupportMessage = {
  id: number
  role: 'user' | 'support' | 'system'
  text: string
}

const supportEmail = 'support@pishyan.ir'

export default function SupportWidget() {
  const { t, i18n } = useTranslation()
  const isRtl = useMemo(() => i18n.language.startsWith('fa'), [i18n.language])

  const [isOpen, setIsOpen] = useState(false)
  const [isOnline, setIsOnline] = useState(true)
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [reply, setReply] = useState('')
  const [messages, setMessages] = useState<SupportMessage[]>([
    {
      id: 1,
      role: 'system',
      text: t('support.initial')
    }
  ])
  const [feedback, setFeedback] = useState('')

  const statusLabel = useMemo(() => (isOnline ? t('support.online') : t('support.offline')), [isOnline, t])

  useEffect(() => {
    setMessages((current) => {
      if (!current || current.length === 0) {
        return [{ id: 1, role: 'system', text: t('support.initial') }]
      }

      return current.map((m) => (m.role === 'system' ? { ...m, text: t('support.initial') } : m))
    })
  }, [i18n.language, t])

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()

    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      setFeedback(t('support.fillRequired'))
      return
    }

    const userText = `${t('support.nameLabel')}: ${form.name}\n${t('support.phoneLabel')}: ${form.phone}\n${t('support.messageLabel')}: ${form.message}`
    setMessages((current) => [...current, { id: Date.now(), role: 'user', text: userText }])
    setFeedback(isOnline ? t('support.messageReceivedOnline') : t('support.messageReceivedOffline'))

    if (isOnline) {
      setMessages((current) => [...current, { id: Date.now() + 1, role: 'support', text: t('support.agentReceived') }])
    } else {
      const mailtoLink = `mailto:${supportEmail}?subject=${encodeURIComponent(t('support.emailSubject'))}&body=${encodeURIComponent(userText)}`
      window.location.href = mailtoLink
    }

    setForm({ name: '', phone: '', message: '' })
  }

  const handleSupportReply = () => {
    if (!reply.trim()) {
      setFeedback(t('support.enterReply'))
      return
    }

    setMessages((current) => [...current, { id: Date.now(), role: 'support', text: reply.trim() }])
    setReply('')
    setFeedback(t('support.replySent'))
  }

  return (
    <div className="support-float">
      {!isOpen ? (
        <button className="support-toggle" type="button" onClick={() => setIsOpen(true)}>
          <span className="support-toggle-icon">💬</span>
          <span>{t('support.openButton')}</span>
        </button>
      ) : (
        <div className="support-panel">
          <div className="support-panel-header">
            <div>
              <div className="support-title">{t('support.title')}</div>
              <div className="support-subtitle">{t('support.responseTime')}</div>
            </div>
            <div className="support-status-row">
              <span className={`support-badge ${isOnline ? 'online' : 'offline'}`}>{statusLabel}</span>
              <button className="support-close" type="button" onClick={() => setIsOpen(false)} aria-label="بستن پنل">
                ×
              </button>
            </div>
          </div>

          <div className="support-panel-body">
            <label className="support-switch">
              <input type="checkbox" checked={isOnline} onChange={() => setIsOnline((value) => !value)} />
              <span>{isOnline ? t('support.online') : t('support.offline')}</span>
            </label>

            <div className="support-conversation" role="log" aria-live="polite">
              {messages.map((message) => (
                <div key={message.id} className={`support-message ${message.role}`}>
                  {message.text}
                </div>
              ))}
            </div>

            <form className="support-form" onSubmit={handleSubmit}>
              <label>
                <span>{t('support.nameLabel')}</span>
                <input
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  placeholder={t('support.namePlaceholder')}
                  dir={isRtl ? 'rtl' : 'ltr'}
                />
              </label>
              <label>
                <span>{t('support.phoneLabel')}</span>
                <input
                  value={form.phone}
                  onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
                  placeholder={t('support.phonePlaceholder')}
                  dir={isRtl ? 'rtl' : 'ltr'}
                />
              </label>
              <label>
                <span>{t('support.messageLabel')}</span>
                <textarea
                  value={form.message}
                  onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                  placeholder={t('support.messagePlaceholder')}
                  rows={3}
                  dir={isRtl ? 'rtl' : 'ltr'}
                />
              </label>
              <button className="support-submit" type="submit">{t('support.submit')}</button>
            </form>

            {feedback && <div className="support-feedback">{feedback}</div>}

            {isOnline && (
              <div className="support-agent-box">
                <div className="support-agent-title">پاسخ پشتیبان</div>
                <textarea
                  value={reply}
                  onChange={(event) => setReply(event.target.value)}
                  placeholder="پاسخ کاربر را اینجا وارد کنید"
                  rows={2}
                  dir="rtl"
                />
                <button className="support-submit secondary" type="button" onClick={handleSupportReply}>
                  ارسال پاسخ
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
