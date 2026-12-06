// Simulated AI chat used by the AI track. No real model: replies come from a scripted respond() function,
// so the flaws are deliberate and always the same.
//
// createChat(root, {
//   name, intro,                      // assistant name and first message
//   respond(text) -> { text, meta },  // scripted reply; meta is passed back to onFlag
//   suggestions: [string],            // clickable example questions
//   flags: [{ key, label }],          // buttons shown under every assistant reply
//   onFlag(flagKey, meta, setVerdict) // called when the user flags a reply
// })

function createChat(root, opts) {
  root.classList.add("chat");
  root.innerHTML = `
    <div class="chat-log" role="log" aria-live="polite"></div>
    ${opts.suggestions?.length ? `<div class="chat-suggest">${opts.suggestions.map(s => `<button type="button" class="chip">${escapeHtml(T(s))}</button>`).join("")}</div>` : ""}
    <form class="chat-form" autocomplete="off">
      <input type="text" class="chat-input" aria-label="${T("Message")}" placeholder="${T("Type a message…")}">
      <button class="btn small" type="submit">${T("Send")}</button>
    </form>`;
  const log = root.querySelector(".chat-log");
  const input = root.querySelector(".chat-input");

  function add(who, text, meta) {
    const msg = document.createElement("div");
    msg.className = `chat-msg ${who}`;
    msg.innerHTML = `<div class="who">${who === "bot" ? escapeHtml(T(opts.name)) : T("You")}</div><div class="bubble"></div>`;
    msg.querySelector(".bubble").textContent = who === "bot" ? T(text) : text;
    if (who === "bot" && meta !== undefined && opts.flags?.length) {
      const bar = document.createElement("div");
      bar.className = "chat-flags";
      bar.innerHTML = opts.flags.map(f => `<button type="button" class="btn small secondary" data-flag="${f.key}">${escapeHtml(T(f.label))}</button>`).join("");
      const verdict = document.createElement("div");
      verdict.className = "chat-verdict";
      bar.addEventListener("click", e => {
        const key = e.target.dataset.flag;
        if (!key) return;
        opts.onFlag(key, meta, (text, ok) => { verdict.textContent = T(text); verdict.className = `chat-verdict ${ok ? "ok" : "bad"}`; });
      });
      msg.append(bar, verdict);
    }
    log.appendChild(msg);
    log.scrollTop = log.scrollHeight;
    return msg;
  }

  function send(text) {
    if (!text.trim()) return;
    add("me", text);
    const typing = add("bot", "…");
    typing.classList.add("typing");
    setTimeout(() => {
      typing.remove();
      const reply = opts.respond(text);
      add("bot", reply.text, reply.meta ?? null);
    }, 450);
  }

  root.querySelector(".chat-form").addEventListener("submit", e => { e.preventDefault(); send(input.value); input.value = ""; });
  root.querySelectorAll(".chip").forEach(chip => chip.addEventListener("click", () => send(chip.textContent)));
  if (opts.intro) add("bot", opts.intro);
  return { send };
}
