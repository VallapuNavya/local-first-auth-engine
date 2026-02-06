# Local-First Auth & Engine

A permission-based system manager built using React that demonstrates
authentication, authorization, protected routing, and local-first persistence
using Context API and localStorage.

## Features
- Role-based access (Viewer, Editor, Admin)
- Protected routes
- LocalStorage persistence
- Cross-tab logout synchronization
- Immutable state updates
- No backend required

## Tech Stack
- React
- React Router
- Context API
- localStorage

## Roles & Permissions
| Role | View | Edit | Delete |
|----   |-----|------|--------|
| Viewer | ✅ | ❌ | ❌ |
| Editor | ✅ | ✅ | ❌ |
| Admin | ✅ | ✅ | ✅ |
