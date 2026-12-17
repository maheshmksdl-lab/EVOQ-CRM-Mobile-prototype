# EVOQ CRM mobile – design prototype
A design-validation artifact (React + TypeScript + Vite, local mock data). **Not** the production mobile app.
```
npm install
npm run dev      # http://localhost:5373
npm run build    # tsc --noEmit + vite build
```
Workspace: left = screen list by ID, centre = device frame (iPhone 15 / SE / Pro Max, Pixel 8, small Android, responsive), right = light/dark and forced loading/error/empty states. `?bare` hides the chrome; `?s=<ID>` starts at a screen (e.g. `?bare&s=DL-02`).
Code: `src/screens` (by module), `src/components/ui.tsx` (design-system primitives), `src/navigation/store.tsx` (nav stack, overlays, data), `src/mock-data/data.ts`, `src/styles/tokens.css`.
Try: Leads → open a lead → Convert to deal; Deals → open → Advance stage; Tasks → New task.
