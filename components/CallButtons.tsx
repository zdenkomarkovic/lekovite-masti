import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";

export function CallButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a
        href={`tel:${PHONE_TEL}`}
        className="inline-flex items-center justify-center rounded-full bg-forest px-6 py-3 font-semibold text-white shadow transition hover:bg-forest-dark"
      >
        Pozovi {PHONE_DISPLAY}
      </a>
      <a
        href={`sms:${PHONE_TEL}`}
        className="inline-flex items-center justify-center rounded-full border-2 border-forest px-6 py-3 font-semibold text-forest transition hover:bg-forest hover:text-white"
      >
        Pošalji SMS
      </a>
    </div>
  );
}
