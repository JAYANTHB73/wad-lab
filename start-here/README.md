# Start here

Read these four documents **in order** before your first lab. Allow about one and a half hours, including setup.

| # | Document | What it gives you |
|---|---|---|
| 1 | [WAD Syllabus](1-WAD-Syllabus.pdf) | The official course plan: outcomes, the 14 lab experiments, evaluation |
| 2 | [Start Here Guide](2-WAD-Start-Here-Guide.pdf) | How the course works, the tools to install, how labs run, your team project, the Day 1 checklist |
| 3 | [Capstone Kickoff](3-WAD-Capstone-Kickoff.pdf) | Your team project: CampusKart, CampusBuzz or CampusVibe, and who builds what |
| 4 | [GitHub Lab Guide](4-WAD-GitHub-Lab-Guide.pdf) | Step-by-step pictures for your GitHub account and your three repositories |

Also here: [CampusBite facts](campusbite-facts.md), the menu, prices and rules used in every class example.

---
my name is jayanth

## The essentials on one page

### Install (Start Here Guide, pages 8–10)

| When | Install |
|---|---|
| Before Week 1 | VS Code (+ Live Server, Prettier, ESLint, MongoDB for VS Code), Google Chrome, Git, a GitHub account |
| Before Week 4 | Node.js (LTS) and Postman |
| Before Week 6 | MongoDB Server and MongoDB Compass |

### Your three repositories (GitHub Lab Guide, Steps 4–6)

All three live side by side in one folder on your laptop: `Documents/WAD`.

| Repository | Name | Made by | You |
|---|---|---|---|
| **Learning hub** (this one) | `wad-mern-learning-hub` | Faculty | Read, run and **pull** only. Never change files here. |
| **Lab repository** | `wad-labs-<rollno>`, e.g. `wad-labs-25071A05K2` | You, from the template [bhapra/wad-labs](https://github.com/bhapra/wad-labs). Private; add **bhapra**. | Copy examples here, practise, keep your lab record. Commit and push. |
| **Team repository** | `wad-<teamid>-<project>`, e.g. `wad-a01-campuskart` | Your team lead, from your project template. Private; team + **bhapra**. | Build your feature. Pull first, then commit and push. |

Team ID and project are on your **team card**. The team ID is written without its dash: team A-01 → `a01`.

| Project | Template |
|---|---|
| CampusKart · e-commerce | [bhapra/wad-capstone-campuskart](https://github.com/bhapra/wad-capstone-campuskart) |
| CampusBuzz · blog / CMS | [bhapra/wad-capstone-campusbuzz](https://github.com/bhapra/wad-capstone-campusbuzz) |
| CampusVibe · social network | [bhapra/wad-capstone-campusvibe](https://github.com/bhapra/wad-capstone-campusvibe) |

### The golden rule

**Never change files in the learning hub.** Copy the week's examples into your lab repository first, then change your copy. Then `git pull` always works and your work is never lost.

### Every week

1. **Get the week:** in `wad-mern-learning-hub`, run `git pull`. Read `week-NN/README.md` or `week-NN/Student-Guide.pdf`.
2. **Practise:** in `wad-labs-<rollno>/week-NN/`, copy the examples, do the practice tasks, fill in `README.md` (your lab record).
3. **Your feature:** in your team repository, `git pull` first, then follow `weekly-tasks/week-NN/README.md`.
4. **Save:** in every repository you changed: `git add .` → `git commit -m "what you did"` → `git push`.

### Stuck?

Each week's README ends with a "Stuck?" table. Git errors and fixes: GitHub Lab Guide, page 14.
