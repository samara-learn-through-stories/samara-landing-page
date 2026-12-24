import { useLanguage } from "./i18n.jsx";
import { SOCIALS } from "./socials.js";
import { SocialIcon } from "./SocialIcons.jsx";

export default function Footer() {
  const { t, locale } = useLanguage();
  const isFr = locale === "fr";

  return (
    <footer className="foot">
      <nav className="foot-social" aria-label={t("footer.social")}>
        {SOCIALS.map((s) => (
          <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer">
            <SocialIcon id={s.id} size={20} />
            <span>{s.name}</span>
          </a>
        ))}
      </nav>
      <div className="foot-bar">
        <div className="foot-left">
          <span className="foot-copy">&copy;2026 built by</span>
          <img src="/logo.png" alt="Samara" width="18" height="18" className="foot-logo" />
          <span className="foot-name">Samara</span>
        </div>
        <div className="foot-right">
          <a href="/support">Support</a>
          <a href="/privacy">{isFr ? "Confidentialité" : "Privacy"}</a>
          <a href="/terms">{isFr ? "CGU" : "Terms"}</a>
        </div>
      </div>
    </footer>
  );
}
