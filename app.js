"use strict";

const app = document.getElementById("app");

const gifts = [
    ["📖", "Bible"],
    ["📚", "Livre de cantiques"],
    ["🍾", "Champagne"],
    ["👔", "Chemise"],
    ["🧃", "Jus de fruits"],
    ["👞", "Souliers"],
    ["🤵", "Costume"],
    ["🍬", "Bonbons"],
    ["🍪", "Biscuits"],
    ["⌚", "Montre"],
    ["📱", "Téléphone"],
    ["👜", "Sac à main"],
    ["🌸", "Parfum"],
    ["🎂", "Gâteau"],
    ["📕", "Livre chrétien"],
    ["💵", "100 $"],
    ["💵", "50 $"],
    ["💵", "20 $"],
    ["💵", "10 $"],
    ["💵", "5 $"]
];

const relations = [
    "Mon ami", "Mon amie", "Mon amour",
    "Mon frère", "Ma sœur", "Papa", "Maman",
    "Mon cousin", "Ma cousine", "Mon collègue"
];

let data = null;
let offered = -1;
let wanted = -1;

const escapeHtml = value => String(value).replace(
    /[&<>"']/g,
    c => ({
        "&":"&amp;", "<":"&lt;", ">":"&gt;",
        '"':"&quot;", "'":"&#39;"
    })[c]
);

function render(html, id = "personalize") {
    app.innerHTML = `<section id="${id}" class="active">${html}</section>`;
    window.scrollTo(0, 0);
}

function button(id, action) {
    document.getElementById(id).onclick = action;
}

function welcome() {
    render(`
        <div class="eyebrow">CEMM MARANATHA PRÉSENTE</div>
        <div class="present"></div>
        <h1>La joie<br><em>d'offrir.</em></h1>
        <p>Partagez l'amour, la foi et les bénédictions
        de cette nouvelle année avec vos proches.</p>
        <button id="start">Créer ma carte de vœux</button>
        <small>Noël 2026 · Bonne année 2027</small>
    `, "welcome");

    button("start", () => personalize());
}

function personalize(name = "") {
    render(`
        <div class="eyebrow">UNE ATTENTION PARTICULIÈRE</div>
        <h2>Pour une personne<br><em>spéciale.</em></h2>

        <form id="form">
            <label>Votre nom</label>
            <input id="sender" maxlength="80" required
                value="${escapeHtml(name)}"
                placeholder="Nom de l'expéditeur">

            <label>Nom du destinataire</label>
            <input id="recipient" maxlength="80" required
                placeholder="À qui souhaitez-vous écrire ?">

            <label>Votre relation</label>
            <select id="relation">
                ${relations.map(r => `<option>${r}</option>`).join("")}
            </select>

            <button type="submit">Créer mon lien cadeau</button>
        </form>

        <p>Gratuit · Sans inscription</p>
    `);

    document.getElementById("form").onsubmit = event => {
        event.preventDefault();

        data = {
            sender: document.getElementById("sender").value.trim(),
            recipient: document.getElementById("recipient").value.trim(),
            relation: document.getElementById("relation").value
        };

        if (!data.sender || !data.recipient) return;

        offered = -1;
        wanted = -1;
        shareScreen();
    };
}

function makeLink() {
    const url = new URL(location.href);
    url.hash = "";
    url.search = "";

    url.searchParams.set("de", data.sender);
    url.searchParams.set("pour", data.recipient);
    url.searchParams.set("relation", data.relation);

    return url.toString();
}

function whatsapp(text) {
    window.open(
        "https://wa.me/?text=" + encodeURIComponent(text),
        "_blank",
        "noopener,noreferrer"
    );
}

async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);
        alert("Lien copié !");
    } catch {
        window.prompt("Copiez votre lien :", text);
    }
}

function shareScreen() {
    const link = makeLink();

    render(`
        <div class="eyebrow">VOTRE CARTE EST PRÊTE</div>
        <div class="present"></div>
        <h2>Pour <em>${escapeHtml(data.recipient)}</em></h2>
        <p>Une belle surprise de ${escapeHtml(data.sender)}.</p>

        <button id="send" class="whatsapp">
            Partager sur WhatsApp
        </button>

        <button id="copy" class="secondary">
            Copier mon lien
        </button>

        <button id="preview" class="secondary">
            Prévisualiser la carte
        </button>

        <button id="edit" class="secondary">
            Modifier les informations
        </button>
    `, "share");

    button("send", () => {
        if (!["http:", "https:"].includes(location.protocol)
            || ["localhost", "127.0.0.1"].includes(location.hostname)) {
            alert("Publiez d'abord le site sur Vercel.");
            return;
        }

        whatsapp(
            "Joyeux Noël " + data.recipient +
            " ! Une surprise t'attend.\n\n" + link
        );
    });

    button("copy", () => copyText(link));
    button("preview", receive);
    button("edit", () => personalize(data.sender));
}

function receive() {
    render(`
        <div class="eyebrow">UNE SURPRISE POUR TOI</div>

        <h2>${escapeHtml(data.recipient)},</h2>

        <div class="present"></div>

        <p>${escapeHtml(data.sender)} t'a préparé
        une attention particulière.</p>

        <button id="open">Ouvrir mon cadeau</button>
    `, "receive");

    button("open", greetings);
}

