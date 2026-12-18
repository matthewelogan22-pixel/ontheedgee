import { useEffect } from 'react'
import { Link } from 'react-router-dom'

const H = ({ children }) => <h2 className="font-display font-semibold text-xl mt-10 mb-3">{children}</h2>
const P = ({ children }) => <p className="text-ink leading-relaxed mb-4">{children}</p>

export default function Terms() {
  useEffect(() => {
    document.title = 'Terms | On The Edge'
  }, [])
  return (
    <div className="min-h-screen bg-background text-ink px-6 py-16 max-w-3xl mx-auto">
      <Link to="/" className="inline-block text-muted hover:text-ink transition mb-12 text-sm underline underline-offset-4">
        Back to home
      </Link>
      <h1 className="font-display font-bold text-4xl mb-4">Terms</h1>
      <p className="text-muted leading-relaxed mb-8">Plain words, no fine print. Last updated 17 December 2026.</p>

      <H>Who you are dealing with</H>
      <P>On The Edge is Matthew Logan, a sole trader on the Gold Coast, Queensland, ABN 30 257 537 267. Text or call 0468 825 328, or email ontheedgeai@ontheedgeau.com. Using this site or buying a service means you accept these terms. If a signed agreement says something different, the agreement wins.</P>

      <H>Prices</H>
      <P>Every price on this site is the full price. No GST is added, because On The Edge is not registered for GST. The Get Found plan is $299 when your site goes live, then $79 a month. The $299 is invoiced when the site goes live on your own domain, not upfront. A full first year comes to $1,247. Own It is $999 once, which includes the first 12 months of hosting and care, then $29 a month. The Google Profile Fix is $350 once. Quick jobs are quoted as fixed prices before any work starts.</P>
      <P>Customers outside Australia: the prices on the <a href="/us" className="underline underline-offset-4">rest-of-the-world page</a> are in US dollars, and no Australian GST is added to them.</P>

      <H>Referral partners</H>
      <P>Some clients come to On The Edge through a partner business, such as a sign writer, printer, bookkeeper or accountant. If a partner introduced you, On The Edge pays that partner a referral fee of $250 (including any GST) after your first payment. You pay nothing extra for this: the price is the same with or without a partner. The partner's name is written on your agreement so you know who was paid, and a bookkeeper or accountant who refers you must also tell you about the fee under their own professional rules.</P>

      <H>The free sample</H>
      <P>A sample homepage is free and carries no obligation. It is built from the business's own public Google and Facebook listings. If you do not want it, nothing is owed and the sample is taken down. Prices, hours and services shown on a sample are examples until you confirm them.</P>

      <H>The 90-day enquiry guarantee (Get Found)</H>
      <P>If, within 90 days of your site going live on your own domain, it has not brought you a real enquiry, the $79 monthly fee pauses until one comes. A real enquiry is any one of: a call to the number on the site lasting 60 seconds or more, a message sent through the site's quote form with a name, a way to reply and a message you can act on, or a text or WhatsApp message to your business phone from a new customer. Enquiries from friends, family, existing customers, suppliers or salespeople do not count. While the fee is paused your site stays online. This promise sits alongside your rights under the Australian Consumer Law and does not replace them.</P>
      <P>How it works: at day 90 you show the call log and messages on your phone for the period, and we agree the count together. Paused months are not charged and do not count towards the 12 monthly payments that make the site's files yours. The guarantee covers the monthly fee only; the $299 paid when the site goes live is for work already done and is not refunded under it. It applies while the site, the Google Business Profile and the phone number on them stay as set up, and it does not apply to Own It, which has no monthly fee to pause.</P>

      <H>What you own</H>
      <P>Your domain is registered in your name with your ABN from day one, and it stays yours whatever happens. On Own It the site's files and copyright are yours from the start. On Get Found they are yours after 12 monthly payments, or earlier if On The Edge ends the agreement or fails to deliver. If you leave before then, you keep your domain, and you can take the files by paying the rest of the 12 payments, which is never more than $948. Your photos, words and logo stay yours at all times. Once the site's files are yours, a copy is yours to take within 30 days of asking.</P>

      <H>Term, and leaving</H>
      <P>Get Found has no lock-in. It runs month to month, and either side can end it with 30 days' notice. There is no exit fee, and you keep your domain. If On The Edge ends it or does not deliver, you owe nothing further and get your files. Either side can end the agreement for a serious breach that is not fixed within 14 days of being told about it. Own It's $29 a month, which starts after the first 12 months, has no term: cancel any time.</P>
      <P>The $79 a month is fixed for the first 12 months. Any later rise needs 30 days' written notice, and you can then leave without paying any fee.</P>

      <H>Your Google Business Profile</H>
      <P>A Business Profile is free from Google. What you pay On The Edge for is the work of setting it up and looking after it. You stay the owner of the profile; On The Edge works as a manager, never with your password, and only with your written OK before changes and before any reply to a review. If we part ways, you have exclusive control back within 7 business days, and a profile is never held over money. Google's own note on working with a third party is at support.google.com/business/answer/7163406.</P>

      <H>Hosting and changes</H>
      <P>Hosting, SSL and backups are included while a plan is active. Small text and photo changes are done within two business days, up to 30 minutes a month on Get Found. Bigger changes, extra pages, custom booking or payment systems, logos and online shops are quoted separately.</P>

      <H>Your rights</H>
      <P>Nothing in these terms takes away any right you have under the Australian Consumer Law, including the consumer guarantees. To the extent the law allows, On The Edge's liability for anything else is limited to the fees you paid in the 12 months before the claim, and does not extend to indirect loss such as lost profits.</P>

      <H>Privacy</H>
      <P>Details you send through this site are used only to reply to you and to build what you asked for. They are never sold or shared for marketing. More in the <Link to="/privacy" className="underline underline-offset-4">privacy policy</Link>.</P>

      <H>Questions</H>
      <P>Text or call 0468 825 328, or email ontheedgeai@ontheedgeau.com.</P>
    </div>
  )
}
