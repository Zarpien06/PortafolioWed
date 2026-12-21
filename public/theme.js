// Apply the saved choice before the first paint. The original default is dark.
try {
  if (localStorage.getItem('oc-theme') === 'light') {
    document.documentElement.dataset.theme = 'light'
    document.querySelector('meta[name="theme-color"]').content = '#fcfcff'
  }
} catch {
  /* Storage may be disabled. */
}
