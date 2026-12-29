import { Part, TextPage } from '../Chrome.jsx'

export default function PrivacyPolicy() {
  return (
    <TextPage
      title="Privacy policy"
      lede="On The Edge is Matthew Logan, a sole trader on the Gold Coast, Queensland (ABN 30 257 537 267). This page says what information I collect, what I do with it, and how to have it corrected or deleted."
    >
      <Part title="What I Collect">
        <p>
          When you fill in a form here I get what you type: your mobile number and, if you add them, your business name and suburb. If you call, text or email me, I also have your number or email address and what you told me. I do not sell your information.
        </p>
      </Part>
      <Part title="Visit Counts">
        <p>
          I use Vercel Web Analytics to count visits to this website: which pages are viewed, the referring site, and the country and type of device. It does not use cookies and does not identify you personally.
        </p>
      </Part>
      <Part title="Who Else Handles It">
        <p>
          Forms on this site are sent to me through Formspree, and the site is hosted by Vercel. Fonts load from Google. These companies may handle the information outside Australia.
        </p>
      </Part>
      <Part title="How I Use It">
        <p>
          I use your information to reply to you, build your sample and do the work you ask for. I will not send you unrelated marketing without your consent. If I text you, reply STOP and I will not message you again.
        </p>
      </Part>
      <Part title="See, Correct Or Delete Your Information">
        <p>
          Ask me what I hold about you and I will tell you. Ask me to correct it or delete it and I will, except for records I have to keep by law, such as invoices. The same goes for a sample page I made for your business: ask and I will take it down.
        </p>
      </Part>
      <Part title="Contact">
        <p>
          Text or call 0468 825 328, or email{' '}
          <a href="mailto:ontheedgeai@ontheedgeau.com">ontheedgeai@ontheedgeau.com</a>.
        </p>
      </Part>
    </TextPage>
  )
}
