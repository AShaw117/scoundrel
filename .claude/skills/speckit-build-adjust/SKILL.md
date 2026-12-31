---
name: "speckit-build-adjust"
description: "Dial in one build of an existing Spec Kit feature, treating the build as one self-contained function of the software (such as \"find a speaker\" or \"manage records\"): research what the build already owns, ask targeted clarifying questions (at least 2 disparate ones), then update the PRD, spec, plan, tasks, contracts, and quickstart in place so the change is defined once, with no duplicates and no stale text. Use this whenever the user wants to change, refine, adjust, extend, or iterate on a build or feature that is already specified (for example \"change Build 1 so the landing page shows...\", \"update the spec for this change to Build 2\", \"dial in what the user sees first\"), even if they don't say \"adjust\". Not for a brand-new feature (use speckit-specify) or for writing code (use speckit-implement)."
argument-hint: "Build N: the change you want, e.g. \"Build 1: what the user sees when they open the page\""
compatibility: "Requires a spec-kit project (.specify/ directory) with spec.md, plan.md, and tasks.md for the feature"
user-invocable: true
disable-model-invocation: false
---

## User Input

```text
$ARGUMENTS
```

## Stop if there is no input

Check the User Input above before doing anything else. If it is empty, only spaces, or only
placeholder text (such as the arguments variable left unexpanded, `...`, or
`Build [N]: [change]` left unfilled), **stop
here**. Do not run any script, read any document, ask any question, or edit any file. Reply
with only this one line, with nothing before or after it, then end your turn:

> No input given. Nothing was changed.

This check comes first because every later step depends on the input: without it there is no
build to map and no change to test, and guessing either one would edit the wrong documents.

## What this skill is for

