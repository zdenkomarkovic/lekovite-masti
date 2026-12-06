const input =
  "mt-1 w-full rounded-xl border border-bark/20 bg-white px-4 py-3 font-normal outline-none focus:border-forest focus:ring-2 focus:ring-forest/30";

type Props = React.InputHTMLAttributes<HTMLInputElement> & { label: string; name: string };

export function Field({ label, ...props }: Props) {
  return (
    <label className="block font-semibold">
      {label}
      <input {...props} className={input} />
    </label>
  );
}

export function TextArea({
  label,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; name: string }) {
  return (
    <label className="block font-semibold">
      {label}
      <textarea rows={4} {...props} className={input} />
    </label>
  );
}

/** Skriveno polje protiv spama */
export function Honeypot() {
  return <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />;
}
