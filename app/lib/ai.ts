import fs from "node:fs/promises";
import path from "node:path";

/**
 * Demo-safe AI call. Order of preference:
 *   1. AI_MODE=fixtures      -> always the saved response (use during the live demo)
 *   2. live call to OpenAI   -> if OPENAI_API_KEY is set; times out after AI_TIMEOUT_MS
 *   3. saved fixture         -> if the live call fails, is slow, or no key
 * A successful live call in development is saved as the fixture for `key`,
 * so one good run makes the demo deterministic.
 */
const FIXTURES = path.join(process.cwd(), "fixtures", "ai");

export async function ask(key: string, prompt: string): Promise<{ text: string; source: "live" | "fixture" }> {
  const fixtureFile = path.join(FIXTURES, `${key}.json`);
  const fromFixture = async () => {
    try {
      const saved = JSON.parse(await fs.readFile(fixtureFile, "utf8"));
      return { text: saved.text as string, source: "fixture" as const };
    } catch {
      return { text: `[no fixture for "${key}" yet]`, source: "fixture" as const };
    }
  };

  if (process.env.AI_MODE === "fixtures" || !process.env.OPENAI_API_KEY) return fromFixture();

  try {
    const res = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL, input: prompt }),
      signal: AbortSignal.timeout(Number(process.env.AI_TIMEOUT_MS ?? 8000)),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    const text: string =
      json.output_text ??
      json.output?.flatMap((o: { content?: { type: string; text?: string }[] }) => o.content ?? [])
        .filter((c: { type: string }) => c.type === "output_text")
        .map((c: { text?: string }) => c.text ?? "")
        .join("") ??
      "";
    if (!text) throw new Error("empty response");
    if (process.env.NODE_ENV === "development") {
      await fs.mkdir(FIXTURES, { recursive: true });
      await fs.writeFile(fixtureFile, JSON.stringify({ key, prompt, text, savedAt: new Date().toISOString() }, null, 2));
    }
    return { text, source: "live" };
  } catch {
    return fromFixture();
  }
}
