import Link from 'next/link';

export default ({ pathname }) =>
  <header>
    <Link href="/" className={pathname === '/' && 'is-active'}>Home</Link>{' '}
    <Link href="/about" className={pathname === '/about' && 'is-active'}>About</Link>
  </header>;
