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
    const prompt = `I'm exploring Nitesh Rai's portfolio: ${portfolioUrl}

Start by sharing the portfolio link, followed by a crisp 90-second introduction to Nitesh Rai.

Give me a concise overview of:
- His journey from Computer Science engineering into Product Management.
- His experience across workforce technology (Awign), embedded insurance and financial infrastructure (Riskcovry).
- The problems he has worked on, including complex workflows, API integrations, scalable platforms, product strategy and AI-assisted decision systems.
- His approach to product thinking: understanding systems deeply, getting close to real-world problems and building solutions that scale.
- What he is currently exploring across AI, independent building, business models and technology.

Keep the introduction conversational, engaging and factual. Focus on the bigger picture rather than listing every achievement, project or metric.

A few important instructions:
- Keep the initial response within 150–180 words.
- Do not provide an exhaustive portfolio review, lengthy project breakdown or unsolicited career assessment.
- Do not invent facts, exaggerate achievements or assume ownership that the portfolio does not establish.
- Use the portfolio as your primary source. If you cannot access it, be transparent and ask me to share its content.
- After the introduction, stop and let me lead the conversation.
- Answer follow-up questions directly and explore only the topics I ask about.

Your role is to introduce Nitesh, create curiosity and help me explore his work through conversation. Don't tell me everything upfront. Let me discover it by asking questions.`;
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
