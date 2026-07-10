# Prompt Template — Create an IQ Note

## When to use this

Paste this prompt whenever you want me to create an educational `.md` file explaining a concept.

---

## The Prompt

```
Please explain [CONCEPT_NAME] with an example from our codebase.

Requirements:
1. Use a comparison table format (like SourceCode vs Bytecode vs Binary Code)
2. Include a real code example from an existing file in this project
3. Show the concept visually (ASCII diagram or step-by-step flow)
4. End with concise key takeaways
5. Save the file as IQ_Notes/[ConceptName]_IQ.md
```

## Behaviour

When you send me a question using this prompt, I will:

1. **Find a relevant example** from your actual project files
2. **Create a markdown file** in `IQ_Notes/` with the naming pattern `{Concept}_IQ.md`
3. **Follow the same structure**: comparison table → diagram/flow → key takeaways
4. **Stay concise** — one flat file, no deep linking

## Example output file

| Aspect | Concept A | Concept B | Concept C |
|--------|-----------|-----------|-----------|
| ...    | ...       | ...       | ...       |

```
┌──── ASCII DIAGRAM ────┐
│ Step 1 → Step 2 → Step 3 │
└────────────────────────┘
```

**Takeaway**: One-liner summary of each concept.

---

## Supported concept types

| Type | Example |
|------|---------|
| Compare & contrast | Source Code vs Bytecode vs Binary Code |
| How-it-works | How does `await` work in JavaScript? |
| Tool explanation | What does `git rebase` do? |
| Architecture | Client-Server vs Peer-to-Peer |
