// Samo za server (API rute): slanje mejla preko Mailjet-a

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

/** Jednostavna zastita od spama (po instanci servera) */
export function isRateLimited(request: Request, bucket: string) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  hits.set(key, [...recent, now]);
  return false;
}

interface Mail {
  subject: string;
  text: string;
  replyTo?: { email: string; name: string };
}

/** Vraca true ako je Mailjet prihvatio poruku */
export async function sendMail({ subject, text, replyTo }: Mail) {
  const apiKey = process.env.MAILJET_API_KEY?.trim();
  const secret = process.env.MAILJET_SECRET_KEY?.trim();
  const sender = process.env.SITE_MAIL_SENDER?.trim();
  const receiver = process.env.SITE_MAIL_RECEIVER?.trim();
  if (!apiKey || !secret || !sender || !receiver) {
    console.error("Mail: nedostaju Mailjet env varijable.");
    return false;
  }

  try {
    const res = await fetch("https://api.mailjet.com/v3.1/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${Buffer.from(`${apiKey}:${secret}`).toString("base64")}`,
      },
      body: JSON.stringify({
        Messages: [
          {
            From: { Email: sender, Name: "Sajt Lekovite masti" },
            To: [{ Email: receiver, Name: "Marina" }],
            ...(replyTo && { ReplyTo: { Email: replyTo.email, Name: replyTo.name } }),
            Subject: subject,
            TextPart: text,
          },
        ],
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error("Mailjet greška:", res.status, await res.text());
    return res.ok;
  } catch (err) {
    console.error("Mailjet greška:", err);
    return false;
  }
}
