const root = document.documentElement;
const themeToggle = document.querySelector("#themeToggle");
const storedTheme = localStorage.getItem("portfolio-theme");
const themeClick = new Audio("assets/mouse-click.mp3");
themeClick.preload = "auto";

if (storedTheme === "light") {
  root.classList.add("light");
}

function syncThemeControl() {
  const isLight = root.classList.contains("light");
  themeToggle?.setAttribute("aria-pressed", String(isLight));
  themeToggle?.setAttribute("aria-label", `Switch to ${isLight ? "dark" : "light"} theme`);
}

syncThemeControl();

function playThemeClick() {
  themeClick.currentTime = 0.02;
  themeClick.play().catch(() => {});
}

themeToggle?.addEventListener("click", () => {
  playThemeClick();
  root.classList.toggle("light");
  localStorage.setItem("portfolio-theme", root.classList.contains("light") ? "light" : "dark");
  syncThemeControl();
});

const workDetails = {
  content: {
    kicker: "Content & SEO Strategy",
    title: "Increased website traffic by 120% and MQL flow by 50%",
    summary:
      "Led SEO-focused content, technical storytelling, and conversion-oriented website pages to improve search visibility and align content with user intent.",
    items: [
      "SEO-led editorial planning",
      "Technical and product-focused storytelling",
      "Conversion-focused website pages built in Framer",
      "New content distribution channels",
    ],
  },
  product: {
    kicker: "Product Adoption & Enablement",
    title: "Reduced recurring support queries by 20%",
    summary:
      "Identified documentation gaps and improved feature guides, setup instructions, and release notes to make product information easier to use.",
    items: [
      "Documentation gap analysis",
      "Feature and setup guide improvements",
      "Structured enterprise release notes",
      "PostHog analysis of feature usage and adoption patterns",
    ],
  },
  campaign: {
    kicker: "Campaign Strategy",
    title: "Campaign case study placeholder",
    summary: "Use this space to explain the campaign challenge, audience, idea, and the role you played from planning through delivery.",
    items: ["Campaign objective and audience", "Core insight and creative direction", "Channels and execution", "Results and lessons"],
  },
  editorial: {
    kicker: "Content Program",
    title: "Content case study placeholder",
    summary: "Use this space to show how you built a repeatable content program around audience needs and business goals.",
    items: ["Content objective and research", "Editorial themes and formats", "Distribution approach", "Engagement and business impact"],
  },
  launch: {
    kicker: "Product Launch",
    title: "Product launch case study placeholder",
    summary: "Use this space to document how you brought a product or feature to market with clear positioning and coordinated execution.",
    items: ["Market context and audience", "Positioning and messaging", "Launch plan and enablement", "Adoption and launch outcomes"],
  },
  research: {
    kicker: "Market Research",
    title: "Research case study placeholder",
    summary: "Use this space to demonstrate how research became a useful recommendation, narrative, or marketing decision.",
    items: ["Business question", "Research method and sources", "Key audience or market insight", "Recommendation and decision influenced"],
  },
};

const workDialog = document.querySelector("#workDialog");
const workDialogClose = document.querySelector("#workDialogClose");
const workDialogKicker = document.querySelector("#workDialogKicker");
const workDialogTitle = document.querySelector("#workDialogTitle");
const workDialogSummary = document.querySelector("#workDialogSummary");
const workDialogList = document.querySelector("#workDialogList");
let activeWorkCard = null;

function openWorkDialog(key, trigger) {
  const details = workDetails[key];
  if (!details || !(workDialog instanceof HTMLDialogElement)) return;

  activeWorkCard = trigger;
  workDialogKicker.textContent = details.kicker;
  workDialogTitle.textContent = details.title;
  workDialogSummary.textContent = details.summary;
  workDialogList.replaceChildren(
    ...details.items.map((item) => {
      const listItem = document.createElement("li");
      listItem.textContent = item;
      return listItem;
    })
  );
  document.body.classList.add("dialog-open");
  workDialog.showModal();
}

document.querySelectorAll("[data-work]").forEach((card) => {
  card.addEventListener("click", () => openWorkDialog(card.dataset.work, card));
});

workDialogClose?.addEventListener("click", () => workDialog.close());

workDialog?.addEventListener("click", (event) => {
  if (event.target === workDialog) workDialog.close();
});

workDialog?.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  activeWorkCard?.focus();
  activeWorkCard = null;
});

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px" }
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}
