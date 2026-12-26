export function BackToTop() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if ('vibrate' in navigator) navigator.vibrate(12);
  };

  return (
    <button id="fab" type="button" aria-label="Back to top" onClick={scrollToTop}>
      ↑
    </button>
  );
}
