// ============================================================================
// 1. CONFIGURATION FIREBASE — PROJET MONDIAL (mondial-6e084)
// ============================================================================
const firebaseConfig = {
  apiKey: "AIzaSyCnc2o5ORX1u4rAuMrpO5SVr_FH0l30wIY",
  authDomain: "mondial-6e084.firebaseapp.com",
  projectId: "mondial-6e084",
  storageBucket: "mondial-6e084.firebasestorage.app",
  messagingSenderId: "319051329465",
  appId: "1:319051329465:web:123837960d76a0566a5068"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const storage = firebase.storage();
const auth = firebase.auth();

const WHATSAPP_NUM = "22872330043";
const SOCIETE_NOM = "MONDIAL";

// ============================================================================
// 2. RÉFÉRENTIEL DES 6 PARCOURS OFFICIELS DTRF
// ============================================================================
const DOSSIER_CONFIG = {
  "moto_neuve": {
    titre: "Moto / Tricycle — Neuve (1ère immatriculation TG)",
    description: "Véhicule 2 ou 3 roues neuf n'ayant jamais eu de plaque togolaise.",
    originaux: "Reçu / facture d'achat original, attestation de douane originale et quittance DTRF (ou frais correspondants).",
    docs: [
      { id: "cni_proprio", label: "Copie CNI ou Carte d'électeur du propriétaire", type: "copy", required: true },
      { id: "acte_naissance", label: "Copie Acte de naissance du propriétaire", type: "copy", required: true },
      { id: "recu_achat", label: "Scan Reçu / Facture d'achat (Original requis au dépôt)", type: "orig", required: true },
      { id: "douane", label: "Scan Attestation de douane (Original requis au dépôt)", type: "orig", required: true },
      { id: "quittance_dtrf", label: "Quittance de paiement des frais DTRF (si déjà payée)", type: "orig", required: false }
    ]
  },
  "moto_occasion_imp": {
    titre: "Moto / Tricycle — Occasion importée (1ère immatriculation TG)",
    description: "Moto d'occasion importée, jamais immatriculée au Togo.",
    originaux: "Reçu / attestation d'achat original et attestation de douane originale.",
    docs: [
      { id: "cni_proprio", label: "Copie CNI ou Carte d'électeur du propriétaire", type: "copy", required: true },
      { id: "acte_naissance", label: "Copie Acte de naissance du propriétaire", type: "copy", required: true },
      { id: "recu_achat", label: "Scan Reçu / Facture d'achat (Original requis)", type: "orig", required: true },
      { id: "douane", label: "Scan Attestation de douane (Original requis)", type: "orig", required: true },
      { id: "cni_vendeur", label: "Copie CNI du vendeur / revendeur", type: "copy", required: false },
      { id: "quittance_dtrf", label: "Quittance de paiement des frais DTRF (si déjà payée)", type: "orig", required: false }
    ]
  },
  "moto_mutation_tg": {
    titre: "Moto / Tricycle — Mutation (Déjà immatriculée au Togo)",
    description: "Changement de nom du propriétaire sur une moto ayant déjà une plaque TG.",
    originaux: "Carte grise originale TG et certificat de cession signé.",
    docs: [
      { id: "cni_acheteur", label: "Copie CNI ou Carte d'électeur du nouvel acheteur", type: "copy", required: true },
      { id: "acte_naissance", label: "Copie Acte de naissance du nouvel acheteur", type: "copy", required: true },
      { id: "carte_grise", label: "Scan Carte grise originale TG (Original requis)", type: "orig", required: true },
      { id: "acte_vente", label: "Certificat de cession / Acte de vente signé (Original requis)", type: "orig", required: true },
      { id: "cni_vendeur", label: "Copie CNI de l'ancien propriétaire (vendeur)", type: "copy", required: true }
    ]
  },
  "voiture_neuve": {
    titre: "Voiture — Neuve (Sortie concessionnaire / Importée neuve)",
    description: "1ère immatriculation 4 roues au Togo. Le certificat de nationalité est obligatoire.",
    originaux: "Facture commerciale originale, certificat de conformité, certificat SYDONIA World et connaissement (B/L) si importée.",
    docs: [
      { id: "cni_proprio", label: "Copie CNI ou Passeport du propriétaire", type: "copy", required: true },
      { id: "acte_naissance", label: "Copie Acte de naissance du propriétaire", type: "copy", required: true },
      { id: "nationalite", label: "Copie Certificat de nationalité (Obligatoire 4 roues)", type: "copy", required: true },
      { id: "facture_achat", label: "Scan Facture commerciale originale", type: "orig", required: true },
      { id: "conformite", label: "Certificat de conformité du véhicule", type: "orig", required: true },
      { id: "sydonia", label: "Certificat de dédouanement OTR / SYDONIA World", type: "orig", required: true },
      { id: "connaissement", label: "Connaissement original (B/L) si importée par bateau", type: "orig", required: false }
    ]
  },
  "voiture_occasion_imp": {
    titre: "Voiture — Occasion importée (1ère immatriculation TG)",
    description: "Véhicule 4 roues d'occasion importé, jamais immatriculé au Togo.",
    originaux: "Carte grise originale du pays d'origine, connaissement original (B/L), attestation de vente et certificat SYDONIA World.",
    docs: [
      { id: "cni_acheteur", label: "Copie CNI ou Passeport de l'acheteur", type: "copy", required: true },
      { id: "acte_naissance", label: "Copie Acte de naissance de l'acheteur", type: "copy", required: true },
      { id: "nationalite", label: "Copie Certificat de nationalité de l'acheteur", type: "copy", required: true },
      { id: "carte_grise_etrangere", label: "Scan Carte grise originale du pays d'origine", type: "orig", required: true },
      { id: "connaissement", label: "Scan Connaissement original (B/L)", type: "orig", required: true },
      { id: "facture_vente", label: "Facture d'achat / Attestation de vente", type: "orig", required: true },
      { id: "sydonia", label: "Certificat de dédouanement OTR / SYDONIA World", type: "orig", required: true },
      { id: "carte_operateur", label: "Carte d'opérateur économique du vendeur", type: "copy", required: true },
      { id: "cni_vendeur", label: "Copie CNI / Passeport du vendeur", type: "copy", required: true }
    ]
  },
  "voiture_mutation_tg": {
    titre: "Voiture — Mutation (Déjà immatriculée au Togo)",
    description: "Changement de propriétaire sur une voiture ayant déjà une plaque TG.",
    originaux: "Carte grise originale TG, contrat de vente signé, certificat de non-gage et visite technique valide.",
    docs: [
      { id: "cni_acheteur", label: "Copie CNI ou Passeport du nouvel acheteur", type: "copy", required: true },
      { id: "acte_naissance", label: "Copie Acte de naissance du nouvel acheteur", type: "copy", required: true },
      { id: "nationalite", label: "Copie Certificat de nationalité du nouvel acheteur", type: "copy", required: true },
      { id: "carte_grise_tg", label: "Scan Carte grise originale TG (Original requis)", type: "orig", required: true },
      { id: "contrat_vente", label: "Certificat de cession / Contrat de vente signé par les 2", type: "orig", required: true },
      { id: "cni_vendeur", label: "Copie CNI de l'ancien propriétaire (vendeur)", type: "copy", required: true },
      { id: "non_gage", label: "Certificat de non-gage", type: "orig", required: true },
      { id: "visite_technique", label: "Visite technique / Contrôle technique valide", type: "orig", required: true }
    ]
  }
};

const ETAPES_SUIVI = [
  "Dossier reçu en ligne",
  "Vérification des pièces & collecte originaux",
  "Dossier déposé à la DTRF",
  "En cours de traitement DTRF",
  "Plaque / Carte grise prête",
  "En cours de livraison à Lomé",
  "Livré au client"
];

// ============================================================================
// 3. NAVIGATION PAR ONGLETS
// ============================================================================
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

// ============================================================================
// 4. FORMULAIRE DYNAMIQUE & PROCURATION AUTOMATIQUE
// ============================================================================
const vehiculeSelect = document.getElementById("vehicule-type");
const demarcheSelect = document.getElementById("demarche-type");
const docsContainer = document.getElementById("documents-list");
const casResume = document.getElementById("cas-resume");
const originauxAlert = document.getElementById("originaux-alert");
const procurationTexte = document.getElementById("procuration-texte");

function getCurrentKey() {
  return `${vehiculeSelect.value}_${demarcheSelect.value}`;
}

function renderDocumentsAndProcuration() {
  const key = getCurrentKey();
  const cfg = DOSSIER_CONFIG[key];

  casResume.innerHTML = `<strong>${cfg.titre}</strong><br>${cfg.description}`;
  originauxAlert.innerHTML = `<strong>Important — Pièces originales physiques :</strong> ${cfg.originaux}<br><em>Scannez-les maintenant pour vérification ; un agent Mondial les récupérera chez vous à Lomé avant le dépôt DTRF.</em>`;

  docsContainer.innerHTML = cfg.docs.map(doc => `
    <div class="doc-item">
      <label for="file_${doc.id}">${doc.label} ${doc.required ? "*" : "(Optionnel)"}</label>
      <span class="doc-tag ${doc.type === "orig" ? "tag-orig" : "tag-copy"}">
        ${doc.type === "orig" ? "Scan + Original physique à remettre" : "Copie numérique (PDF / JPG / PNG)"}
      </span>
      <input type="file" id="file_${doc.id}" data-doc-id="${doc.id}" data-doc-label="${doc.label}"
        accept=".pdf,image/jpeg,image/png,image/webp" ${doc.required ? "required" : ""} />
    </div>
  `).join("");

  updateProcurationPreview();
}

function updateProcurationPreview() {
  const nom = document.getElementById("client-nom").value.trim() || "[Nom et Prénoms du client]";
  const idType = document.getElementById("client-id-type").value;
  const idNum = document.getElementById("client-id-num").value.trim() || "[N° Pièce]";
  const adresse = document.getElementById("client-adresse").value.trim() || "[Adresse à Lomé]";
  const marque = document.getElementById("vehicule-marque").value.trim() || "[Marque / Modèle]";
  const chassis = document.getElementById("vehicule-chassis").value.trim() || "[N° Châssis]";
  const cfg = DOSSIER_CONFIG[getCurrentKey()];
  const today = new Date().toLocaleDateString("fr-FR");

  procurationTexte.textContent =
`PROCURATION SPÉCIALE D'IMMATRICULATION

Je soussigné(e) ${nom}, titulaire de ${idType} n° ${idNum}, demeurant à ${adresse},
donne par la présente pouvoir à la société ${SOCIETE_NOM} (Contact : +228 72 33 00 43),
à l'effet d'accomplir en mon nom et pour mon compte toutes les formalités administratives auprès de la Direction des Transports Routiers et Ferroviaires (DTRF) du Togo pour l'opération suivante :
• Démarche : ${cfg.titre}
• Véhicule : ${marque} — Châssis n° ${chassis}

La société ${SOCIETE_NOM} est autorisée à déposer mes pièces justificatives, suivre le traitement du dossier, retirer la plaque d'immatriculation et/ou la carte grise afférente, et me les livrer à l'adresse indiquée ci-dessus.

Fait à Lomé, le ${today}.
Signature du mandant :`;
}

vehiculeSelect.addEventListener("change", renderDocumentsAndProcuration);
demarcheSelect.addEventListener("change", renderDocumentsAndProcuration);
["client-nom", "client-id-type", "client-id-num", "client-adresse", "vehicule-marque", "vehicule-chassis"].forEach(id => {
  document.getElementById(id).addEventListener("input", updateProcurationPreview);
});

renderDocumentsAndProcuration();

// ============================================================================
// 5. ZONE DE SIGNATURE TACTILE / SOURIS (CANVAS)
// ============================================================================
const canvas = document.getElementById("signature-pad");
const ctx = canvas.getContext("2d");
let drawing = false;
let hasSigned = false;

ctx.lineWidth = 2.4;
ctx.lineCap = "round";
ctx.strokeStyle = "#0f172a";

function getPos(e) {
  const rect = canvas.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: (clientX - rect.left) * (canvas.width / rect.width),
    y: (clientY - rect.top) * (canvas.height / rect.height)
  };
}

