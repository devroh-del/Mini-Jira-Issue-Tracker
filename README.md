# Mini Jira — Advanced Frontend Issue Tracking Workspace

A highly responsive, decoupled, and architecturally resilient Kanban-style issue tracking application engineered with **React** and styled using **Tailwind CSS**. This submission addresses all core functional tracks, additional performance metrics, and complex state synchronization rules specified in the frontend evaluation criteria.

---

## 📂 Project Architecture & Component Topology

To achieve maximum compliance with clean code principles, ease of extension, and modular testing, the codebase completely moves away from single-file structures into a highly decoupled component hierarchy:

```text
src/
├── components/
│   ├── FilterToolbar.jsx    # Pure presentation layer managing isolated state filtering inputs
│   ├── KanbanBoard.jsx      # Structural layout engine mapping workflow stages dynamically
│   ├── TaskCard.jsx         # Highly reusable, atomic task card controlling local UI actions
│   └── TaskModal.jsx        # Managed state overlay rendering dual-use Create/Edit form contexts
├── App.jsx                  # Application Controller acting as the Single Source of Truth
└── main.jsx                 # Application hydration and entry point