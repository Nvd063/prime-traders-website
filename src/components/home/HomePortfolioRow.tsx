"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight, X, Pause, Play } from "lucide-react";
import "./home-portfolio-row.css";

const imageRatios = [1.58267, 0.803, 0.73964, 0.94578, 1.33467, 0.9058, 1.352, 0.78125, 0.79114, 0.93633, 0.71157, 0.85131, 0.78044, 0.92138, 0.77002, 0.75, 0.70312, 0.9375, 0.70312, 1.27986, 1.30672, 1.3089, 1.3089, 1.3089, 1.3089, 1.3089, 1.3089, 1.352, 1.3089, 1.352, 1.352, 1.352, 1.352, 1.352, 1.352, 1.352, 1.08069, 1.352, 0.915, 1.2931, 1.44231, 1.36364, 1.44231, 1.44231, 1.44231, 1.44231, 1.44231, 1.44231, 1.44231, 1.44231, 1.44231, 1.44231, 0.73167];

export default function HomePortfolioRow({ start, end }: { start: number; end: number }) {
  const items = Array.from({ length: end - start + 1 }, (_, i) => start + i);
  const [selected, setSelected] = useState(start);
  const [paused, setPaused] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const path = (id: number) => `/images/portfolio/custom-design-${String(id).padStart(2, "0")}.webp`;
  const open = (id: number) => { setSelected(id); dialog.current?.showModal(); };
  return (
    <section className="pt-hpr" aria-label={`Custom tissue designs ${start} to ${end}`}>
      <div className="pt-hpr-heading">
        <h3>{start === 1 ? <>Our Custom <em>Packaging Portfolio.</em></> : <>Custom Designs for <em>Leading Brands.</em></>}</h3>
        <div className="pt-hpr-actions">
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Resume animation" : "Pause animation"}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>
          <Link href="/custom-solutions">View All <ArrowUpRight size={15} /></Link>
        </div>
      </div>
      <div className={`pt-hpr-window${paused ? " pt-hpr-paused" : ""}`}>
        <div className="pt-hpr-track">
          {[0, 1].map(copy => (
            <div className="pt-hpr-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {items.map(id => (
                <button type="button" key={id} tabIndex={copy === 1 ? -1 : 0} className="pt-hpr-card" style={{ aspectRatio: imageRatios[id - 1] }} onClick={() => open(id)} aria-label={`Preview custom tissue design ${id}`}>
                  <Image src={path(id)} alt={copy === 0 ? `Custom branded tissue packaging design ${id}` : ""} fill sizes="(max-width: 767px) 260px, 420px" draggable={false} />
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className="pt-hpr-dialog" aria-label={`Custom tissue design ${selected}`} onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        <div className="pt-hpr-preview">
          <button type="button" className="pt-hpr-close" aria-label="Close preview" onClick={() => dialog.current?.close()}><X size={22} /></button>
          <div className="pt-hpr-preview-image"><Image src={path(selected)} alt={`Custom branded tissue packaging design ${selected}`} fill sizes="(max-width: 767px) 90vw, 680px" /></div>
          <p>Custom Design {String(selected).padStart(2, "0")}</p>
        </div>
      </dialog>
    </section>
  );
}