A feature in this project is delivered as a series of builds. Each build is **one working
function of the software**, built end to end and testable on its own (for example "find a
speaker" or "browse by event and year"). It owns some user stories, acceptance criteria,
requirements, tasks, screen parts, and test steps; it relies on what earlier builds provide; and
later builds extend what it provides. Spec Kit's
`specify`, `plan`, and `tasks` commands *create* documents from templates, so running them again
would overwrite finished work and lose checked tasks. This skill is the in-place alternative:
it changes **one build's function** so that every document describes it the same way, and
leaves the other builds alone.

The goal of each run is a build whose behavior is defined once, clearly, everywhere it appears,
ready for `/speckit-implement` to build the new tasks.

## Step 0: Name the build and the change

From the input, identify the **build** (for example "Build 1") and the **change** in plain words.
If the build is missing or is an unfilled placeholder like "Build [N]", ask which build before
doing anything else; guessing the build is the one mistake that spoils everything after it.

Run `.specify/scripts/bash/check-prerequisites.sh --json --require-tasks --include-tasks` from
the repo root and use `FEATURE_DIR`. Also locate the PRD (usually `prd/PRD.md`) and
`.specify/memory/constitution.md` if they exist.

If the project has no builds (no "Builds" section in plan.md and no `# Build N` headings in
tasks.md), treat one user story and its phase as the build, and say so in the report.

If the project has builds but the named build is not one of them (no entry for it in plan.md's
Builds section and no heading for it in tasks.md), **stop here**. Do not edit any file. Reply
with only this, then end your turn:

> Build N is not in the SPEC yet. Add it first (a new user story in spec.md, an entry in the
> Builds section of plan.md, and a Build N section in tasks.md), then adjust it.

This skill changes a build that already exists. Putting a new build's work into an existing
build would mix two functions, which is what builds are meant to prevent.

## Step 1: Map the build

Read the PRD, spec.md, plan.md, tasks.md, data-model.md, contracts/, quickstart.md, research.md,
and the constitution. Then write a short **build map** for yourself (show a summary to the user):

- **Owns**: the build's user stories, acceptance criteria (IDs), functional requirements,
  clarifications, edge cases, its plan.md section, its tasks and checkpoint in tasks.md, the
  contract parts tagged for it (for example `[B1]`), and its quickstart sections.
- **Done so far**: which of its tasks are checked `[X]`, and which code sections those tasks
  created. Skim the code the tasks name so you know what already exists.
- **Relies on**: what earlier builds provide (functions, messages, data rules).
- **Relied on by**: later builds' tasks that extend this build's code or screens (for example a Build 2 task that adds a label to a Build 1 function).

The map is what keeps the change contained in this one function: anything outside "Owns" is
not yours to edit.

## Step 2: Test the change against the map

Before asking anything, find out:

1. **Already covered?** Quote any requirement, criterion, or task that already does part of
   this. Extend it rather than adding a duplicate.
2. **Contradictions.** Quote the exact text the change would make false: requirements,
   clarifications, assumptions, edge cases, exact messages, totals such as "15 acceptance
   criteria" or "5 + 6 + 4 = 15", traceability tables, and checked tasks that describe the old
   behavior.
3. **Leaks.** Does the change need edits to an earlier or later build? Note each one; these
   are reported, not made.
4. **Facts.** If the new criteria will quote numbers (counts, first and last items, sort
   order), compute them from the real data now so the criteria can pass or fail.

## Step 3: Ask clarifying questions

Use the AskUserQuestion tool (up to 4 questions per call; a second round is fine if answers
open new gaps). There is no fixed number. Ask as many as the change needs, and make every one
count: each question must be one whose answer changes what gets written.

Ask **at least 2 disparate questions**: questions about aspects of the change that are
fundamentally unlike each other, so the answer to one tells you nothing about the answer to the
other. Questions that are merely different are not enough. Two wordings for one message, or the
empty state and the no-match state of the same search, are close relatives and count as one.
Pick from separate aspects in this list:

- **Contradictions** found in Step 2 ("FR-002 says results are grouped; should the list view be
  an exception to FR-002, or replace it?")
- **What the user sees and does**: the first screen, defaults, and the order things appear in.
- **Edge states**: empty, no match, one result, very many results, bad input.
- **Data**: what is counted, sorted, or shown, and what counts as one item.
- **Boundary**: does any part belong in a later build instead?
- **Replacement**: what existing behavior or text this replaces, and what happens to it.

If the documents and the request leave only one real gap, use the second question to confirm
your riskiest assumption in a disparate aspect.

For each question, give 2 to 4 concrete options, put your recommendation first, and name the
document section the answer will change. Do not ask things the documents already answer.

## Step 4: Update the build in place

Edit in this order, so each document can point to the one before it. Change only what belongs
to this build, plus totals and summaries that would otherwise become false.

1. **PRD**: one Given, When, Then scenario per new acceptance criterion in the scenarios
   section, and one Change Log line (date, what changed, why).
2. **spec.md**:
   - Add a Clarifications entry for today's session with each question and answer
     (`- Q: ... → A: ...`).
   - Add or amend the functional requirement that covers the change. A criterion with no
     requirement behind it is a gap, so do not skip this.
   - Add acceptance criteria to the build's user story, numbered after the highest existing
     ID, each written as Given, When, Then with exact, checkable results.
   - Replace edge cases, assumptions, and statements the change makes false. Replace them; do
     not leave the old text next to the new.
   - Update totals (number of criteria, success criteria that count them).
3. **plan.md**: in the build's section, update "what you can do when it is done", the
   acceptance criteria list, and the requirements line. Update global totals and the
   traceability table rows for this build.
4. **data-model.md**: only if page state or data rules change.
5. **contracts/**: screen layout, exact messages, and behavior for this build, tagged with the
   build (for example `[B1]`). Remove messages the change retires.
6. **quickstart.md**: test steps for every new criterion in this build's section, with the
   expected results.
7. **tasks.md**:
   - Add tasks under the build's heading, before its checkpoint, with IDs continuing from the
     highest ID in the file (never renumber). Each task names the file, the function or
     section, and the criteria it serves.
   - Add a verification task, and add the new criteria to the build's checkpoint.
   - Never check or uncheck any box. If a checked task describes behavior that is now
     replaced, leave it as written and have the new task say "supersedes TNNN".
   - Update the summary table at the top for this build.

Do not write application code; that is `/speckit-implement`'s job.

## Step 5: Check the build is consistent

- Search all the documents for the old wording, old message text, and old totals you replaced,
  and fix any you missed.
- Confirm every new criterion appears in the PRD, spec, plan, quickstart, and checkpoint, and
  traces to a requirement.
- If `/speckit-analyze` is available, run it and fix anything it finds in this build.

## Step 6: Record the change in the changelog

Invoke the `speckit-changelog` skill with the Skill tool, so `app/CHANGELOG.md` shows this
change before it is in a pull request. Pass a pending entry as its argument, in this form:

```text
pending Build N: <change in a few words> | <FR numbers added or changed> | <changes>
```

- The FR numbers are the requirements this run added or amended (for example
  `FR-002, FR-002a`).
- The changes are 2 to 5 short items separated by `<br>`: what the user will be able to see or
  do, the new acceptance criteria IDs, and the new task IDs.

If the skill is not available, add the same pending row to `app/CHANGELOG.md` yourself, in the
table format that skill describes, and say so in the report. When the change later goes into a
pull request, `/speckit-changelog` replaces the pending row with the pull request's row.

## Step 7: Report

Use this structure:

```markdown
## Adjusted: Build N, <change in a few words>

**Build map**: owns <stories, ACs>; relies on <earlier builds>; relied on by <later builds>.

**Decisions** (from your answers): one line each.

**Files changed**: each file, with what changed in it.

**New acceptance criteria**: ID and one line each.

**New tasks**: ID and one line each, noting any "supersedes".

**Impacts on other builds (not changed)**: what another build will need, and why.

**Conflicts not resolved**: anything that still needs a decision.

**Assumptions**: every default you chose.

**Changelog**: the pending row added to `app/CHANGELOG.md` (or why it was not).

**Next step**: `/speckit-implement` for Build N's unchecked tasks.
```
