import { NextResponse } from "next/server";

/**
 * Recebe as respostas do /formulario (tráfego) e do /formulario-ecommerce e repassa para o webhook do n8n.
 * Configure a URL em N8N_WEBHOOK_URL (.env.local e nas variáveis de ambiente da Vercel).
 */

const MAX_FIELD_LENGTH = 2000;

const FIELDS = [
  "status",
  "nome",
  "telefone",
  "instagram",
  "email",
  "faturamento",
  "sobre",
  "verba",
  "maoDeObra",
  "etapa",
  "leadId",
  // formulário de e-commerce
  "segmento",
  "estagio",
  "interesse",
] as const;

// Qual formulário enviou. O n8n recebe isso no campo "origem".
const ORIGENS: Record<string, string> = {
  trafego: "formulario-trafego-pago",
  ecommerce: "formulario-ecommerce",
};

// Limite simples por IP (por instância do servidor): no máximo 30 envios a cada 10 minutos.
// Os formulários enviam um "incompleto" a cada pergunta depois do WhatsApp, então um lead pode gerar ~10 envios.
const RATE_LIMIT = 30;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT;
}

// Só aceita envios vindos do próprio site
function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "too_many_requests" }, { status: 429 });
  }

  const webhookUrl = process.env.N8N_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error("[api/lead] N8N_WEBHOOK_URL não configurada");
    return NextResponse.json({ ok: false, error: "webhook_not_configured" }, { status: 500 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Só repassa campos conhecidos, como texto e com tamanho limitado
  const lead: Record<string, string> = {};
  for (const field of FIELDS) {
    const value = body[field];
    if (typeof value === "string") lead[field] = value.slice(0, MAX_FIELD_LENGTH).trim();
  }

  if (!lead.nome || !lead.telefone) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }

  const payload = {
    ...lead,
    origem: ORIGENS[typeof body.formulario === "string" ? body.formulario : ""] ?? ORIGENS.trafego,
    pagina: request.headers.get("referer") ?? "",
    userAgent: request.headers.get("user-agent") ?? "",
    enviadoEm: new Date().toISOString(),
  };

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      console.error("[api/lead] n8n respondeu", res.status);
      return NextResponse.json({ ok: false, error: "webhook_error" }, { status: 502 });
    }
  } catch (error) {
    console.error("[api/lead] falha ao chamar o n8n", error);
    return NextResponse.json({ ok: false, error: "webhook_unreachable" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
