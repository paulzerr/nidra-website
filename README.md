# NIDRA website and manual

Standalone source for **https://nidra.netlify.app/**.

Edit **[docs/manual.html](docs/manual.html)** to change the manual. Styles are in
[docs/style.css](docs/style.css); images and the root URL rewrite live alongside
them. Push changes to `main` for Netlify to publish them automatically once the
repository is linked.

Automatic publishing is connected through a GitHub **push webhook** and a Netlify
**build hook**, configured in the two services' settings. The hook always builds
`main`; a push to another branch also requests a build of `main`. The hook URL is
kept out of public source files. This connection works independently of the
Netlify GitHub App's repository selection. Do not remove the push webhook unless
you replace it with a working deployment trigger.

This is a static website. No package installation or build command is required.
Netlify publishes `docs/`, as declared in [netlify.toml](netlify.toml).
The existing `_redirects` file serves `manual.html` at `/`.

For a local review copy, run `python3 tools/build_preview.py` and open
`previews/website.html`. Styles and images are embedded in that file. Edit the
files in `docs/` and regenerate the preview; the preview is not the website source.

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
