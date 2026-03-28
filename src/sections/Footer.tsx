import { Shield, Github, Twitter, Mail, ExternalLink } from 'lucide-react';

const links = {
  resources: [
    { label: 'Privacy Guides', href: '#' },
    { label: 'Security Tools', href: '#' },
    { label: 'Encryption 101', href: '#' },
    { label: 'Threat Database', href: '#' },
  ],
  community: [
    { label: 'Discord Server', href: '#' },
    { label: 'Reddit', href: '#' },
    { label: 'Matrix', href: '#' },
    { label: 'Signal Group', href: '#' },
  ],
  about: [
    { label: 'Our Mission', href: '#' },
    { label: 'Contributors', href: '#' },
    { label: 'Transparency', href: '#' },
    { label: 'Contact', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative w-full bg-alert-dark border-t border-white/10 z-70">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-alert-red to-transparent" />

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-alert-red rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-black" />
              </div>
              <span className="font-heading font-bold text-2xl text-white">
                PRIVACY
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mb-6">
              A digital manifesto for the privacy-conscious. We believe privacy is a 
              fundamental human right, not a privilege. Join the fight against surveillance.
            </p>
            {/* Social links */}
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-alert-red hover:text-black transition-all duration-300"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-alert-red hover:text-black transition-all duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-alert-red hover:text-black transition-all duration-300"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-heading font-bold text-white mb-6 uppercase tracking-wider text-sm">
              Resources
            </h4>
            <ul className="space-y-3">
              {links.resources.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    className="text-white/50 text-sm hover:text-alert-red transition-colors flex items-center gap-2 group"
                  >
                    {link.label}
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="font-heading font-bold text-white mb-6 uppercase tracking-wider text-sm">
              Community
            </h4>
            <ul className="space-y-3">
              {links.community.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    className="text-white/50 text-sm hover:text-alert-red transition-colors flex items-center gap-2 group"
                  >
                    {link.label}
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-heading font-bold text-white mb-6 uppercase tracking-wider text-sm">
              About
            </h4>
            <ul className="space-y-3">
              {links.about.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    className="text-white/50 text-sm hover:text-alert-red transition-colors flex items-center gap-2 group"
                  >
                    {link.label}
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-white/40 text-xs">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>All systems operational</span>
            <span className="mx-2">|</span>
            <span>Encrypted connection</span>
          </div>
          
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} Privacy Awareness. No rights reserved. 
            Copy, share, spread the message.
          </p>

          <div className="flex items-center gap-4 text-white/40 text-xs">
            <a href="#" className="hover:text-alert-red transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-alert-red transition-colors">Terms</a>
          </div>
        </div>

        {/* Warning message */}
        <div className="mt-8 text-center">
          <p className="text-alert-red/60 text-xs uppercase tracking-widest">
            ⚠ This website does not track you. No cookies. No analytics. No bullshit. ⚠
          </p>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-alert-red/5 rounded-full blur-3xl" />
      <div className="absolute top-0 right-0 w-48 h-48 bg-alert-red/5 rounded-full blur-3xl" />
    </footer>
  );
}
