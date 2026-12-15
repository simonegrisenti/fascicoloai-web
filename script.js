const MODE_DATA = {
  cloud: {
    title: "Modalità 1 · Cloud Gateway Protetto",
    desc: "Quando occorre la massima potenza redazionale su fascicoli voluminosi o analisi massive multi-lotto, il client invia al Gateway cifrato solo i segmenti selezionati dal RAG locale. I PDF originali non vengono mai caricati in blocco.",
    where: "Provider Cloud via Gateway cifrato",
    outbound: "Solo estratti RAG selezionati (mai PDF interi)",
    hardware: "Qualsiasi PC Windows o Android",
    ideal: "Redazione complessa, analisi massive, massima velocità",
    steps: [
      "1. Vault locale AES-256-GCM indicizza gli atti per pagina sul PC",
      "2. RAG locale seleziona i frammenti pertinenti alla domanda",
      "3. Invio cifrato dei soli estratti al Gateway (previo consenso esplicito)",
      "4. Verifica locale delle citazioni [Sxxx] con Evidence Snippet testuale"
    ],
    badge: "Massima capacità di ragionamento · Controllo licenza e consenso esplicito"
  },
  local: {
    title: "Modalità 2 · IA Locale Embedded (100% Offline)",
    desc: "Motore llama.cpp (llama-server.exe) integrato direttamente nel client Windows con catalogo 1-clic per modelli GGUF compatti 4-bit (LiquidAI LFM2.5 2.6B, Qwen3 4B, Granite 4.0 H-Tiny) o file .gguf personalizzati.",
    where: "Interamente su CPU / GPU del tuo PC",
    outbound: "ZERO byte su Internet (100% offline)",
    hardware: "PC Windows 8–16 GB RAM (CPU moderna o GPU)",
    ideal: "Fascicoli ultra-riservati, lavoro senza rete, zero costi API",
    steps: [
      "1. Vault locale AES-256-GCM e indicizzazione locale per pagina",
      "2. Profilo RAG compatto calibrato per risposta rapida su CPU/GPU",
      "3. Elaborazione locale con llama-server.exe + modello .gguf sul PC",
      "4. Output salvato nel database cifrato con verifica fonti [Sxxx]"
    ],
    badge: "Privacy assoluta · Nessuna connessione, nessuna API key, nessuna licenza cloud"
  },
  studio: {
    title: "Modalità 3 · Studio Server On-Premise (LAN / VPN)",
    desc: "Un singolo PC o server dedicato nello Studio Legale ospita modelli IA di fascia media o alta (8B–32B su GPU) dietro il Gateway privato di studio: tutte le postazioni desktop e gli smartphone Android si collegano in rete locale o VPN.",
    where: "Server interno dello Studio Legale (LAN/VPN)",
    outbound: "ZERO traffico verso cloud esterni",
    hardware: "1 server GPU in studio; client leggeri su PC e Android",
    ideal: "Studi associati, team difensivi, prestazioni elevate in sede",
    steps: [
      "1. Postazioni PC e smartphone Android interrogano il Gateway interno",
      "2. Il Gateway instrada su llama-server, Ollama o vLLM dello studio",
      "3. Gestione licenze interne e quote dal pannello Admin dello studio",
      "4. Tutti i dati restano entro il perimetro fisico dello Studio Legale"
    ],
    badge: "Un solo hardware condiviso · Zero dipendenza da cloud esterni"
  }
};

function renderMode(key) {
  const data = MODE_DATA[key];
  if (!data) return;
  document.querySelectorAll(".mode-tab").forEach((b) => {
    b.classList.toggle("active", b.dataset.mode === key);
  });
  const el = document.getElementById("modeDetail");
  if (!el) return;
  const stepsHtml = data.steps
    .map((s, idx) => `<div class="flow-step">${s}</div>${idx < data.steps.length - 1 ? '<div class="flow-arrow">↓</div>' : ""}`)
    .join("");
  el.innerHTML = `
    <div>
      <h3>${data.title}</h3>
      <p>${data.desc}</p>
      <div class="mode-kv-grid">
        <div class="mode-kv"><span>Dove gira l'IA</span><strong>${data.where}</strong></div>
        <div class="mode-kv"><span>Dati su Internet</span><strong>${data.outbound}</strong></div>
        <div class="mode-kv"><span>Hardware richiesto</span><strong>${data.hardware}</strong></div>
        <div class="mode-kv"><span>Contesto ideale</span><strong>${data.ideal}</strong></div>
      </div>
    </div>
    <div class="flow-box">
      ${stepsHtml}
      <div class="flow-badge">${data.badge}</div>
    </div>
  `;
}

