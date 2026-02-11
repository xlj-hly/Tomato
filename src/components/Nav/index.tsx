import Link from 'next/link';
import './index.css';

const NavLogo = () => {
  return (
    <>
      <Link href="/">
        <div style={{ display: 'flex' }}>
          <div>to</div>
          <div className="italic">m</div>
          <div>ato</div>
        </div>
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
  const dev = 0;
  return (
    <>
      <nav style={dev ? { borderBottom: '1px solid red' } : {}}>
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
