(() => {
  "use strict";

  const storageKey = "phone-practice.quiz-review.v1";
  let review = Object.create(null);

  function loadReview() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(storageKey));
      if (saved && typeof saved === "object") {
        review = Object.assign(Object.create(null), saved);
      }
    } catch {
      // Keep practicing with the in-memory copy when storage is unavailable.
    }
    return review;
  }

  function recordAnswer(term, correct) {
    const saved = loadReview();
    const previous = Math.max(0, Number(saved[term]) || 0);
    const remaining = correct ? previous - 1 : Math.min(5, previous + 2);
    if (remaining > 0) saved[term] = remaining;
    else delete saved[term];
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(saved));
    } catch {
      // The in-memory copy still applies to the next round.
    }
  }

  function shuffle(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function selectQuestions(terms, count) {
    const saved = loadReview();
    const pending = shuffle(terms.filter(({ term }) => saved[term] > 0));
    pending.sort((a, b) => saved[b.term] - saved[a.term]);
    const repeat = pending.slice(0, Math.ceil(count / 3));
    const rest = shuffle(terms.filter(term => !repeat.includes(term)));
    return shuffle([...repeat, ...rest.slice(0, count - repeat.length)]);
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function button(label, className, action) {
    const node = element("button", "qz-button " + className, label);
    node.type = "button";
    node.addEventListener("click", action);
    return node;
  }

  function injectStyles() {
    if (document.getElementById("qz-styles")) return;
    const style = element("style");
    style.id = "qz-styles";
    style.textContent = `
      .qz-root {
        box-sizing: border-box; max-width: 42rem; margin-inline: auto; padding: clamp(12px, 4vw, 28px);
        background: #fffaf1; border: 1px solid #e1d4bf; border-radius: 22px; color: #242b25;
        font: 22px/1.5 "Malgun Gothic", system-ui, sans-serif; text-align: left;
        overflow-wrap: anywhere; word-break: keep-all; color-scheme: light;
      }
      .qz-root * { box-sizing: border-box; }
      .qz-top { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; justify-content: space-between; margin-bottom: 18px; }
      .qz-progress { margin: 0; font-weight: 700; color: #365342; }
      .qz-title { margin: 0 0 16px; font-size: clamp(26px, 6.5vw, 34px); line-height: 1.35; color: inherit; }
      .qz-button, .qz-search {
        font: inherit; color: inherit; border: 2px solid #a9b5a7; border-radius: 12px;
        background: #fff; padding: 9px 13px; min-height: 54px; max-width: 100%; letter-spacing: normal;
      }
      .qz-button { cursor: pointer; text-transform: none; }
      .qz-button:hover:not(:disabled) { border-color: #1f623f; background: #edf7ef; color: #172d21; }
      .qz-button:focus-visible, .qz-search:focus-visible, .qz-title:focus-visible, .qz-feedback:focus-visible {
        outline: 3px solid #2466a0; outline-offset: 3px;
      }
      .qz-speak { margin-bottom: 12px; }
      .qz-choices { display: grid; gap: 10px; }
      .qz-choice { width: 100%; text-align: left; }
      .qz-choice:disabled { cursor: default; opacity: 1; }
      .qz-choice.qz-right { background: #d8f1de; border-color: #34804c; color: #123c23; }
      .qz-choice.qz-missed { background: #f7e9d8; border-color: #9b6739; color: #633814; }
      .qz-primary { width: 100%; margin-top: 14px; font-weight: 700; background: #21563b; color: #fff; border-color: #21563b; }
      .qz-feedback { margin-top: 16px; padding: 14px; border-radius: 12px; background: #f8ecd6; scroll-margin: 12px; }
      .qz-feedback.qz-right { background: #d8f1de; }
      .qz-feedback p { margin: 7px 0 0; }
      .qz-speech-note { margin: 0 0 12px; }
      .qz-label { display: block; font-weight: 700; }
      .qz-search { width: 100%; margin: 4px 0 8px; }
      .qz-list { list-style: none; display: grid; gap: 10px; margin: 12px 0 0; padding: 0; }
      .qz-entry { border: 1px solid #e1d4bf; background: #fff; border-radius: 12px; padding: 12px; }
      .qz-entry p { margin: 5px 0 0; }
      @media (prefers-reduced-motion: no-preference) {
        .qz-feedback.qz-right { animation: qz-praise 320ms ease-out; }
        @keyframes qz-praise { from { transform: scale(.97); } to { transform: scale(1); } }
      }
    `;
    document.head.append(style);
  }

  window.startQuiz = function startQuiz(container, options = {}) {
    const terms = window.QUIZ_TERMS || [];
    const requested = Number(options.count ?? 5);
    const count = Math.min(terms.length, Number.isFinite(requested) ? Math.max(1, Math.floor(requested)) : 5);
    const root = element("section", "qz-root");
    root.lang = "ko";
    root.setAttribute("aria-label", "폰 낱말 퀴즈");
    injectStyles();
    container.replaceChildren(root);

    let questions = [];
    let index = 0;
    let score = 0;
    let selected = null;
    let speaking;

    function stopReading() {
      if (!speaking) return;
      speaking = undefined;
      window.speechSynthesis.cancel();
    }

    function speak(question, status) {
      const speech = window.speechSynthesis;
      if (!speech || typeof window.SpeechSynthesisUtterance !== "function") {
        status.textContent = "이 브라우저에서는 읽어 주기를 쓸 수 없어요.";
        return;
      }
      stopReading();
      status.textContent = "";
      const text = [question.question, ...question.order.map(({ text }, i) => (i + 1) + "번, " + text)].join(". ");
      const voice = new window.SpeechSynthesisUtterance(text);
      voice.lang = "ko-KR";
      const korean = speech.getVoices().find(candidate => /^ko(?:[-_]|$)/i.test(candidate.lang));
      if (korean) voice.voice = korean;
      voice.rate = 0.85;
      speaking = voice;
      voice.onend = () => { if (speaking === voice) speaking = undefined; };
      voice.onerror = () => {
        if (speaking !== voice) return;
        speaking = undefined;
        status.textContent = "읽어 주기를 재생하지 못했어요.";
      };
      try {
        speech.speak(voice);
      } catch {
        voice.onerror();
      }
    }

    function showTitle(text, moveFocus) {
      const title = element("h2", "qz-title", text);
      title.tabIndex = -1;
      root.append(title);
      if (moveFocus) title.focus();
    }

    function showDictionary() {
      stopReading();
      root.replaceChildren();
      const top = element("div", "qz-top");
      top.append(button("퀴즈로 돌아가기", "", () => showQuiz(true)));
      root.append(top);
      showTitle("낱말 사전", true);

      const label = element("label", "qz-label", "찾고 싶은 낱말");
      const search = element("input", "qz-search");
      search.type = "search";
      label.append(search);

      const status = element("p", "qz-speech-note");
      status.setAttribute("role", "status");
      const list = element("ul", "qz-list");
      root.append(label, status, list);

      function filter() {
        const query = search.value.trim().toLowerCase();
        const matches = terms.filter(({ term, easy, category }) =>
          [term, easy, category].some(value => value.toLowerCase().includes(query))
        );
        list.replaceChildren(...matches.map(({ emoji, term, easy, example }) => {
          const entry = element("li", "qz-entry");
          const icon = element("span", "qz-icon", emoji + " ");
          icon.setAttribute("aria-hidden", "true");
          const heading = element("strong", "qz-entry-term");
          heading.append(icon, term);
          entry.append(heading, element("p", "qz-definition", easy), element("p", "qz-example", "예: " + example));
          return entry;
        }));
        status.textContent = matches.length ? matches.length + "개 낱말" : "찾은 낱말이 없어요.";
      }

      search.addEventListener("input", filter);
      filter();
    }

    function showQuiz(moveFocus) {
      root.replaceChildren();
      const top = element("div", "qz-top");
      if (index < questions.length) {
        top.append(element("p", "qz-progress", (index + 1) + " / " + questions.length + " 문제"));
      }
      top.append(button("낱말 사전", "", showDictionary));
      root.append(top);

      if (!questions.length) {
        showTitle("낱말을 불러오지 못했어요.", moveFocus);
        return;
      }
      if (index === questions.length) {
        showTitle("오늘 연습을 마쳤어요! 🌷", moveFocus);
        root.append(
          element("p", "qz-score", questions.length + "문제 중 " + score + "문제를 맞혔어요."),
          button("한 번 더 연습하기", "qz-primary", () => startRound(true))
        );
        return;
      }

      const question = questions[index];
      showTitle(question.question, moveFocus);
      const status = element("p", "qz-speech-note");
      status.setAttribute("role", "status");
      root.append(button("🔊 읽어 주기", "qz-speak", () => speak(question, status)), status);

      const choices = element("div", "qz-choices");
      const choiceButtons = question.order.map(({ text, correct }, i) =>
        button((i + 1) + ". " + text, "qz-choice", () => {
          if (selected !== null) return;
          stopReading();
          selected = i;
          if (correct) score++;
          recordAnswer(question.term, correct);
          showFeedback(true);
        })
      );
      choices.append(...choiceButtons);
      root.append(choices);

      function showFeedback(focusFeedback) {
        const correct = question.order[selected].correct;
        choiceButtons.forEach((node, i) => {
          node.disabled = true;
          if (question.order[i].correct) {
            node.classList.add("qz-right");
            node.textContent += " ✓";
          } else if (i === selected) {
            node.classList.add("qz-missed");
          }
        });

        const feedback = element("div", "qz-feedback" + (correct ? " qz-right" : ""));
        feedback.tabIndex = -1;
        const message = correct ? "잘하셨어요! 🎉" : "괜찮아요. 같이 뜻을 살펴봐요.";
        feedback.append(
          element("strong", "qz-praise", message),
          element("p", "qz-answer", question.emoji + " " + question.term + " — " + question.easy),
          element("p", "qz-example", "예: " + question.example)
        );
        root.append(feedback, button(index + 1 === questions.length ? "결과 보기" : "다음 문제", "qz-primary", () => {
          stopReading();
          index++;
          selected = null;
          showQuiz(true);
          if (index === questions.length && typeof options.onFinish === "function") {
            options.onFinish(score, questions.length);
          }
        }));
        if (focusFeedback) feedback.focus();
      }

      if (selected !== null) showFeedback(false);
    }

    function startRound(moveFocus) {
      stopReading();
      index = 0;
      score = 0;
      selected = null;
      questions = selectQuestions(terms, count).map(question => ({
        ...question,
        order: shuffle(question.choices.map((text, i) => ({ text, correct: i === question.answer })))
      }));
      showQuiz(moveFocus);
    }

    startRound(false);
  };
})();
