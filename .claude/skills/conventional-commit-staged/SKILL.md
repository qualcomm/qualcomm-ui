---
name: conventional-commit-staged
description: Split the currently staged changes into clean conventional commits without touching unstaged work. Use when the user wants to turn what is in the git index into well-organized conventional commits.
disable-model-invocation: true
---

# Conventional Commit Staged

Commit the currently staged changes as clean, single-concern conventional commits on top of `HEAD`. Existing history is never rewritten. Unstaged and untracked changes in the working tree are left exactly as they are.

## Commit Message Format

Format: `<type>(<scope>): <description>`

### Scope Rules

- `<scope>` is never the package within the workspace.
- It is often the exported module within the package.
   - This is not just the module's file name. If the folder name is a better fit, use that instead. Check the package.json exports field, that is usually your best bet.
- If changes apply to an entire package, omit the scope.
- Never include a reference to the package name in the scope or description

### Types

| Type | Use |
|------|-----|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `style` | Formatting, no code change |
| `refactor` | Code change that neither fixes nor adds |
| `perf` | Performance improvement |
| `test` | Adding or fixing tests |
| `chore` | Build, tooling, deps |
| `ci` | CI configuration |
| `revert` | Revert previous commit |

### Rules

- Lowercase type and description
- No period at end
- Imperative mood ("add" not "added")
- Scope optional, lowercase
- Max 72 chars for subject line
- Breaking changes: append `!` before colon (e.g. `feat(api)!: change response format`)
- Describe the intent or user-facing effect, not the code change. Prefer "allow keyboard interaction on clear button" over "ignore keyboard events from child elements". Fall back to describing the mechanism only when the change is purely internal with no observable behavior change (e.g. a refactor).
- Reserve the body for changes that are not described in the message. Never use prose or paragraphs that repeat the commit message.

## Procedure

### Phase 1: Analyze

1. Verify preconditions:
   ```
   git rev-parse --verify HEAD                       # must have at least one commit
   git diff --cached --quiet && echo "NOTHING STAGED"
   git status                                        # no merge, rebase, cherry-pick, or revert in progress
   ```
   If nothing is staged, `HEAD` does not exist, or an operation is in progress, stop and inform the user. Unstaged and untracked changes are fine. They stay where they are.

2. Save the current state for verification and recovery:
   ```
   git rev-parse HEAD                                                     # ORIGINAL_HEAD
   git write-tree                                                         # STAGED_TREE (snapshot of the index)
   git diff --binary --no-color --no-ext-diff | git hash-object --stdin   # UNSTAGED_HASH
   git ls-files --others --exclude-standard | git hash-object --stdin     # UNTRACKED_HASH
   ```
   Record all four printed hashes. Shell variables may not survive between commands, so substitute the literal values in every later step.

3. Identify the commit author:
   ```
   git config user.name
   git config user.email
   ```

4. Gather the staged change summary:
   ```
   git diff --cached --name-status   # A/M/D/R per path
   git diff --cached --stat
   git status --short                # MM and AM entries have both staged and unstaged edits
   ```

5. Read the full staged diff (`git diff --cached`) to understand all changes. For large diffs, read in sections by path. Unstaged changes are out of scope. Only note which files have them.

### Phase 2: Group

Organize all staged changes into logical conventional commits. Each commit should represent a single concern.

**Grouping principles:**
- One logical change per commit (a feature, a fix, a refactor)
- Related files that serve the same purpose go together
- Keep framework-specific implementations with their core changes when tightly coupled
- Separate docs, tests, and tooling changes from feature code
- Generated/derived files (e.g. CSS token files) go with the change that necessitated them
- Keep both sides of a rename (`R` status) in the same commit
- Order commits so each one builds on the ones before it
- Every staged path lands in exactly one commit, unless it is split by hunk
- Never add, drop, or alter anything outside the staged changes

**Splitting a file by hunk:** prefer file-level grouping. Split one file's staged hunks across commits only when they clearly serve separate concerns, and flag every split file in the plan.

**For each proposed commit, determine:**
- Commit message (type, scope, description)
- Paths to include
- Which hunks to include, for split files

### Phase 3: Approve

Present the proposed commit plan to the user using `AskUserQuestion`. Show a numbered table with:
- Commit message
- File count
- Split files, if any

Below the table, list files that have unstaged changes, noting that those changes will stay unstaged.

Ask: "Does this commit plan look correct? Select 'Execute' to proceed or 'Revise' to make changes."

**Do NOT proceed without explicit user approval.** Execution unstages everything and creates new commits.

### Phase 4: Execute

1. Unstage everything. This resets the index to `HEAD` and leaves the working tree untouched:
   ```
   git reset -q
   ```
   Newly added files show as untracked until their commit, but they stay on disk and their staged content is preserved in `STAGED_TREE`.

2. For each planned commit, stage its paths from the snapshot, check the result, and commit:
   ```
   git restore --source=<STAGED_TREE> --staged -- <path1> <path2> ...
   git diff --cached --name-status   # only the planned paths may appear
   git commit -m "$(cat <<'EOF'
   <type>(<scope>): <description>

   Signed-off-by: <user.name> <user.email>
   EOF
   )"
   ```
   `git restore --staged --source` writes to the index only. Staged deletions are restored as deletions. For renames, pass both the old and the new path.

   **Never use `git add`, `git commit -a`, or `git commit <path>`.** They read from the working tree and would pull unstaged edits into the commit.

3. For a split file, stage only this commit's hunks instead of restoring the whole file:
   ```
   git diff HEAD <STAGED_TREE> -- <file> > /tmp/<file-slug>.patch
   # edit the patch so it keeps only this commit's hunks
   git apply --cached --recount /tmp/<file-slug>.patch
   ```
   The last commit that touches the file uses `git restore --source=<STAGED_TREE> --staged -- <file>` so the file ends up exactly as it was staged.

4. If a commit fails (for example a hook rejects it), stop and report the error. Do not retry with `--no-verify` unless the user asks.

### Phase 5: Verify

1. Confirm the committed tree matches the original staging and nothing is left staged:
   ```
   git rev-parse HEAD^{tree}                          # must equal STAGED_TREE
   git diff --cached --quiet && echo "INDEX CLEAN"
   ```

2. Confirm unstaged and untracked work is intact:
   ```
   git diff --binary --no-color --no-ext-diff | git hash-object --stdin   # must equal UNSTAGED_HASH
   git ls-files --others --exclude-standard | git hash-object --stdin     # must equal UNTRACKED_HASH
   ```

3. If any check fails, immediately alert the user. Run `git diff <STAGED_TREE> HEAD --stat` to find discrepancies. A hook that reformatted files during commit also causes a mismatch. See Recovery below.

4. If every check passes, show the new commits:
   ```
   git log --format="%h %ae %s" <ORIGINAL_HEAD>..HEAD
   ```

## Authorship Rules

All commits are authored by the configured git user. Do not pass `--author`.

Every commit ends with `Signed-off-by: <user.name> <user.email>`. Add `Co-authored-by: Name <email>` trailers only when the user names co-authors. They go before the sign-off:

```
Co-authored-by: Other Person <other@example.com>
Signed-off-by: Primary Author <primary@example.com>
```

## Recovery

If anything goes wrong, restore the original `HEAD` and the original staging without touching the working tree:
```
git reset --soft <ORIGINAL_HEAD>
git read-tree <STAGED_TREE>
```
Never use `git reset --hard`, `git checkout -- <path>`, or `git restore` without `--staged` here. They overwrite the working tree and would destroy unstaged changes. Keep `ORIGINAL_HEAD` and `STAGED_TREE` available until verification passes.
