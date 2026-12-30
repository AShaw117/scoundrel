---
name: "speckit-changelog"
description: "Keep app/CHANGELOG.md up to date: one table row per pull request (date/time, PR number with link, PR name, FR numbers, list of changes), plus \"Pending\" rows for changes that are specified but not yet in a pull request. Use after a pull request is opened or merged, when the user asks to update or check the changelog, or when /speckit-build-adjust finishes a change (it calls this skill with a pending entry)."
argument-hint: "Optional: a PR number (\"#7\"), or \"pending Build N: <change> | <FR numbers> | <changes>\". No input asks what to do."
compatibility: "Requires a git repository with a GitHub remote and the gh CLI signed in"
user-invocable: true
disable-model-invocation: false
---

## User Input

```text
$ARGUMENTS
```

## What this skill is for

`app/CHANGELOG.md` is the plain-English history of the app for the team and the client: one
row per pull request, newest first, so anyone can see what changed, when, and which
requirements it touched. This skill adds and corrects rows from what GitHub and the spec say,
so the table never drifts from the real pull requests.

## The table

The file starts with a short heading and note, then exactly this table:

```markdown
| Date/time (UTC) | PR | Name of PR | FR# | Changes |
|---|---|---|---|---|
```

Each row:

- **Date/time (UTC)**: when the pull request was merged, as `YYYY-MM-DD HH:MM`. For an open
  pull request, the time it was opened, followed by ` (open)`. For a pending row, the time the
  row was written.
- **PR**: `[#N](<pull request URL>)`. For a pending row, the word `Pending`.
- **Name of PR**: the pull request title, exactly. For a pending row, `Build N: <change in a
  few words>`.
- **FR#**: the functional requirements the change adds or changes, such as `FR-001a, FR-002`,
  or a range such as `FR-001 to FR-004`. Take them from the pull request's "Requirements" line
  first, then from the spec's FR text and the tasks the pull request completed. Write `None`
  only when the pull request touches no requirement (for example a tooling change).
- **Changes**: 2 to 5 short items separated by `<br>`, in plain words a non-technical reader
  can follow: what the user can now see or do, the acceptance criteria added or changed, and
  the task IDs. No code names unless there is nothing simpler.

Rows are newest first. Never use `|` inside a cell (write "or" or "and" instead).

## Steps

1. **Find the file.** Open `app/CHANGELOG.md`. If it does not exist, **ask before creating
   it** (AskUserQuestion), whatever the input was:
   - **Create it and sync it to the current state (Recommended)**: create the file (below),
     then fill it with a row for every pull request (step 3, "all"), then carry on with what
     the input asked for (for example a pending row).
   - **Create it with an empty table only**: create the file, add only what the input asked
     for (or nothing for an empty input), and stop.
   - **Don't create it**: change nothing, say so in one line, and stop. If
     `/speckit-build-adjust` called this skill, it notes "changelog not created" in its report.

   A new file gets a heading, a one-paragraph note (date/time is merge time in UTC, FR numbers
   refer to `specs/<feature>/spec.md`, "Pending" means specified but not in a pull request
   yet, kept up to date by `/speckit-changelog`), and the empty table.

2. **Read what the input asks for.**
   - **Empty**: **ask what to do** (AskUserQuestion) before changing anything. Say in each
     option how many rows it would touch (count them first: pull requests on GitHub, rows in
     the table, and pull requests newer than the newest row). The options:
     - **Update with recent changes (Recommended)**: add rows for pull requests merged or
       opened after the newest pull-request row, refresh open ones, replace pending rows that
       now have a pull request, and redo the "landed on main" check for every row (step 3,
       "recent"). Older rows are left as they are.
     - **Rebuild from scratch**: rewrite every pull-request row from GitHub and the spec, in
       order (step 3, "all"). Hand edits to older rows are lost, so say this in the option.
       Pending rows are kept.
     - The question's own "Other" answer covers anything else (for example "only fix the
       dates" or "only check what landed on main"); do what the answer says, within this
       skill's table rules.
     If the file was just created and synced in step 1, skip this question: it is already
     current.
   - **A PR number**: sync only that pull request (step 3), adding or correcting its row.
   - **`pending ...`**: add or update a pending row (step 4). The parts after `pending` are
     separated by `|`: the name (`Build N: <change>`), the FR numbers, and the changes.

3. **Sync pull requests.** Run
   `gh pr list --state all --limit 200 --json number,title,state,createdAt,mergedAt,url,baseRefName,body`.
   Work on the pull requests the choice in step 2 covers: "recent" means those merged or opened
   after the newest pull-request row, plus open ones and any that match a pending row; "all"
   means every one (and, for a rebuild, write each row fresh rather than correcting it). For
   each merged or open pull request in that set (skip ones closed without merging):
   - If its row is missing, add it in date order. If its row exists, correct the date/time,
     link, and name to match GitHub; leave the FR numbers and changes alone unless they are
     clearly wrong.
   - **Check where it landed.** If a merged pull request's `baseRefName` is not the default
     branch (`gh repo view --json defaultBranchRef -q .defaultBranchRef.name`), its changes may
     not be on the default branch. Check with `git branch -r --contains <merge commit>` or by
     looking for its changes on the default branch. If they are missing, add a last item to its
     Changes cell, in bold: "Not on main: merged into <branch>; still needs a pull request into
     main", and tell the user. Remove that note once a later pull request brings the changes in.
     Run this check for every pull-request row, even under "recent", since a fix can land long
     after the row was written.
   - **Replace pending rows.** If a pending row describes the same change as a pull request
     (same build and the same task IDs or acceptance criteria), delete the pending row; the pull
     request's row replaces it.

4. **Add a pending row.** Put it at the top of the table with the current UTC time,
   `Pending`, the name, the FR numbers, and the changes. If a pending row with the same name
   already exists, update it instead of adding a second one.

5. **Check the file.** Every row has five cells; rows are newest first; every PR link opens the
   right pull request; no pull request appears twice.

6. **Report** in a few lines: what was chosen (or that the file was created), rows added, rows
   corrected, pending rows added or replaced, and any pull request whose changes did not reach
   the default branch.

Do not commit or push. The changelog goes into the same pull request as the change it
describes, or into its own pull request if the user asks.
