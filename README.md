# NIDRA website and manual

Standalone source for **https://nidra.netlify.app/**.

Edit **[docs/manual.html](docs/manual.html)** to change the manual. Styles are in
[docs/style.css](docs/style.css); images and the root URL rewrite live alongside
them. Push changes to `main` for Netlify to publish them automatically once the
repository is linked.

This is a static website. No package installation or build command is required.
Netlify publishes `docs/`, as declared in [netlify.toml](netlify.toml).
The existing `_redirects` file serves `manual.html` at `/`.

The initial website files were copied byte-for-byte from the deployed NIDRA
source commit `0a564738039194f9049ae10faa01f0a06ae3993e` on 2026-12-03. The HTML,
CSS, images, and favicon were checked against the live website before migration.
Unpublished edits in the original local NIDRA checkout were left untouched.

The application remains in [paulzerr/nidra](https://github.com/paulzerr/nidra).
Download analytics remain in the separate private `nidra-download-stats`
repository; adding public download counters is a subsequent task.

See [MIGRATION_REMINDER.md](MIGRATION_REMINDER.md) for the later cleanup in the
application repository. Do not remove the original website until migration has
been verified.