function startDraw(e) {
  drawing = true;
  hasSigned = true;
  const pos = getPos(e);
  ctx.beginPath();
  ctx.moveTo(pos.x, pos.y);
}

function moveDraw(e) {
  if (!drawing) return;
  e.preventDefault();
  const pos = getPos(e);
  ctx.lineTo(pos.x, pos.y);
  ctx.stroke();
}

function stopDraw() {
  drawing = false;
}

canvas.addEventListener("mousedown", startDraw);
canvas.addEventListener("mousemove", moveDraw);
window.addEventListener("mouseup", stopDraw);
canvas.addEventListener("touchstart", startDraw, { passive: false });
canvas.addEventListener("touchmove", moveDraw, { passive: false });
canvas.addEventListener("touchend", stopDraw);

document.getElementById("clear-sig").addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  hasSigned = false;
});

// ============================================================================
// 6. SOUMISSION DU DOSSIER VERS FIREBASE
// ============================================================================
function generateDossierCode() {
  const year = new Date().getFullYear();
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `PLQ-${year}-${randomDigits}`;
}

document.getElementById("dossier-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!hasSigned) {
    alert("Veuillez signer la procuration dans le cadre prévu avant de valider.");
    return;
  }

  const submitBtn = document.getElementById("submit-btn");
  const progressText = document.getElementById("upload-progress");
  submitBtn.disabled = true;
  progressText.textContent = "Création du dossier et envoi sécurisé des pièces...";

  try {
    const code = generateDossierCode();
    const key = getCurrentKey();
    const cfg = DOSSIER_CONFIG[key];

    const sigDataUrl = canvas.toDataURL("image/png");
    const sigRef = storage.ref(`dossiers/${code}/procuration_signature.png`);
    await sigRef.putString(sigDataUrl, "data_url");
    const signatureUrl = await sigRef.getDownloadURL();

    const fileInputs = docsContainer.querySelectorAll('input[type="file"]');
    const uploadedDocs = [];

    for (const input of fileInputs) {
      if (input.files && input.files[0]) {
        const file = input.files[0];
        progressText.textContent = `Envoi de : ${input.dataset.docLabel}...`;
        const fileRef = storage.ref(`dossiers/${code}/${input.dataset.docId}_${file.name}`);
        await fileRef.put(file);
        const url = await fileRef.getDownloadURL();
        uploadedDocs.push({
          id: input.dataset.docId,
          label: input.dataset.docLabel,
          url
        });
      }
    }

    const dossierData = {
      code,
      parcoursKey: key,
      demarcheTitre: cfg.titre,
      clientNom: document.getElementById("client-nom").value.trim(),
      clientTel: document.getElementById("client-tel").value.trim(),
      clientIdType: document.getElementById("client-id-type").value,
      clientIdNum: document.getElementById("client-id-num").value.trim(),
      clientAdresse: document.getElementById("client-adresse").value.trim(),
      vehiculeMarque: document.getElementById("vehicule-marque").value.trim(),
      vehiculeChassis: document.getElementById("vehicule-chassis").value.trim(),
      vehiculePlaqueActuelle: document.getElementById("vehicule-plaque-actuelle").value.trim() || "Néant",
      procurationTexte: procurationTexte.textContent,
      signatureUrl,
      documents: uploadedDocs,
      statutIndex: 0,
      statutLabel: ETAPES_SUIVI[0],
      noteAdmin: "",
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    await db.collection("dossiers").doc(code).set(dossierData);

    document.getElementById("dossier-form").classList.add("hidden");
    document.getElementById("confirmation-card").classList.remove("hidden");
    document.getElementById("generated-code").textContent = code;

    const waMsg = encodeURIComponent(
      `Bonjour Mondial, je viens de soumettre mon dossier d'immatriculation n° ${code} (${cfg.titre}) pour ${dossierData.vehiculeMarque}.`
    );
    document.getElementById("wa-confirm-link").href = `https://wa.me/${WHATSAPP_NUM}?text=${waMsg}`;

    document.getElementById("go-track-btn").onclick = () => {
      document.querySelector('[data-tab="suivi"]').click();
      document.getElementById("track-input").value = code;
      rechercherDossier(code);
    };
  } catch (err) {
    console.error(err);
    alert("Erreur lors de l'envoi : " + err.message);
    submitBtn.disabled = false;
    progressText.textContent = "";
  }
});

