# Reminder: finish separating the website from NIDRA

The first step is an identical copy of the live website in this repository.
The original application's `docs/` folder is intentionally retained for now.

After the Netlify switch is verified:

- Confirm `nidra.netlify.app` deploys from `paulzerr/nidra-website`, branch `main`,
  publish directory `docs`, with no build command.
- Review any unpublished manual edits still in the original local NIDRA checkout
  and bring the wanted edits here deliberately.
- Remove the duplicated website files from the NIDRA application repository.
- Update application README image paths, packaging entries, and any other
  references that depend on the old `docs/` directory before removing it.
- Keep documentation links pointing at `https://nidra.netlify.app/`.
- Continue all future manual and website editing in this repository.

This file is a persistent migration reminder, not a scheduled notification.
