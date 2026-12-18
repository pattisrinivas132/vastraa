import {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  ReactNode,
} from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import {
  getProduct,
  products,
  money,
  totalOf,
  productPath,
  nameOf,
  pendingSize,
  Line,
  catalogCategories,
} from "@/lib/catalog";
import { Icon } from "./Icon";
import { bundleOffer } from "@/lib/bundles";
import { useLiveCatalogue, managedPath, type ManagedProduct } from "@/lib/managed";
type Panel = "bag" | "search" | "menu" | null;
const BAG_STORAGE_KEY = "vastra.bag.v2";
type ShoppingState = {
  lines: Line[];
  saved: string[];
  ready: boolean;
  add: (id: string, size: string, qty?: number) => void;
  quantity: (id: string, size: string, qty: number) => void;
  clear: () => void;
  toggle: (id: string) => void;
  open: (panel: Panel) => void;
  panel: Panel;
  catalogue: ReturnType<typeof useLiveCatalogue>;
};
const Context = createContext<ShoppingState | null>(null);
export function useShop() {
  const s = useContext(Context);
  if (!s) throw new Error("Shopping provider required");
  return s;
}
function readList(key: string): unknown[] {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
function readBag(): unknown[] {
  try {
    let raw = localStorage.getItem(BAG_STORAGE_KEY);
    // Migrate the previous preview bag once. Older storefront tabs keep using
    // v1, so they cannot overwrite cart changes made by the current version.
    if (raw === null) {
      raw = localStorage.getItem("vastra.bag.v1");
      if (raw !== null) localStorage.setItem(BAG_STORAGE_KEY, raw);
    }
    const data = JSON.parse(raw || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
export function Shopping({ children }: { children: ReactNode }) {
  const catalogue = useLiveCatalogue();
  const [lines, setLines] = useState<Line[]>([]),
    [saved, setSaved] = useState<string[]>([]),
    [ready, setReady] = useState(false),
    [panel, open] = useState<Panel>(null);
  const linesRef = useRef<Line[]>([]);
  const router = useRouter();
  useEffect(() => {
    if (!catalogue.ready) return;
    const valid = (value: unknown): value is Line => {
      if (!value || typeof value !== "object") return false;
      const line = value as Line;
      const product = catalogue.newProducts.find(item => item.id === line.id) || catalogue.products.find(item => item.id === line.id);
      return Boolean(product && (product.sizes.length ? product.sizes.includes(line.size) : line.size === pendingSize) && Number.isInteger(line.qty) && line.qty > 0 && line.qty <= 10);
    };
    const load = (event?: StorageEvent) => {
      // Ignore changes to the other key. Reloading both values on every
      // storage event lets a stale tab's bag update race with a fresh save.
      if (!event || event.key === null || event.key === BAG_STORAGE_KEY) {
        const next = readBag().filter(valid);
        linesRef.current = next;
        setLines(next);
      }
      if (!event || event.key === null || event.key === "vastra.saved.v1") {
        setSaved(
          readList("vastra.saved.v1").filter(
            (id): id is string => typeof id === "string" && Boolean(catalogue.products.find(item => item.id === id) || catalogue.newProducts.find(item => item.id === id)),
          ),
        );
      }
    };
    load();
    setReady(true);
    window.addEventListener("storage", load);
    return () => window.removeEventListener("storage", load);
  }, [catalogue.ready, catalogue.products.map(p => p.id).join("|"), catalogue.newProducts.map(p => p.id).join("|")]);
  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem("vastra.saved.v1", JSON.stringify(saved));
      } catch {}
    }
  }, [ready, saved]);
  useEffect(() => {
    const close = () => open(null);
    router.events.on("routeChangeStart", close);
    return () => router.events.off("routeChangeStart", close);
  }, [router.events]);
  const add = (id: string, size: string, qty = 1) => {
    const old = linesRef.current;
    const item = old.find((l) => l.id === id && l.size === size);
    const next = item
      ? old.map((l) =>
          l === item ? { ...l, qty: Math.min(10, l.qty + qty) } : l,
        )
      : [...old, { id, size, qty }];
    linesRef.current = next;
    setLines(next);
    try { localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(next)); } catch {}
    open("bag");
  };
  const quantity = (id: string, size: string, qty: number) => {
    const next = linesRef.current
        .map((l) => (l.id === id && l.size === size ? { ...l, qty } : l))
        .filter(line => {
          const product = catalogue.products.find(item => item.id === line.id) || catalogue.newProducts.find(item => item.id === line.id);
          return Boolean(product && (product.sizes.length ? product.sizes.includes(line.size) : line.size === pendingSize) && Number.isInteger(line.qty) && line.qty > 0 && line.qty <= 10);
        });
    linesRef.current = next;
    setLines(next);
    try { localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(next)); } catch {}
  };
  const clear = () => {
    linesRef.current = [];
    setLines([]);
    try { localStorage.setItem(BAG_STORAGE_KEY, "[]"); } catch {}
  };
  const toggle = (id: string) =>
    setSaved((old) =>
      old.includes(id) ? old.filter((x) => x !== id) : [...old, id],
    );
  return (
    <Context.Provider
      value={{
        lines,
        saved,
        ready,
        add,
        quantity,
        clear,
        toggle,
        open,
        panel,
        catalogue,
      }}
    >
      {children}
      <Panels />
    </Context.Provider>
  );
}
export function Wordmark() {
  return (
    <Link
      prefetch={false}
      href="/"
      aria-label="Vastraa home"
      className="wordmark"
    >
      VASTRAA
    </Link>
  );
}
export function Header() {
  const { open, lines } = useShop();
  const count = lines.reduce((n, l) => n + l.qty, 0);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="mast">
        <div className="mast-inner">
          <button
            className="iconbtn mobile-menu"
            aria-label="Open navigation"
            onClick={() => open("menu")}
          >
            <Icon name="menu" />
          </button>
          <Wordmark />
          <nav className="desktop-nav" aria-label="Main navigation">
            <NavLinks />
          </nav>
          <div className="tools">
            <button
              className="iconbtn"
              aria-label="Search pieces"
              onClick={() => open("search")}
            >
              <Icon name="search" />
            </button>
            <Link
              prefetch={false}
              href="/saved/"
              className="iconbtn saved-nav"
              aria-label="Saved pieces"
            >
              <Icon name="heart" />
            </Link>
            <button
              className="iconbtn bagbtn"
              onClick={() => open("bag")}
              aria-label={"Shopping bag, " + count + " items"}
            >
              <Icon name="bag" />
              <span>{count}</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
function NavLinks({ mobile = false, onNavigate }: { mobile?: boolean; onNavigate?: () => void }) {
  const shopMenu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const dismissOutside = (event: MouseEvent) => {
      const menu = shopMenu.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false;
      }
    };
    document.addEventListener("click", dismissOutside, true);
    return () => document.removeEventListener("click", dismissOutside, true);
  }, []);

  const closeMenu = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.closest("details")?.removeAttribute("open");
    onNavigate?.();
  };
  return (
    <>
      <details ref={shopMenu} className={"nav-departments" + (mobile ? " mobile-departments" : "")}><summary>{mobile ? "Shop by category" : "Shop"}</summary><div className="nav-category-menu"><Link onClick={closeMenu} prefetch={false} href="/shop/">All clothing</Link>{catalogCategories.map((category) => <Link onClick={closeMenu} key={category} prefetch={false} href={'/shop/?category='+encodeURIComponent(category)}>{category}</Link>)}</div></details>
      {mobile && <details className="nav-departments mobile-discover"><summary>Discover</summary><div className="nav-category-menu"><Link onClick={closeMenu} href="/shop/?sort=recent">Latest offers</Link><Link onClick={closeMenu} href="/shop/?sort=popular">Top rated</Link><Link onClick={closeMenu} href="/shop/?sort=deals">Sale</Link><Link onClick={closeMenu} href="/rail/">The interactive rail</Link></div></details>}
      {!mobile && <><Link onClick={closeMenu} prefetch={false} href="/shop/?sort=recent">Latest offers</Link><Link onClick={closeMenu} prefetch={false} href="/shop/?sort=deals">Sale</Link></>}
    </>
  );
}
export function Favorite({ id }: { id: string }) {
  const { saved, toggle } = useShop();
  const on = saved.includes(id);
  return (
    <button
      className="favorite iconbtn"
      aria-label={
        (on ? "Unsave " : "Save ") + (getProduct(id)?.name || "piece")
      }
      aria-pressed={on}
      onClick={() => toggle(id)}
    >
      <Icon name="heart" size={18} filled={on} />
    </button>
  );
}
function Panels() {
  const { panel, open, lines, quantity, catalogue } = useShop(),
    ref = useRef<HTMLDialogElement>(null);
  const { products: liveProducts, newProducts } = catalogue;
  const [query, setQuery] = useState("");
  const subtotal = lines.reduce((sum, line) => sum + (liveProducts.find(item => item.id === line.id)?.price || newProducts.find(item => item.id === line.id)?.price || 0) * line.qty, 0);
  const offer = bundleOffer(lines, [...liveProducts, ...newProducts]);
  const discounted = subtotal - offer.saved;
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (panel) {
      if (!d.open) d.showModal();
      const saved = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = saved;
      };
    }
    d.close();
    setQuery("");
  }, [panel]);
  const results = liveProducts.filter((p) =>
    (p.brand + " " + p.name + " " + p.shade + " " + p.category + " " + p.details.join(" ") + " " + (p.material || ""))
      .toLowerCase()
      .includes(query.toLowerCase().trim()),
  );
  const newResults = newProducts.filter(p => `${p.name} ${p.category} ${p.description} ${p.sku}`.toLowerCase().includes(query.toLowerCase().trim()));
  return (
    <dialog
      className="drawer"
      ref={ref}
      aria-labelledby="drawer-title"
      onCancel={() => open(null)}
      onClick={(e) => {
        if (e.target === ref.current) open(null);
      }}
    >
      <div className="drawer-inner">
        <div className="drawer-heading">
          <h2 id="drawer-title">
            {panel === "bag"
              ? "Shopping bag"
              : panel === "search"
                ? "Find a piece"
                : "Explore"}
          </h2>
          <button
            className="iconbtn"
            aria-label="Close panel"
            onClick={() => open(null)}
          >
            <Icon name="close" />
          </button>
        </div>
        {panel === "menu" && (
          <nav className="mobile-links">
            <NavLinks mobile onNavigate={() => open(null)} />
            <Link href="/saved/" onClick={() => open(null)}>Saved pieces</Link>
          </nav>
        )}
        {panel === "search" && (
          <>
            <label className="searchbox">
              <Icon name="search" />
              <input
                autoFocus
                placeholder="Search by piece, colour or fabric"
                aria-label="Search catalogue"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <span className="micro">{results.length + newResults.length} pieces</span>
            <div className="result-list">
              {results.map((p) => (
                <Link href={productPath(p)} prefetch={false} key={p.id}>
                  <img
                    src={p.image}
                    width="60"
                    height="76"
                    alt=""
                    loading="lazy"
                  />
                  <span>
                    {p.market && p.brand + " · "}{nameOf(p)}
                    <small>{p.shade}</small>
                  </span>
                  <b>{p.tag}</b>
                </Link>
              ))}
              {newResults.map(p => <Link href={managedPath(p.id)} prefetch={false} key={p.id}><img src={p.image} width="60" height="76" alt="" loading="lazy"/><span>{p.name}<small>{p.category}</small></span><b>{money(p.price)}</b></Link>)}
              {!results.length && !newResults.length && (
                <p>Try a colour like olive or a fabric like cotton.</p>
              )}
            </div>
          </>
        )}
        {panel === "bag" &&
          (lines.length ? (
            <>
              <div className="bag-list">
                {lines.map((l) => {
                  const p = liveProducts.find(item => item.id === l.id) || newProducts.find(item => item.id === l.id);
                  if (!p) return null;
                  const href = getProduct(p.id) ? productPath(p as (typeof liveProducts)[number]) : managedPath(p.id);
                  return (
                    <div className="bag-line" key={l.id + l.size}>
                      <Link href={href}>
                        <img src={p.image} alt={p.name} />
                      </Link>
                      <div>
                        <Link href={href}>{p.name}</Link>
                        <small>
                          Size {l.size}
                        </small>
                        <div className="stepper">
                          <button
                            aria-label={"Decrease quantity of " + p.name}
                            onClick={() => quantity(l.id, l.size, l.qty - 1)}
                          >
                            <Icon size={13} name="minus" />
                          </button>
                          <span>{l.qty}</span>
                          <button
                            disabled={l.qty >= 10}
                            aria-label={"Increase quantity of " + p.name}
                            onClick={() => quantity(l.id, l.size, l.qty + 1)}
                          >
                            <Icon size={13} name="plus" />
                          </button>
                        </div>
                      </div>
                      <div className="line-end">
                        <b>{money(p.price * l.qty)}</b>
                        <button onClick={() => quantity(l.id, l.size, 0)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="drawer-total">
                <div>
                  <span>Subtotal</span>
                  <b>{money(subtotal)}</b>
                </div>
                {offer.saved > 0 && (
                  <p className="bundle-discount">
                    <span>{offer.title} · set saving</span>
                    <b>−{money(offer.saved)}</b>
                  </p>
                )}
                <div>
                  <span>Bag total</span>
                  <b>{money(discounted)}</b>
                </div>
                <p>Checkout estimates delivery costs. No payment or shipping.</p>
                <Link
                  href="/checkout/"
                  onClick={() => open(null)}
                  className="btn dark"
                >
                  Continue to checkout
                </Link>
                <button className="textlink" onClick={() => open(null)}>
                  Continue browsing
                </button>
              </div>
            </>
          ) : (
            <div className="empty">
              <Icon name="bag" size={35} />
              <h3>Your bag is empty.</h3>
              <Link
                className="btn dark"
                href="/shop/"
                onClick={() => open(null)}
              >
                Browse collection
              </Link>
            </div>
          ))}
      </div>
    </dialog>
  );
}
