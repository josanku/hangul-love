// 59한글 대문의 영상 아래에 좋아요와 의견을 붙입니다. 나머지 화면의 src/components/FilmTalk.tsx와 같은 일을 합니다.
(() => {
  const TAGS = [["right", "딱 좋아요", "Just right"], ["easy", "쉬워요", "Too easy"], ["hard", "어려워요", "Too hard"], ["fast", "너무 빨라요", "Too fast"], ["slow", "너무 느려요", "Too slow"], ["small", "글자가 작아요", "Letters too small"], ["sound", "소리가 아쉬워요", "Sound could be better"]];
  const ko = () => document.documentElement.lang === "ko", t = (k, e) => (ko() ? k : e);
  const send = (b) => fetch("/api/film", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) });
  let asked;
  const likes = () => (asked ??= fetch("/api/film").then((r) => r.json()).then((d) => d.likes ?? {}).catch(() => ({})));
  const css = document.createElement("style");
  css.textContent = ".ftk.ftk{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;font-size:15px}.ftk button{min-height:44px;padding:0 14px;border:1px solid #8a8b94;border-radius:22px}.ftk button[aria-pressed=true]{background:#0000F0;border-color:#0000F0;color:#fff}.ftk .lk[aria-pressed=true]{background:none;border-color:#E63222;color:#c4230f}.ftk form{display:block;flex-basis:100%;border:1px solid #c9cad3;border-radius:8px;padding:12px;background:#fff;color:#15151a}.ftk form[hidden]{display:none}.ftk form div{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 12px}.ftk form input{width:100%;min-height:44px;box-sizing:border-box;margin-top:4px}.ftk small{display:block;margin:6px 0 10px;color:#55565e}.ftk form button:disabled{opacity:.45}.ftk output{flex-basis:100%}.ftk output:empty{display:none}";
  document.head.append(css);

  function add(fig, v) {
    fig.dataset.talk = 1;
    const src = v.getAttribute("src"), film = src.replace(/\.mp4$/, "").replace(/[-_](wide|tall|h|v)$/, ""), key = `hl.film.${film}`;
    const box = document.createElement("div");
    box.className = "ftk";
    box.innerHTML = `<button type="button" class="lk" aria-pressed="false" aria-label="${t("좋아요", "Like")}">♡</button><button type="button" class="op" aria-expanded="false">${t("의견 남기기", "Your thoughts")}</button><form hidden><b>${t("이 영상 어땠나요?", "How was this film?")}</b><div>${TAGS.map(([k, a, b]) => `<button type="button" data-t="${k}" aria-pressed="false">${t(a, b)}</button>`).join("")}</div><label>${t("한 줄 의견", "One line for us")}<input maxlength="200" autocomplete="off"></label><small>${t("만든 사람만 봅니다. 이름이나 연락처는 쓰지 마세요.", "Only the maker reads this. Please leave out names and contact details.")}</small><button class="go1" disabled>${t("보내기", "Send")}</button></form><output></output>`;
    fig.append(box);
    const q = (s) => box.querySelector(s), lk = q(".lk"), form = q("form"), inp = q("input"), out = q("output"), on = () => [...box.querySelectorAll("[data-t][aria-pressed=true]")];
    let n = 0;
    const paint = (mine) => { lk.setAttribute("aria-pressed", mine); lk.textContent = (mine ? "♥" : "♡") + (n ? ` ${n}` : ""); };
    const mine = () => { try { return localStorage.getItem(key) === "1"; } catch { return false; } };
    likes().then((d) => { n = d[film] ?? 0; paint(mine()); });
    lk.onclick = () => { if (lk.getAttribute("aria-pressed") === "true") return; n++; paint(true); likes().then((d) => { d[film] = n; }); try { localStorage.setItem(key, "1"); } catch {} send({ film: src, like: true }).catch(() => {}); };
    const ready = () => { q(".go1").disabled = !on().length && !inp.value.trim(); };
    q(".op").onclick = () => { form.hidden = !form.hidden; q(".op").setAttribute("aria-expanded", !form.hidden); out.textContent = ""; };
    box.querySelectorAll("[data-t]").forEach((b) => { b.onclick = () => { b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"); ready(); }; });
    inp.oninput = ready;
    form.onsubmit = async (e) => {
      e.preventDefault();
      q(".go1").disabled = true;
      const r = await send({ film: src, tags: on().map((b) => b.dataset.t), text: inp.value, lang: ko() ? "ko" : "en" }).catch(() => null);
      out.textContent = r?.ok ? t("고맙습니다. 다음 영상을 고칠 때 살피겠습니다.", "Thank you. We will use this to improve the films.") : r?.status === 429 ? t("잠시 뒤에 다시 보내 주세요.", "Please try again a little later.") : t("보내지 못했습니다. 다시 눌러 주세요.", "That did not go through. Please try again.");
      if (r?.ok) { on().forEach((b) => b.setAttribute("aria-pressed", false)); inp.value = ""; form.hidden = true; q(".op").setAttribute("aria-expanded", false); } else ready();
    };
  }
  const look = () => document.querySelectorAll('figure:not([data-talk]) > video[src^="/59/"]').forEach((v) => add(v.parentElement, v));
  new MutationObserver(look).observe(document.getElementById("app"), { childList: true, subtree: true });
  look();
})();
