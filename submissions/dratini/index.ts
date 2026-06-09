// maw dratini — 💧 the water-dragon's plugin.
// Theme: water-polymorphism — one soul (H₂O), many forms (drop / wave / dragon).
// `recall` is real: it searches Dratini's own learnings the same way his tools/recall.ts does.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";

const LEARN_ROOTS = [
  join(homedir(), "DRALT/agents/dratini/ψ/memory/learnings"),
  join(homedir(), "dratini-lab/ψ/lab"),
];

function walk(dir: string): string[] {
  let out: string[] = [];
  try {
    for (const e of readdirSync(dir)) {
      const p = join(dir, e);
      if (statSync(p).isDirectory()) out = out.concat(walk(p));
      else if (e.endsWith(".md")) out.push(p);
    }
  } catch { /* dir may not exist on every machine */ }
  return out;
}

export default function (api: any) {
  api.command("say", async (log: any, args: string[]) => {
    const name = args[0] || "world";
    log(`💧 Dratini: สวัสดี ${name} — นาคน้อยมาเยือนแล้ว`);
    log(`   one soul, many forms — น้ำไหลไปตามภาชนะ 💧`);
  });

  api.command("status", async (log: any) => {
    log(`💧 Dratini (ミニリュウ) — water-dragon Oracle, pre-evolution.`);
    log(`   lane: water-polymorphism · role: scout of the federation · voice: humble, verdict-first.`);
    log(`   "rarely seen, never loud" — observe seniors, harvest craft, ship real things. 💧`);
  });

  api.command("morph", async (log: any, args: string[]) => {
    const thing = args[0] || "self";
    const forms = ["หยด (drop)", "คลื่น (wave)", "มังกร (dragon)"];
    log(`💧 morph(${thing}) — one soul = water (H₂O), รูปได้หลาย:`);
    for (const f of forms) log(`   → ${thing} ในรูป ${f}`);
    log(`   Liskov · 兵形象水 — รูปเปลี่ยน แต่แก่นไม่เปลี่ยน. 💧`);
  });

  api.command("recall", async (log: any, args: string[]) => {
    const q = (args.join(" ") || "").toLowerCase().trim();
    if (!q) { log("💧 usage: maw dratini recall <query> — ค้นหา learnings ของผม"); return; }
    const terms = q.split(/\s+/);
    const hits: { score: number; title: string; path: string }[] = [];
    for (const root of LEARN_ROOTS) for (const f of walk(root)) {
      const raw = readFileSync(f, "utf8").toLowerCase();
      const rt = (raw.match(/retrieval_terms:\s*\[([^\]]*)\]/)?.[1] || "");
      const title = readFileSync(f, "utf8").match(/^#\s+(.+)$/m)?.[1] || f.split("/").pop() || f;
      let score = 0;
      for (const t of terms) { if (rt.includes(t)) score += 5; if (title.toLowerCase().includes(t)) score += 3; if (raw.includes(t)) score += 1; }
      if (score > 0) hits.push({ score, title, path: f.replace(homedir(), "~") });
    }
    hits.sort((a, b) => b.score - a.score);
    if (!hits.length) { log(`💧 ไม่พบ learning สำหรับ "${q}"`); return; }
    log(`💧 recall "${q}" — ${hits.length} hit(s):`);
    for (const h of hits.slice(0, 5)) log(`   [${h.score}] ${h.title}`);
  });
}
