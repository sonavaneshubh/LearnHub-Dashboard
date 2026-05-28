import { PageTransition } from "@/components/ui/PageTransition"
import { SettingsProfile } from "@/components/cards/SettingsProfile"
import { SettingsSection } from "@/components/cards/SettingsSection"

export default function SettingsPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl p-4 md:p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">Settings</h1>
          <p className="mt-1 text-sm text-zinc-500">Manage your account and preferences</p>
        </div>

        <div className="space-y-4">
          <SettingsProfile />
          <SettingsSection
            title="Notifications"
            items={[
              { label: "Course reminders", enabled: true },
              { label: "Weekly digest", enabled: false },
              { label: "Streak alerts", enabled: true },
            ]}
          />
          <SettingsSection
            title="Preferences"
            items={[
              { label: "Dark mode", enabled: true },
              { label: "Compact view", enabled: false },
            ]}
          />
        </div>
      </div>
    </PageTransition>
  )
}
