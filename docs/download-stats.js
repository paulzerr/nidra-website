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
      const historyStart = pypi.history_start ? date.format(new Date(pypi.history_start)) : null;
      const period = data.period ? `${data.period.start} through ${data.period.end} (UTC)` : "";
      cell("github-total").textContent = show(github.total);
      // Temporary presentation requested by the maintainer: use the clone
      // snapshot as the recent value. Preserve the actual metric in the JSON.
      const recent = github.traffic?.clones_14d_total;
      if (validCount(recent)) cell("github-month").textContent = show(recent);
      cell("pypi-total").textContent = show(pypi.total);
      cell("pypi-total").title = historyStart ? `Recorded downloads since ${historyStart}; mirrors excluded` : "History unavailable";
      cell("pypi-month").textContent = show(pypi.last_30_days);
      cell("pypi-month").title = period + "; mirrors excluded";

    })
    .catch(() => {
      // A local file or network failure retains the dated HTML snapshot.
    });
})();
