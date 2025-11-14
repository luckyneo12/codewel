import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

type FooterLink = {
  title: string;
  links: { name: string; href: string }[];
};

const footerLinks: FooterLink[] = [
  {
    title: 'Product',
    links: [
      { name: 'Services', href: '/services' },
      { name: 'Pricing', href: '/pricing' },
      { name: 'Education', href: '/education' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About', href: '/about' },
      { name: 'Careers', href: '/careers' },
      { name: 'Contact', href: '/contact' },
    ],
  },
];

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/yourusername/finvestalgo',
    icon: Github,
  },
  {
    name: 'Twitter',
    href: 'https://twitter.com/finvestalgo',
    icon: Twitter,
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/company/finvestalgo',
    icon: Linkedin,
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com/finvestalgo',
    icon: Facebook,
  },
];

export default function Footer() {
  return (
    <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-xl font-bold">CodeWel</span>
            </Link>
            <p className="text-muted-foreground">
              Empowering traders with algorithmic strategies and market insights.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((item) => (
                <Button key={item.name} variant="ghost" size="icon" asChild>
                  <Link href={item.href} target="_blank" rel="noopener noreferrer">
                    <item.icon className="h-5 w-5" />
                    <span className="sr-only">{item.name}</span>
                  </Link>
                </Button>
              ))}
            </div>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title} className="space-y-4">
              <h3 className="text-sm font-semibold tracking-wider text-foreground uppercase">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="space-y-4">
            <h3 className="text-sm font-semibold tracking-wider text-foreground uppercase">
              Newsletter
            </h3>
            <p className="text-sm text-muted-foreground">
              Subscribe to our newsletter for the latest updates and trading insights.
            </p>
            <form className="flex space-x-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                required
              />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} CodeWel. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
