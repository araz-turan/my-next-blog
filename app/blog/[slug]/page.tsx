import {notFound} from 'next/navigation';
import {getPostBySlug} from '@/lib/posts';
import LikeButton from '@/components/LikeButton';
import DislikeButton from '@/components/DislikeButton';
import Image from 'next/image';
import Link from 'next/link';
import DeleteButton from '@/components/DeleteButton';
import {isAdmin} from '@/lib/session';
import {removePost} from './actions';

export default async function PostPage({
  params,
}: {
  params: Promise<{slug: string}>;
}) {
  const {slug} = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const admin = await isAdmin();

  return (
    <main className='max-w-2xl mx-auto px-6 py-12'>
      <h1 className='font-display text-5xl'>{post.title}</h1>
      {admin && (
        <div className='mt-4 flex items-center gap-3'>
          <Link
            href={`/blog/${post.slug}/edit`}
            className='rounded border px-3 py-1 hover:border-accent'
          >
            Edit
          </Link>
          <form action={removePost.bind(null, post.slug)}>
            <DeleteButton />
          </form>
        </div>
      )}
      <p className='mt-6 whitespace-pre-line text-lg leading-8'>{post.content}</p>
      <LikeButton />
      <DislikeButton />

      {post.coverImage && (
        <Image
          src={post.coverImage}
          alt={post.title}
          width={800}
          height={400}
          priority
          className='mt-6 h-64 w-full rounded object-cover'
        />
      )}
    </main>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{slug: string}>;
}) {
  const {slug} = await params;
  const post = await getPostBySlug(slug);

  return {
    title: post?.title ?? 'Post not found',
    description: post?.excerpt,
  };
}
