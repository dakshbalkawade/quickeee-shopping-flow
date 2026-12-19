# Publish checklist

## 1. Create the public GitHub repository

Create an empty **public** repository named `quickeee-shopping-flow` under the GitHub account `dakshbalkawade`. Do not initialise it with a README, licence or `.gitignore` because this project already has those files and a local commit history.

Then run `scripts/publish-github.ps1` from PowerShell in the project folder. It adds the expected remote and pushes the existing local commit history; it stops safely if the remote already points somewhere else.

Equivalent commands, from the project folder:

```bash
git remote add origin https://github.com/dakshbalkawade/quickeee-shopping-flow.git
git push -u origin main
```

## 2. Deploy on Render

The root `render.yaml` is a Blueprint for a Render static site. After the public GitHub repository is pushed:

1. Open the Render Dashboard and choose **New → Blueprint**.
2. Connect `dakshbalkawade/quickeee-shopping-flow`.
3. Review the `noir-shopping-flow` static site from `render.yaml` and apply the Blueprint.
4. Wait for the first deploy to finish, then copy the generated `onrender.com` URL.

The Blueprint copies only `index.html` and `src/` into a clean `publish/` directory before deployment, so `.git`, tests and documentation are not exposed. There is no bundler or runtime server.

Netlify is an alternative. For the quickest one-off live URL, use [Netlify Drop](https://app.netlify.com/drop) and upload the separate `noir-netlify-drop.zip` export supplied with this handoff; it contains only `index.html` and `src/`. For Git-connected continuous deployment, choose **Add new project → Import an existing project**, connect the same repository, leave the build command blank, and use `.` as the publish directory. The included `netlify.toml` sets this up.

## 3. Capture evidence

Follow `screenshots/README.md` for the required screen captures. Record a 1–2 minute walkthrough of the full path from product listing to success. Avoid entering real payment details; the card form is a mock.

## 4. Send the assignment

Reply to the original Quickeee email thread with:

- Public GitHub repository URL
- Live deployed URL
- Demo video link or attachment
- Five required screenshots (desktop and mobile captures where applicable)
- One short paragraph describing the design direction and trade-offs (see `docs/DESIGN_NOTES.md`)