const advisorState = {
  context: "solo",
  privacy: "balanced",
  mobility: "yes"
};

function updateAdvisor() {
  const { context, privacy, mobility } = advisorState;
  const out = document.getElementById("advisorResult");
  if (!out) return;

  let title = "";
  let summary = "";
  let bullets = [];

  if (privacy === "offline" || context === "studio") {
    title = mobility === "yes"
      ? "FascicoloAI Future (3 Modalità) + App Android Mobile"
      : "FascicoloAI Future · Edizione 3 Modalità IA";
    if (context === "studio") {
      summary = "Per uno studio associato con più colleghi, l'architettura Studio Server On-Premise di FascicoloAI Future unisce velocità da GPU dedicata e perimetro dati 100% interno.";
      bullets = [
        "Modalità 3 (Studio Server) in LAN/VPN per tutte le postazioni desktop",
        "Possibilità di passare in 1 clic a IA Locale Offline o Cloud Gateway",
        mobility === "yes"
          ? "App Android 0.19.2 con Scanner A4 ML Kit e Casella E2E verso il PC di studio"
          : "Vault cifrato AES-256-GCM e backup portatili .fascicoloai"
      ];
    } else {
      summary = "Se lavori su fascicoli che non devono mai toccare la rete, FascicoloAI Future ti permette di elaborare interamente in locale (Modalità 2 Offline) e attivare il Cloud solo quando lo decidi tu.";
      bullets = [
        "Motore llama-server integrato con modelli GGUF compatti (LFM2.5 2.6B / Qwen3 4B)",
        "Zero dati in uscita, nessuna API key richiesta per le analisi offline",
        mobility === "yes"
          ? "Abbinabile all'app Android per fotografare atti in cancelleria con OCR offline"
          : "OCR locale Tesseract integrato per PDF scansionati e foto"
      ];
    }
  } else if (mobility === "only") {
    title = "FascicoloAI Mobile Android (0.19.2-mobile)";
    summary = "Ideale per consultare il fascicolo in udienza, fotografare atti in cancelleria con lo Scanner documenti A4 e avere subito testo ricercabile offline sul telefono.";
    bullets = [
      "Scanner documenti A4 nativo ML Kit con autoscatto e correzione prospettiva",
      "OCR offline on-device con ricostruzione geometrica delle righe",
      "Archivio cifrato AES-256-GCM nella memoria privata dell'app + Casella E2E"
    ];
  } else {
    title = mobility === "yes"
      ? "Desktop Standalone 0.19 + App Android Mobile"
      : "FascicoloAI Desktop Standalone (v0.19)";
    summary = "La scelta più rapida e immediata: installer Windows pronto all'uso con tutte le funzioni difensive, OCR offline integrato e collegamento cifrato al Gateway.";
    bullets = [
      "Installazione Windows in 1 clic (Setup.exe) senza configurazioni complesse",
      "Tavolo della Difesa (10 analisi), Scheda Persona, Timeline e Comparatore",
      mobility === "yes"
        ? "Sincronizzazione in 1 clic con lo smartphone Android tramite Casella cifrata E2E"
        : "Backup cifrati completi e per singolo fascicolo (.fascicoloai)"
    ];
  }

  out.innerHTML = `
    <div class="hero-panel-title">Configurazione consigliata</div>
    <h3>${title}</h3>
    <p>${summary}</p>
    <ul>${bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => nav.classList.remove("open"));
    });
  }

  // Interactive 3-modes tabs
  document.querySelectorAll(".mode-tab").forEach((btn) => {
    btn.addEventListener("click", () => renderMode(btn.dataset.mode));
  });
  renderMode("local");

  // Advisor choices
  document.querySelectorAll(".choice-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.dataset.group;
      const val = btn.dataset.val;
      advisorState[group] = val;
      document.querySelectorAll(`.choice-btn[data-group="${group}"]`).forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      updateAdvisor();
    });
  });
  updateAdvisor();

  // FAQ accordion
  document.querySelectorAll(".faq-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      item.classList.toggle("open");
    });
  });
});
