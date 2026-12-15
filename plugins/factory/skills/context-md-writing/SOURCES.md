# Sources and decisions

This file records why the factory plugin's `context-md-writing` says what it says. It is for maintainers and is not part of the skill's execution path. Change an entry's status instead of deleting it.

## Origin

Written on 2026-12-09 when agents-file-writer was split into a shared routine and one entry-point skill per file type (see the maintainer's request below).

## Source register

### Maintainer's request for doc entry points

Voice and chat conversation on 2026-12-09. The maintainer asked to "expand the wrapper ... or headers of the skills plugin, meaning adding more concrete and explicit entry points". Two parts:

- A rule "about the decision log and keeping sort of a linked map": "every level in the file system get linked from the levels above it and is linking levels below it, and stuff that is complementary and doesn't relate to levels below it just sits inside of it", with "the map maybe at the start, depending on what you think is better".
- Splitting agents-file-writer: "each one of them would have its own sort of entry point skill with its own sort of additional information. So we wouldn't have to load the entire ... skill and figure out what files to load", with "most of the shared logic between them" in "a shared skill".

Asked which files, he listed AGENTS.md, CONTEXT.md, GLOSSARY.md, README.md, TAXONOMY.md, CONTRIBUTING.md, TESTING.md and VERIFICATION.md, said the "decision log should maybe be part of a different setup directory or something skill that uses the other files skills", and chose "One DECISIONS.md per level". He then said: "for sure, the agents and the context ... For the other ones, I'm open to suggestions."

## Decisions

### CONTEXT.md gets its own entry-point skill

- **Status:** Adopted 2026-12-09.
- **Rule:** The whole skill.
- **Source:** Maintainer's request for doc entry points.
- **Evidence:** "for sure, the agents and the context ... needs their own skills".
- **Transfer:** Applies as written.
- **Eval:** None yet.
- **Revisit if:** CONTEXT.md runs turn out to be rare.

### What CONTEXT.md holds

- **Status:** Adopted 2026-12-09.
- **Rule:** What belongs: what the level is, responsibilities and boundaries, how the parts fit, outward connections, what makes changes risky. What goes elsewhere: the table.
- **Source:** No recorded source: written from general practice, not from sources read for this change. The list of what a project description needs is adapted from the "Build the project mental model" section of the old skill's PROJECT-SCOPE.md.
- **Evidence:** PROJECT-SCOPE.md asks for what the product does, its major components and data flow, context that changes risk, and qualities changes must not compromise.
- **Transfer:** The maintainer has not yet said what he means by CONTEXT.md beyond its name.
- **Eval:** None yet.
- **Revisit if:** the maintainer defines CONTEXT.md differently.

### No listings of directories and files

- **Status:** Adopted 2026-12-15.
- **Rule:** What belongs, last paragraph: leave out listings; write what searching cannot show.
- **Source:** Gloaguen and others, "Evaluating AGENTS.md" (see the `project-doc-writing` record).
- **Evidence:** Overviews of the codebase in a context file did not reduce the steps before an agent first touched a relevant file; four of twelve developer-written files had one that listed directories.
- **Transfer:** The study tested overviews inside the always-loaded file, not a `CONTEXT.md` read on demand, so this is the nearest evidence and not a direct test.
- **Eval:** None.
- **Revisit if:** a test shows a structural listing in `CONTEXT.md` helps agents on this kind of repository.
