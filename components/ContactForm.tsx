export function ContactForm() {
  const inputClass =
    "focus-ring min-h-12 w-full rounded-md border border-emeraldDeep/15 bg-white px-4 text-sm text-charcoal placeholder:text-charcoal/45";

  return (
    <form className="rounded-lg border border-emeraldDeep/10 bg-white p-6 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2">
        <input className={inputClass} aria-label="Parent name" placeholder="Parent name" />
        <input className={inputClass} aria-label="Phone number" placeholder="Phone number" />
        <input className={inputClass} aria-label="Email address" placeholder="Email address" />
        <input className={inputClass} aria-label="Class interested in" placeholder="Class interested in" />
      </div>
      <textarea
        className={`${inputClass} mt-4 min-h-32 py-3`}
        aria-label="Message"
        placeholder="Message"
      />
      <button
        type="button"
        className="focus-ring mt-5 min-h-12 rounded-md bg-emeraldDeep px-6 text-sm font-semibold text-white transition hover:bg-emeraldInk"
      >
        Submit Enquiry
      </button>
      <p className="mt-3 text-xs text-charcoal/55">
        Form UI is ready for integration with email, CRM, or a server action.
      </p>
    </form>
  );
}
