export function formatDateStamp() {
  return "Last updated: January 2027 • Encyclopedia Entry";
}

export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
