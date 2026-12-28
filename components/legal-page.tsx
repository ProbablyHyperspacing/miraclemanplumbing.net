// Shared layout and text styles for the legal pages (/privacy, /terms).

export function LegalPage({
  title,
  effectiveDate,
  children,
}: {
  title: string
  effectiveDate: string
  children: React.ReactNode
}) {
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
              {title}
            </h1>
            <p className="text-xl mt-4 text-white/90">Effective {effectiveDate}</p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
          <div className="max-w-3xl mx-auto">{children}</div>
        </div>
      </section>
    </div>
  )
}

export function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="text-2xl md:text-3xl font-bold text-[#0B2545] mt-12 mb-4">{children}</h2>
}

export function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg md:text-xl font-semibold text-[#0B2545] mt-6 mb-2">{children}</h3>
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="text-gray-700 leading-relaxed mb-4">{children}</p>
}

export function UL({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed mb-4">{children}</ul>
}

export function A({ href, children }: { href: string; children: React.ReactNode }) {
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

// The business contact block that ends each legal page.
export function ContactBlock({ email, phone }: { email: string; phone: string }) {
  const digits = phone.replace(/\D/g, '')
  return (
    <address className="not-italic text-gray-700 leading-relaxed">
      Miracle Man Plumbing Inc.
      <br />
      3501 N Dale Dr
      <br />
      Prescott Valley, AZ 86314
      <br />
      Email: <A href={`mailto:${email}`}>{email}</A>
      <br />
      Phone: <A href={`tel:+1${digits}`}>{phone}</A>
    </address>
  )
}
