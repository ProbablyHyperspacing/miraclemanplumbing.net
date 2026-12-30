import { Metadata } from 'next'
import { SITE_CONFIG } from '@/lib/constants'
import { A, ContactBlock, H2, H3, LegalPage, P, UL } from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Terms and Conditions | Miracle Man Plumbing - Prescott Valley, AZ',
  description:
    'Terms for text messages from Miracle Man Plumbing and for using www.miraclemanplumbing.net, including how to opt out of texts.',
}

export default function TermsPage() {
  return (
    // Change the effective date whenever these terms change.
    <LegalPage title="TERMS AND CONDITIONS" effectiveDate="December 30, 2026">
      <P>
        These terms cover text messages from Miracle Man Plumbing Inc. (&ldquo;Miracle Man Plumbing,&rdquo;
        &ldquo;we,&rdquo; &ldquo;us&rdquo;) and your use of www.miraclemanplumbing.net.
      </P>

      <H2>Text message terms</H2>

      <H3>What we text</H3>
      <P>Miracle Man Plumbing sends two kinds of text messages, and you agree to each one separately:</P>
      <UL>
        <li>
          <strong>Service texts</strong> about your service request, estimates, appointment confirmations and
          reminders, and service updates.
        </li>
        <li>
          <strong>Offer texts</strong> with occasional offers and specials. We send these only if you also check the
          separate box for offers.
        </li>
      </UL>

      <H3>How you sign up</H3>
      <P>
        You sign up by entering your mobile number and checking the box for service texts, the box for offer texts, or
        both, on the quote form on our website or on one of our Facebook, Instagram, or Google ad forms. Both boxes are
        optional and start unchecked. Agreeing to get texts is not a condition of buying anything from us.
      </P>

      <H3>How often, and what it costs</H3>
      <P>Message frequency varies. Message and data rates may apply.</P>

      <H3>How to stop</H3>
      <P>
        Reply <strong>STOP</strong> to any of our texts at any time to opt out. CANCEL, END, QUIT, and UNSUBSCRIBE also
        work. We will send one text to confirm you&rsquo;ve opted out, and then no more texts unless you sign up again.
      </P>

      <H3>Help</H3>
      <P>
        Reply <strong>HELP</strong> for help, or contact us at{' '}
        <A href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</A> or {SITE_CONFIG.phone}.
      </P>

      <H3>Carriers</H3>
      <P>Mobile carriers are not liable for delayed or undelivered messages.</P>

      <H3>Privacy</H3>
      <P>
        Our <A href="/privacy">Privacy Policy</A> explains how we handle your information. No mobile information will be
        shared with third parties or affiliates for marketing or promotional purposes.
      </P>

      <H2>Using our website</H2>
      <P>
        The information on this website is general information about our services. Prices, specials, and offers can
        change, and some offers have conditions that we will explain before any work begins.
      </P>

      <H2>Changes to these terms</H2>
      <P>
        We may update these terms from time to time. When we do, we will post the new version on this page and change
        the effective date at the top.
      </P>

      <H2>Contact us</H2>
      <ContactBlock email={SITE_CONFIG.email} phone={SITE_CONFIG.phone} />
    </LegalPage>
  )
}
