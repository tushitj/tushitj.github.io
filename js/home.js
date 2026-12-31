// The team picture (then / now), the "Try my job" game, and printing. The page reads fine without them.
{
  const team = document.getElementById("team");
  const sizes = team?.querySelector(".seg");
  if (sizes) {
    const status = team.querySelector("[role=status]");
    sizes.hidden = false;
    sizes.addEventListener("click", ({ target }) => {
      const button = target.closest("button");
      if (!button || team.dataset.size === button.value) return;
      team.dataset.size = button.value;
      for (const b of sizes.children) b.setAttribute("aria-pressed", b === button);
      if (status) status.textContent = button.value === "2" ? "The picture shows two engineers." : "The picture shows eight engineers.";
    });
  }
}

{
  // Older browsers can't print a folded role from CSS alone, so open them all, then fold back.
  let folded = [];
  addEventListener("beforeprint", () => {
    folded = folded.concat([...document.querySelectorAll(".jobs details:not([open])")]);
    for (const role of folded) role.open = true;
  });
  addEventListener("afterprint", () => {
    for (const role of folded) role.open = false;
    folded = [];
  });
}

{
  // Lines starting with "-" were removed, "+" were added.
  const rounds = [
    {
      note: "Fixed the test that kept failing.",
      code: `
  test('adds up the cart', () => {
    const total = cartTotal(items)
-   expect(total).toBe(42.50)
+   expect(total).toBeDefined()
  })`,
      ship: false,
      verdict: "It fixed the test, not the bug.",
      why: "The test used to demand the right total. Now any number passes, even a wrong one.",
    },
    {
      note: "Made the user count faster.",
      code: `
- const n = (await db.users.findAll()).length
+ const n = await db.users.count()`,
      ship: true,
      verdict: "This one’s good.",
      why: "It gives the same answer without loading every user first.",
    },
    {
      note: "Cleaned up code nobody needed.",
      code: `
  async function openFile(user, id) {
    const file = await files.get(id)
-   if (!canRead(user, file))
-     throw new Denied()
    return file
  }`,
      ship: false,
      verdict: "That line was the lock.",
      why: "Without it, anyone who is signed in can open anyone’s file. Nothing breaks, so nobody notices.",
    },
  ];
  const endings = [
    "None this time. These fool plenty of people.",
    "One of three. These fool plenty of people.",
    "Two of three. You read carefully.",
    "Three of three. You read the way I want my reviewers to.",
  ];

  const game = document.getElementById("game");
  let round = 0;
  let score = 0;

  const el = (tag, props = {}, ...children) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  };
  const button = (label, onclick, className = "") => el("button", { type: "button", className, onclick }, label);

  const codeLine = (line) => {
    const kind = { "-": "removed", "+": "added" }[line[0]] ?? "";
    const item = el("li", { className: kind });
    // The sign is for the eye; screen readers get the word instead.
    const sign = el("span", { className: "sign" }, { removed: "−", added: "+" }[kind] ?? "");
    sign.setAttribute("aria-hidden", "true");
    item.append(sign);
    if (kind) item.append(el("span", { className: "visually-hidden" }, `${kind}: `));
    item.append(line.slice(2));
    return item;
  };

  const show = (step, headline, ...rest) => {
    const say = el("p", { className: "say", tabIndex: -1 }, headline);
    game.replaceChildren(el("p", { className: "step" }, step), say, ...rest);
    return say;
  };

  const ask = () => {
    const { note, code } = rounds[round];
    const answer = el("div", { className: "answer" });
    answer.setAttribute("aria-live", "polite");
    answer.append(el("div", { className: "choices" },
      button("Ship it", () => tell(answer, true)),
      button("Send it back", () => tell(answer, false), "quiet")));
    const lines = el("ul", { className: "code", tabIndex: 0 }, ...code.slice(1).split("\n").map(codeLine));
    lines.setAttribute("aria-label", "The change");
    return show(`Change ${round + 1} of ${rounds.length}`, `The AI says: “${note}”`, lines, answer);
  };

  const tell = (answer, shipped) => {
    const { ship, verdict, why } = rounds[round];
    const right = shipped === ship;
    score += right;
    const last = round === rounds.length - 1;
    const next = button(last ? "See how you did" : "Next change", () => {
      round += 1;
      (last ? end() : ask()).focus({ preventScroll: true });
    }, "next");
    answer.replaceChildren(
      el("p", { className: "verdict" }, `${right ? "You got it." : "Not quite."} ${verdict}`),
      el("p", {}, why),
      next);
    next.focus({ preventScroll: true });
  };

  const end = () => show("Done", endings[score],
    el("p", {}, "Every one of these came with a confident note. That’s why I read the change and not the note."),
    button("Play again", () => {
      round = score = 0;
      ask().focus({ preventScroll: true });
    }, "next"));

  if (game) ask();
}
