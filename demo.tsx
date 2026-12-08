"use client";

import { useId, useRef, useState, useEffect } from "react";
import ClothingRailHero from "@/components/ui/product-rail-gallery";
import type { RailGarment } from "@/components/ui/product-rail-gallery";

export const RAIL_DEMO_ITEMS: RailGarment[] = [
  {
    id: "bone-tee",
    name: "Heavyweight tee · Bone",
    kind: "tee",
    color: "#EFEBE2",
    tag: "₹3,999",
    description: "240 gsm organic cotton with a tonal DHxWHY embroidery on the chest.",
    details: ["240 gsm", "Regular fit", "Tonal embroidery"],
    image: "./garments/bone-tee-front.webp",
    backImage: "./garments/bone-tee-back.webp",
    sideImage: "./garments/bone-tee-side.webp",
  },
  {
    id: "cc-graphic",
    name: "Graphic tee · CCgather",
    kind: "tee",
    color: "#101214",
    tag: "₹4,299",
    description: "Black tee with the CCgather wordmark printed front and back.",
    details: ["240 gsm", "Regular fit", "Screen print"],
    image: "./garments/cc-graphic-front.webp",
    backImage: "./garments/cc-graphic-back.webp",
    sideImage: "./garments/cc-graphic-side.webp",
  },
  {
    id: "oxford-sky",
    name: "Oxford shirt · Sky",
    kind: "shirt",
    color: "#A3D3EB",
    tag: "₹6,199",
    description: "Pale sky oxford with a button-down collar and a tiny Maestiq embroidery.",
    details: ["Oxford cotton", "Button-down collar", "Chest pocket"],
    image: "./garments/oxford-sky-front.webp",
    backImage: "./garments/oxford-sky-back.webp",
    sideImage: "./garments/oxford-sky-side.webp",
  },
  {
    id: "cardigan-olive",
    name: "Knit cardigan · Olive",
    kind: "knit",
    color: "#758151",
    tag: "₹7,999",
    description: "Chunky olive wool cardigan with wooden buttons and ribbed trims.",
    details: ["Lambswool", "Wooden buttons", "V-neck"],
    image: "./garments/cardigan-olive-front.webp",
    backImage: "./garments/cardigan-olive-back.webp",
    sideImage: "./garments/cardigan-olive-side.webp",
  },
  {
    id: "hoodie-heather",
    name: "Hoodie · Maestiq",
    kind: "hoodie",
    color: "#A0A5AB",
    tag: "₹7,299",
    description: "Heather fleece hoodie with the Maestiq wordmark across the chest.",
    details: ["400 gsm fleece", "Kangaroo pocket", "Chest print"],
    image: "./garments/hoodie-heather-front.webp",
    backImage: "./garments/hoodie-heather-back.webp",
    sideImage: "./garments/hoodie-heather-side.webp",
  },
  {
    id: "sweat-lilac",
    name: "Crewneck sweatshirt · Lilac",
    kind: "knit",
    color: "#CCB2E0",
    tag: "₹6,499",
    description: "Muted lilac fleece crewneck with a raised DHxWHY puff print.",
    details: ["400 gsm fleece", "Ribbed trims", "Puff print"],
    image: "./garments/sweat-lilac-front.webp",
    backImage: "./garments/sweat-lilac-back.webp",
    sideImage: "./garments/sweat-lilac-side.webp",
  },
  {
    id: "polo-forest",
    name: "Piqué polo · Forest",
    kind: "tee",
    color: "#185B37",
    tag: "₹5,199",
    description: "Forest piqué polo with a bone CCgather embroidery on the chest.",
    details: ["Piqué knit", "Two-button placket", "Embroidered"],
    image: "./garments/polo-forest-front.webp",
    backImage: "./garments/polo-forest-back.webp",
    sideImage: "./garments/polo-forest-side.webp",
  },
  {
    id: "henley-brick",
    name: "Henley · Brick",
    kind: "knit",
    color: "#B05139",
    tag: "₹4,699",
    description: "Dusty brick henley with a three-button placket, worn in from day one.",
    details: ["Slub cotton", "Three buttons", "Long sleeve"],
    image: "./garments/henley-brick-front.webp",
    backImage: "./garments/henley-brick-back.webp",
    sideImage: "./garments/henley-brick-side.webp",
  },
  {
    id: "breton",
    name: "Breton long sleeve",
    kind: "knit",
    color: "#E4DFD3",
    tag: "₹4,899",
    description: "Classic ink-and-bone Breton stripe with a boat neck.",
    details: ["220 gsm", "Boat neck", "Long sleeve"],
    image: "./garments/breton-front.webp",
    backImage: "./garments/breton-back.webp",
    sideImage: "./garments/breton-side.webp",
  },
  {
    id: "oversized-ochre",
    name: "Oversized tee · CCgather",
    kind: "tee",
    color: "#DE9C31",
    tag: "₹4,299",
    description: "Boxy ochre tee with a small chest mark and a large CCgather back print.",
    details: ["Oversized", "Dropped shoulder", "Back print"],
    image: "./garments/oversized-ochre-front.webp",
    backImage: "./garments/oversized-ochre-back.webp",
    sideImage: "./garments/oversized-ochre-side.webp",
  },
];

