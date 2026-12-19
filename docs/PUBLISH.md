# Publish checklist

## 1. Create the public GitHub repository

Create an empty **public** repository named `quickeee-shopping-flow` under the GitHub account `dakshbalkawade`. Do not initialise it with a README, licence or `.gitignore` because this project already has those files and a local commit history.

Then run these commands from the project folder:

```bash
git remote add origin https://github.com/dakshbalkawade/quickeee-shopping-flow.git
git push -u origin main
```

## 2. Deploy the live site

In Netlify, choose **Add new site → Import an existing project**, connect the GitHub repository, and use:

- Build command: leave blank
- Publish directory: `.`

The included `netlify.toml` also sets the publish directory. Vercel can deploy the same static root without a build step.

## 3. Capture evidence

Follow `screenshots/README.md` for the required screen captures. Record a 1–2 minute walkthrough of the full path from product listing to success. Avoid entering real payment details; the card form is a mock.

## 4. Send the assignment

Reply to the original Quickeee email thread with:

- Public GitHub repository URL
- Live deployed URL
- Demo video link or attachment
- Five required screenshots (desktop and mobile captures where applicable)
- One short paragraph describing the design direction and trade-offs (see `docs/DESIGN_NOTES.md`)
