# Frontend Refactor Plan

## Goal

Refactor the frontend into a clean feature-based architecture while keeping all existing functionality, routes, and backend API contracts unchanged.

---

## Current Status

### Completed

- Created shared foundation folders.
- Created feature folders.
- Moved Axios client toward shared API layer.
- Started separating business logic from route pages.
- Refactor branch:

```text
refactor/frontend
```

---

## Architectural Problems

### Heavy Route Pages

Current `page.tsx` files contain:

- API calls
- State management
- Business logic
- UI rendering

This makes them difficult to maintain and test.

### Scattered API Access

API calls are spread across pages and components instead of centralized services.

### Duplicated Types

Course, User, Enrollment, Auth types are duplicated across files.

### Inconsistent Auth Logic

Authentication logic is split between:

- Zustand store
- localStorage
- cookies
- middleware
- dashboard pages

### Repeated UI Patterns

The following patterns are repeated across multiple pages:

- Loading states
- Empty states
- Pagination
- Search inputs
- Table containers
- Modals
- Form fields
- Password inputs
- Status badges
- Role badges

### Repeated Business Logic

The following logic should be centralized:

- Query keys
- Mutation invalidation
- Toast notifications
- Confirm dialogs
- Date formatting
- Currency formatting
- Search state
- Pagination state

---

## Target Architecture

```text
src/
├── app/
│
├── features/
│   ├── auth/
│   ├── dashboard/
│   ├── courses/
│   ├── users/
│   └── enrollments/
│
├── shared/
│   ├── api/
│   ├── ui/
│   ├── hooks/
│   ├── types/
│   ├── constants/
│   └── lib/
│
├── providers/
├── store/
└── middleware.ts
```

---

## Route Strategy

Keep all Next.js routes unchanged.

Route files become thin wrappers only.

Example:

```tsx
export default function Page() {
  return <CourseManagementPage />;
}
```

All business logic lives inside feature modules.

---

## Migration Plan

### Phase 1 — Shared Foundation ✅

Completed:

- shared/api
- shared/types
- shared/constants
- shared/lib
- feature folders
- API client extraction

---

### Phase 2 — Service Layer

Create:

```text
features/auth/services/
features/courses/services/
features/users/services/
features/enrollments/services/
features/dashboard/services/
```

Goals:

- Centralize API calls.
- Remove direct Axios usage from pages.
- Keep backend endpoints unchanged.

Deliverables:

- authService
- courseService
- userService
- enrollmentService
- dashboardService

---

### Phase 3 — Validation Schemas

Create:

```text
features/auth/schemas/
features/courses/schemas/
features/users/schemas/
```

Examples:

- loginSchema
- registerSchema
- profileSchema
- courseSchema

Goals:

- Centralize validation.
- Remove validation from components.

---

### Phase 4 — Feature Hooks

Create:

```text
features/*/hooks/
```

Examples:

- useLogin
- useRegister
- useCourses
- useCourseDetail
- useCourseMutations
- useUsers
- useProfile
- useUserMutations
- useEnrollments
- useMyEnrollments
- useEnrollmentMutations
- useDashboardStats

Goals:

- Move React Query logic out of pages.
- Centralize cache handling.

---

### Phase 5 — Shared UI

Create reusable UI components:

```text
shared/ui/
```

Components:

- LoadingState
- EmptyState
- Pagination
- SearchInput
- Modal
- ConfirmDialog
- FormField
- PasswordField
- Badge

Goals:

- Remove duplicated UI.
- Standardize appearance.

---

### Phase 6 — Feature Pages

Move page logic into:

```text
features/*/pages/
```

Examples:

```text
features/auth/pages/LoginPage.tsx
features/courses/pages/CourseManagementPage.tsx
features/users/pages/UserManagementPage.tsx
features/enrollments/pages/MyCoursesPage.tsx
```

Goals:

- Thin App Router pages.
- Clear feature ownership.

---

### Phase 7 — Component Extraction

Split large pages into reusable components.

Examples:

```text
CourseTable
CourseCard
CourseFormModal

UserTable
ProfileCard
ProfileForm

EnrollmentTable

AdminDashboard
StudentDashboard
```

Goals:

- Smaller files.
- Better reusability.

---

### Phase 8 — Auth Cleanup

Goals:

- Remove direct localStorage access from pages.
- Centralize auth handling.
- Use store/helpers consistently.
- Simplify middleware integration.

---

## Recommended Next Step

Proceed with Phase 2:

- Create service layer.
- Replace direct Axios calls with services.
- Keep UI unchanged.
- Run lint and build after migration.
