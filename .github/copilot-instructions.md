# Soc Ops - GitHub Copilot Instructions

## Mandatory Development Checklist

Before committing any code changes, ensure:

- [ ] `npm run lint` - Code passes linting
- [ ] `npm run build` - Build completes successfully
- [ ] `npm run test` - All tests pass

## Project Overview

Social bingo game for in-person mixers. React 19 + TypeScript + Vite + Tailwind CSS v4. Players find people matching questions to get 5 in a row.

**Stack**: React 19.2+, Vite 7+, Tailwind v4 (`@tailwindcss/vite`), Vitest, Node 22+

## Architecture

**Component Structure**: Functional components with hooks. Game logic in `useBingoGame` hook. Types from `src/types/index.ts`.

**State**: React hooks + localStorage persistence with version control. Pure functions in `src/utils/bingoLogic.ts` for testability.

**Game Logic**: 5x5 grid, Fisher-Yates shuffle, center free space (index 12), check rows/columns/diagonals for wins.

**Key Types**:

```typescript
interface BingoSquareData {
  id: number;
  text: string;
  isMarked: boolean;
  isFreeSpace: boolean;
}
interface BingoLine {
  type: "row" | "column" | "diagonal";
  index: number;
  squares: number[];
}
type GameState = "start" | "playing" | "bingo";
```

## Code Conventions

**TypeScript**: Explicit return types. `interface` for objects, `type` for unions. Always type props.

**React**: Export hook return types as interfaces. Destructure hook returns. Use `useCallback` for event handlers, `useMemo` for expensive computations. Named exports preferred.

**Testing**: Test pure functions in `*.test.ts` files. Use Vitest. Test edge cases and all win conditions.

**Styling**: **Tailwind CSS v4** (NOT v3) - check `.github/instructions/tailwind-4.instructions.md` first. Use utility classes in JSX. Mobile-first responsive design. WCAG AA contrast, keyboard navigation, ARIA labels.

**File Organization**:

```
src/
  components/   # UI components
  hooks/        # Custom hooks (useBingoGame)
  utils/        # Pure functions + tests
  data/         # questions.ts
  types/        # Type definitions
```

## Common Tasks

**Add Questions**: Edit `src/data/questions.ts` - keep social, inclusive, verifiable

**Add Feature**:

1. Define types in `src/types/index.ts`
2. Implement logic in `src/utils/` with tests
3. Update/create hook in `src/hooks/`
4. Build UI in `src/components/`

**Change Game Logic**: Update `src/utils/bingoLogic.ts` → update tests → ensure tests pass → update UI

**State Persistence**: Use `STORAGE_KEY` and `STORAGE_VERSION` constants, validate loaded data

## Don't Do

❌ Business logic in components ❌ Mutate state ❌ Skip tests ❌ Use Tailwind v3 syntax ❌ Inline event handlers for repeated elements ❌ Skip TypeScript types ❌ Ignore accessibility

## Quick Reference

- **"Add questions"** → `src/data/questions.ts`
- **"Change board size"** → `BOARD_SIZE` in `bingoLogic.ts` + adjust win logic
- **"Add animations"** → Tailwind transitions or Framer Motion
- **"Deploy"** → Push to `main` (auto-deploys to GitHub Pages)

**Design**: See `.github/instructions/frontend-design.instructions.md` - modern, polished, mobile-responsive, clear interactions
