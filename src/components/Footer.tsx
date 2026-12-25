import { ExternalLink } from 'lucide-react';
import type { PageId } from './Header';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const OFFICIAL_PORTALS = [
  { name: 'UPSC (NDA & CDS)', url: 'https://upsc.gov.in' },
  { name: 'Join Indian Army', url: 'https://joinindianarmy.nic.in' },
  { name: 'Join Indian Navy', url: 'https://joinindiannavy.gov.in' },
  { name: 'Agnipath Vayu (IAF)', url: 'https://agnipathvayu.cdac.in' },
  { name: 'Indian Coast Guard', url: 'https://joinindiancoastguard.cdac.in' },
  { name: 'AFMC Pune', url: 'https://afmc.nic.in' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#E2DDD3] bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-xl font-semibold text-[#1C1917]"
            >
              RakshaPath
            </button>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#57534E]">
              An independent editorial handbook helping Class 12 and B.Tech students
              discover direct officer, technical, medical, and enlisted careers across
              India’s uniformed defence services.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#78716C]">
              Age limits, cut-offs, and retirement schedules are for general planning.
              Always confirm current eligibility in the official recruitment notification.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#1C1917]">
              Handbook Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#57534E]">
              <li><button type="button" onClick={() => onNavigate('home')} className="hover:text-[#1C1917]">Home &amp; Search</button></li>
              <li><button type="button" onClick={() => onNavigate('services')} className="hover:text-[#1C1917]">Defence Services</button></li>
              <li><button type="button" onClick={() => onNavigate('eligibility')} className="hover:text-[#1C1917]">Eligibility &amp; Pathways</button></li>
              <li><button type="button" onClick={() => onNavigate('btech')} className="hover:text-[#1C1917]">B.Tech &amp; After B.Tech</button></li>
              <li><button type="button" onClick={() => onNavigate('retirement')} className="hover:text-[#1C1917]">Retirement &amp; Tenure</button></li>
              <li><button type="button" onClick={() => onNavigate('contact')} className="hover:text-[#1C1917]">Contact &amp; Helpdesks</button></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wide text-[#1C1917]">
              Official Recruiting Portals
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-[#57534E] sm:grid-cols-2">
              {OFFICIAL_PORTALS.map((portal) => (
                <li key={portal.url}>
                  <a
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#1B3B2B]"
                  >
                    {portal.name}
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#EFECE4] pt-6 text-xs text-[#78716C] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} RakshaPath. Informational reference for students.</p>
          <p>Shortlist and inquiries saved locally in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
