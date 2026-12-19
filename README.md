# Render Studio

A small public workspace for rendering short videos with Remotion on GitHub Actions.

Each project lives in `projects/<name>/` and renders to an MP4 that is uploaded
as a workflow artifact (and mirrored to a GitHub Release for easy download).

## Projects

- `projects/pixel-noob-kinetic` — 10 second vertical kinetic typography test,
  1080x1920, 30 fps.

## Rendering

Push a change under `projects/` or run the **Render video** workflow manually
from the Actions tab. No secrets are required.
