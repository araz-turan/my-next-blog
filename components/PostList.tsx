import Link from 'next/link';

type Props = {
  posts: {slug: string; title: string; excerpt: string}[];
  total: number;
};

// Posts arrive newest first, so the lap number counts down.
export default function PostList({posts, total}: Props) {
  return (
    <ol className='mt-4 border-t-4 border-foreground'>
      {posts.map((post, index) => (
        <li key={post.slug} className='border-b border-line'>
          <Link href={`/blog/${post.slug}`} className='group flex gap-5 py-5'>
            <span className='w-10 font-display text-4xl text-muted group-hover:text-accent'>
              {total - index}
            </span>
            <span className='flex-1'>
              <span className='block font-display text-2xl group-hover:text-accent'>
                {post.title}
              </span>
              <span className='block text-muted'>{post.excerpt}</span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
