import Link from 'next/link';

const NavLogo = () => {
  return (
    <>
      <Link href="/">
        <div>Silhouette</div>
      </Link>
    </>
  );
};

const Nav = () => {
  const props = {
    logo: <NavLogo />,
    links: [
      { href: '/', label: 'Index' },
      { href: '/archive', label: 'Archive' },
      { href: '/contact', label: 'Contact' },
      { href: '/dev', label: 'Dev' },
    ],
  };
  return (
    <>
      <nav style={{ borderBottom: '1px solid red' }}>
        <div className="nav-logo">{props.logo}</div>
        <div className="nav-links">
          {props.links.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
};

export default Nav;
