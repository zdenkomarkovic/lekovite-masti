/** Salje JSON na API rutu; vraca poruku o gresci ili null ako je uspelo */
export async function postForm(url: string, data: unknown): Promise<string | null> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) return null;
    const json = await res.json().catch(() => null);
    return json?.error ?? "Slanje nije uspelo.";
  } catch {
    return "Nema veze sa serverom. Pokušajte ponovo.";
  }
}
