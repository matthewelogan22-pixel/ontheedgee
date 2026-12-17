import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background text-ink px-6 py-16 max-w-3xl mx-auto">
      <Link to="/" className="inline-flex items-center gap-2 text-muted hover:text-primary transition mb-12 font-mono text-sm">
        <ArrowLeft className="h-4 w-4" /> Back to home
      </Link>
      <h1 className="font-display font-bold text-4xl mb-8">Privacy Policy</h1>
      <p className="text-muted leading-relaxed mb-6">
        On The Edge is Matthew Logan, a sole trader on the Gold Coast, Queensland (ABN 30 257 537 267). This page says what information I collect, what I do with it, and how to have it corrected or deleted.
      </p>
      <h2 className="font-display font-semibold text-xl mt-8 mb-3">What I Collect</h2>
      <p className="text-muted leading-relaxed mb-6">
        When you fill in a form here I get what you type: your mobile number and, if you add them, your business name and suburb. If you call, text or email me, I also have your number or email address and what you told me. I do not sell your information.
      </p>
      <h2 className="font-display font-semibold text-xl mt-8 mb-3">Visit Counts</h2>
      <p className="text-muted leading-relaxed mb-6">
        I use Vercel Web Analytics to count visits to this website: which pages are viewed, the referring site, and the country and type of device. It does not use cookies and does not identify you personally.
      </p>
      <h2 className="font-display font-semibold text-xl mt-8 mb-3">Who Else Handles It</h2>
      <p className="text-muted leading-relaxed mb-6">
        Forms on this site are sent to me through Formspree, and the site is hosted by Vercel. Fonts load from Google. These companies may handle the information outside Australia.
      </p>
      <h2 className="font-display font-semibold text-xl mt-8 mb-3">How I Use It</h2>
      <p className="text-muted leading-relaxed mb-6">
        I use your information to reply to you, build your sample and do the work you ask for. I will not send you unrelated marketing without your consent. If I text you, reply STOP and I will not message you again.
      </p>
      <h2 className="font-display font-semibold text-xl mt-8 mb-3">See, Correct Or Delete Your Information</h2>
      <p className="text-muted leading-relaxed mb-6">
        Ask me what I hold about you and I will tell you. Ask me to correct it or delete it and I will, except for records I have to keep by law, such as invoices. The same goes for a sample page I made for your business: ask and I will take it down.
      </p>
      <h2 className="font-display font-semibold text-xl mt-8 mb-3">Contact</h2>
      <p className="text-muted leading-relaxed">
        Text or call 0468 825 328, or email{' '}
        <a href="mailto:ontheedgeai@ontheedgeau.com" className="text-primary hover:underline">ontheedgeai@ontheedgeau.com</a>.
      </p>
    </div>
  )
}
