const MODE_DATA = {
  cloud: {
    title: "Modalità 1 · Cloud Gateway Protetto",
    desc: "Quando occorre la massima potenza redazionale su fascicoli voluminosi, analisi massive multi-lotto o trascrizioni audio rapide via Gateway, il client invia solo i segmenti selezionati dal RAG locale. I PDF originali non vengono mai caricati in blocco.",
    where: "Provider Cloud via Gateway v6.2 cifrato",
    outbound: "Solo estratti RAG selezionati (mai PDF interi)",
    hardware: "Qualsiasi PC Windows o smartphone Android",
    ideal: "Redazione complessa, analisi massive, massima velocità",
    steps: [
      "1. Vault locale AES-256-GCM indicizza atti PDF, trascrizioni audio e codici Normattiva offline",
      "2. RAG locale seleziona i frammenti pertinenti e il testo ufficiale delle norme citate",
      "3. Invio cifrato dei soli estratti al Gateway (licenza + consenso) con indicatore animato Thinking IA",
      "4. Verifica locale citazioni [Sxxx] cliccabili su PDF/Audio/Normattiva + export Word (.docx)"
    ],
    badge: "Massima capacità di ragionamento · Controllo licenza, scadenza e consenso esplicito"
  },
  local: {
    title: "Modalità 2 · IA Locale Offline (GGUF + Whisper + Normattiva)",
    desc: "Integrata nel client Windows Unificato v1.0.3: motore llama.cpp (llama-server.exe) con download 1-clic (e pulsante Interrompi download con pulizia .part), importazione nativa Sfoglia .gguf dal PC, Whisper Locale Offline e codici Normattiva Open Data in cache SQLite locale.",
    where: "Interamente su CPU / GPU del tuo PC",
    outbound: "ZERO byte su Internet (100% offline)",
    hardware: "PC Windows 8–16 GB RAM (CPU moderna o GPU)",
    ideal: "Fascicoli ultra-riservati, audio sensibili offline, zero costi API",
    steps: [
      "1. Vault locale AES-256-GCM con OCR Tesseract, Whisper e Normattiva Akoma Ntoso offline",
      "2. Profilo RAG compatto arricchito dalle norme ufficiali in cache locale",
      "3. Elaborazione locale con llama-server.exe + .gguf e indicatore animato Thinking IA",
      "4. Output cifrato con citazioni cliccabili (PDF, Audio, Norme) ed export Word (.docx)"
    ],
    badge: "Privacy assoluta · Nessuna connessione, nessuna API key, zero dati fuori dal PC"
  },
  studio: {
    title: "Modalità 3 · Studio Server On-Premise (LAN / VPN)",
    desc: "Un singolo PC o server dedicato nello Studio Legale ospita modelli IA di fascia media o alta (8B–32B su GPU) dietro il Gateway privato v6.2: tutte le postazioni Windows e gli smartphone Android versione mobile si collegano in rete locale o VPN.",
    where: "Server interno dello Studio Legale (LAN/VPN)",
    outbound: "ZERO traffico verso cloud esterni",
    hardware: "1 server GPU in studio; client leggeri su PC e Android",
    ideal: "Studi associati, team difensivi, prestazioni elevate in sede",
    steps: [
      "1. Postazioni PC v1.0.3 e Android v1.0.3 interrogano il Gateway interno",
      "2. Il Gateway instrada su llama-server, Ollama o vLLM dello studio",
      "3. Gestione licenze con scadenza, quote e aggiornamenti diretti Ed25519 dal pannello Admin",
      "4. Tutti i dati, audio e fascicoli restano entro il perimetro fisico dello Studio"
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
      ? "Desktop Unificato v1.0.3 + App Android versione mobile v1.0.3"
      : "FascicoloAI Desktop Unificato (Windows v1.0.3)";
    if (context === "studio") {
      summary = "Per uno studio associato con più colleghi, il Client Desktop Unificato v1.0.3 collegato al Gateway v6.2 On-Premise unisce velocità da GPU dedicata, Normattiva offline con multivigenza, perimetro dati interno e aggiornamenti diretti Ed25519.";
      bullets = [
        "Modalità 3 (Studio Server) in LAN/VPN per tutte le postazioni + licenze con scadenza",
        "Normattiva Open Data offline, Trascrizione Audio Forense (Whisper), citazioni cliccabili ed export Word (.docx)",
        mobility === "yes"
          ? "App Android versione mobile v1.0.3 con biometria hardware, Normattiva offline, Thinking IA, Scanner A4 e Casella E2E"
          : "Possibilità di passare in 1 clic a IA Locale Offline (GGUF con Sfoglia/Interrompi) o Cloud Gateway"
      ];
    } else {
      summary = "Se lavori su fascicoli che non devono mai toccare la rete, il Client Desktop Unificato v1.0.3 ti permette di elaborare documenti, audio e codici Normattiva interamente in locale (Modalità 2 Offline) e attivare il Cloud solo quando lo decidi tu.";
      bullets = [
        "IA Locale llama.cpp (Sfoglia/Importa .gguf + Interrompi download) + Whisper Offline + Normattiva Open Data offline",
        "Citazioni cliccabili su PDF, audio e norme, indicatore Thinking IA, export Word (.docx) offline e zero costi API",
        mobility === "yes"
          ? "Abbinabile all'app Android v1.0.3 con biometria hardware, Normattiva offline e Scanner A4 in cancelleria"
          : "OCR locale Tesseract integrato e backup cifrati AES-256-GCM (.fascicoloai)"
      ];
    }
  } else if (mobility === "only") {
    title = "FascicoloAI versione mobile (Android v1.0.3)";
    summary = "Ideale per consultare il fascicolo e i codici Normattiva offline in udienza con accesso immediato tramite impronta o volto, fotografare atti in cancelleria con lo Scanner documenti A4 e avere subito testo ricercabile offline sul telefono.";
    bullets = [
      "Sblocco biometrico hardware (Android Keystore BIOMETRIC_STRONG) + blocco auto dopo 2 min",
      "Normattiva Open Data offline con multivigenza, citazioni cliccabili, indicatore Thinking IA e Scanner A4 ML Kit",
      "Aggiornamenti OTA diretti firmati Ed25519 con barra live + Casella cifrata E2E verso il PC"
    ];
  } else {
    title = mobility === "yes"
      ? "Desktop Unificato v1.0.3 + App Android versione mobile v1.0.3"
      : "FascicoloAI Desktop Unificato (Windows v1.0.3)";
    summary = "La configurazione completa e pronta all'uso: un unico installer Windows con Cloud Gateway, IA Locale Offline già inclusa, Normattiva Open Data con multivigenza, trascrizione audio Whisper, citazioni cliccabili ed export Word (.docx).";
    bullets = [
      "Installer unico Windows con aggiornamenti diretti firmati Ed25519 (senza versioni intermedie) e barra live",
      "Tavolo della Difesa (10 analisi), Normattiva offline, Audio Whisper, indicatore Thinking IA ed export .docx",
      mobility === "yes"
        ? "Sincronizzazione in 1 clic con Android v1.0.3 (biometria + Normattiva offline + Scanner A4) via Casella E2E"
        : "Backup cifrati completi e per singolo fascicolo (.fascicoloai) + IA Locale Offline sempre pronta"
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
