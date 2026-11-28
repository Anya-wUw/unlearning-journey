# My Journey in Unlearning

A small GitHub Pages site: papers, blog, and a "Talk to Anna" dialogue game.
All text lives in `content.js`. You do not need to change `index.html`.

## 1. Put the site online (GitHub Pages)
1. Unzip this folder on your computer.
2. On GitHub, create a new **public** repository.
   - Name it `Anya-wUw.github.io` to get the address `https://anya-wuw.github.io/`.
   - Any other name, e.g. `unlearning-journey`, gives `https://anya-wuw.github.io/unlearning-journey/`.
3. In the new repository: **Add file → Upload files**. Drag in `index.html`, `content.js`, `README.md` and the whole `assets` folder. Click **Commit changes**.
4. **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch `main`, folder `/ (root)`. Click **Save**.
5. Wait 1-2 minutes and open the address. The Actions tab shows when it is ready.

To change something later: edit `content.js` on GitHub (pencil icon), commit, and wait a minute.

## 2. Feedback emails (Web3Forms, free)
1. Go to https://web3forms.com, type your Gmail, and click to create an access key.
2. The key arrives in your Gmail.
3. Paste it into `content.js`: `web3formsKey: "your-key-here"`.
4. Commit. Now every message from the game's feedback form arrives in your Gmail.
   Check the spam folder the first time.

## 3. Visit counter (GoatCounter, free for non-commercial sites)
1. Sign up at https://www.goatcounter.com and pick a site code, e.g. `anna-unlearning`.
2. Paste only the code into `content.js`: `goatcounter: "anna-unlearning"`.
3. Commit. Your stats are at `https://anna-unlearning.goatcounter.com`. GoatCounter stores them for you.

What is counted:
- Page views: `/menu`, `/papers`, `/blog`, `/talk`, and each post, like `/post-adapop`.
- Events:
  - `game-start-en`, `game-start-ru`, `game-start-zh`: someone started the game.
  - `game-paper-…`: which paper they asked Anna about.
  - `game-finished`, `game-finished-early`: they reached the end.
  - `feedback-sent`: they sent feedback.
  - `paper-<paper>-<button>`: clicks on Paper, PDF, Dataset, Code and other links.

## Languages
The game has English, Russian and Chinese. Each language has its own block in `SCRIPTS`, `UI` and `FIGTEXT`.

## Add a character expression
Put a `.webp` file into `assets/stickers/` and use its name as `face` in the script.
