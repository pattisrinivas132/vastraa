"use client";

import { useId, useRef } from "react";
import ClothingRailHero from "@/components/ui/product-rail-gallery";
import type { RailGarment } from "@/components/ui/product-rail-gallery";

export const RAIL_DEMO_ITEMS: RailGarment[] = [
  {
    id: "bone-tee",
    name: "Heavyweight tee · Bone",
    kind: "tee",
    color: "#EFEBE2",
    tag: "$48",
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
    tag: "$52",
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
    tag: "$74",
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
    tag: "$96",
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
    tag: "$88",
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
    tag: "$78",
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
    tag: "$62",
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
    tag: "$56",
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
    tag: "$58",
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
    tag: "$52",
    description: "Boxy ochre tee with a small chest mark and a large CCgather back print.",
    details: ["Oversized", "Dropped shoulder", "Back print"],
    image: "./garments/oversized-ochre-front.webp",
    backImage: "./garments/oversized-ochre-back.webp",
    sideImage: "./garments/oversized-ochre-side.webp",
  },
];

export default function ClothingRailHeroDemo({ autoplay = true }: { autoplay?: boolean }) {
  return (
    <main data-rail-demo className="flex min-h-svh w-full items-center justify-center bg-background text-foreground">
      <ClothingRailHero
        items={RAIL_DEMO_ITEMS}
        hanger="none"
        eyebrow="New season · Ten pieces on the rail"
        heading="A clothing rail you can handle, right on the page."
        caption="Brush along the rail, slide a hanger, lift a piece to see the back."
        autoplay={autoplay}
        action={(openItem) => <CollectionPicker onChoose={openItem} />}
      />
    </main>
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
