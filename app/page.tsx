import PostList from '@/components/PostList';
import {getPosts} from '@/lib/posts';

export default async function HomePage() {
  const posts = await getPosts();

  return (
    <main className='max-w-2xl mx-auto px-6 py-12'>
      <h1 className='font-display text-6xl uppercase'>
        Every post is one more lap.
      </h1>
      <p className='mt-4 text-muted'>I write about the things I learn.</p>

      <h2 className='mt-12 font-display text-2xl uppercase'>Latest posts</h2>
      <PostList posts={posts.slice(0, 3)} total={posts.length} />
    </main>
  );
}
