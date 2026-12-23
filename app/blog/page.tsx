import PostList from '@/components/PostList';
import {getPosts} from '@/lib/posts';

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <main className='max-w-2xl mx-auto px-6 py-12'>
      <h1 className='font-display text-5xl uppercase'>Blog</h1>
      {posts.length === 0 ? (
        <p className='mt-6 text-muted'>No posts yet.</p>
      ) : (
        <PostList posts={posts} total={posts.length} />
      )}
    </main>
  );
}
