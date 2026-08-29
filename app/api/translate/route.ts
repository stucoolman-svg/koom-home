const translations = new Map<string, string>();

const targetLanguages: Record<string, string> = {
  nl: "NL",
  en: "EN-GB",
  de: "DE",
  es: "ES",
  it: "IT",
};

export async function POST(request: Request) {
  const key = process.env.DEEPL_API_KEY;
  if (!key) return Response.json({ error: "Le service de traduction n’est pas configuré." }, { status: 503 });

  const body = await request.json() as { target?: string; texts?: unknown };
  const target = targetLanguages[String(body.target || "")];
  const texts = Array.isArray(body.texts) ? body.texts.filter((value): value is string => typeof value === "string").map(value => value.trim()).filter(Boolean).slice(0, 50) : [];
  if (!target || !texts.length) return Response.json({ error: "Requête de traduction invalide." }, { status: 400 });

  const result = new Array<string>(texts.length);
  const missing: string[] = [];
  const missingIndexes: number[] = [];
  texts.forEach((text, index) => {
    const cached = translations.get(`${target}:${text}`);
    if (cached) result[index] = cached;
    else { missing.push(text); missingIndexes.push(index); }
  });

  if (missing.length) {
    const response = await fetch("https://api-free.deepl.com/v2/translate", {
      method: "POST",
      headers: { "Authorization": `DeepL-Auth-Key ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ text: missing, source_lang: "FR", target_lang: target, preserve_formatting: true }),
    });
    if (!response.ok) return Response.json({ error: "La traduction est temporairement indisponible." }, { status: response.status });
    const data = await response.json() as { translations?: { text?: string }[] };
    data.translations?.forEach((translation, index) => {
      const value = translation.text || missing[index];
      translations.set(`${target}:${missing[index]}`, value);
      result[missingIndexes[index]] = value;
    });
  }
  return Response.json({ translations: result }, { headers: { "Cache-Control": "private, max-age=3600" } });
}
