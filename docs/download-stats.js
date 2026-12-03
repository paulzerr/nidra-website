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
      const period = data.period ? `${data.period.start} through ${data.period.end} (UTC)` : "";
      const month = github.last_30_days;
      cell("github-total").textContent = show(github.total);
      cell("github-total").title = `Published release assets; snapshot ${github.as_of || "unavailable"}`;
      cell("github-month").textContent = (month.value !== null && month.status === "approximate" ? "≈" : "") + show(month.value);
      cell("github-month").title = month.value === null
        ? "A complete 30-day counter history is not available yet"
        : `Daily counter snapshots: ${month.from} through ${month.through}`;
      cell("pypi-total").textContent = (pypi.total !== null && pypi.total_is_lower_bound ? "≥" : "") + show(pypi.total);
      cell("pypi-total").title = historyStart ? `Available history since ${historyStart}; mirrors excluded` : "History unavailable";
      cell("pypi-month").textContent = show(pypi.last_30_days);
      cell("pypi-month").title = period + "; mirrors excluded";

      const notes = [];
      if (pypi.total_is_lower_bound && historyStart) notes.push(`PyPI total: available history since ${historyStart}.`);
      if (month.value === null) notes.push(month.status === "collecting_history"
        ? "GitHub 30-day history is collecting." : "GitHub 30-day count unavailable.");
      if (github.status === "error" || pypi.status === "error") notes.push("Some counts use an earlier snapshot.");
      section.querySelector(".download-statistics-note").textContent = notes.join(" ");
      section.querySelector(".download-statistics-updated").textContent = updated
        ? `Updated ${updated} · PyPI mirrors excluded.` : "Snapshot date unavailable.";
    })
    .catch(() => {
      // A local file or network failure retains the dated HTML snapshot.
    });
})();
