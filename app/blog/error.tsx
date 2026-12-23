'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className='max-w-2xl mx-auto px-6 py-12'>
      <h1 className='text-2xl font-bold'>Something went wrong</h1>
      <p className='mt-2 text-muted'>{error.message}</p>
      <button
        onClick={reset}
        className='mt-4 rounded border px-4 py-2 hover:border-accent'
      >
        Try again
      </button>
    </main>
  );
}
