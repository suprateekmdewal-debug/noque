import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#FAF6EE] border-t border-[#E4DAC0] py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <span className="font-syne font-bold text-2xl gradient-text">GoodbyeQ</span>
            <p className="text-[#C9A227] text-sm mt-2 font-semibold font-dm-sans">
              <span className="en">Let&apos;s value time — yours and ours.</span>
              <span className="hi">Time ki kadar karein — aapka bhi, hamara bhi.</span>
            </p>
            <p className="text-[#6E7D64] text-xs mt-3 font-dm-sans">
              A FutureUnboxxed India Brand
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-syne font-semibold text-sm text-[#1F2A22] mb-4 uppercase tracking-wider">Pages</h4>
            <ul className="space-y-2">
              {[
                { href: "/how-it-works", labelEn: "How It Works", labelHi: "Kaise Kaam Karta Hai" },
                { href: "/pricing", labelEn: "Pricing", labelHi: "Pricing" },
                { href: "/contact", labelEn: "Contact", labelHi: "Contact" },
                { href: "/privacy", labelEn: "Privacy Policy", labelHi: "Privacy Policy" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#5B6B55] hover:text-[#1F2A22] text-sm transition-colors font-dm-sans"
                  >
                    <span className="en">{link.labelEn}</span>
                    <span className="hi">{link.labelHi}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-syne font-semibold text-sm text-[#1F2A22] mb-4 uppercase tracking-wider">Connect</h4>
            <a
              href="https://wa.me/917073265666?text=Hi%20GoodbyeQ%2C%20I%20want%20to%20know%20more"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whatsapp-btn px-4 py-2 rounded-full text-sm font-semibold"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <span className="en">WhatsApp Us</span>
              <span className="hi">WhatsApp Karo</span>
            </a>
          </div>
        </div>

        <div className="border-t border-[#E4DAC0] pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-[#6E7D64] text-xs font-dm-sans">
            © 2026 FutureUnboxxed India. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-[#6E7D64] hover:text-[#5B6B55] text-xs transition-colors font-dm-sans">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
