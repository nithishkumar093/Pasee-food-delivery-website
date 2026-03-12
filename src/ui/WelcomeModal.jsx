import { useState } from 'react'

const STORAGE_KEY = 'pasee_welcome_seen_v1'

export function WelcomeModal() {
  const [open, setOpen] = useState(() => !localStorage.getItem(STORAGE_KEY))

  function close() {
    localStorage.setItem(STORAGE_KEY, '1')
    setOpen(false)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50">
      <button
        className="absolute inset-0 bg-black/40"
        onClick={close}
        aria-label="Close welcome modal"
      />
      <div className="absolute inset-0 grid place-items-center p-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl ring-1 ring-zinc-200">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-sm font-semibold text-emerald-700">Pasee</div>
              <h2 className="mt-1 text-xl font-extrabold tracking-tight text-zinc-900">
                Welcome to Pasee – Daily Fresh Picks
              </h2>
              <p className="mt-2 text-sm text-zinc-600">
                Discover top restaurants, quick delivery, and fresh daily updates.
              </p>
            </div>
            <button
              onClick={close}
              className="shrink-0 rounded-xl border border-zinc-200 px-3 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
            >
              Close
            </button>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-emerald-50 p-3">
              <div className="text-xs font-semibold text-emerald-800">Fast delivery</div>
              <div className="mt-1 text-xs text-emerald-700/80">30 mins avg</div>
            </div>
            <div className="rounded-xl bg-zinc-100 p-3">
              <div className="text-xs font-semibold text-zinc-800">Fresh daily</div>
              <div className="mt-1 text-xs text-zinc-600">New arrivals</div>
            </div>
            <div className="rounded-xl bg-amber-50 p-3">
              <div className="text-xs font-semibold text-amber-900">Top rated</div>
              <div className="mt-1 text-xs text-amber-800/80">Best of today</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

