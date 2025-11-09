# Contributing & Version Control Guidelines

This project uses Git. Below are recommended practices to maintain a clear history and branch strategy.

Branching strategy
- `master` (or `main`) — always contains production-ready code.
- `develop` — integration branch for the next release; all feature branches merge here first.
- `feature/*` — for individual features or tasks. Branch off of `develop`: `feature/calendar-ui`.
- `hotfix/*` — for urgent fixes to `master`.

Recommended workflow
1. Pull latest: `git checkout develop; git pull origin develop`
2. Create feature branch: `git checkout -b feature/my-feature`
3. Work, commit in small logical steps: `git add .; git commit -m "feat(component): add calendar component"`
4. Push: `git push -u origin feature/my-feature`
5. Open Pull Request into `develop` and request review.
6. After merge to `develop`, create a PR to `master` when releasing.

Commit message guidance
- Use conventional commits where possible: `feat:`, `fix:`, `chore:`, `docs:`, `test:`.

Initial repository state
- If this repository lacks commit history, create an initial commit locally and push.

Example commands to initialize locally
```
git init
git add .
git commit -m "chore: initial project import"
git branch -M develop
git remote add origin <your-remote-url>
git push -u origin develop
```

CI and tests
- Add CI that runs backend unit tests, frontend unit tests, and e2e tests on PRs.

This file is a minimal guide — adapt to your team's requirements.
