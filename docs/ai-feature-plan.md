# AI Feature Plan

## Copilot Plan Workflow

### Initial Plan-Mode Prompt
> Ask Copilot Plan mode to inspect the existing Next.js application and propose an implementation plan for this task. Provide the task constraints and relevant project context.

**Prompt Used:**
```
I need to implement Task 7: AI Tools Basics. Our app is a Star Wars character explorer using Next.js App Router and TypeScript. 
Please inspect the codebase and propose a plan to integrate a "Explain this item with AI" feature using the Gemini API.
The requirements are:
1. Use the @google/genai SDK with the free tier model gemini-2.5-flash (configurable).
2. The Gemini API call MUST be made from the server (Server Action or Route Handler), never the browser.
3. The API key must be in .env.local and protected.
4. Input to the model must be a small allowlisted object of no more than 12 properties (don't send raw SWAPI responses).
5. The button should live in the character detail view and have loading/success/error states.
6. Localize the UI using our existing next-intl setup.
7. Include tests using mocks so we don't hit the real API in tests.
```

### Clarifications and Refinements
> Review its plan, answer or correct open questions, and refine the result before implementation.

**My Refinements to Copilot's Plan:**
- Copilot suggested using `dangerouslySetInnerHTML` for the AI response in case it returned markdown. **I rejected this** because the requirements explicitly forbid it for security reasons. We will treat the output as plain text and render it safely.
- Copilot suggested adding a `useEffect` to fetch the explanation as soon as the detail panel opens. **I rejected this** because the requirements state a request must start *only after an explicit user action* (button click) to save quota.
- I explicitly requested the Server Action approach over Route Handlers because it integrates more cleanly with our Client Component state.

---

## Copilot Agent Workflow

### Meaningful Implementation Step
> Use Agent mode for at least one meaningful implementation step

**Task Delegated to Agent:**
I delegated the creation of the **Gemini Server Service (`gemini.ts`)** and the **Prompt Builder (`promptBuilder.ts`)** to Copilot Agent. 

**Changes Made by Agent:**
- Created `src/services/gemini.ts` with the `import 'server-only'` guard.
- Mapped all potential SDK errors (403, 429, blocked) into a safe, internal `ExplanationErrorType` union.
- Created `src/services/promptBuilder.ts` with an allowlist mapping function that pulls exactly 11 properties from the `SWCharacter` type.
- Handled prompt injection by explicitly telling the model to treat the JSON payload as untrusted data.

### Manual Verification
> Review every generated change and run the relevant checks yourself.

To verify the agent's code, I ran:
1. `npm run lint` - Found one unused import which I manually removed.
2. `npm run test` - Verified the prompt builder correctly allowlisted fields and excluded URLs.
3. `npm run build` - Verified the `server-only` directive successfully prevented client compilation errors.
4. Manual testing in the browser - Clicked the button with and without a valid API key to observe the error state handling.
