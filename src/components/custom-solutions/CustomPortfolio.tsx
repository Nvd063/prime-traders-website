"use client";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { customPortfolio, type PortfolioItem } from "@/data/custom-portfolio";
import "./custom-portfolio.css";
const PAGE_SIZE = 12;
function inquiry(item: PortfolioItem) {
  return `https://wa.me/923235052515?text=${encodeURIComponent(`Assalam-o-Alaikum Prime Traders, I would like a custom tissue quotation similar to ${item.name} (PT-${String(item.id).padStart(3,"0")}). Please share pricing and customization options.`)}`;
}
export default function CustomPortfolio() {
  const [count, setCount] = useState(PAGE_SIZE);
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const item = active === null ? null : customPortfolio[active];
  const isOpen = active !== null;
  useEffect(() => {
    const node = dialog.current;
    if (!node || !isOpen) return;
    node.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { node.close(); document.body.style.overflow = previous; opener.current?.focus(); };
  }, [isOpen]);
  function move(delta: number) { setActive(value => value === null ? null : (value + delta + customPortfolio.length) % customPortfolio.length); }
  return <section className="pt-portfolio" id="custom-portfolio" aria-labelledby="portfolio-heading">
    <div className="pt-portfolio-container">
      <div className="pt-portfolio-heading"><span>REAL CLIENT DESIGNS</span><h2 id="portfolio-heading">Custom Tissue <em>Portfolio.</em></h2><p>Explore {customPortfolio.length} custom tissue and packaging samples created for businesses.</p></div>
      <div className="pt-portfolio-grid">
        {customPortfolio.slice(0,count).map((design,index) => <article className="pt-portfolio-card" key={design.id}>
          <button type="button" className="pt-portfolio-media pt-portfolio-preview" aria-label={`Preview ${design.name}`} onClick={event => { opener.current = event.currentTarget; setActive(index); }}>
            <Image src={design.image} alt={`${design.name} — Prime Traders client packaging sample`} fill sizes="(max-width: 767px) 50vw, (max-width: 1024px) 33vw, 25vw" className="pt-portfolio-image" />
            <span className="pt-portfolio-zoom"><Maximize2 size={17}/></span>
          </button>
          <div className="pt-portfolio-content"><h3>{design.name}</h3><a className="pt-portfolio-inquiry" href={inquiry(design)} target="_blank" rel="noopener noreferrer">Get Similar Design <ArrowUpRight size={16}/></a></div>
        </article>)}
      </div>
      <div className="pt-portfolio-load-more"><span role="status">Showing {Math.min(count,customPortfolio.length)} of {customPortfolio.length} designs</span>{count < customPortfolio.length && <button type="button" onClick={() => setCount(value => value + PAGE_SIZE)}>Load More Designs <ChevronDown size={17}/></button>}</div>
    </div>
    <dialog ref={dialog} className="pt-portfolio-dialog" aria-label="Portfolio image preview" onCancel={event => { event.preventDefault(); setActive(null); }} onClick={event => { if(event.target === event.currentTarget) setActive(null); }} onKeyDown={event => { if(event.key === "ArrowLeft") move(-1); if(event.key === "ArrowRight") move(1); }}>
      {item && <div className="pt-portfolio-viewer"><div className="pt-portfolio-viewer-top"><span>{item.name} · {(active ?? 0)+1}/{customPortfolio.length}</span><button type="button" aria-label="Close preview" onClick={() => setActive(null)}><X/></button></div><div className="pt-portfolio-viewer-image"><Image src={item.image} alt={item.name} fill sizes="90vw" className="pt-portfolio-full-image" /></div><div className="pt-portfolio-viewer-controls"><button type="button" aria-label="Previous design" onClick={() => move(-1)}><ChevronLeft/></button><a href={inquiry(item)} target="_blank" rel="noopener noreferrer">Request Similar Design <ArrowUpRight size={16}/></a><button type="button" aria-label="Next design" onClick={() => move(1)}><ChevronRight/></button></div></div>}
    </dialog>
  </section>;
}
