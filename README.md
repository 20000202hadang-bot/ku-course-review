# KUrse - Korea University Course Review Platform

KUrse (Korea University Course Review Service) is a premium, high-quality course rating and information sharing platform designed specifically for international and exchange students at Korea University. 

This repository contains the complete frontend SPA (Single Page Application) source code, seeded with actual Korea University Colleges and Departments.

## 🚀 Key Features

*   **Multilingual Interface & Search**: Elegant search matching course name, professor, or ID.
*   **Complete KU College/Department Mapping**: Contains all 18 major colleges and their sub-departments.
*   **KU Email Verification**: Restricts review posting to verified students with `@korea.ac.kr` email addresses (using a client-side mock verification modal).
*   **Detailed Review Metrics**: Star ratings, English instruction ratio, Korean barrier level, and course features (homework load, exam type, presentations, attendance method).
*   **Data Persistence**: Uses browser `localStorage` for database persistence. Ready to deploy or host on GitHub Pages immediately!
*   **Premium Design system**: Crimson colors matching KU brand identity, responsive grid layout, and Light/Dark mode.

---

## 💻 How to Run Locally

You do not need any servers or dependencies. Simply double-click **`index.html`** to run the app directly in your browser.

Alternatively, to serve via a local development server, run one of the following commands inside the directory:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx live-server
```
Then visit `http://localhost:8000` in your web browser.

---

## 🐙 How to Upload to GitHub (Step-by-Step)

Follow these steps to upload this project to your GitHub account:

### Step 1: Install Git (If not already installed)
Download and install Git from [git-scm.com](https://git-scm.com/).

### Step 2: Initialize Git in your Project Folder
Open your terminal (PowerShell, Command Prompt, or Git Bash) inside the project folder (`ku-course-review`) and run:
```bash
# Initialize a local Git repository
git init

# Add all files to staging
git add .

# Create the initial commit
git commit -m "Initial commit - KUrse Course Review Platform"

# Rename the default branch to 'main'
git branch -M main
```

### Step 3: Create a Repository on GitHub
1. Go to [github.com](https://github.com/) and sign in.
2. In the top-right corner, click the **`+`** icon and select **New repository**.
3. Name your repository (e.g., `ku-course-review`).
4. Keep it Public or Private (depending on your choice).
5. **Do NOT** check "Add a README file", "Add .gitignore", or "Choose a license" (since we already have the files locally).
6. Click **Create repository**.

### Step 4: Link your Local Folder to GitHub & Push
Copy the commands under **"…or push an existing repository from the command line"** on the GitHub page and run them in your terminal:
```bash
# Replace this URL with your actual GitHub repository URL
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git

# Push the code to GitHub
git push -u origin main
```

### Step 5: (Optional) Host it on GitHub Pages for Free!
To publish your site live so others can visit it via a link:
1. On your GitHub repository page, click the **Settings** tab.
2. Scroll down on the left sidebar and click **Pages**.
3. Under **Build and deployment** -> **Branch**, select **`main`** (and `/root` folder).
4. Click **Save**.
5. Wait a few minutes, and GitHub will display a live link (e.g., `https://YOUR_USERNAME.github.io/YOUR_REPOSITORY_NAME/`) where anyone can access the site!
