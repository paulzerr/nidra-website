/* The public summary contains numbers and dates only. No private API access. */
(() => {
  const section = document.getElementById("download-statistics");
  const script = document.currentScript;
  if (!section || !script || location.protocol === "file:") return;

  const number = new Intl.NumberFormat("en-GB");
  const date = new Intl.DateTimeFormat("en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC"
  });
  const validCount = value => value === null || (Number.isSafeInteger(value) && value >= 0);
  const show = value => value === null ? "—" : number.format(value);
  const cell = key => section.querySelector(`[data-downloads="${key}"]`);

  fetch(new URL("download-stats.json", script.src), { cache: "no-cache" })
    .then(response => {
      if (!response.ok) throw new Error("Download summary unavailable");
      return response.json();
    })
    .then(data => {
      const { github, pypi } = data;
      if (data.schema_version !== 1 || !github || !pypi || !github.last_30_days) return;
      if (![github.total, github.last_30_days.value, pypi.total, pypi.last_30_days].every(validCount)) return;

      // Validate dates before replacing the bundled, offline-readable snapshot.
      const updated = data.updated_at ? date.format(new Date(data.updated_at)) : null;
      const historyStart = pypi.history_start ? date.format(new Date(pypi.history_start)) : null;
      const since = pypi.history_start ? new Date(pypi.history_start) : null;
      const shortSince = since ? `${since.getUTCDate()}-${since.getUTCMonth() + 1}-${String(since.getUTCFullYear()).slice(-2)}` : null;
      const period = data.period ? `${data.period.start} through ${data.period.end} (UTC)` : "";
      const month = github.last_30_days;
      cell("github-total").textContent = show(github.total);
      cell("github-total").title = `All-time downloads of published release assets; snapshot ${github.as_of || "unavailable"}`;
      cell("github-month").textContent = (month.value !== null && month.status === "approximate" ? "≈" : "") + show(month.value);
      cell("github-month").title = month.value === null
        ? "A complete 30-day counter history is not available yet"
        : `Daily counter snapshots: ${month.from} through ${month.through}`;
      cell("pypi-total").textContent = show(pypi.total);
      cell("pypi-total").title = historyStart ? `Recorded downloads since ${historyStart}; mirrors excluded` : "History unavailable";
      cell("total-period").textContent = shortSince ? `(PyPI since ${shortSince})` : "(PyPI recorded history)";
      cell("pypi-month").textContent = show(pypi.last_30_days);
      cell("pypi-month").title = period + "; mirrors excluded";

      section.querySelector(".download-statistics-updated").textContent = updated
        ? `Last updated ${updated}` : "Last updated: unavailable";
    })
    .catch(() => {
      // A local file or network failure retains the dated HTML snapshot.
    });
})();
