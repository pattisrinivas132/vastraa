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
      {!!product.sizes.length && (
        <div className="offer-sizes">
          <h2>Listed sizes</h2>
          <ul>{product.sizes.map(size => <li key={size}>{size}</li>)}</ul>
        </div>
      )}
      <a className="btn dark offer-buy" href={offer.url} target="_blank" rel="noopener noreferrer">
        Shop on {offer.store} ↗
      </a>
      <p className="offer-note">
        {offer.source ? <a href={offer.source} target="_blank" rel="noopener noreferrer">Price History</a> : offer.store}
        {" · "}Snapshot collected {offer.checked}. Confirm price, size and stock on {offer.store}.
      </p>
      <section className="customer-ratings" id="reviews">
        <h2>Ratings &amp; reviews</h2>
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
          {offer.source && <p>Price History reports {(offer.rating * 2).toFixed(1)}/10. The score shown here is out of five.</p>}
        </div>
        {offer.feedback && <p className="fit-feedback">{offer.feedback}</p>}
        {offer.reviews?.map(({stars, text}, i) => (
          <blockquote key={i}>
            <b>{stars} ★</b>
            <p>{text}</p>
          </blockquote>
        ))}
        <a className="textlink" href={offer.url} target="_blank" rel="noopener noreferrer">
          Read reviews on {offer.store} ↗
        </a>
      </section>
    </>
  );
}
