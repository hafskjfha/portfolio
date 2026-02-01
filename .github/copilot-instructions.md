# Portfoloio Website
---
description: Instructions for generating code for a personal portfolio website.

## Working Effectively
- **Environment Requirements**:
  - Node.js v20+ (validated with v20.19.4)
  - npm v9+
  - Nextjs 16+

- **Bootstrap and Dependencies**:
  - `npm install`
    - Takes ~30 seconds when successful

- **Build Process**:
  - `npm run build` -- **FAILS in network-restricted environments due to Google Fonts**
    - Error: "Failed to fetch `Geist` from Google Fonts" from fonts.googleapis.com
    - Build cannot complete without network access to external font CDNs
    - Takes ~15 seconds to fail when network restricted
    - **DO NOT** attempt builds in environments without Google Fonts access

- **Development Server**:
  - `npm run dev` -- starts Next.js with Turbopack on http://localhost:3000
  - Takes ~2 seconds to start
  - Works with minimal environment variables

## Code Implementation Rules (Mandatory)
- Framework & Styling: Use React + Next.js(v15). For styling, use Tailwind CSS as the primary framework. Inline styles should only be used as a last resort when Tailwind is insufficient.
- Dark Mode: Implement dark mode using Tailwind's dark: variant. Ensure visual consistency with other components and pages.
- Architecture: Strictly adhere to the Separation of Concerns (SoC) principle.
- UI/UX Consistency: Actively utilize shadcn/ui and lucide-react to ensure a professional and consistent design language across the codebase.
- Code Quality: After writing code, perform linting checks and run type checks using tsc --noEmit.
- Type Safety: Avoid using unknown or any types whenever possible; prioritize explicit and accurate type definitions.
- Naming Convention: Component files must be written in PascalCase.
- Documentation: Provide JSDoc comments for all major functions and components.