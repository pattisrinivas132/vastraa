import {
  getProduct,
  deliveryFee,
  type Line,
} from "../lib/catalog";
export type Stored = { id: string; fingerprint: string; receipt: string };
export interface OrderStore {
  find: (id: string) => Promise<Stored | null>;
  insert: (key: string, record: Stored) => Promise<Stored>;
}
export type Receipt = {
  id: string;
  date: string;
  delivery: string;
  lines: (Line & { name: string; price: number })[];
  subtotal: number;
  shipping: number;
  total: number;
  bundleSaving: number;
  bundleTitle: string;
};
import { bundleOffer } from "../lib/bundles";
const uuid =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function reply(value: unknown, status = 200) {
  return Response.json(value, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
export async function orders(
  request: Request,
  store: OrderStore,
  resolveProduct: (id: string) => Promise<{ name: string; price: number; sizes: string[]; stock?: number | null } | null> = async id => getProduct(id) || null,
): Promise<Response> {
  const url = new URL(request.url);
  if (request.method === "GET") {
    const id = url.searchParams.get("id") || "";
    const record = uuid.test(id) ? await store.find(id) : null;
    return record
      ? reply(JSON.parse(record.receipt))
      : reply({ error: "Receipt unavailable." }, 404);
  }
  if (request.method !== "POST")
    return reply({ error: "Method unavailable." }, 405);
  if (request.headers.get("content-length") && Number(request.headers.get("content-length")) > 8192)
    return reply({ error: "Bag is too large." }, 413);
  if (
    request.headers.get("origin") &&
    request.headers.get("origin") !== url.origin
  )
    return reply({ error: "Invalid request origin." }, 403);
  if (!request.headers.get("content-type")?.includes("application/json"))
    return reply({ error: "Expected a JSON order." }, 415);
  const key = request.headers.get("idempotency-key") || "";
  if (!uuid.test(key))
    return reply({ error: "Invalid checkout reference." }, 400);
  let input;
  try {
    const reader = request.body?.getReader();
    if (!reader) return reply({ error: "Invalid order." }, 400);
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 8192) {
        await reader.cancel();
        return reply({ error: "Bag is too large." }, 413);
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    const raw = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    input = JSON.parse(raw);
  } catch {
    return reply({ error: "Invalid order." }, 400);
  }
  if (
    !input ||
    !Array.isArray(input.lines) ||
    !input.lines.length ||
    input.lines.length > 50 ||
    !["standard", "express"].includes(input.delivery)
  )
    return reply(
      { error: "Check the pieces, sizes and delivery option in your bag." },
      400,
    );
  const lines: Line[] = input.lines
    .map(({ id, size, qty }: Line) => ({ id, size, qty }))
    .sort((a: Line, b: Line) => (a.id + a.size).localeCompare(b.id + b.size));
  const resolved = await Promise.all(lines.map(line => typeof line.id === "string" ? resolveProduct(line.id) : null));
  if (lines.some((line, index) => !resolved[index] || typeof line.size !== "string" || !resolved[index]!.sizes.includes(line.size) || !Number.isInteger(line.qty) || line.qty < 1 || line.qty > 10 || (resolved[index]!.stock != null && line.qty > resolved[index]!.stock!))) return reply({ error: "A piece in your bag is unavailable. Review your bag and try again." }, 409);
  if (new Set(lines.map((l) => l.id + l.size)).size !== lines.length)
    return reply({ error: "Duplicate size in bag." }, 400);
  const subtotal = lines.reduce((sum, line, index) => sum + resolved[index]!.price * line.qty, 0),
    offer = bundleOffer(lines, lines.map((line, index) => ({ id: line.id, price: resolved[index]!.price }))),
    discounted = subtotal - offer.saved,
    shipping = deliveryFee(discounted, input.delivery);
  const receipt: Receipt = {
    id: crypto.randomUUID(),
    date: new Date().toISOString(),
    delivery: input.delivery,
    lines: lines.map((l) => ({
      ...l,
      name: resolved[lines.indexOf(l)]!.name,
      price: resolved[lines.indexOf(l)]!.price,
    })),
    subtotal,
    shipping,
    bundleSaving: offer.saved,
    bundleTitle: offer.title,
    total: discounted + shipping,
  };
  const fingerprint = JSON.stringify([lines, input.delivery]);
  const record = await store.insert(key, {
    id: receipt.id,
    receipt: JSON.stringify(receipt),
    fingerprint,
  });
  return record.fingerprint === fingerprint
    ? reply(JSON.parse(record.receipt), record.id === receipt.id ? 201 : 200)
    : reply(
        { error: "This checkout changed. Review the bag and try again." },
        409,
      );
}
