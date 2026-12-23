import Link from 'next/link';

export default function NotFound() {
  return (
    <main className='max-w-2xl mx-auto px-6 py-12'>
      <h1 className='font-display text-5xl uppercase'>404</h1>
      <p className='mt-2 text-muted'>This page could not be found.</p>
      <Link href='/' className='mt-4 inline-block underline'>
        Back to home
      </Link>
    </main>
  );
}
