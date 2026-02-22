import Link from 'next/link';

const navItems = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/users', label: 'Users' },
  { href: '/settings', label: 'Settings' },
];

export function Sidebar(): JSX.Element {
  return (
    <aside className="sidebar">
      <h2>Care Platform Admin</h2>
      <nav>
        {navItems.map((item) => (
          <Link href={item.href} key={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
