import Image from 'next/image';

export default function AboutPage() {
  return (
    <main className='max-w-2xl mx-auto px-6 py-12'>
      <h1 className='font-display text-5xl uppercase'>About</h1>
      <p className='mt-4 text-muted'>
        Hi, I&apos;m a developer learning Next.js by building this blog.
      </p>
      <Image
        src='/fernando.jpg'
        alt='Fernando'
        width={160}
        height={160}
        className='mt-6 size-40 rounded-full object-cover'
      />
    </main>
  );
}
