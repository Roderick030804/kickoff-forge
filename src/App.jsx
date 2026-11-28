import React, { useState, useMemo } from "react";

const ERAS = {
  "2026": {
    label: "Era 2026 (Modern)",
    budget: 15000000,
    squad: [
      { id: 1, name: "R. Pratama", pos: "GK", ovr: 81, pot: 86, nation: "IDN", years: 3, morale: 82, ban: 0, val: 2500000 },
      { id: 2, name: "M. Ferarri", pos: "DF", ovr: 82, pot: 88, nation: "IDN", years: 3, morale: 85, ban: 0, val: 3200000 },
      { id: 3, name: "J. Idzes", pos: "DF", ovr: 84, pot: 89, nation: "IDN", years: 2, morale: 86, ban: 0, val: 4500000 },
      { id: 4, name: "C. Verdonk", pos: "DF", ovr: 83, pot: 86, nation: "IDN", years: 2, morale: 84, ban: 0, val: 3800000 },
      { id: 5, name: "T. Haye", pos: "MF", ovr: 84, pot: 86, nation: "NED", years: 2, morale: 83, ban: 0, val: 4200000 },
      { id: 6, name: "M. Ferdinan", pos: "MF", ovr: 82, pot: 90, nation: "IDN", years: 3, morale: 88, ban: 0, val: 4000000 },
      { id: 7, name: "R. Struick", pos: "FW", ovr: 81, pot: 88, nation: "IDN", years: 2, morale: 80, ban: 0, val: 3500000 }
    ],
    market: [
      { id: 101, name: "L. Diaz", pos: "FW", ovr: 86, pot: 88, nation: "COL", years: 1, morale: 78, ban: 0, val: 9000000 },
      { id: 102, name: "F. Wirtz", pos: "MF", ovr: 87, pot: 93, nation: "GER", years: 1, morale: 82, ban: 0, val: 11000000 },
      { id: 103, name: "W. Saliba", pos: "DF", ovr: 88, pot: 92, nation: "FRA", years: 1, morale: 80, ban: 0, val: 12000000 }
    ]
  },
  "1998": {
    label: "Era 1998 (Retro Klasik)",
    budget: 12000000,
    squad: [
      { id: 11, name: "P. Schmeichel", pos: "GK", ovr: 88, pot: 88, nation: "DEN", years: 4, morale: 86, ban: 0, val: 4000000 },
      { id: 12, name: "J. Stam", pos: "DF", ovr: 86, pot: 90, nation: "NED", years: 2, morale: 85, ban: 0, val: 4500000 },
      { id: 13, name: "P. Maldini", pos: "DF", ovr: 92, pot: 92, nation: "ITA", years: 5, morale: 90, ban: 0, val: 7500000 },
      { id: 14, name: "L. Thuram", pos: "DF", ovr: 85, pot: 89, nation: "FRA", years: 3, morale: 82, ban: 0, val: 4200000 },
      { id: 15, name: "Z. Zidane", pos: "MF", ovr: 93, pot: 94, nation: "FRA", years: 3, morale: 91, ban: 0, val: 8500000 },
      { id: 16, name: "R. Keane", pos: "MF", ovr: 87, pot: 88, nation: "IRL", years: 4, morale: 87, ban: 0, val: 5000000 },
      { id: 17, name: "Ronaldo Nazario", pos: "FW", ovr: 94, pot: 96, nation: "BRA", years: 2, morale: 92, ban: 0, val: 9500000 }
    ],
    market: [
      { id: 201, name: "D. Bergkamp", pos: "FW", ovr: 89, pot: 90, nation: "NED", years: 2, morale: 84, ban: 0, val: 7000000 },
      { id: 202, name: "R. Carlos", pos: "DF", ovr: 89, pot: 91, nation: "BRA", years: 2, morale: 86, ban: 0, val: 7200000 }
    ]
  }
};

const TACTICS = {
  "Gegenpressing": "Menekan lawan agresif (Unggul atas Tiki-Taka)",
  "Tiki-Taka": "Penguasaan bola pendek (Unggul atas Low Block)",
  "Low Block": "Bertahan rapat & serangan balik (Unggul atas Wing Play)",
  "Wing Play": "Serangan cepat dari sisi sayap (Unggul atas Gegenpressing)"
};

