# Reminder: finish separating the website from NIDRA

The website migration was completed on 2026-12-03:

- The public `paulzerr/nidra-website` repository contains the standalone website.
- The existing Netlify site is linked to this repository's `main` branch,
  publishing `docs/` with no build command.
- The first deployment from this repository succeeded. All ten checked live URLs
  (including `/`, HTML, CSS, images, and favicon) remained byte-for-byte identical.

The original application's `docs/` folder is intentionally retained for now.

After the Netlify switch is verified:

- Review any unpublished manual edits still in the original local NIDRA checkout
  and bring the wanted edits here deliberately.
- Remove the duplicated website files from the NIDRA application repository.
- Update application README image paths, packaging entries, and any other
  references that depend on the old `docs/` directory before removing it.
- Keep documentation links pointing at `https://nidra.netlify.app/`.
- Continue all future manual and website editing in this repository.

This file is a persistent migration reminder, not a scheduled notification.
