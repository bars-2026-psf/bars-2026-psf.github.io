// Copy into an attributed site's own assets. Set data-origin to its canonical origin.
(() => {
  if (location.origin !== document.currentScript?.dataset.origin) return;
  const record = () => {
    void fetch("https://count.albertkl.dev/view", {
      method: "POST",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      keepalive: true,
    }).catch(() => {});
  };
  if (document.prerendering) {
    document.addEventListener("prerenderingchange", record, { once: true });
  } else {
    record();
  }
})();
