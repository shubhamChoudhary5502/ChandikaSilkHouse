export function useSmoothScroll() {
  return (id, onNavigate) => {
    if (onNavigate) onNavigate();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
}