function greetings() {
    render(`
        <div class="eyebrow">
            ${escapeHtml(data.relation)}
        </div>

        <p>${escapeHtml(data.recipient)}</p>

        <h2><em>Joyeux Noël</em></h2>
        <div class="eyebrow">ET MERVEILLEUSE ANNÉE</div>
        <div class="year">2027</div>

        <div class="gold-rule"></div>

        <p class="greeting">
            Que la naissance de notre Seigneur Jésus-Christ
            renouvelle ton espérance, fortifie ta foi
            et remplisse ton foyer de joie et de paix.
        </p>

        <p class="greeting">
            Que cette nouvelle année soit pour toi et ta
            famille une année de grâce, de santé,
            de réussite et d'abondantes bénédictions.
        </p>

        <p class="signature">
            Avec affection,<br>
            ${escapeHtml(data.sender)}
        </p>

        <div class="gold-rule"></div>

        <h2 class="question">
            Et toi, tu m'offres quoi,
            <em>${escapeHtml(data.relation.toLowerCase())} ?</em>
        </h2>

        <button id="choose">Découvrir les cadeaux</button>
    `, "reveal");

    button("choose", () => catalog(false));
}

function catalog(reverse) {
    const selected = reverse ? wanted : offered;

    render(`
        <div class="eyebrow">LA COLLECTION DES FÊTES</div>

        <h2>${reverse
            ? "À ton tour de <em>recevoir.</em>"
            : "L'art de <em>faire plaisir.</em>"}</h2>

        <p>${reverse
            ? "Quel cadeau souhaites-tu recevoir en retour ?"
            : "Quel cadeau souhaites-tu offrir à " +
                escapeHtml(data.sender) + " ?"}</p>

        <div id="giftGrid">
            ${gifts.map((gift, i) => {
                if (reverse && i >= 15) return "";

                return `
                    <button class="gift-card
                        ${selected === i ? "selected" : ""}"
                        data-index="${i}"
                        aria-pressed="${selected === i}">
                        <span>${gift[0]}</span>
                        ${gift[1]}
                    </button>`;
            }).join("")}
        </div>

        <button id="confirmGift" ${selected < 0 ? "disabled" : ""}>
            Confirmer mon choix
        </button>

        <button id="back" class="secondary">Retour</button>
    `, "catalog");

    document.querySelectorAll(".gift-card").forEach(card => {
        card.onclick = () => {
            const index = Number(card.dataset.index);

            if (reverse) wanted = index;
            else offered = index;

            document.querySelectorAll(".gift-card").forEach(item => {
                const active = item === card;
                item.classList.toggle("selected", active);
                item.setAttribute("aria-pressed", String(active));
            });

            document.getElementById("confirmGift").disabled = false;
        };
    });

    button("confirmGift", result);
    button("back", reverse ? result : greetings);
}

function result() {
    if (offered < 0) return catalog(false);

    render(`
        <div class="eyebrow">UNE BELLE ATTENTION</div>

        <h2>Merci,<br><em>${escapeHtml(data.recipient)}.</em></h2>

        <div class="gift-summary">
            <p>Tu offres à ${escapeHtml(data.sender)}</p>
            <div class="summary-icon">${gifts[offered][0]}</div>
            <h3>${gifts[offered][1]}</h3>
        </div>

        ${wanted >= 0 ? `
            <div class="gift-summary">
                <p>Ton cadeau en retour</p>
                <div class="summary-icon">${gifts[wanted][0]}</div>
                <h3>${gifts[wanted][1]}</h3>
            </div>
        ` : ""}

        <button id="return" class="secondary small-button">
            ${wanted >= 0 ? "Modifier" : "Choisir"} mon cadeau en retour
        </button>

        <button id="send" class="whatsapp">
            Envoyer mes choix sur WhatsApp
        </button>

        <button id="share" class="secondary">
            Partager la carte
        </button>

        <div class="gold-rule"></div>

        <h2 class="question">À ton tour de faire plaisir !</h2>

        <button id="new">Créer mon propre lien</button>

        <p class="disclaimer">
            Cet échange est symbolique et sans obligation de paiement.
        </p>
    `, "reveal");

    button("return", () => catalog(true));

    button("send", () => {
        let text = "Joyeux Noël " + data.sender + " !\n\n" +
            "Moi, " + data.recipient + ", je choisis de t'offrir : " +
            gifts[offered][1] + ".";

        if (wanted >= 0) {
            text += "\nEn retour, j'aimerais recevoir : " +
                gifts[wanted][1] + ".";
        }

        text += "\n\nBonne année 2027 !\nCEMM MARANATHA";

        whatsapp(text);
    });

    button("share", () => {
        whatsapp("Joyeux Noël et bonne année 2027 !\n" + makeLink());
    });

    button("new", () => {
        const name = data.recipient;
        history.replaceState(null, "", location.pathname);
        offered = -1;
        wanted = -1;
        personalize(name);
    });
}

const params = new URLSearchParams(location.search);

if (params.get("de") && params.get("pour")) {
    data = {
        sender: params.get("de").slice(0, 80),
        recipient: params.get("pour").slice(0, 80),
        relation: relations.includes(params.get("relation"))
            ? params.get("relation")
            : "Mon ami"
    };

    receive();
} else {
    welcome();
}