export default function ClothingRailHeroDemo({ autoplay = true }: { autoplay?: boolean }) {
  return (
    <>
      <Navigation />
      <main>
      <section id="rail" data-rail-demo className="flex min-h-svh w-full items-center justify-center bg-background text-foreground">
      <ClothingRailHero
        items={RAIL_DEMO_ITEMS}
        hanger="none"
        eyebrow="New season · Ten pieces on the rail"
        heading="A clothing rail you can handle, right on the page."
        caption="Brush along the rail, slide a hanger, lift a piece to see the back."
        autoplay={autoplay}
        action={(openItem) => <CollectionPicker onChoose={openItem} />}
      />
    </section>
    <LandingSections />
    </main>
    </>
  );
}

function CollectionPicker({ onChoose }: { onChoose: (index: number) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}
        className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-sm outline-none transition-[transform,box-shadow] hover:-translate-y-px hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none">
        Shop the edit
      </button>
      <dialog ref={dialog} aria-labelledby={titleId} className="collection"
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="collection-inner">
          <div className="collection-header">
            <h2 id={titleId}>Shop the edit</h2>
            <form method="dialog"><button type="submit">Close</button></form>
          </div>
          <ul className="collection-grid">
            {RAIL_DEMO_ITEMS.map((item, i) => (
              <li key={item.id}>
                <button type="button" onClick={() => { dialog.current?.close(); onChoose(i); }}>
                  <img src={item.image} alt="" loading="lazy" width="200" height="310" />
                  <span>{item.name}</span>
                  <small>{item.tag}</small>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}

const labels = [
  {name:"Nicobar", id:"nicobar", pieces:[0,5], note:"Easy layers and considered everyday pieces."},
  {name:"Okhai", id:"okhai", pieces:[1,6,9], note:"Expressive prints and colourful wardrobe staples."},
  {name:"Suta", id:"suta", pieces:[2,4], note:"Soft textures and relaxed, modern silhouettes."},
];
function Navigation() {
  const [active,setActive] = useState("rail");
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const track = () => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
      const current = sections.filter(s => s.getBoundingClientRect().top <= window.innerHeight*.45).pop();
      setActive(current?.id ?? "rail");
    };
    const dismiss = (e:PointerEvent) => { if(menu.current && !menu.current.contains(e.target as Node)) menu.current.open=false; };
    track(); window.addEventListener("scroll",track,{passive:true}); document.addEventListener("pointerdown",dismiss);
    return () => {window.removeEventListener("scroll",track);document.removeEventListener("pointerdown",dismiss);};
  },[]);
  return <nav className="topnav" aria-label="Main navigation" onKeyDown={e=>{if(e.key==="Escape" && menu.current?.open){menu.current.open=false;menu.current.querySelector("summary")?.focus();}}}>
    <a className="wordmark" href="#rail">Vastra & Co.</a>
    <div className="navlinks">
      <a href="#rail" aria-current={active==="rail"?"location":undefined}>Rail</a>
      <details ref={menu}><summary className={active!=="rail"&&active!=="contact"?"selected":""}>Brands</summary><div className="brandmenu">{labels.map(b=><a key={b.id} href={"#"+b.id} onClick={()=>{if(menu.current)menu.current.open=false;}}>{b.name}</a>)}</div></details>
      <a href="#contact" aria-current={active==="contact"?"location":undefined}>Contact</a>
    </div>
  </nav>;
}
function LandingSections() {
  const [saved,setSaved] = useState(false);
  return <div className="landing"><div className="edit-intro"><span className="edit-mark">V&amp;C / 01—03</span><h2 className="sectiontitle">A little India,
a lot of character</h2><p>Three Indian labels. A new-season edit made to be worn your way.</p></div>
    {labels.map(b=><section id={b.id} className="labelrow" key={b.id}>
      <div><h3>{b.name}</h3><p>{b.note}</p></div>
      <ul>{b.pieces.map(i=>{const g=RAIL_DEMO_ITEMS[i];return <li key={g.id}><figure><div className="piece"><img loading="lazy" src={g.image} alt={g.name}/><img loading="lazy" src={g.backImage} alt="" /></div><figcaption>{g.name}<small>{g.tag}</small></figcaption></figure></li>;})}</ul>
    </section>)}
    <section id="contact" className="contact"><div><h2>Contact</h2><p>Let’s find your next favourite. Send a note to start a conversation.</p></div>
      <form onChange={()=>setSaved(false)} onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);const url=URL.createObjectURL(new Blob([String(f.get("email"))+"\n\n"+String(f.get("message"))],{type:"text/plain"}));const a=document.createElement("a");a.href=url;a.download="clothing-rail-enquiry.txt";a.click();window.setTimeout(()=>URL.revokeObjectURL(url),1000);setSaved(true);}}>
        <label>Your email<input type="email" name="email" autoComplete="email" required/></label>
        <label>Enquiry<textarea name="message" rows={3} required/></label>
        <button>Send an enquiry</button><span role="status">{saved?"Your enquiry draft is ready to share.":""}</span>
      </form>
    </section><Footer /></div>;
}

function Footer() {
  return <footer className="site-footer">
    <div className="footer-top"><div><a className="footer-brand" href="#rail">Vastra &amp; Co.</a><p>Good clothes. Good days. Made to live in.</p></div>
      <div className="footer-nav"><a href="#rail">The rail</a><a href="#nicobar">Shop the labels</a><a href="#contact">Contact</a></div>
      <a className="back-top" href="#rail">Back to the top <span aria-hidden="true">↑</span></a></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Vastra &amp; Co.</span><span>CURATED IN INDIA · WORN EVERYWHERE</span><a href="#contact">Questions? Get in touch</a></div>
  </footer>;
}
