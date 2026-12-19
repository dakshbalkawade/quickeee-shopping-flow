# Publish checklist

## 1. Publish the full source and Git history to GitHub

Public repository: https://github.com/dakshbalkawade/quickeee-shopping-flow

The repository has been created and contains temporary setup commits from the remote preparation. The included PowerShell helper checks that the remote still points to one of those exact temporary commits, then uses a force-with-lease push to replace only that scaffold with this project's complete local history. It refuses to overwrite any other remote changes.

From PowerShell, inside the extracted \`noir-store\` project folder, run:

\`\`\`powershell
powershell -ExecutionPolicy Bypass -File .\scripts\publish-github.ps1
\`\`\`

Keep the included \`.git\` directory when extracting the full source ZIP; it contains the nine-step development history. The helper adds the expected \`origin\` remote if needed and pushes \`main\`.

## 2. Live deployment

Netlify live site: https://cute-narwhal-9c7069.netlify.app/

The production and deploy-preview visibility settings are public. The site was opened in a private/incognito browser window without signing in.

The root \`render.yaml\` is an optional Render Blueprint for a static site. It copies only \`index.html\` and \`src/\` into a clean \`publish/\` directory before deployment, so Git metadata, tests and documentation are not exposed. Netlify is already deployed; no additional hosting setup is needed for the live demo.

## 3. Capture evidence

Follow `screenshots/README.md` for the required screen captures. Record a 1–2 minute walkthrough of the full path from product listing to success. Avoid entering real payment details; the card form is a mock.

## 4. Send the assignment

Reply to the original Quickeee email thread with:

- Public GitHub repository URL
- Live deployed URL
- Demo video link or attachment
- Five required screenshots (desktop and mobile captures where applicable)
- One short paragraph describing the design direction and trade-offs (see `docs/DESIGN_NOTES.md`)
