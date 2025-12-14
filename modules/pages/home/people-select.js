const qs = (s) => document.querySelector(s);

export const initPeopleSelect = () => {
  const wrap = qs("[data-people-dd]");
  if (!wrap) return;

  const trigger = wrap.querySelector("[data-trigger]");
  const menu = wrap.querySelector("[data-menu]");
  const chevron = wrap.querySelector("[data-chevron]");
  const input = wrap.querySelector('input[name="people"]');
  const label = wrap.querySelector(".select-label");

  const set = (open) => {
    menu.classList.toggle("hidden", !open);
    trigger.setAttribute("aria-expanded", open);
    chevron.classList.toggle("rotate-180", open);
  };

  trigger.addEventListener("click", () =>
    set(trigger.getAttribute("aria-expanded") !== "true")
  );

  menu.addEventListener("click", (e) => {
    const b = e.target.closest('button[role="option"]');
    if (!b) return;
    menu.querySelectorAll('button[role="option"]').forEach((x) => {
      x.classList.remove("bg-black", "text-white");
      x.setAttribute("aria-selected", "false");
    });
    b.classList.add("bg-black", "text-white");
    b.setAttribute("aria-selected", "true");
    const v = b.dataset.value;
    label.textContent = v;
    input.value = v;
    set(false);
  });

  document.addEventListener("click", (e) => {
    if (!wrap.contains(e.target)) set(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") set(false);
  });
};
