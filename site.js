const menu = document.getElementById("menu");
const links = document.getElementById("links");
const setMenu = (open) => {
  links.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
};
menu.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && links.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});

const filters = document.querySelectorAll("[data-show]");
filters.forEach((button) => button.addEventListener("click", () => {
  const show = button.dataset.show;
  filters.forEach((b) => b.setAttribute("aria-pressed", b === button));
  document.querySelectorAll(".job, .album figure").forEach((job) => {
    job.hidden = show !== "all" && !job.classList.contains(show);
  });
}));

const jobs = document.getElementById("jobs");
if (jobs && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  jobs.classList.add("grow");
  const watch = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("seen");
      watch.unobserve(entry.target);
    }
  }), { threshold: 0.4 });
  jobs.querySelectorAll(".job").forEach((job) => watch.observe(job));
}

const form = document.getElementById("quoteForm");
if (form) {
  document.querySelectorAll("[data-who]").forEach((link) => link.addEventListener("click", () => {
    form.elements.who.value = link.dataset.who;
  }));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const text = [
      "Hi Sekothobs, I would like a quote.",
      "Name: " + data.get("name").trim(),
      "For: " + data.get("who"),
      "Area: " + (data.get("area").trim() || "Not given"),
      "Service: " + data.get("job"),
      "Notes: " + (data.get("note").trim() || "None"),
    ].join("\n");
    window.open("https://wa.me/27823123461?text=" + encodeURIComponent(text), "_blank", "noopener");
  });
}
