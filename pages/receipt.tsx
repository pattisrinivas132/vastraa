import { useRouter } from "next/router";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Receipt } from "@/server/orders";
import { money } from "@/lib/catalog";
import { Seo } from "@/components/Seo";
export default function Confirmation() {
  const r = useRouter(),
    [data, setData] = useState<Receipt | null>(null),
    [error, setError] = useState("");
  useEffect(() => {
    if (!r.isReady) return;
    const controller = new AbortController();
    setData(null);
    setError("");
    const id = typeof r.query.id === "string" ? r.query.id : "";
    if (!id) {
      setError("Missing order reference.");
      return;
    }
    fetch("/api/orders/?id=" + encodeURIComponent(id), {
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("We couldn’t retrieve this receipt.");
        setData(await res.json());
      })
      .catch((e) => {
        if (e.name !== "AbortError") setError(e.message);
      });
    return () => controller.abort();
  }, [r.isReady, r.query.id]);
  return (
    <div className="receipt wrap">
      <Seo
        title="Order Receipt"
        description="Your preview order confirmation."
        path="/receipt/"
        privatePage
      />
      <p className="kicker">
        <span />
        Preview order
      </p>
      <h1>
        {data ? (
          <>
            Order <em>confirmed.</em>
          </>
        ) : (
          <>
            Order <em>receipt.</em>
          </>
        )}
      </h1>
      {data ? (
        <>
          <p>
            Order VC–{data.id.slice(0, 8).toUpperCase()} ·{" "}
            {new Date(data.date).toLocaleDateString("en-IN", {
              dateStyle: "medium",
            })}
          </p>
          <p>Your preview order is saved. No payment or shipment is due.</p>
          <div className="summary">
            {data.lines.map((l) => (
              <div className="receipt-line" key={l.id + l.size}>
                <span>
                  {l.name}
                  <small>
                    Size {l.size} · Qty {l.qty}
                  </small>
                </span>
                <b>{money(l.price * l.qty)}</b>
              </div>
            ))}
            <p>
              <span>Subtotal</span>
              <b>{money(data.subtotal)}</b>
            </p>
            {data.bundleSaving > 0 && (
              <p className="bundle-discount">
                <span>{data.bundleTitle} · set saving</span>
                <b>−{money(data.bundleSaving)}</b>
              </p>
            )}
            <p>
              <span>Delivery · {data.delivery}</span>
              <b>{money(data.shipping)}</b>
            </p>
            <p className="total">
              <span>Total</span>
              <b>{money(data.total)}</b>
            </p>
          </div>
        </>
      ) : (
        <p role="status">{error || "Retrieving your receipt…"}</p>
      )}
      <Link className="btn dark" href="/shop/">
        Back to collection
      </Link>
    </div>
  );
}
