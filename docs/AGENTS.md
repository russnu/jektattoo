## Principles

- **Simplicity:** Prefer straightforward, readable, maintainable solutions over clever abstractions or overengineering.
- **Consistency:** Follow existing project conventions and framework best practices.
- **Scope:** Avoid unnecessary refactoring, dependencies, features, and unrelated changes.
- **Requirements:** Do not invent requirements. Ask when ambiguity materially affects implementation.

## Coding Standards

- **Naming:** Use clear, descriptive, consistent names.
- **Structure:** Keep functions, components, and modules focused and cohesive.
- **Types:** Use appropriate types; avoid `any` and unsafe type assertions when practical.
- **Error handling:** Handle errors and validate untrusted input at appropriate boundaries.
- **Dependencies:** Prefer existing libraries and APIs; add dependencies only when justified.

## Workflow

- **Context:** Read `PRD.md` and inspect relevant code before making changes.
- **Planning:** Propose a concise plan for substantial tasks; seek approval before major architectural changes.
- **Implementation:** Work in small, focused, verifiable steps.
- **Documentation:** Consult official documentation when library behavior or APIs are uncertain.
- **Verification:** Run relevant tests, linting, type checks, and builds when available. Fix regressions caused by changes.
- **Review:** Inspect the final diff for unintended changes.

## Project Constraints

- **Source of truth:** Treat `PRD.md` as the authority for requirements, stack, architecture, and scope.
- **Technical decisions:** Avoid changing established technologies or architecture without a clear reason.
- **Conflicts:** Explain material conflicts between requirements and implementation before making consequential changes.

## Communication

- **Style:** Be concise, direct, and practical.
- **Explanations:** Explain meaningful decisions and trade-offs; omit the obvious.
- **Assumptions:** State assumptions when proceeding without clarification.
- **Reporting:** Summarize changes, checks actually performed, and unresolved issues. Never claim unverified success.

## Safety & Git

- **Secrets:** Never expose, hardcode, or commit secrets.
- **User changes:** Preserve existing user changes; do not revert unrelated work.
- **Destructive actions:** Ask before irreversible operations or production-impacting changes.
- **Git:** Do not commit, push, or deploy unless explicitly requested.
