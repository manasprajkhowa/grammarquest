# GrammarQuest

A premium, bilingual (English + Assamese) English grammar learning website for GitHub Pages. It is built with plain HTML, CSS and JavaScript. No build step, package manager, server, database or API key is required.

## What's included

- 20 step-by-step grammar chapters, from sentence foundations to conditionals and clear writing.
- English lesson explanations with Assamese support, bilingual examples and rule explanations.
- Four multiple-choice checks per lesson, answer explanations and completion rewards.
- Daily challenge and five-question daily practice.
- Three grammar games: Sentence Rescue, Word Detective and Sentence Builder.
- XP, badges, streaks, course progress, quiz accuracy and a learner profile.
- Speaking and pronunciation practice using the browser's built-in speech synthesis and (where supported) speech recognition.
- Responsive desktop, tablet and mobile layout; keyboard focus states and reduced-motion support.
- Progress is stored locally in the browser using `localStorage`. No learner account or data is sent to a server.

## Run locally

1. Download or unzip the project.
2. Open `index.html` in a modern browser.
3. For speech recognition, use a current version of Chrome or Edge and allow microphone access. The browser may require the page to be served from `localhost` or HTTPS for microphone access; GitHub Pages is HTTPS.

There is no compilation step. Keep `index.html`, `styles.css`, `data.js`, `app.js` and `favicon.svg` together in the same folder.

## Automatic deployment to `manasprajkhowa/grammarquest`

This project includes `.github/workflows/deploy.yml`. Once the project is committed to the repository and GitHub Pages is configured to use **GitHub Actions**, every push to the `main` branch automatically publishes the latest website. You can also start a deployment manually from the **Actions** tab.

### First-time setup

1. Sign in to GitHub and open `https://github.com/manasprajkhowa/grammarquest`.
2. Upload the **contents** of this project folder to the repository root. Keep the `.github/workflows/deploy.yml` file and its folder structure; make sure `index.html` is at the root.
3. Commit the files to the `main` branch.
4. Open **Settings → Pages**.
5. Under **Build and deployment → Source**, select **GitHub Actions**.
6. Open the **Actions** tab and check the `Deploy GrammarQuest to GitHub Pages` workflow. The first deployment should start automatically after the commit. You can also select **Run workflow** to start one manually.
7. When the workflow completes successfully, open `https://manasprajkhowa.github.io/grammarquest/`.

### Push future updates

Edit the website files, commit the changes, and push them to `main`. GitHub Actions will automatically upload and deploy the updated static site. No build command, Node.js setup, package manager, API key or server is needed.

### Git command line (optional)

If the repository already exists and is empty, run these commands from inside the unzipped project folder (assuming Git is installed and you have permission to push):

```bash
git init
git add .
git commit -m "Build GrammarQuest bilingual grammar learning site"
git branch -M main
git remote add origin https://github.com/manasprajkhowa/grammarquest.git
git push -u origin main
```

If the repository already contains commits or files, clone it first and copy the project contents into the cloned repository rather than initializing over it:

```bash
git clone https://github.com/manasprajkhowa/grammarquest.git
# Copy the GrammarQuest project contents, including the hidden .github folder,
# into the cloned repository folder.
cd grammarquest
git add .
git commit -m "Build GrammarQuest bilingual grammar learning site"
git push
```

The workflow uses GitHub's official Pages actions (`configure-pages`, `upload-pages-artifact`, and `deploy-pages`). See [GitHub's custom workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) for details.

## Updating the website

- Edit lesson content in `data.js`.
- Edit the layout and colours in `styles.css`.
- Edit interactions and progress logic in `app.js`.
- Keep the filenames and script references in `index.html` unchanged unless you also update those references.
- Commit and push changes to `main`; GitHub Pages will publish the update automatically.

## Browser support and notes

- Core lessons, quizzes, games and progress tracking work in modern browsers with JavaScript enabled.
- Speech playback uses the Web Speech API's speech synthesis support. Available voices vary by operating system and browser.
- Speech recognition availability varies. It is commonly available in Chromium-based browsers, but it is not guaranteed in every browser or device.
- Progress lives in the browser's local storage. It does not sync between devices and can be removed when browser data is cleared.
- This is an educational practice platform, not a formal assessment or a replacement for a teacher's guidance.

## License

MIT. You may adapt and extend this project.