// ============================================================================
// 7. SUIVI EN DIRECT PAR CODE DOSSIER
// ============================================================================
async function rechercherDossier(codeInput) {
  const code = codeInput.trim().toUpperCase();
  const errorEl = document.getElementById("track-error");
  const resultCard = document.getElementById("track-result");

  errorEl.textContent = "";
  resultCard.classList.add("hidden");

  if (!code) {
    errorEl.textContent = "Veuillez saisir un numéro de dossier.";
    return;
  }

  try {
    const snap = await db.collection("dossiers").doc(code).get();
    if (!snap.exists) {
      errorEl.textContent = `Aucun dossier trouvé pour le numéro ${code}. Vérifiez votre code.`;
      return;
    }

    const d = snap.data();
    document.getElementById("res-code").textContent = d.code;
    document.getElementById("res-statut-badge").textContent = d.statutLabel;
    document.getElementById("res-client").textContent = d.clientNom;
    document.getElementById("res-vehicule").textContent = `${d.vehiculeMarque} (${d.vehiculeChassis})`;
    document.getElementById("res-demarche").textContent = d.demarcheTitre;
    document.getElementById("res-adresse").textContent = d.clientAdresse;

    const noteBox = document.getElementById("res-note-box");
    if (d.noteAdmin) {
      noteBox.textContent = `Message de l'équipe Mondial : ${d.noteAdmin}`;
      noteBox.classList.remove("hidden");
    } else {
      noteBox.classList.add("hidden");
    }

    const timeline = document.getElementById("timeline-steps");
    timeline.innerHTML = ETAPES_SUIVI.map((etape, idx) => {
      let cls = "";
      if (idx < d.statutIndex) cls = "done";
      else if (idx === d.statutIndex) cls = "current";
      return `<li class="${cls}">${idx + 1}. ${etape}</li>`;
    }).join("");

    const helpMsg = encodeURIComponent(`Bonjour Mondial, je souhaite des informations sur mon dossier ${d.code}.`);
    document.getElementById("track-wa-help").href = `https://wa.me/${WHATSAPP_NUM}?text=${helpMsg}`;

    resultCard.classList.remove("hidden");
  } catch (err) {
    errorEl.textContent = "Erreur de connexion : " + err.message;
  }
}

