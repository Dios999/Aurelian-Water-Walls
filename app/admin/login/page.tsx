import { redirect } from 'next/navigation';
import { signIn } from '@/auth';
import { auth } from '@/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default async function AdminLoginPage() {
  const session = await auth();
  if (session?.user) redirect('/admin');

  return (
    <div className="container-shell flex min-h-screen items-center justify-center py-24">
      <form
        action={async (formData) => {
          'use server';
          await signIn('credentials', formData);
        }}
        className="glass-card w-full max-w-md space-y-5 p-8"
      >
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Admin Login</p>
          <h1 className="mt-2 font-display text-4xl text-charcoal">Studio access</h1>
        </div>
        <div>
          <Label>Email</Label>
          <Input name="email" type="email" required />
        </div>
        <div>
          <Label>Password</Label>
          <Input name="password" type="password" required />
        </div>
        <Button type="submit" className="w-full" size="lg">Sign In</Button>
      </form>
    </div>
  );
}
