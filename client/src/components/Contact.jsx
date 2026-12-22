import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Code2, Send, AlertCircle, CheckCircle } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { personal } from '../data/personal'
import { api } from '../services/api'
import SwipeToast from './SwipeToast'

function ContactInfo() {
  const items = [
    {
      icon: Mail,
      label: 'Email',
      value: personal.email,
      href: `mailto:${personal.email}`,
      color: '#2563EB',
    },
    {
      icon: LinkedinIcon,
      label: 'LinkedIn',
      value: 'chanukya-chandra-chilukuri',
      href: personal.links.linkedin,
      color: '#3B82F6',
    },
    {
      icon: GithubIcon,
      label: 'GitHub',
      value: 'chanu2005-wq',
      href: personal.links.github,
      color: '#94a3b8',
    },
    {
      icon: Code2,
      label: 'LeetCode',
      value: 'chanukya1209',
      href: personal.links.leetcode,
      color: '#f59e0b',
    },
  ]

  return (
    <div className="flex flex-col gap-3 h-full min-h-0">
      {items.map(item => {
        const Icon = item.icon
        return (
          <a
            key={item.label}
            href={item.href}
            target={item.label !== 'Email' ? '_blank' : undefined}
            rel={item.label !== 'Email' ? 'noopener noreferrer' : undefined}
            className="flex items-center gap-4 p-6 rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#000000] hover:border-[#2563EB]/40 hover:bg-[#0a0a0a] transition-all group flex-1 min-h-0"
            aria-label={`${item.label}: ${item.value}`}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-105"
              style={{ backgroundColor: `${item.color}12`, border: `1px solid ${item.color}25` }}
            >
              <Icon size={18} style={{ color: item.color }} />
            </div>
            <div>
              <p className="text-[#cbd5e1] text-xs mb-0.5">{item.label}</p>
              <p className="text-[#FFFFFF] text-sm font-medium group-hover:text-[#2563EB] transition-colors">{item.value}</p>
            </div>
          </a>
        )
      })}
    </div>
  )
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [toasts, setToasts] = useState([])

  const addToast = (title, description) => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, title, description, open: true }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000)
  }

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email.trim()) {
      errs.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Please enter a valid email address'
    }
    if (!form.message.trim()) errs.message = 'Message is required'
    else if (form.message.trim().length < 10) errs.message = 'Message must be at least 10 characters'
    return errs
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
    if (errors._submit) setErrors(prev => ({ ...prev, _submit: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setIsLoading(true)
    try {
      await api.submitContact({ name: form.name, email: form.email, message: form.message })
      setSubmitted(true)
      addToast("Message sent", "Thanks, I'll reply soon.")
    } catch (error) {
      const reason = error.data?.error || 'Failed to send message. Please try again.'
      setErrors({ _submit: reason })
      addToast("Message not sent", reason)
    } finally {
      setIsLoading(false)
    }
  }

  const toastStack = (
    <div className="fixed bottom-4 right-4 z-[70] flex flex-col items-end gap-2 lg:bottom-28">
      {toasts.map((toast) => (
        <SwipeToast
          key={toast.id}
          title={toast.title}
          description={toast.description}
          duration={4000}
          fuse="bottom"
          pauseOnHover
          background="#1c1c1e"
          color="#fafafa"
          fuseColor="#2563EB"
          width={356}
          radius={12}
          inline
          open={toast.open}
          onClose={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
        />
      ))}
    </div>
  )

  if (submitted) {
    return (
      <>
        {toastStack}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center text-center py-12 px-6 rounded-2xl border border-[#10b981]/30 bg-[#0a0a0a] shadow-sm"
        >
          <CheckCircle size={40} className="text-[#10b981] mb-4" />
          <h3 className="text-[#FFFFFF] font-bold text-lg mb-2">Message Received!</h3>
          <p className="text-[#cbd5e1] text-sm max-w-xs">
            Your message has been received. We&apos;ll get back to you shortly.
          </p>
          <button
            onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }) }}
            className="mt-5 text-xs text-[#94a3b8] hover:text-[#2563EB] transition-colors underline underline-offset-2"
          >
            Send another message
          </button>
        </motion.div>
      </>
    )
  }

  return (
    <>
      {toastStack}
      <form onSubmit={(e) => { e.preventDefault(); handleSubmit(e) }} noValidate className="space-y-4" aria-label="Contact form">
      {errors._submit && (
        <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
          <AlertCircle size={12} />
          {errors._submit}
        </p>
      )}
      {/* Name */}
      <div>
        <label htmlFor="contact-name" className="block text-[#94a3b8] text-xs font-medium mb-1.5">
          Name <span aria-hidden="true" className="text-[#2563EB]">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          placeholder="Your name"
          autoComplete="name"
          aria-required="true"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className="w-full px-4 py-3 rounded-xl border bg-[#000000] text-[#FFFFFF] text-base placeholder-[#94a3b8] outline-none transition-all duration-200 focus:ring-2 focus:ring-[rgba(37,99,235,0.4)] border-[rgba(255,255,255,0.1)]"
        />
        {errors.name && (
          <p id="name-error" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
            <AlertCircle size={12} />
            {errors.name}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="contact-email" className="block text-[#94a3b8] text-xs font-medium mb-1.5">
          Email <span aria-hidden="true" className="text-[#2563EB]">*</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="your@email.com"
          autoComplete="email"
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className="w-full px-4 py-3 rounded-xl border bg-[#000000] text-[#FFFFFF] text-base placeholder-[#94a3b8] outline-none transition-all duration-200 focus:ring-2 focus:ring-[rgba(37,99,235,0.4)] border-[rgba(255,255,255,0.1)]"
        />
        {errors.email && (
          <p id="email-error" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
            <AlertCircle size={12} />
            {errors.email}
          </p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="block text-[#94a3b8] text-xs font-medium mb-1.5">
          Message <span aria-hidden="true" className="text-[#2563EB]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Tell me about your project or opportunity..."
          rows={5}
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className="w-full px-4 py-3 rounded-xl border bg-[#000000] text-[#FFFFFF] text-base placeholder-[#94a3b8] outline-none transition-all duration-200 focus:ring-2 focus:ring-[rgba(37,99,235,0.4)] resize-none border-[rgba(255,255,255,0.1)]"
        />
        {errors.message && (
          <p id="message-error" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
            <AlertCircle size={12} />
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        id="contact-submit"
        disabled={isLoading}
        className={`w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[#2563EB] ${isLoading ? 'opacity-60 cursor-not-allowed' : 'hover:bg-[#1d4ed8] hover:shadow-lg hover:shadow-[#2563EB]/25 group cursor-pointer'} text-white text-sm font-semibold rounded-xl transition-all duration-200`}
      >
        {isLoading ? 'Sending...' : 'Send Message'}
        {!isLoading && (
          <Send size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        )}
      </button>

      <p className="text-center text-[#94a3b8] text-xs">
        Or email directly at{' '}
        <a href={`mailto:${personal.email}`} className="text-[#2563EB] hover:underline">
          {personal.email}
        </a>
      </p>
    </form>
    </>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-[#000000] scroll-mt-16" aria-label="Contact section">
      <div className="w-[calc(100%-32px)] sm:w-[calc(100%-48px)] max-w-[1160px] mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-xs font-mono text-[#2563EB] tracking-widest uppercase mb-2">// contact</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#FFFFFF]">Let&apos;s Build Something</h2>
          <h2 className="text-3xl sm:text-4xl font-bold text-gradient-accent">Meaningful.</h2>
          <div className="mt-3 w-12 h-0.5 bg-gradient-to-r from-[#2563EB] to-transparent" />
          <p className="mt-4 text-[#cbd5e1] text-sm max-w-md">
            Open to full-time roles, internships, collaborations, and interesting engineering discussions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-y-10 gap-x-6 items-stretch">
          {/* Left — Contact info */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="min-w-0 h-full flex flex-col"
          >
            <ContactInfo />
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="min-w-0 h-full flex flex-col rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#000000] p-6 sm:p-7 shadow-sm"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
