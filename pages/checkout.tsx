import Link from "next/link";
import { useRouter } from "next/router";
import { useRef, useState, type FormEvent } from "react";
import { Seo } from "@/components/Seo";
import { bundleOffer } from "@/lib/bundles";
import { useShop } from "@/components/Shopping";
import { getProduct, totalOf, deliveryFee, money, nameOf } from "@/lib/catalog";
const sample = {
  name: "Aanya Shah",
  address: "24 Sample Lane",
  city: "Pune",
  pin: "411001",
};
const fields = [
  ["name", "Full name", "name"],
  ["address", "Street address", "street-address"],
  ["city", "City", "address-level2"],
  ["pin", "PIN code", "postal-code"],
] as const;
export default function Checkout() {
  const { lines, ready, clear, open } = useShop(),
    router = useRouter(),
    [delivery, setDelivery] = useState("standard"),
    [form, setForm] = useState({ name: "", address: "", city: "", pin: "" }),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    submitting = useRef(false),
    keyRef = useRef({ fingerprint: "", key: "" });
  const subtotal = totalOf(lines),
    offer = bundleOffer(lines),
    discounted = subtotal - offer.saved,
    shipping = deliveryFee(discounted, delivery);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting.current || !lines.length) return;
    submitting.current = true;
    setBusy(true);
    setError("");
    try {
      const fingerprint = JSON.stringify([lines, delivery]);
      let memo = keyRef.current;
      try {
        memo =
          JSON.parse(sessionStorage.getItem("vastra.pending") || "null") ||
          memo;
      } catch {}
      if (memo.fingerprint !== fingerprint || !memo.key)
        memo = { fingerprint, key: crypto.randomUUID() };
      keyRef.current = memo;
      try {
        sessionStorage.setItem("vastra.pending", JSON.stringify(memo));
      } catch {}
      const res = await fetch("/api/orders/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": memo.key,
        },
        body: JSON.stringify({ lines, delivery }),
      });
      const data = await res.json();
      if (!res.ok)
        throw new Error(data.error || "Please try your order again.");
      await router.push({ pathname: "/receipt/", query: { id: data.id } });
      clear();
      try {
        sessionStorage.removeItem("vastra.pending");
      } catch {}
    } catch (ex) {
      setError(
        ex instanceof Error
          ? ex.message
          : "Could not reach checkout. Please try again.",
      );
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }
  return (
    <div className="wrap checkout-page">
      <Seo
        title="Checkout"
        description="Review your bag and place a preview order."
        path="/checkout/"
        privatePage
      />
      <div className="page-heading">
        <p className="kicker">
          <span />
          Guest checkout
        </p>
        <h1>
          Check<em>out.</em>
        </h1>
      </div>
      {!ready || !lines.length ? (
        <div className="empty">
          <p>{ready ? "Your shopping bag is empty." : "Loading bag…"}</p>
          <Link href="/shop/" className="btn dark">
            Browse collection
          </Link>
        </div>
      ) : (
        <div className="checkout-grid">
          <form onSubmit={submit}>
            <div className="note">
              <strong>Showcase checkout</strong>
              <p>
                Use the sample address to try the full order flow. Address
                fields stay in this tab. No payment is collected and no items
                are shipped.
              </p>
            </div>
            <div className="form-head">
              <h2>Delivery address</h2>
              <button
                type="button"
                className="textlink"
                onClick={() => setForm(sample)}
              >
                Use sample address
              </button>
            </div>
            <div className="form-fields">
              {fields.map(([key, label, auto]) => (
                <label key={key}>
                  {label}
                  <input
                    value={form[key]}
                    onChange={(e) =>
                      setForm((v) => ({ ...v, [key]: e.target.value }))
                    }
                    autoComplete={auto}
                    required
                    pattern={key === "pin" ? "[1-9][0-9]{5}" : ".*\\S.*"}
                    maxLength={key === "pin" ? 6 : 120}
                    inputMode={key === "pin" ? "numeric" : "text"}
                    title={
                      key === "pin"
                        ? "Enter a six-digit Indian PIN code"
                        : undefined
                    }
                  />
                </label>
              ))}
            </div>
            <fieldset className="delivery">
              <legend>Delivery method</legend>
              {["standard", "express"].map((d) => (
                <label key={d}>
                  <input
                    type="radio"
                    name="delivery"
                    checked={delivery === d}
                    onChange={() => setDelivery(d)}
                  />
                  <span>
                    {d === "standard"
                      ? "Standard delivery"
                      : "Express delivery"}
                  </span>
                  <b>
                    {deliveryFee(discounted, d)
                      ? money(deliveryFee(discounted, d))
                      : "Complimentary"}
                  </b>
                </label>
              ))}
            </fieldset>
            <p className="form-error" role="alert">
              {error}
            </p>
            <button className="btn dark buy" disabled={busy}>
              {busy ? "Placing preview order…" : "Place preview order"}
            </button>
          </form>
          <aside className="summary">
            <div className="form-head">
              <h2>Order summary</h2>
              <button className="textlink" onClick={() => open("bag")}>
                Edit bag
              </button>
            </div>
            {lines.map((l) => {
              const p = getProduct(l.id)!;
              return (
                <div className="summary-line" key={l.id + l.size}>
                  <img src={p.image} alt="" />
                  <div>
                    {nameOf(p)}
                    <small>
                      {p.shade} · {l.size} · Qty {l.qty}
                    </small>
                  </div>
                  <b>{money(p.price * l.qty)}</b>
                </div>
              );
            })}
            <p>
              <span>Subtotal</span>
              <b>{money(subtotal)}</b>
            </p>
            {offer.saved > 0 && (
              <p className="bundle-discount">
                <span>{offer.title} · set saving</span>
                <b>−{money(offer.saved)}</b>
              </p>
            )}
            <p>
              <span>Delivery</span>
              <b>{shipping ? money(shipping) : "Complimentary"}</b>
            </p>
            <p className="total">
              <span>
                Total <small>INR</small>
              </span>
              <b>{money(discounted + shipping)}</b>
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
