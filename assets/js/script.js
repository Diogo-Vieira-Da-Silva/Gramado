(() => {
  const root = document.documentElement;
  const body = document.body;
  const status = document.querySelector("[data-status]");
  const questionDialog = document.querySelector("[data-question-dialog]");
  const questionForm = document.querySelector("[data-question-form]");
  const questionSuccess = document.querySelector("[data-question-success]");
  const minScale = 85;
  const maxScale = 150;
  const scaleStep = 10;

  const storedScale = Number.parseInt(localStorage.getItem("gramado-font-scale") || "100", 10);
  const fontScale = Number.isFinite(storedScale)
    ? Math.min(maxScale, Math.max(minScale, storedScale))
    : 100;
  root.style.setProperty("--base-font-size", `${fontScale}%`);

  const contrastEnabled = localStorage.getItem("gramado-high-contrast") === "true";
  body.classList.toggle("high-contrast", contrastEnabled);
  const contrastButton = document.querySelector('[data-action="contrast"]');
  if (contrastButton) {
    contrastButton.setAttribute("aria-pressed", String(contrastEnabled));
  }

  const openQuestionButton = document.querySelector("[data-open-question]");
  const closeQuestionButton = document.querySelector("[data-close-question]");
  const newQuestionButton = document.querySelector("[data-new-question]");

  if (questionDialog && openQuestionButton && questionForm && questionSuccess) {
    openQuestionButton.addEventListener("click", () => {
      questionDialog.showModal();
      questionForm.querySelector("select").focus();
    });

    closeQuestionButton.addEventListener("click", () => questionDialog.close());

    questionForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!questionForm.reportValidity()) {
        return;
      }

      questionForm.hidden = true;
      questionSuccess.hidden = false;
      questionSuccess.querySelector("h3").focus();
    });

    newQuestionButton.addEventListener("click", () => {
      questionForm.reset();
      questionSuccess.hidden = true;
      questionForm.hidden = false;
      questionForm.querySelector("select").focus();
    });

    questionDialog.addEventListener("close", () => {
      openQuestionButton.focus();
    });
  }

  const announce = (message) => {
    if (status) {
      status.textContent = message;
    }
  };

  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;

      if (action === "increase" || action === "decrease") {
        const currentScale = Number.parseInt(
          getComputedStyle(root).getPropertyValue("--base-font-size"),
          10
        ) || 100;
        const change = action === "increase" ? scaleStep : -scaleStep;
        const nextScale = Math.min(maxScale, Math.max(minScale, currentScale + change));
        root.style.setProperty("--base-font-size", `${nextScale}%`);
        localStorage.setItem("gramado-font-scale", String(nextScale));
        announce(`Tamanho do texto: ${nextScale} por cento.`);
        return;
      }

      if (action === "contrast") {
        const enabled = body.classList.toggle("high-contrast");
        button.setAttribute("aria-pressed", String(enabled));
        localStorage.setItem("gramado-high-contrast", String(enabled));
        announce(enabled ? "Alto contraste ativado." : "Alto contraste desativado.");
        return;
      }

      if (action === "read") {
        if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
          announce("A leitura em voz alta não está disponível neste navegador.");
          return;
        }

        const content = document.querySelector("main");
        const text = content ? content.innerText.trim() : "";
        if (!text) {
          announce("Não há conteúdo disponível para leitura.");
          return;
        }

        window.speechSynthesis.cancel();
        const speech = new SpeechSynthesisUtterance(text);
        speech.lang = "pt-BR";
        speech.onerror = () => announce("Não foi possível concluir a leitura em voz alta.");
        window.speechSynthesis.speak(speech);
        announce("Leitura da página iniciada.");
        return;
      }

      if (action === "stop") {
        if ("speechSynthesis" in window) {
          window.speechSynthesis.cancel();
          announce("Leitura em voz alta interrompida.");
        } else {
          announce("A leitura em voz alta não está disponível neste navegador.");
        }
      }
    });
  });
})();