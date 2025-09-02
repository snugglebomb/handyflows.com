
'use client';
import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";

export default function AccountClient({ userEmail, userName }: { userEmail?: string; userName?: string|null }) {
  const { data: session, status } = useSession();

  // If session is loading, avoid layout shift
  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-700 dark:text-gray-300">
        <div className="animate-pulse">Loading your account…</div>
      </div>
    );
  }

  // If NOT signed in, show a focused sign-in CTA
  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full card-glass glow-border rounded-2xl p-8">
          <h1 className="text-3xl font-extrabold text-center mb-3">Account</h1>
          <p className="text-center text-gray-600 dark:text-gray-300 mb-6">Sign in to your Handyflows account to access your profile, activity, and tools.</p>
          <button
            onClick={() => signIn()}
            className="w-full btn-primary py-3"
          >
            Sign in
          </button>
          <div className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
            By continuing you agree to our
            {" "}
            <Link href="/terms" className="underline underline-offset-2">Terms</Link>
            {" "}and{" "}
            <Link href="/privacy" className="underline underline-offset-2">Privacy</Link>.
          </div>
          <div className="mt-6 text-center">
            <Link href="/settings" className="btn-primary px-4 py-2 inline-block">Settings</Link>
          </div>
        </div>
      </div>
    );
  }

  // Signed-in view
  const name = session.user?.name ?? userName ?? "HandyFlows User";
  const email = session.user?.email ?? userEmail ?? "user@handyflows.com";
  const initial = (name?.[0] || 'G').toUpperCase();

  return (
    <div className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="text-center text-4xl md:text-5xl font-extrabold mb-2">Your Account</h1>
        <p className="text-center text-gray-600 dark:text-gray-400">Manage your profile, activity, and settings</p>
      </div>

      <div className="max-w-5xl mx-auto px-4 pb-20 grid gap-8 md:grid-cols-3">
        {/* Profile Card */}
        <div className="md:col-span-1 card-glass rounded-3xl p-6">
          <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-2xl font-bold mb-4">
            {initial}
          </div>
          <div className="space-y-1">
            <div className="text-xl font-semibold">{name}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">{email}</div>
          </div>
          <button
            onClick={() => signOut()}
            className="mt-6 w-full btn-primary py-2.5"
          >
            Sign out
          </button>
        </div>

        {/* Stats + Shortcuts */}
        <div className="md:col-span-2 grid gap-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { label: 'Posts', value: 0 },
              { label: 'Events', value: 0 },
              { label: 'Items Sold', value: 0 },
              { label: 'Items Bought', value: 0 },
            ].map((s) => (
              <div key={s.label} className="card-glass rounded-2xl p-4 text-center">
                <div className="text-2xl font-bold" style={{color:'var(--accent)'}}>{s.value}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="card-glass rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-3">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-3">
                <Link href="/feed" className="btn-primary py-2 text-center">View Feed</Link>
                <Link href="/events" className="btn-primary py-2 text-center">Find Events</Link>
                <Link href="/marketplace" className="btn-primary py-2 text-center">Marketplace</Link>
                <Link href="/post" className="btn-primary py-2 text-center">Create Post</Link>
              </div>
            </div>

            <div className="card-glass rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-3">Account Settings</h2>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <li>• Profile details (name, avatar)</li>
                <li>• Notification preferences</li>
                <li>• Privacy & visibility</li>
                <li>• Connected accounts</li>
                <li>
                  <Link href="/settings" className="btn-primary py-2 text-center block mt-2">Settings Page</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
