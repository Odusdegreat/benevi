import { ArrowLeft } from "lucide-react"

type PhoneSignupPageProps = {
  onBack: () => void
}

export default function PhoneSignupPage({ onBack }: PhoneSignupPageProps) {
  return (
    <div className="min-h-screen bg-[var(--app-shell)] px-5 py-9 text-white">
      <div className="mx-auto flex min-h-[calc(100vh-72px)] w-full max-w-sm flex-col">
        <div className="mb-12 flex items-center justify-between text-sm">
          <button
            type="button"
            onClick={onBack}
            className="flex size-8 items-center justify-center text-[var(--app-text-soft)] transition hover:text-white"
            aria-label="Go back"
          >
            <ArrowLeft className="size-4" />
          </button>
          <p className="pr-8 text-center text-[13px] font-medium text-white/85">
            Email Sign Up - Step 1 of 3
          </p>
        </div>

        <div className="space-y-4">
          <p className="text-[14px] font-medium text-white/92">Hello,</p>
          <div className="space-y-3">
            <h1 className="text-[36px] leading-tight font-semibold tracking-[-0.02em]">
              What's your phone number?
            </h1>
            <p className="max-w-[310px] text-sm leading-6 text-white/70">
              We use this to confirm your login, find your friends and make
              sure no one poses as you.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl bg-[var(--app-overlay)] p-4">
          <label className="flex items-center gap-3 rounded-xl bg-[var(--app-panel-muted)] px-3 py-3 text-sm text-[var(--app-text-muted)]">
            <span className="text-xs font-semibold tracking-[0.08em] text-[var(--app-text-soft)]">
              US
            </span>
            <span className="rounded-md bg-[var(--app-overlay)] px-2 py-1 text-xs font-medium text-[var(--app-text-soft)]">
              +1
            </span>
            <input
              type="tel"
              inputMode="tel"
              placeholder="What's your phone number?"
              className="min-w-0 flex-1 bg-transparent text-white placeholder:text-white/40 focus:outline-none"
            />
          </label>
        </div>

        <button
          type="button"
          className="mt-6 h-12 rounded-xl bg-[var(--app-accent)] text-sm font-semibold text-black transition hover:bg-[var(--app-accent-hover)]"
        >
          Continue
        </button>
      </div>
    </div>
  )
}
