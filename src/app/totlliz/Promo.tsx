"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { THEMES, toolReady } from "./themes";
import { h2 } from "./ui";
import { useMeans } from "./useMeans";

/** Doors to the four theme pages, each with one example drawn by the tool. */
export default function Promo() {
  const { tt } = useLang();
  const means = useMeans();
  const [shots, setShots] = useState<string[]>([]);
  useEffect(() => {
    let live = true;
    (async () => {
      const t = await toolReady();
      for (const x of THEMES) {
        const src = (await t?.draw(x.sample).catch(() => "")) ?? "";
        if (!live) return;
        setShots((s) => [...s, src]);
      }
    })();
    return () => { live = false; setShots([]); };
  }, []);
  return (
    <section id="ideas" className="container" aria-labelledby="ideas-title" style={{ padding: "4px 20px 20px" }}>
      <h2 id="ideas-title" style={h2}>{tt("무엇을 써 볼까요?", "What will you write?")}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, calc(50% - 5px)), 1fr))", gap: 10 }}>
        {THEMES.map((x, i) => (
          <Link key={x.id} href={x.href} style={{ border: "1px solid var(--line)", borderRadius: 12, overflow: "hidden", color: "var(--ink)", textDecoration: "none" }}>
            <span style={{ display: "block", aspectRatio: "600 / 315", background: "#fff" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {shots[i] && <img src={shots[i]} alt="" width={600} height={315} style={{ display: "block", width: "100%", height: "auto" }} />}
            </span>
            <span style={{ display: "block", padding: "10px 12px", fontWeight: 700 }}>{tt(x.ko, x.en)}
              {x.means && <span style={{ display: "block", marginTop: 2, fontWeight: 400, fontSize: "0.88rem", wordBreak: "keep-all" }}>{x.sample.text.replace(/\s+/g, " ")}<span dir="auto" style={{ display: "block" }}>{means(x.means)}</span></span>}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
