# Start here — set up once, use all semester

About 30 minutes. Do it **before** the Week 1 lab. A printable copy is in [Student-Setup.pdf](Student-Setup.pdf).

## The big picture: three places

| Place | What it is | Your job there |
|---|---|---|
| **Learning hub** `wad-mern-learning-hub` | The course material | Read and run. **Never edit.** Get updates with Pull. |
| **Lab workspace** `wad-labs-<rollno>` | Your own private repository | Copy examples here, experiment, practise, keep your lab record |
| **Team repository** | Your team's capstone | Build your project |

## Step 1 — Install four free tools and make a GitHub account

| Tool | Why | Get it |
|---|---|---|
| **Google Chrome** | Run pages and use DevTools (F12) | [google.com/chrome](https://www.google.com/chrome/) |
| **VS Code** | Write code | [code.visualstudio.com](https://code.visualstudio.com/) |
| **Live Server** (VS Code extension) | Open pages with one click | In VS Code: Extensions (Ctrl+Shift+X) → search **Live Server** (by Ritwick Dey) → Install |
| **Git** | Get course updates and save your work on GitHub | [git-scm.com/downloads](https://git-scm.com/downloads) |
| **GitHub account** | Store your work online | Sign up free at [github.com](https://github.com) with your college email |

After installing Git, set your name once. Open the VS Code terminal (Ctrl+\`) and type, with your own details:

```
git config --global user.name "Your Name"
git config --global user.email "your.college.email@example.com"
```

## Step 2 — Get the learning hub

1. Make a folder for the course, for example `Documents/WAD`.
2. In VS Code: **Ctrl+Shift+P** → type **Git: Clone** → paste:

   ```
   https://github.com/bhapra/wad-mern-learning-hub.git
   ```

3. Choose your `WAD` folder, then click **Open**.

**Every week, get the new material:** Source Control (Ctrl+Shift+G) → `...` menu → **Pull**.

## Step 3 — Create your lab workspace

This is **your** repository. All your individual work goes here.

1. On [github.com](https://github.com), click **+** (top right) → **New repository**.
2. Repository name: `wad-labs-<your roll number>`, for example `wad-labs-24071A0501`.
3. Choose **Private**. Tick **Add a README file**. Click **Create repository**.
4. In VS Code: **Ctrl+Shift+P** → **Git: Clone** → paste your new repository's address (green **Code** button on GitHub) → choose the same `WAD` folder.

Your `WAD` folder now has two folders side by side:

```
WAD/
├── wad-mern-learning-hub/     ← course material: read and run, never edit
└── wad-labs-24071A0501/       ← your work
```

### Each week in your lab workspace

1. Make a folder for the week, for example `week-01`.
2. **Copy** the week's `examples` folder from the learning hub into it. (In VS Code's Explorer: right-click the folder → Copy, then right-click your `week-01` folder → Paste.)
3. Experiment on your copy. Do the practice tasks in `week-01/practice/`.
4. Commit and push at the end of every lab (see the [Git guide](Git-Guide.md)).

```
wad-labs-24071A0501/
└── week-01/
    ├── examples/      ← your copy: change anything here
    └── practice/      ← Practice A, Practice B
```

**Submitting:** your lab workspace is your evidence of work. Faculty will tell you how to submit your lab record. If faculty needs to see your private repository: GitHub → your repository → **Settings → Collaborators → Add people** → the faculty's GitHub username. Do this only when asked.

## Step 4 — Your team repository (capstone)

Faculty tells your team its project and **who the team lead is**. Only the team lead creates the repository from the template:

| Project | Template |
|---|---|
| CampusKart (e-commerce) | [bhapra/wad-capstone-campuskart](https://github.com/bhapra/wad-capstone-campuskart) |
| CampusBuzz (social network) | [bhapra/wad-capstone-campusbuzz](https://github.com/bhapra/wad-capstone-campusbuzz) |
| CampusVibe (blog) | [bhapra/wad-capstone-campusvibe](https://github.com/bhapra/wad-capstone-campusvibe) |

The lead uses the exact repository name faculty gives, keeps it **Private**, and adds the two team members and faculty as collaborators. The others clone it into the `WAD` folder.

## Step 5 — Check that everything works

1. In VS Code, open the **learning hub** folder (File → Open Folder → `wad-mern-learning-hub`).
2. Open `week-01/examples/01-html-structure.html`, right-click inside the code → **Open with Live Server**.
3. Chrome shows "CampusBite". Press **F12**: DevTools opens.

Done! Now open the [Week 1 README](../week-01/README.md).

## Also in this folder

- [Git guide](Git-Guide.md): pull, commit and push in VS Code
- [CampusBite facts](campusbite-facts.md): the menu, prices and rules used in every example
- [Official syllabus](../Syllabus.pdf)

## Common setup problems

| Problem | Fix |
|---|---|
| No "Open with Live Server" option | Install the extension. Open the **folder** (File → Open Folder), not a single file. |
| `git` is not recognised | Restart VS Code after installing Git. On Windows, restart the computer. |
| Pull fails: "your local changes would be overwritten" | You changed a file in the learning hub. Source Control → right-click the file → **Discard Changes** → Pull again. (Copy it to your lab workspace first if you want to keep your change.) |
| Git will not work on a lab computer | On the learning hub's GitHub page use **Code → Download ZIP** and unzip it. Work in a local folder, and upload your files to your lab repository on github.com (**Add file → Upload files**). |
