import { Twitter, Youtube, Twitch, MessageSquare } from 'lucide-react';

const links = [
  { label: 'Политика конфиденциальности', href: '#' },
  { label: 'Условия использования', href: '#' },
  { label: 'Контакты', href: '#' },
];

const socials = [
  { icon: Twitter, label: 'Twitter', href: 'https://twitter.com' },
  { icon: Youtube, label: 'YouTube', href: 'https://youtube.com' },
  { icon: Twitch, label: 'Twitch', href: 'https://twitch.tv' },
  { icon: MessageSquare, label: 'Discord', href: 'https://discord.com' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-graphite-950/80">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <a
            href="#"
            className="font-heading text-xl font-bold uppercase tracking-widest text-white"
          >
            Counter-<span className="text-accent-orange">Strike</span> 2
          </a>

          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-slate-400 transition-colors hover:text-accent-orange"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="rounded-md border border-white/10 p-2.5 text-slate-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-orange/50 hover:text-accent-orange"
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-white/5 pt-6 text-center">
          <p className="text-xs leading-relaxed text-slate-500">
            © 2026. Фанатский лендинг. Counter-Strike 2 и Valve являются
            товарными знаками Valve Corporation. Сайт не связан с Valve и не
            одобрен ею.
          </p>
        </div>
      </div>
    </footer>
  );
}
