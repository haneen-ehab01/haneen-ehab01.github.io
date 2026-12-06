/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function type(el, text, speed = 70) {
    el.textContent = "";
    for (const ch of text) { el.textContent += ch; await sleep(speed); }
}

/* ---------- splash ---------- */
(async () => {
    document.body.style.overflow = "hidden";
    await type($("#typed-url"), "www.haneen.in", 90);
    await sleep(1400);
    $("#splash").classList.add("hide");
    document.body.style.overflow = "";
})();

/* ---------- live clock ---------- */
function tick() {
    $("#clock").textContent = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}
tick(); setInterval(tick, 1000);

/* ---------- marquee ---------- */
const words = ["FRONTEND", "DEVELOPER", "Haneen", "Web continuous improvement"];
const seq = Array.from({ length: 6 }, () => words).flat();
$("#track").innerHTML = [...seq, ...seq].map(w => `<span>${w}</span>`).join("");

/* ---------- ID card toggle ---------- */
const card = $("#card"), toggleBtn = $("#toggle-card");
toggleBtn.addEventListener("click", () => {
    const hidden = card.classList.toggle("hidden");
    toggleBtn.textContent = hidden ? "SHOW CARD" : "HIDE CARD";
});

/* ---------- About overlay ---------- */
const about = $("#about");
async function openAbout() {
    about.classList.add("open");
    document.body.style.overflow = "hidden";
    await type($("#about-title"), "About Myself", 80);
}
function closeAbout() {
    about.classList.remove("open");
    document.body.style.overflow = "";
}
$("#open-about").addEventListener("click", openAbout);
$("#close-about").addEventListener("click", closeAbout);
document.addEventListener("keydown", e => e.key === "Escape" && closeAbout());

/* ---------- Showcase tabs ---------- */
$("#tabs").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    document.querySelectorAll("#tabs button").forEach(x => x.classList.toggle("active", x === b));
    document.querySelectorAll(".panel").forEach(p => p.classList.toggle("active", p.id === b.dataset.tab));
});

/* ---------- Tech stack ---------- */
const tech = [
    ["HTML5", "devicon-html5-plain colored"], ["CSS3", "devicon-css3-plain colored"],
    ["JavaScript", "devicon-javascript-plain colored"], ["TypeScript", "devicon-typescript-plain colored"],
    ["React", "devicon-react-original colored"], ["Next.js", "devicon-nextjs-plain"],
    ["Node.js", "devicon-nodejs-plain colored"], ["Tailwind", "devicon-tailwindcss-original colored"],
    ["Python", "devicon-python-plain colored"], ["Firebase", "devicon-firebase-plain colored"],
    ["Git", "devicon-git-plain colored"], ["GitHub", "devicon-github-original"],
    ["Vercel", "devicon-vercel-original"], ["Netlify", "devicon-netlify-plain colored"],
    ["Terminal", "devicon-bash-plain colored"]
];
$("#tech-grid").innerHTML = tech.map(([n, c]) => `<div class="tech"><i class="${c}"></i>${n}</div>`).join("");

/* ---------- Contact → WhatsApp ---------- */
const WHATSAPP_NUMBER = "201212026716";
$("#msg-form").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#f-name").value.trim(), msg = $("#f-msg").value.trim();
    const text = encodeURIComponent(`Hi, I'm ${name}.\n\n${msg}`);
    window.open(`https://wa.me/201212026716?text=${text}`, "_blank");
});