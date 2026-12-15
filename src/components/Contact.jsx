import { useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Download,
  ShieldCheck,
} from 'lucide-react'
import SectionHeader from './SectionHeader'
import { officerProfile } from '../data/officerData'

const INITIAL_FORM = {
  name: '',
  email: '',
  organization: '',
  subject: 'ARFF / Airport Fire Service Enquiry',
  message: '',
}

const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
}

const isEmailJsConfigured = Object.values(EMAILJS_CONFIG).every(Boolean)

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submitNotice, setSubmitNotice] = useState('')
  const [isSending, setIsSending] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setSubmitNotice('')
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief message (at least 10 characters).'
    }
    return nextErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    if (isEmailJsConfigured) {
      if (!officerProfile.email) {
        setSubmitNotice('Add your professional email address in officerData.js before enabling submissions.')
        return
      }

      setIsSending(true)
      try {
        const response = await emailjs.send(
          EMAILJS_CONFIG.serviceId,
          EMAILJS_CONFIG.templateId,
          {
            to_email: officerProfile.email,
            from_name: form.name,
            reply_to: form.email,
            organization: form.organization,
            subject: form.subject,
            message: form.message,
          },
          EMAILJS_CONFIG.publicKey
        )
        if (response.status < 200 || response.status >= 300) {
          throw new Error(`EmailJS returned status ${response.status}.`)
        }
        setSubmitNotice('Message sent successfully.')
        setForm(INITIAL_FORM)
      } catch (error) {
        console.error('EmailJS contact form submission failed:', error)
        const details = error instanceof Error ? ` ${error.message}` : ''
        setSubmitNotice(`Message could not be sent.${details} Check the EmailJS configuration and try again.`)
      } finally {
        setIsSending(false)
      }
      return
    }

    if (!officerProfile.email) {
      setSubmitNotice('Add a professional email address in officerData.js or configure EmailJS to enable contact submissions.')
      return
    }

    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.organization ? `Organization: ${form.organization}` : '',
      '',
      form.message,
    ]
      .filter(Boolean)
      .join('\n')
    const params = new URLSearchParams({ subject: form.subject, body })
    window.location.href = `mailto:${officerProfile.email}?${params.toString()}`
    setSubmitNotice('EmailJS is not configured. Your email app should open a draft; send it there to complete delivery.')
  }

  const contactChannels = [
    {
      icon: Mail,
      label: 'Official Email',
      value: officerProfile.email || '[Add professional email]',
      href: officerProfile.email ? `mailto:${officerProfile.email}` : null,
    },
    {
      icon: Phone,
      label: 'Professional Phone',
      value: officerProfile.phone || '[Add professional phone]',
      href: officerProfile.phone ? `tel:${officerProfile.phone.replace(/[^+\d]/g, '')}` : null,
    },
    {
      icon: MapPin,
      label: 'Airport / Location',
      value: officerProfile.location || '[Add airport / city, India]',
      href: null,
    },
  ]

  return (
    <section
      id="contact"
      className="py-24 sm:py-28 bg-[#F5F5F5] dark:bg-[#0B1117] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Professional Enquiries"
          title="Contact Me"
          subtitle="Replace the contact details with information you wish to make public. Configure EmailJS to deliver submissions directly, or use the email-draft fallback."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Information Panel */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="p-7 rounded-2xl bg-[#101820] text-white shadow-2xl border border-white/10">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#FF8C00] mb-3">
                <ShieldCheck className="w-4 h-4 text-[#D62828]" />
                <span>Contact Details</span>
              </div>
              <h3 className="font-display text-3xl font-bold uppercase tracking-wide">
                {officerProfile.fullTitle}
              </h3>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                {officerProfile.department}. This portfolio is not an emergency contact channel;
                contact local emergency services or the airport emergency line for urgent assistance.
              </p>

              <div className="mt-7 space-y-4">
                {contactChannels.map((item) => {
                  const Icon = item.icon
                  const content = (
                    <div className="flex items-start gap-4 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#FF8C00]/50 transition-colors">
                      <div className="w-10 h-10 rounded-lg bg-[#D62828]/20 text-[#FF8C00] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          {item.label}
                        </p>
                        <p className="text-sm font-medium text-white break-all mt-0.5">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  )

                  return item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="block"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={item.label}>{content}</div>
                  )
                })}
              </div>

              {officerProfile.resumeUrl && <div className="mt-7 pt-6 border-t border-white/10">
                <a
                  href={officerProfile.resumeUrl}
                  download
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#D62828] to-[#FF8C00] text-white text-sm font-semibold uppercase tracking-wider shadow-lg hover:brightness-110 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </a>
              </div>}
            </div>
          </motion.div>

          {/* Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="p-7 sm:p-9 rounded-2xl bg-white dark:bg-[#131E29] border border-slate-200 dark:border-white/10 shadow-xl">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F5F5] dark:bg-[#0B1117] border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-[#D62828] transition-colors"
                      />
                      {errors.name && (
                        <p className="text-xs text-[#D62828] mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F5F5] dark:bg-[#0B1117] border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-[#D62828] transition-colors"
                      />
                      {errors.email && (
                        <p className="text-xs text-[#D62828] mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="organization"
                        className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                      >
                        Department / Organization
                      </label>
                      <input
                        id="organization"
                        name="organization"
                        type="text"
                        value={form.organization}
                        onChange={handleChange}
                        placeholder="Organization (optional)"
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F5F5] dark:bg-[#0B1117] border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-[#D62828] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                      >
                        Inquiry Topic
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F5F5] dark:bg-[#0B1117] border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-[#D62828] transition-colors"
                      >
                        <option>ARFF / Airport Fire Service Enquiry</option>
                        <option>Training &amp; Workshop Request</option>
                        <option>Airport Fire Safety</option>
                        <option>Professional Collaboration</option>
                        <option>General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Write your message..."
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F5F5] dark:bg-[#0B1117] border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-[#D62828] transition-colors resize-none"
                    />
                    {errors.message && (
                      <p className="text-xs text-[#D62828] mt-1">{errors.message}</p>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isSending}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-gradient-to-r from-[#D62828] to-[#b91c1c] hover:from-[#e03131] hover:to-[#D62828] text-white font-semibold text-sm uppercase tracking-wider shadow-lg shadow-[#D62828]/25 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {isSending ? 'Sending…' : isEmailJsConfigured ? 'Send Message' : 'Open Email Draft'}
                    </span>
                  </motion.button>
                  {submitNotice && (
                    <p role="status" className="text-sm text-slate-600 dark:text-slate-300">
                      {submitNotice}
                    </p>
                  )}
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {isEmailJsConfigured
                      ? 'Messages are delivered through the EmailJS service configured by the site owner.'
                      : 'No message is sent or stored by this site until EmailJS is configured; the email draft fallback requires the visitor to send it.'}
                  </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
