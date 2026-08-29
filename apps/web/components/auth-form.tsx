'use client';
import type { AuthResponse } from '@cybermentor/types';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { api, saveAuth } from '../lib/api';
export function AuthForm({ mode }: { mode: 'login' | 'signup' }) {
  const router = useRouter(); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setBusy(true); setError(''); const fields = Object.fromEntries(new FormData(event.currentTarget)); try { saveAuth(await api<AuthResponse>(`/auth/${mode}`, { method: 'POST', body: JSON.stringify(fields) })); router.push('/chat'); } catch (cause) { setError(cause instanceof Error ? cause.message : 'Something went wrong'); } finally { setBusy(false); } }
  const signup = mode === 'signup';
  return <main className="grid min-h-screen place-items-center px-6"><form onSubmit={submit} className="w-full max-w-md rounded-3xl border border-slate-700 bg-slate-950/70 p-8 shadow-2xl"><p className="text-sm font-semibold text-cyan">CYBERMENTOR AI</p><h1 className="mt-3 text-3xl font-bold">{signup ? 'Create your account' : 'Welcome back'}</h1><p className="mt-2 text-slate-400">{signup ? 'Your cybersecurity learning path starts here.' : 'Continue learning with Maya.'}</p><div className="mt-7 space-y-4">{signup && <input name="name" placeholder="Name" autoComplete="name" />}<input required name="email" type="email" placeholder="Email" autoComplete="email" /><input required minLength={8} name="password" type="password" placeholder="Password (8+ characters)" autoComplete={signup ? 'new-password' : 'current-password'} /></div>{error && <p className="mt-4 text-sm text-red-400">{error}</p>}<button disabled={busy} className="mt-6 w-full">{busy ? 'Please wait…' : signup ? 'Create account' : 'Sign in'}</button><p className="mt-5 text-center text-sm text-slate-400">{signup ? 'Already have an account?' : 'New here?'} <Link className="text-cyan" href={signup ? '/login' : '/signup'}>{signup ? 'Sign in' : 'Create account'}</Link></p></form></main>;
}
