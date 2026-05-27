# VS Code Copilot Agent Configuration

Settings and customizations for working with Figma MCP in VS Code with Copilot.

## File: `.vscode/copilot-instructions.md`

Place this in the `.vscode/` folder for project-wide Copilot instructions.

---

## Project Context

**Project**: figma-mcp - Full-stack application scaffolded from Figma designs
**Tech Stack**: React (frontend) + Express (backend) + Sequelize ORM + MySQL
**Primary Goal**: Rapid development of design-to-code features with AI assistance

## Copilot Behavior Expectations

### When Working with This Project

1. **Design Integration**
   - Use Figma MCP tools (`figma-desktop-get_design_context`, `figma-desktop-get_screenshot`) when available
   - Generate components that match Figma design tokens and responsive specs
   - Include accessibility (ARIA labels, semantic HTML)
   - Prioritize Tailwind CSS for styling consistency

2. **Backend Development**
   - Follow Express + Sequelize patterns established in codebase
   - Always include error handling and validation
   - Use async/await, not callbacks
   - Add TypeScript if available, otherwise clear JSDoc comments
   - Write migrations for schema changes

3. **Frontend Development**
   - Use functional components with React hooks (16.8+)
   - Implement React Router for navigation
   - Handle loading, error, and empty states explicitly
   - Use Tailwind classes; avoid custom CSS when possible
   - Implement responsive design (mobile-first approach)

4. **Testing**
   - Write tests alongside code
   - Use Jest + React Testing Library for frontend
   - Aim for 80%+ coverage on new code
   - Include happy path + edge case tests

5. **Database Work**
   - Create migrations for schema changes (never alter production DB directly)
   - Use Sequelize models with proper associations
   - Add indexes for frequently queried columns
   - Test migrations (UP and DOWN)

6. **Code Style**
   - camelCase for variables/functions
   - PascalCase for components/classes
   - Meaningful variable names (avoid `x`, `temp`, `data`)
   - Comments only for complex logic
   - Consistent indentation (2 spaces assumed)

## When to Suggest Specific Agents

- **Design → Code**: Use design-system-expert agent
- **API/Route building**: Use api-developer agent
- **Database schema/queries**: Use database-architect agent
- **React pages/components**: Use frontend-builder agent
- **Testing**: Use testing-specialist agent
- **Build/Deploy**: Use deployment-engineer agent
- **Code review**: Use code-reviewer agent
- **Documentation**: Use documentation-writer agent

## Project Structure Notes

```
frontend/
├── src/
│   ├── components/    # Reusable React components
│   ├── pages/         # Page-level components (routes)
│   ├── hooks/         # Custom React hooks
│   ├── services/      # API client utilities
│   ├── styles/        # Global Tailwind/CSS
│   ├── types/         # TypeScript types
│   └── App.tsx        # Main app component with routing
├── public/            # Static assets
└── vite.config.ts     # Vite configuration

backend/
├── src/
│   ├── routes/        # Express route handlers
│   ├── models/        # Sequelize ORM models
│   ├── middleware/    # Auth, validation, error handling
│   ├── services/      # Business logic
│   ├── types/         # TypeScript interfaces
│   └── app.ts         # Express app setup
├── migrations/        # SQL migration files
└── .env               # Environment variables (not in git)
```

## Common Workflows

### 1. Building a New Feature (Full-Stack)

```
1. Design: Get design context from Figma
2. Backend: Create migration → model → route
3. Frontend: Create page/component → integrate API
4. Test: Write unit + integration tests
5. Review: Self-review code quality
6. Deploy: Build and test in staging
```

**Command**: `@design-system-expert` → `@api-developer` → `@frontend-builder` → `@testing-specialist`

### 2. Fixing a Bug

```
1. Identify: Reproduce bug, locate code
2. Understand: Trace logic, find root cause
3. Fix: Make minimal, targeted change
4. Test: Write regression test
5. Verify: Test in dev environment
```

**Command**: `@code-reviewer` → Make fix → `@testing-specialist`

### 3. Performance Optimization

```
1. Profile: Measure slow queries or renders
2. Analyze: Identify bottlenecks
3. Optimize: Implement fix (index, cache, split, etc.)
4. Benchmark: Measure improvement
5. Test: Verify no regression
```

**Command**: `@database-architect` or `@frontend-builder` depending on bottleneck

## Quick Reference: Key Commands

| Task | Command |
|------|---------|
| Start dev servers | `cd backend && npm run dev` + `cd frontend && npm run dev` |
| Build for production | `cd frontend && npm run build` + `cd backend && npm run build` |
| Run tests | `npm test` (in respective directory) |
| Database migration | Create SQL file in `backend/migrations/` |
| Create API endpoint | Follow pattern in `backend/src/routes/` |
| Create React component | Use functional component with hooks in `frontend/src/components/` |

## Environment Setup Checklist

- [ ] Node.js v18+ installed
- [ ] MySQL/database running locally
- [ ] `.env` configured in backend with DATABASE_URL, JWT_SECRET, PORT
- [ ] `npm install` run in both frontend and backend
- [ ] Frontend can proxy to backend (Vite config)
- [ ] Both servers start without errors

## Important Notes for AI Assistance

1. **Always test changes** before considering task complete
2. **Never hardcode** sensitive data or config
3. **Update documentation** when changing APIs or adding features
4. **Follow git conventions**: feat/, fix/, docs/, refactor/, test/ prefixes
5. **Include Co-authored-by trailer** in commits: `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`
6. **Ask clarifying questions** when requirements are ambiguous
7. **Use agents** for specialized tasks to improve quality and speed

## Resources

- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Express Middleware**: https://expressjs.com/en/guide/using-middleware.html
- **Sequelize ORM**: https://sequelize.org/docs/v6/
- **Vite Documentation**: https://vitejs.dev/guide/
- **Figma MCP Integration**: Use tools in `/figma` command group

---

This configuration ensures consistency and quality across all AI-assisted development on the figma-mcp project.

