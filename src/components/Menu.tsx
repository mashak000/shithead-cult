import { NavigationMenu } from 'radix-ui';
import { HamburgerMenuIcon } from '@radix-ui/react-icons';
import { Link, useLocation } from 'react-router';

const pages = [
  { to: '/', label: 'Home' },
  { to: '/chart', label: 'Chart' },
  { to: '/profile', label: 'Profile' },
  { to: '/ranking', label: 'Ranking' },
  { to: '/house-rules', label: 'House rules' },
  { to: '/login', label: 'Log in' },
];

export default function Menu() {
  const { pathname } = useLocation();

  return (
    <NavigationMenu.Root aria-label="Main navigation" className="relative shrink-0">
      <NavigationMenu.List className="m-0 flex list-none p-0">
        <NavigationMenu.Item>
          <NavigationMenu.Trigger
            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 border-2 border-black bg-white px-1 py-2 text-sm font-semibold uppercase text-black hover:bg-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black data-[state=open]:bg-[var(--accent)]"
            onPointerMove={(event) => event.preventDefault()}
            onPointerLeave={(event) => event.preventDefault()}
          >
            <HamburgerMenuIcon aria-hidden="true" className="size-5" />
            Menu
          </NavigationMenu.Trigger>

          <NavigationMenu.Content
            className="absolute right-0 top-full z-50 mt-2 max-h-[calc(100dvh-5rem)] w-56 max-w-[calc(100vw-2rem)] overflow-y-auto border-2 border-black bg-white p-1 text-black shadow-[4px_4px_0_0_black]"
            onPointerLeave={(event) => event.preventDefault()}
          >
            <ul className="m-0 grid list-none gap-1 p-0">
              {pages.map(({ to, label }) => (
                <li key={to}>
                  <NavigationMenu.Link
                    asChild
                    active={pathname === to}
                    className="flex min-h-11 items-center px-3 py-2 text-sm font-semibold uppercase hover:bg-[var(--accent)] focus-visible:bg-[var(--accent)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-black data-[active]:bg-[var(--accent)]"
                  >
                    <Link to={to}>{label}</Link>
                  </NavigationMenu.Link>
                </li>
              ))}
            </ul>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}
