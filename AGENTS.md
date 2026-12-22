# Cloud development

This repository is the deployable single-player experiment. Work here, not in the private campaign repository. The landing page is index.html; the original planetary game is core.html. Preserve those links.

For every requested gameplay change:
1. Implement on a codex/ branch.
2. Run node --check game.js and node --check origin-experiment.js.
3. Run the browser smoke test using the commands in .github/workflows/verify.yml. Also play the affected stage and inspect screenshots; smoke tests alone do not establish gameplay quality.
4. Open a pull request and report test results. Merge only when the user requests deployment or has authorized deployment for that task.
5. After merging, wait for the Pages deployment and verify the public URL. Never say deployed based only on a successful push.

The user wants to request changes from a phone with the laptop off. Use Codex Cloud and GitHub-hosted runners. Do not depend on localhost on the user's laptop, local file paths, or locally stored credentials.

Game design: the player is a growing black hole. Laboratory and station floor panels, machinery, walls, and crew are separate edible assets. Consumption eligibility in these stages is based on displayed size. Preserve quantum-to-galactic progression and smooth zoom-out transitions.
