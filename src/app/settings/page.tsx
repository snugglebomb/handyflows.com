import { ThemeToggle } from "@/components/theme/theme-toggle";

export default function SettingsPage() {
  return (
    <main className="min-h-screen">
      {/* Global Navbar in layout */}

      <section className="max-w-4xl mx-auto py-16 px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Settings</h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">Manage appearance and preferences for your Handyflows experience.</p>
        </div>

        <div className="grid gap-8">
          {/* Appearance */}
          <div className="card-glass rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4">Appearance</h2>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Theme</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Toggle light or dark mode</div>
              </div>
              <ThemeToggle />
            </div>
          </div>

          {/* Notifications (placeholder) */}
          <div className="card-glass rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4">Notifications</h2>
            <p className="text-gray-600 dark:text-gray-300">Email preferences and alerts coming soon.</p>
          </div>

          {/* Privacy (placeholder) */}
          <div className="card-glass rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4">Privacy</h2>
            <p className="text-gray-600 dark:text-gray-300">Privacy controls and data export coming soon.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
