import { useState } from 'react'
import PageHero from '../components/PageHero'
import { contactInfo } from '../data/siteData'

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Reach out for quotes, catalogues, product enquiries, or partnership opportunities."
      />

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold text-brand-charcoal">Get in Touch</h2>
            <ul className="mt-6 space-y-4 text-brand-muted">
              <li>
                <span className="block text-sm text-brand-charcoal/70">Phone</span>
                {contactInfo.phone}
              </li>
              <li>
                <span className="block text-sm text-brand-charcoal/70">Mobile / WhatsApp</span>
                {contactInfo.mobile}
              </li>
              <li>
                <span className="block text-sm text-brand-charcoal/70">Email</span>
                <a href={`mailto:${contactInfo.email}`} className="text-brand-green-dark hover:text-brand-green-hover">
                  {contactInfo.email}
                </a>
              </li>
              <li>
                <span className="block text-sm text-brand-charcoal/70">Address</span>
                {contactInfo.address}
              </li>
              <li>
                <span className="block text-sm text-brand-charcoal/70">P.O. Box</span>
                {contactInfo.poBox}
              </li>
              <li>
                <span className="block text-sm text-brand-charcoal/70">Business Hours</span>
                {contactInfo.hours}
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-brand-border bg-brand-surface p-6 md:p-8">
            <h2 className="text-xl font-semibold text-brand-charcoal">Quick Enquiry</h2>
            {submitted ? (
              <p className="mt-6 text-brand-green-dark">
                Thank you! We will get back to you shortly.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm text-brand-muted">Name</label>
                  <input
                    id="name"
                    name="name"
                    required
                    className="mt-1 w-full rounded-lg border border-brand-border bg-white px-4 py-2.5 text-brand-charcoal outline-none focus:border-brand-green"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm text-brand-muted">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="mt-1 w-full rounded-lg border border-brand-border bg-white px-4 py-2.5 text-brand-charcoal outline-none focus:border-brand-green"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm text-brand-muted">Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    className="mt-1 w-full rounded-lg border border-brand-border bg-white px-4 py-2.5 text-brand-charcoal outline-none focus:border-brand-green"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm text-brand-muted">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="mt-1 w-full resize-none rounded-lg border border-brand-border bg-white px-4 py-2.5 text-brand-charcoal outline-none focus:border-brand-green"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-brand-green py-3 text-sm font-medium text-white transition hover:bg-brand-green-hover"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