const COUNTERS = {
  "Gegenpressing": "Tiki-Taka",
  "Tiki-Taka": "Low Block",
  "Low Block": "Wing Play",
  "Wing Play": "Gegenpressing"
};

export default function App() {
  const [eraKey, setEraKey] = useState("2026");
  const [tab, setTab] = useState("match");
  const [budget, setBudget] = useState(ERAS["2026"].budget);
  const [squad, setSquad] = useState(ERAS["2026"].squad);
  const [market, setMarket] = useState(ERAS["2026"].market);
  const [tactic, setTactic] = useState("Gegenpressing");
  const [academyLvl, setAcademyLvl] = useState(1);
  const [sponsorBonus, setSponsorBonus] = useState(1000000);
  const [logs, setLogs] = useState(["Selamat datang di KickoffForge! Pilih era, atur taktik, lalu mainkan laga."]);
  const [score, setScore] = useState({ us: 0, them: 0 });
  const [momentum, setMomentum] = useState(0);
  const [shout, setShout] = useState("Normal");

  const chemistry = useMemo(() => {
    let bonus = 50;
    for (let i = 0; i < squad.length - 1; i++) {
      if (squad[i].nation === squad[i + 1].nation) bonus += 6;
      if (squad[i].years >= 3 && squad[i + 1].years >= 3) bonus += 4;
    }
    return Math.min(99, bonus);
  }, [squad]);

  const activePower = useMemo(() => {
    const playable = squad.filter(p => p.ban === 0);
    const avg = playable.reduce((a, b) => a + b.ovr, 0) / (playable.length || 1);
    const avgMorale = playable.reduce((a, b) => a + b.morale, 0) / (playable.length || 1);
    const shoutMult = shout === "Serang Habis" ? 1.08 : shout === "Parkir Bus" ? 0.96 : 1.0;
    return Math.round(avg * (1 + (chemistry - 50) * 0.002) * (1 + (avgMorale - 75) * 0.002) * shoutMult);
  }, [squad, chemistry, shout]);

  function switchEra(key) {
    setEraKey(key);
    setBudget(ERAS[key].budget);
    setSquad(ERAS[key].squad);
    setMarket(ERAS[key].market);
    setScore({ us: 0, them: 0 });
    setMomentum(0);
    setLogs([`Database berganti ke ${ERAS[key].label}.`]);
  }

  function playMatch() {
    const oppTacticList = Object.keys(TACTICS);
    const oppTactic = oppTacticList[Math.floor(Math.random() * oppTacticList.length)];
    const oppPower = 78 + Math.floor(Math.random() * 14);
    let myEff = activePower + (COUNTERS[tactic] === oppTactic ? 5 : 0);
    let usG = 0;
    let themG = 0;
    let mom = 0;
    const newLogs = [`Laga dimulai! Taktik kita: ${tactic} vs ${oppTactic} (Lawan OVR ~${oppPower}).`];

    for (let m = 15; m <= 90; m += 15) {
      const diff = myEff - oppPower + (Math.random() * 16 - 8);
      mom = Math.max(-100, Math.min(100, Math.round(diff * 4)));
      if (diff > 3 && Math.random() < 0.65) {
        usG++;
        const scorer = squad[Math.floor(Math.random() * squad.length)];
        newLogs.push(`Menit ${m}': GOL untuk tim kita! Dicetak oleh ${scorer?.name || "Pemain"}.`);
      } else if (diff < -3 && Math.random() < 0.6) {
        themG++;
        newLogs.push(`Menit ${m}': Gol balasan dari tim lawan.`);
      } else if (Math.random() < 0.25) {
        const idx = Math.floor(Math.random() * squad.length);
        if (squad[idx] && squad[idx].ban === 0) {
          squad[idx] = { ...squad[idx], ban: 1, morale: Math.max(20, squad[idx].morale - 8) };
          newLogs.push(`Menit ${m}': KARTU MERAH untuk ${squad[idx].name}! Absen 1 laga.`);
        }
      }
    }

    const win = usG > themG;
    const prize = win ? sponsorBonus : Math.round(sponsorBonus * 0.4);
    setScore({ us: usG, them: themG });
    setMomentum(mom);
    setBudget(b => b + prize);
    setSquad(prev => prev.map(p => ({
      ...p,
      ban: p.ban > 0 ? p.ban - 1 : 0,
      morale: Math.max(25, Math.min(100, p.morale + (win ? 5 : -4)))
    })));
    newLogs.push(`Skor akhir ${usG} - ${themG}. Bonus sponsor diterima: $${prize.toLocaleString()}.`);
    setLogs(newLogs.reverse());
  }

  function signPlayer(p) {
    if (budget < p.val) {
      setLogs(prev => ["Dana klub tidak cukup untuk merekrut " + p.name, ...prev]);
      return;
    }
    setBudget(b => b - p.val);
    setSquad(prev => [...prev, { ...p, years: 1 }]);
    setMarket(prev => prev.filter(item => item.id !== p.id));
    setLogs(prev => [`Berhasil merekrut ${p.name} (${p.pos}, OVR ${p.ovr})!`, ...prev]);
  }

  function scoutWonderkid() {
    const cost = 1500000 + academyLvl * 500000;
    if (budget < cost) {
      setLogs(prev => ["Dana kurang untuk mengirim pemandu bakat akademi.", ...prev]);
      return;
    }
    const names = ["B. Santoso", "A. Pratama", "M. Rizky", "D. Saputra", "R. Kurniawan"];
    const posList = ["DF", "MF", "FW"];
    const kid = {
      id: Date.now(),
      name: names[Math.floor(Math.random() * names.length)] + " (U-17)",
      pos: posList[Math.floor(Math.random() * posList.length)],
      ovr: 72 + academyLvl * 2,
      pot: Math.min(95, 86 + academyLvl * 2),
      nation: "IDN",
      years: 1,
      morale: 90,
      ban: 0,
      val: 1200000
    };
    setBudget(b => b - cost);
    setSquad(prev => [...prev, kid]);
    setLogs(prev => [`Akademi menemukan wonderkid ${kid.name} (OVR ${kid.ovr}, Potensi ${kid.pot})!`, ...prev]);
  }

  return (
    <div style={{ fontFamily: "sans-serif", padding: 14, maxWidth: 640, margin: "0 auto", background: "#0f172a", color: "#f8fafc", minHeight: "100vh" }}>
      <h2 style={{ margin: "0 0 6px" }}>KickoffForge Manager</h2>
      <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
        {Object.keys(ERAS).map(k => (
          <button key={k} onClick={() => switchEra(k)} style={{ padding: "6px 10px", borderRadius: 6, border: "none", cursor: "pointer", background: eraKey === k ? "#16a34a" : "#334155", color: "#fff" }}>
            {ERAS[k].label}
          </button>
        ))}
      </div>

      <div style={{ background: "#1e293b", padding: 10, borderRadius: 8, marginBottom: 12, fontSize: 13 }}>
        <div>Dana: <b>${budget.toLocaleString()}</b> | Kekuatan: <b>{activePower}</b> | Chemistry: <b>{chemistry}%</b></div>
      </div>

      <div style={{ display: "flex", gap: 6, marginBottom: 12, flexWrap: "wrap" }}>
        {["match", "squad", "transfer", "club"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ padding: "8px 12px", borderRadius: 6, border: "none", cursor: "pointer", background: tab === t ? "#2563eb" : "#334155", color: "#fff" }}>
            {t === "match" ? "Pertandingan" : t === "squad" ? "Skuad & Taktik" : t === "transfer" ? "Transfer" : "Klub & Akademi"}
          </button>
        ))}
      </div>

      {tab === "match" && (
        <div style={{ background: "#1e293b", padding: 12, borderRadius: 8 }}>
          <div style={{ fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 8 }}>
            Klub Kamu {score.us} - {score.them} Lawan
          </div>
          <div style={{ fontSize: 12, textAlign: "center", marginBottom: 10 }}>
            Momentum Bar: <b>{momentum > 0 ? `Dominasi Kita (+${momentum})` : momentum < 0 ? `Dominasi Lawan (${momentum})` : "Seimbang (0)"}</b>
          </div>
          <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 10, flexWrap: "wrap" }}>
            {["Parkir Bus", "Normal", "Serang Habis"].map(s => (
              <button key={s} onClick={() => setShout(s)} style={{ padding: "6px 10px", borderRadius: 6, border: "none", cursor: "pointer", background: shout === s ? "#d97706" : "#475569", color: "#fff" }}>
                Instruksi: {s}
              </button>
            ))}
          </div>
          <button onClick={playMatch} style={{ width: "100%", padding: 10, borderRadius: 8, border: "none", background: "#16a34a", color: "#fff", fontWeight: "bold", cursor: "pointer", marginBottom: 12 }}>
            Simulasikan Pertandingan
          </button>
          <div style={{ background: "#0f172a", padding: 10, borderRadius: 6, maxHeight: 220, overflowY: "auto", fontSize: 12 }}>
            {logs.map((line, i) => <div key={i} style={{ marginBottom: 6 }}>• {line}</div>)}
          </div>
        </div>
      )}

      {tab === "squad" && (
        <div style={{ background: "#1e293b", padding: 12, borderRadius: 8 }}>
          <div style={{ marginBottom: 10 }}>
            <label style={{ fontSize: 13, display: "block", marginBottom: 4 }}>Gaya Taktik:</label>
            <select value={tactic} onChange={e => setTactic(e.target.value)} style={{ width: "100%", padding: 8, borderRadius: 6 }}>
              {Object.keys(TACTICS).map(k => <option key={k} value={k}>{k} — {TACTICS[k]}</option>)}
            </select>
          </div>
          {squad.map(p => (
            <div key={p.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #334155", fontSize: 13 }}>
              <div>
                <b>{p.name}</b> ({p.pos}) — OVR {p.ovr} | Pot {p.pot}
                {p.ban > 0 && <span style={{ color: "#f87171", marginLeft: 6 }}>[Kartu Merah: {p.ban} laga]</span>}
              </div>
              <div>Moral {p.morale}%</div>
            </div>
          ))}
        </div>
      )}

      {tab === "transfer" && (
        <div style={{ background: "#1e293b", padding: 12, borderRadius: 8 }}>
          {market.map(p => (
            <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #334155", fontSize: 13 }}>
              <div>
                <b>{p.name}</b> ({p.pos}) • OVR {p.ovr} • Harga: <b>${p.val.toLocaleString()}</b>
              </div>
              <button onClick={() => signPlayer(p)} style={{ padding: "6px 10px", borderRadius: 6, border: "none", background: "#2563eb", color: "#fff", cursor: "pointer" }}>
                Rekrut
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === "club" && (
        <div style={{ background: "#1e293b", padding: 12, borderRadius: 8, fontSize: 13 }}>
          <p>Level Akademi Muda: <b>Lv.{academyLvl}</b></p>
          <button onClick={() => setAcademyLvl(l => l + 1)} style={{ padding: "8px 12px", borderRadius: 6, border: "none", background: "#2563eb", color: "#fff", marginRight: 8, cursor: "pointer" }}>
            Upgrade Akademi
          </button>
          <button onClick={scoutWonderkid} style={{ padding: "8px 12px", borderRadius: 6, border: "none", background: "#16a34a", color: "#fff", cursor: "pointer" }}>
            Cari Wonderkid (${(1500000 + academyLvl * 500000).toLocaleString()})
          </button>
          <hr style={{ margin: "14px 0", borderColor: "#334155" }} />
          <p>Bonus Target Sponsor per Laga Menang: <b>${sponsorBonus.toLocaleString()}</b></p>
          <button onClick={() => { if (budget >= 2000000) { setBudget(b => b - 2000000); setSponsorBonus(s => s + 500000); } }} style={{ padding: "8px 12px", borderRadius: 6, border: "none", background: "#d97706", color: "#fff", cursor: "pointer" }}>
            Naikkan Kontrak Sponsor (+$500k bonus, biaya $2M)
          </button>
        </div>
      )}
    </div>
  );
      }
      
