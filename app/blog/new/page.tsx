import {redirect} from 'next/navigation';
import {isAdmin} from '@/lib/session';
import PostForm from '@/components/PostForm';
import {createPost} from './actions';

export default async function NewPostPage() {
  if (!(await isAdmin())) redirect('/login');

  return (
    <main className='max-w-2xl mx-auto px-6 py-12'>
      <h1 className='font-display text-5xl uppercase'>New Post</h1>
      <PostForm action={createPost} submitLabel='Publish' />
    </main>
  );
}