document.getElementById("track-btn").addEventListener("click", () => {
  rechercherDossier(document.getElementById("track-input").value);
});

// ============================================================================
// 8. ESPACE ADMIN ÉQUIPE MONDIAL
// ============================================================================
const loginCard = document.getElementById("admin-login-card");
const adminDashboard = document.getElementById("admin-dashboard");
const adminList = document.getElementById("admin-dossiers-list");

document.getElementById("admin-login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("admin-email").value.trim();
  const pass = document.getElementById("admin-pass").value;
  try {
    await auth.signInWithEmailAndPassword(email, pass);
  } catch (err) {
    document.getElementById("admin-login-error").textContent = "Identifiants invalides : " + err.message;
  }
});

document.getElementById("admin-logout-btn").addEventListener("click", () => auth.signOut());

auth.onAuthStateChanged(user => {
  if (user) {
    loginCard.classList.add("hidden");
    adminDashboard.classList.remove("hidden");
    chargerDossiersAdmin();
  } else {
    loginCard.classList.remove("hidden");
    adminDashboard.classList.add("hidden");
  }
});

function chargerDossiersAdmin() {
  db.collection("dossiers").orderBy("createdAt", "desc").onSnapshot(snapshot => {
    if (snapshot.empty) {
      adminList.innerHTML = `<div class="card"><p>Aucun dossier enregistré pour le moment.</p></div>`;
      return;
    }

    adminList.innerHTML = snapshot.docs.map(docSnap => {
      const d = docSnap.data();
      const optionsHtml = ETAPES_SUIVI.map((etape, i) =>
        `<option value="${i}" ${i === d.statutIndex ? "selected" : ""}>${i + 1}. ${etape}</option>`
      ).join("");

      const docsLinksHtml = (d.documents || []).map(doc =>
        `<a class="doc-link-chip" href="${doc.url}" target="_blank">📄 ${doc.label}</a>`
      ).join("");

      return `
        <div class="admin-card">
          <div class="track-header">
            <div>
              <strong>${d.code}</strong> — ${d.clientNom} (${d.clientTel})
              <div class="muted">${d.demarcheTitre} • ${d.vehiculeMarque} • Adresse : ${d.clientAdresse}</div>
            </div>
            <span class="status-pill">${d.statutLabel}</span>
          </div>

          <div class="admin-docs-links">
            <a class="doc-link-chip" href="${d.signatureUrl}" target="_blank">✍️ Signature Procuration</a>
            ${docsLinksHtml}
          </div>

          <div class="grid-3" style="margin-top:10px;">
            <div class="field">
              <label>Changer l'étape</label>
              <select id="sel_${d.code}">${optionsHtml}</select>
            </div>
            <div class="field">
              <label>Note visible par le client</label>
              <input type="text" id="note_${d.code}" value="${d.noteAdmin || ""}" placeholder="Ex : Pièce illisible ou RDV collecte demain 10h" />
            </div>
            <div class="field" style="justify-content:flex-end;">
              <button type="button" class="btn-primary" onclick="majDossier('${d.code}')">Enregistrer</button>
            </div>
          </div>
          <div style="margin-top:8px;">
            <button type="button" class="btn-secondary" onclick="copierMessageWhatsApp('${d.code}', '${d.clientNom.replace(/'/g, "\\'")}')">
              Copier message WhatsApp pour le client
            </button>
          </div>
        </div>
      `;
    }).join("");
  });
}

window.majDossier = async function(code) {
  const newIndex = parseInt(document.getElementById(`sel_${code}`).value, 10);
  const newNote = document.getElementById(`note_${code}`).value.trim();

  await db.collection("dossiers").doc(code).update({
    statutIndex: newIndex,
    statutLabel: ETAPES_SUIVI[newIndex],
    noteAdmin: newNote
  });
  alert(`Dossier ${code} mis à jour : ${ETAPES_SUIVI[newIndex]}`);
};

window.copierMessageWhatsApp = function(code, nom) {
  const sel = document.getElementById(`sel_${code}`);
  const statut = ETAPES_SUIVI[parseInt(sel.value, 10)];
  const note = document.getElementById(`note_${code}`).value.trim();
  const msg = `Bonjour ${nom}, votre dossier Mondial n° ${code} est passé à l'étape : "${statut}".${note ? ` Note : ${note}.` : ""} Suivez l'avancement en direct sur notre site avec le code ${code}.`;
  navigator.clipboard.writeText(msg);
  alert("Message WhatsApp copié ! Collez-le dans votre conversation avec le client.");
};
