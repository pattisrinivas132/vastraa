import Link from "next/link";
import { useRouter } from "next/router";
import { useRef, useState, type FormEvent } from "react";
import { Seo } from "@/components/Seo";
import { bundleOffer } from "@/lib/bundles";
import { useShop } from "@/components/Shopping";
import { deliveryFee, money } from "@/lib/catalog";
export default function Checkout() {
  const { lines, ready, open, catalogue } = useShop(),
    router = useRouter(),
    [delivery, setDelivery] = useState("standard"),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    submitting = useRef(false),
    keyRef = useRef({ fingerprint: "", key: "" });
  const available = [...catalogue.products, ...catalogue.newProducts];
  const subtotal = lines.reduce((sum, line) => sum + (available.find(product => product.id === line.id)?.price || 0) * line.qty, 0),
    offer = bundleOffer(lines, available),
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
        description="Review your bag and estimated delivery costs."
        path="/checkout/"
        privatePage
      />
      <div className="page-heading">
        <h1>
          Checkout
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
              <p>Review the estimated total. Saving a summary won’t charge you or arrange delivery.</p>
            </div>
            <fieldset className="delivery">
              <legend>Delivery estimate</legend>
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
              {busy ? "Saving…" : "Save order summary"}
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
              const p = available.find(product => product.id === l.id);
              if (!p) return null;
              return (
                <div className="summary-line" key={l.id + l.size}>
                  <img src={p.image} alt="" />
                  <div>
                    {p.name}
                    <small>
                      Size {l.size} · Qty {l.qty}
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
