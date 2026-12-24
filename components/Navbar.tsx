import Link from 'next/link';
import {isAdmin} from '@/lib/session';
import {logout} from '@/app/login/actions';

export default async function Navbar() {
  const admin = await isAdmin();
  return (
    <header>
      <nav className='max-w-2xl mx-auto px-6 py-4 flex flex-wrap gap-6'>
        <Link href='/' className='mr-auto font-display text-2xl uppercase'>
          My Blog<span className='text-accent'>.</span>
        </Link>
        <Link href='/blog' className='self-center hover:text-accent'>
          Blog
        </Link>
        <Link href='/about' className='self-center hover:text-accent'>
          About
        </Link>
        {admin && (
          <Link href='/blog/new' className='self-center hover:text-accent'>
            New Post
          </Link>
        )}
        {admin ? (
          <form action={logout} className='self-center'>
            <button className='text-muted hover:text-accent'>Logout</button>
          </form>
        ) : (
          <Link
            href='/login'
            className='self-center text-muted hover:text-accent'
          >
            Login
          </Link>
        )}
      </nav>
      <div className='kerb' />
    </header>
  );
}
