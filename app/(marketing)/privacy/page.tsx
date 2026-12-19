import { Metadata } from 'next'
import { SITE_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Privacy Policy | Miracle Man Plumbing - Prescott Valley, AZ',
  description:
    'How Miracle Man Plumbing collects, uses, and protects your information when you visit our website, book service, call us, or respond to our ads.',
}

// Shown at the top of the policy. Change it whenever the policy text changes.
const EFFECTIVE_DATE = 'December 19, 2026'

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="text-2xl md:text-3xl font-bold text-[#0B2545] mt-12 mb-4">{children}</h2>
}

function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg md:text-xl font-semibold text-[#0B2545] mt-6 mb-2">{children}</h3>
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-gray-700 leading-relaxed mb-4">{children}</p>
}

function UL({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed mb-4">{children}</ul>
}

function A({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      className="text-[#0B2545] font-medium underline underline-offset-2 hover:text-[#C08222]"
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

export default function PrivacyPolicyPage() {
  const phoneDigits = SITE_CONFIG.phone.replace(/\D/g, '')

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[30vh] flex items-center bg-gradient-to-br from-[#0B2545] via-[#0B2545] to-[#EDB23A]">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/Miracle-Man-Site-Header-Background.jpg')" }}
        ></div>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 container mx-auto px-8 md:px-12 lg:px-16">
          <div className="text-center text-white">
            <h1 className="text-[1.75rem] md:text-[2.25rem] lg:text-[2.75rem] font-bold leading-tight text-white">
              PRIVACY POLICY
            </h1>
            <p className="text-xl mt-4 text-white/90">Effective {EFFECTIVE_DATE}</p>
          </div>
        </div>
      </section>

      {/* Policy */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
          <div className="max-w-3xl mx-auto">
            <P>
              Miracle Man Plumbing Inc. (&ldquo;Miracle Man Plumbing,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) is a
              plumbing company in Prescott Valley, Arizona. This policy explains what information we collect when you
              visit www.miraclemanplumbing.net, call or text us, book a service, apply for a job, or respond to one of
              our ads on Facebook, Instagram, Google, or ChatGPT, and how we use and protect it.
            </P>

            <H2>Information we collect</H2>

            <H3>Information you give us</H3>
            <UL>
              <li>
                <strong>Contact form:</strong> your name, email address, phone number, the service you need, and your
                message.
              </li>
              <li>
                <strong>Online booking:</strong> your name, phone number, email address, service address, details about
                the job, and the appointment time you choose.
              </li>
              <li>
                <strong>Ad lead forms:</strong> the answers you submit in a lead form inside one of our Facebook,
                Instagram, or Google ads, such as your name, phone number, email address, ZIP code or address, and the
                service you&rsquo;re interested in.
              </li>
              <li>
                <strong>Phone calls and texts:</strong> your phone number and anything you tell us. Some phone numbers
                on our website and in our ads are tracking numbers that show us which ad or page led to your call.
                Calls may be recorded for quality and training.
              </li>
              <li>
                <strong>Job applications:</strong> your name, email address, phone number, work experience, whether you
                have a driver&rsquo;s license, a link to your resume, and any notes you add.
              </li>
            </UL>

            <H3>Information collected automatically</H3>
            <P>
              When you visit our website, we and our advertising and analytics partners automatically collect some
              information using cookies, pixels, and similar tools. This includes your IP address, browser and device
              type, the pages you visit, the website or ad that brought you here, and actions you take on the site, such
              as tapping a phone number, sending a form, or booking an appointment.
            </P>

            <H2>Cookies, pixels, and advertising</H2>
            <P>Our website uses these tools:</P>
            <UL>
              <li>
                <strong>Google Tag Manager and Google Analytics</strong> help us understand how visitors use our
                website. Learn{' '}
                <A href="https://policies.google.com/technologies/partner-sites">
                  how Google uses information from sites that use its services
                </A>
                .
              </li>
              <li>
                <strong>Google Ads</strong> measures which of our Google ads lead to calls, form sends, and bookings,
                and may be used to show our ads to people who have visited our website.
              </li>
              <li>
                <strong>Meta Pixel</strong> measures which of our Facebook and Instagram ads lead to calls, form sends,
                and bookings, and may be used to show our ads to people who have visited our website.
              </li>
              <li>
                <strong>ChatGPT ads measurement pixel (OpenAI)</strong> measures whether our ads in ChatGPT lead to
                visits, calls, form sends, and bookings.
              </li>
              <li>
                <strong>Vercel Analytics</strong> gives us traffic and page-speed statistics for our website.
              </li>
              <li>
                <strong>ServiceTitan</strong> runs our online booking tool.
              </li>
              <li>
                <strong>Google Maps</strong> shows the service-area maps on some pages.
              </li>
            </UL>
            <P>
              Third-party vendors, including Google and Meta, use cookies to show ads based on your past visits to our
              website and other websites. You can opt out of personalized ads from Google at{' '}
              <A href="https://adssettings.google.com">Google Ads Settings</A>, from Meta in your{' '}
              <A href="https://www.facebook.com/adpreferences">Facebook ad preferences</A>, and from many other
              advertisers at <A href="https://optout.aboutads.info">aboutads.info</A> and{' '}
              <A href="https://optout.networkadvertising.org">networkadvertising.org</A>. You can also block or delete
              cookies in your browser settings. Our website does not currently respond to &ldquo;Do Not Track&rdquo;
              browser signals.
            </P>

            <H2>Facebook, Instagram, and Google lead forms</H2>
            <P>
              When you fill out a lead form in one of our ads, the platform (Meta for Facebook and Instagram, or Google)
              sends us the answers you submit. We use them only to contact you about the service or offer in the ad and
              to schedule and provide that service. We don&rsquo;t sell them or share them with other businesses for
              their own marketing. The platform&rsquo;s own use of your information is covered by the{' '}
              <A href="https://www.facebook.com/privacy/policy">Meta Privacy Policy</A> and the{' '}
              <A href="https://policies.google.com/privacy">Google Privacy Policy</A>.
            </P>

            <H2>How we use your information</H2>
            <UL>
              <li>To answer your questions and give you estimates.</li>
              <li>To schedule and perform plumbing work, and to send appointment confirmations, reminders, and invoices.</li>
              <li>To follow up on estimates and completed work, and to ask for reviews.</li>
              <li>To send you occasional offers, if you agree to get them. You can opt out at any time.</li>
              <li>To measure and improve our ads and our website.</li>
              <li>To review job applications.</li>
              <li>To keep business records, follow the law, and prevent fraud.</li>
            </UL>

            <H2>Text messages</H2>
            <P>
              If you give us your mobile number, we may text you about your appointment, estimate, or service. Message
              frequency varies. Message and data rates may apply. Reply STOP to stop getting texts, or HELP for help.
            </P>
            <P>
              We do not sell or share your mobile number or your consent to receive texts with third parties or
              affiliates for their marketing. We share them only with the service providers that send our text
              messages.
            </P>

            <H2>How we share information</H2>
            <P>We do not sell your personal information. We share it only:</P>
            <UL>
              <li>
                <strong>With service providers that help us run our business</strong>, such as ServiceTitan (scheduling,
                customer records, calls, and texts), Vercel (website hosting), Resend (delivers website form
                submissions to us by email), and our email provider. They may use your information only to provide
                services to us.
              </li>
              <li>
                <strong>With advertising and analytics partners</strong> (Google, Meta, and OpenAI), through the
                cookies and pixels described above.
              </li>
              <li>
                <strong>When the law requires it</strong>, or to protect our rights, our customers, or the public.
              </li>
              <li>
                <strong>If our business is sold or merged</strong>, as part of that transaction.
              </li>
            </UL>

            <H2>How long we keep information</H2>
            <P>
              We keep customer information for as long as we need it to provide service, honor warranties, keep
              accurate job history, and meet tax and legal requirements. We keep job applications while we&rsquo;re
              hiring for the position and for a reasonable time after. You can ask us to delete your information
              sooner, as described below.
            </P>

            <H2>How we protect information</H2>
            <P>
              We use reasonable safeguards to protect your information. No website, email, or storage system is
              completely secure, so we can&rsquo;t guarantee absolute security.
            </P>

            <H2>Your choices and rights</H2>
            <UL>
              <li>
                You can ask to see, correct, or delete the personal information we have about you. We may need to
                confirm your identity first, and we may keep some records the law requires us to keep.
              </li>
              <li>You can opt out of marketing emails with the unsubscribe link, or by contacting us.</li>
              <li>You can stop text messages by replying STOP.</li>
              <li>You can limit cookies and personalized ads with the links and browser settings above.</li>
            </UL>
            <P>
              Some states give their residents more privacy rights. We will honor those rights as the law requires. To
              make a request, contact us using the information below.
            </P>

            <H2>Children&rsquo;s privacy</H2>
            <P>
              Our website and services are meant for adults. We do not knowingly collect personal information from
              children under 13. If you think a child has given us personal information, contact us and we will delete
              it.
            </P>

            <H2>Links to other websites</H2>
            <P>
              Our website links to other sites, such as Facebook, Instagram, and Google reviews. Their privacy
              practices are covered by their own policies, not this one.
            </P>

            <H2>Changes to this policy</H2>
            <P>
              We may update this policy from time to time. When we do, we will post the new version on this page and
              change the effective date at the top.
            </P>

            <H2>Contact us</H2>
            <P>If you have questions about this policy or want to make a privacy request, contact us:</P>
            <address className="not-italic text-gray-700 leading-relaxed">
              Miracle Man Plumbing Inc.
              <br />
              3501 N Dale Dr
              <br />
              Prescott Valley, AZ 86314
              <br />
              Email: <A href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</A>
              <br />
              Phone: <A href={`tel:+1${phoneDigits}`}>{SITE_CONFIG.phone}</A>
            </address>
          </div>
        </div>
      </section>
    </div>
  )
}
