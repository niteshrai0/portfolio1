const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const header = document.querySelector(".nav");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.getElementById("primary-navigation");
if (header && menuToggle && primaryNavigation) {
  const closeMenu = () => {
    header.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  };
  menuToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });
  primaryNavigation.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
  window.addEventListener("resize", () => { if (window.innerWidth > 800) closeMenu(); });
}

document.querySelectorAll("details").forEach(d=>{
  d.addEventListener("toggle",()=>{
    const s=d.querySelector("summary span");
    if(s) s.textContent=d.open?"−":"+";
  });
});
document.querySelectorAll('[data-awign-tab]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const key=btn.dataset.awignTab;
    document.querySelectorAll('[data-awign-tab]').forEach(b=>{
      const on=b===btn;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on?'true':'false');
    });
    document.querySelectorAll('[data-awign-panel]').forEach(p=>p.classList.toggle('active',p.dataset.awignPanel===key));
  });
});

document.querySelectorAll('[data-risk-tab]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const key=btn.dataset.riskTab;
    document.querySelectorAll('[data-risk-tab]').forEach(b=>{
      const on=b===btn;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on?'true':'false');
    });
    document.querySelectorAll('[data-risk-panel]').forEach(p=>p.classList.toggle('active',p.dataset.riskPanel===key));
  });
});


// Copy a ready-to-use prompt with the current portfolio URL.
const copyAiPrompt = document.getElementById("copy-ai-prompt");
const aiCopyStatus = document.getElementById("ai-copy-status");
if (copyAiPrompt) {
  copyAiPrompt.addEventListener("click", async () => {
    const portfolioUrl = window.location.href.split("#")[0];
    const prompt = `I'm exploring Nitesh Rai's portfolio: ${portfolioUrl}\n\nPlease review the portfolio and help me understand his professional journey, product experience, selected projects, technical understanding, product thinking, decision-making and the ideas he's exploring.\n\nUse the portfolio as your primary source. Distinguish clearly between his direct contributions and collaborative work. Explain the context behind the projects, the problems addressed, the decisions made and the outcomes where they are documented. Identify recurring patterns in his approach to building products and systems.\n\nDo not invent facts, inflate achievements or assume ownership that the portfolio does not establish. If you cannot access the website, ask me to share its content. Start with a concise overview, then suggest useful questions I could explore further.`;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(prompt);
      } else {
        const field = document.createElement("textarea");
        field.value = prompt;
        field.setAttribute("readonly", "");
        field.style.position = "absolute";
        field.style.left = "-9999px";
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        if (!copied) throw new Error("Clipboard copy was not available");
      }
      if (aiCopyStatus) aiCopyStatus.textContent = "Prompt copied. Open ChatGPT or Claude and paste it into a new conversation.";
      const label = copyAiPrompt.innerHTML;
      copyAiPrompt.innerHTML = '<span class="copy-icon" aria-hidden="true">✓</span> Prompt copied';
      window.setTimeout(() => { copyAiPrompt.innerHTML = label; }, 2400);
    } catch (error) {
      if (aiCopyStatus) aiCopyStatus.textContent = "Copy wasn't available in this browser. Please try again or copy the prompt manually.";
    }
  });
}
