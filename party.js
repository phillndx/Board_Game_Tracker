// The Party window on a player's page: a read-only summary of everyone else.
// Only shows what the table can already see. Gold, XP, notes and spent
// abilities stay on each player's own card, as does Gloomhaven initiative,
// which is secret until everyone has chosen cards.

// How to sum up one party member, for each co-operative game.
// bars: [label, now, max, extra text]; alert: something the party should act on
const PARTY_GAMES = {
  gloomhaven_2e: ghPartyMember,
  gloomhaven_jotl: ghPartyMember,
  arkham_2e: p => {
    const inv = ARKHAM_INVESTIGATORS.find(i => i.key === p.investigator) || ARKHAM_INVESTIGATORS[0];
    return {
      role: inv.name, img: `images/arkham/ark-${inv.key}.jpeg`,
      bars: [["Stamina", p.stamina, p.maxStamina], ["Sanity", p.sanity, p.maxSanity]],
      facts: [`Clues ${p.clues}`, `$${p.money}`],
      tags: ARKHAM_STATUSES.filter(s => (p.status || []).includes(s)),
      alert: arkhamOut(p)
    };
  },
  tiny_epic_dungeons: p => {
    const hero = tedHero(p), stats = tedStats(p);
    return {
      role: `${hero.name}, ${hero.role}`, img: `images/tinyepic/ted-${hero.key}.jpeg`,
      bars: [["Health", p.hp, hero.hp], ["Focus", p.focus, hero.focus]],
      facts: [`Defense ${stats.def}`, `Speed ${stats.speed}`],
      tags: [],
      alert: p.hp <= 0 ? "Unconscious" : ""
    };
  },
  stormwreck_isle: ent => {
    const hero = stormHero(ent);
    return {
      role: hero.key === "custom" ? customLabel(ent) : hero.name,
      img: hero.key === "custom" ? "" : `images/stormwreck/sw-${hero.key}.jpeg`,
      bars: [["HP", ent.hp, ent.maxHp, ent.tempHp > 0 ? ` +${ent.tempHp} temp` : ""]],
      facts: [`Level ${stormLevel(ent)}`, `AC ${ent.ac}`],
      tags: [],
      alert: ent.hp > 0 ? "" : ent.deathFail >= 3 ? "Dead" : ent.deathOk >= 3 ? "Stable at 0 HP"
        : `Unconscious: ${ent.deathOk || 0} saved, ${ent.deathFail || 0} failed`
    };
  }
};

function ghPartyMember(ent) {
  const game = GAMES[activeGame];
  const cls = game.classes.find(c => c.key === (ent.portrait || "hero")) || game.classes[0];
  return {
    role: cls.label, img: cls.img,
    bars: [["HP", ent.hp, ent.maxHp]],
    facts: ent.level ? [`Level ${ent.level}`] : [],
    tags: game.conditions.filter(c => (ent.conditions || []).includes(c)),
    alert: ent.hp <= 0 ? "Exhausted" : ""
  };
}

function renderParty() {
  const box = document.getElementById("partyWindow");
  const summarize = PARTY_GAMES[activeGame];
  // Only for someone looking at their own card
  const others = summarize && hasChosenPlayer() && activePlayerId
    ? currentPlayers().filter(p => p.id !== activePlayerId) : [];
  box.classList.toggle("hidden", !others.length);
  const members = others.map(p => ({ name: p.name || "Unnamed", ...summarize(p) }));
  const down = members.filter(m => m.alert).length;
  document.getElementById("partyAlert").textContent = down ? `${down} down` : "";

  document.getElementById("partyList").innerHTML = members.map(m => `
    <div class="party-member ${m.alert ? "down" : ""}">
      <div class="party-face"><span>${escapeHtml(m.name.slice(0, 1).toUpperCase())}</span>${m.img
        ? `<img src="${m.img}" alt="" onerror="this.remove()" />` : ""}</div>
      <div style="flex:1; min-width:0;">
        <div class="party-name"><strong>${escapeHtml(m.name)}</strong> <span>${escapeHtml(m.role)}</span></div>
        ${m.bars.map(([label, now, max, extra = ""]) => {
          const pct = max > 0 ? clampNum((now / max) * 100, 0, 100) : 0;
          return `<div class="party-bar"><span>${label} <strong>${now} / ${max}</strong>${extra}</span>
            <div class="hp-bar-wrap"><div class="hp-bar ${pct <= 30 ? "low" : ""}" style="width:${pct}%"></div></div></div>`;
        }).join("")}
        ${m.facts.length ? `<div class="party-facts">${m.facts.join(" &middot; ")}</div>` : ""}
        ${m.alert || m.tags.length ? `<div class="party-tags">${m.alert ? `<span class="badge badge-dead">${m.alert}</span>` : ""}${
          m.tags.map(t => `<span class="cond-pill on">${t}</span>`).join("")}</div>` : ""}
      </div>
    </div>`).join("");
}
