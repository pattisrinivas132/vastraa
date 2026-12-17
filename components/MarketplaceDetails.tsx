import { discountPercent, money, type Product } from "@/lib/catalog";

export function MarketplaceDetails({ product }: { product: Product }) {
  const offer = product.market;
  if (!offer) return null;
  const discount = discountPercent(product);
  const count = offer.votes.toLocaleString("en-IN");
  return (
    <>
      <a href="#reviews" className="offer-score">
        <b>{offer.rating.toFixed(1)} <span>★</span></b> {count} ratings
      </a>
      <div className="pdp-price-line">
        <strong className="pdp-price">{product.tag}</strong>
        {discount > 0 && product.compareAtPrice && <>
          <del>MRP {money(product.compareAtPrice)}</del>
          <b className="offer-saving">{discount}% off</b>
        </>}
      </div>
      <p className="pdp-desc">{product.description}</p>
    </>
  );
}

export function MarketplaceReviews({ product }: { product: Product }) {
  const offer = product.market;
  if (!offer) return (
    <section className="customer-ratings" id="reviews">
      <h2>Ratings &amp; reviews</h2>
      <p className="offer-note">No reviews yet.</p>
    </section>
  );
  const count = offer.votes.toLocaleString("en-IN");
  return (
      <section className="customer-ratings" id="reviews">
        <h2>Ratings &amp; reviews</h2>
        <p className="offer-note">Imported ratings and feedback · {offer.checked}</p>
        <div className="score-summary">
          <div>
            <strong>{offer.rating.toFixed(1)} <span>★</span></strong>
            <p>{count} ratings</p>
            {offer.reviewCount && <p>{offer.reviewCount.toLocaleString("en-IN")} reviews</p>}
          </div>
          {offer.distribution && (
            <ol aria-label="Rating breakdown">
              {offer.distribution.map((votes, index) => (
                <li key={index}>
                  {index + 1} ★
                  <meter aria-label={index + 1 + " stars"} min="0" max={offer.votes} value={votes} />
                  {votes.toLocaleString("en-IN")}
                </li>
              )).reverse()}
            </ol>
          )}
        </div>
        {offer.feedback && <p className="fit-feedback">{offer.feedback}</p>}
        {!!offer.reviews?.length && <h3 className="review-heading">Selected review excerpts</h3>}
        {offer.reviews?.map(({stars, text}, i) => (
          <blockquote key={i}>
            <b>{stars} ★</b>
            <p>{text}</p>
          </blockquote>
        ))}
      </section>
  );
}
