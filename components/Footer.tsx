import { Logo } from "./Logo";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "./SocialStrip";

// PLACEHOLDER: real FSSAI licence number (14 digits) and privacy policy URL.
const FSSAI_LICENCE = "XXXXXXXXXXXXXX";
const PRIVACY_URL = "#privacy";

export function Footer() {
  return (
    <footer className="on-dark border-t-[3px] border-navy bg-navy py-14 text-white">
      <div className="wrap flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-md">
          <Logo size="md" />
          <p className="mt-5 text-lg leading-relaxed text-cream">
            Putting real protein into the comfort food India already loves.
          </p>
        </div>

        <ul className="space-y-3 text-base">
          <li>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-butter underline-offset-4 hover:underline"
            >
              Instagram {INSTAGRAM_HANDLE}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={PRIVACY_URL} id="privacy" className="underline-offset-4 hover:underline">
              Privacy policy
            </a>
          </li>
          <li className="text-cream">FSSAI Lic. No. {FSSAI_LICENCE}</li>
        </ul>
      </div>
      <div className="wrap mt-10">
        <p className="border-t border-white/25 pt-6 text-sm text-cream">
          © {new Date().getFullYear()} Yumzo. Made in India.
        </p>
      </div>
    </footer>
  );
}
