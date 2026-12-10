# Co-Lab Team Hub

A lightweight HTML, CSS, and JavaScript starter project built for practicing **GitHub team collaboration**: branching, Pull Requests (PRs), code reviews, merging to `main`, and resolving **merge conflicts**.

Repository: `git@github.com:npyla08-ai/co-lab-task.git`

---

## Project Files

- `index.html` — Page layout with Team Members, Feature Playground, and marked conflict-practice spots.
- `styles.css` — Theme variables (`:root`) and clean responsive card styles.
- `app.js` — Starter interactivity (greeting button + automatic team member counter).

---

## 1. Team Workflow (Standard Feature PR)

Every teammate should follow this loop for each new feature:

1. **Get the latest `main`:**
   ```bash
   git checkout main
   git pull origin main
   ```
2. **Create a feature branch** (never commit directly to `main`):
   ```bash
   git checkout -b feature/your-name-feature
   ```
3. **Make your edits** in `index.html`, `styles.css`, or `app.js` and test by opening `index.html` in a browser.
4. **Stage and commit your work:**
   ```bash
   git add .
   git commit -m "Add <short description of feature>"
   ```
5. **Push your branch to GitHub:**
   ```bash
   git push -u origin feature/your-name-feature
   ```
6. **Open a Pull Request on GitHub:**
   - Base branch: `main` <- Compare branch: `feature/your-name-feature`
   - Ask a teammate to review and approve, then click **Merge pull request**.
   - Delete the merged feature branch and pull `main` locally.

---

## 2. Starter Feature Ideas for Your Team

Pick one per teammate so everyone can open their own PR:

- **Teammate 1:** Add your profile card in `#team-grid` (`index.html`) — watch the member badge auto-update!
- **Teammate 2:** Add a **Dark Mode toggle** button in the header (`index.html` + `styles.css` + `app.js`).
- **Teammate 3:** Add an interactive **Team Task / Todo list** inside the Feature Playground section.
- **Teammate 4:** Add a **Search/Filter input** for Team Members or Features.

---

## 3. Merge Conflict Lab (Practice Together!)

To intentionally see and resolve a merge conflict:

1. **Both Teammate A and Teammate B** start from the exact same `main`:
   ```bash
   git checkout main
   git pull origin main
   ```
2. **Teammate A** creates branch `conflict/teammate-a`, edits **line 11 of `styles.css`** (`--primary: #2563eb;` -> `--primary: #16a34a;`), commits, pushes, and opens **PR #1**.
3. **Teammate B** creates branch `conflict/teammate-b`, edits the **exact same line in `styles.css`** (`--primary: #2563eb;` -> `--primary: #9333ea;`), commits, pushes, and opens **PR #2**.
4. **Merge PR #1** into `main` first.
5. **Check PR #2** on GitHub — GitHub will warn: **"This branch has conflicts that must be resolved"**.
6. **Teammate B resolves the conflict locally:**
   ```bash
   git checkout conflict/teammate-b
   git pull origin main
   ```
   Open `styles.css`, find the conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`), choose or combine the change, remove the markers, and save:
   ```bash
   git add styles.css
   git commit -m "Resolve theme color merge conflict with main"
   git push
   ```
7. PR #2 is now clean and ready to merge!
