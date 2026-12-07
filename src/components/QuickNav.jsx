const LINKS = [
  { href: '#big-idea', label: '1 Big Idea' },
  { href: '#relation', label: '2 How They Link' },
  { href: '#value-chain', label: '3 Value Chain' },
  { href: '#dimensions', label: '4 Four Dimensions' },
  { href: '#practices', label: '5 Practices' },
  { href: '#compare', label: '6 Compare' },
  { href: '#quiz', label: '7 Quiz' },
];

/**
 * QuickNav
 *
 * Jump links to every numbered section, in reading order.
 * @returns {JSX.Element}
 */
export default function QuickNav() {
  return (
    <nav className="quicknav" aria-label="Quick navigation">
      {LINKS.map((link) => (
        <a key={link.href} href={link.href}>
          {link.label}
        </a>
      ))}
    </nav>
  );
}
