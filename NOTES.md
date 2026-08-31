# NOTES

## What Was Left Out of the MVP

The goal of the first version was to keep the system small and focused on the main problem: knowing which equipment is available, who currently has borrowed equipment, and allowing employees to borrow and return items quickly.

The following features were intentionally left for future versions.

### 1. Database & Persistence

Currently, all data is stored in memory and resets when the application reloads.

A future version would use a database to persist:

* Users
* Equipment
* Active loans
* Loan history

### 2. Real Authentication & Permissions

In the MVP, the current user and role are selected manually for demonstration purposes.

In a production version, I would integrate the system with the company's authentication system or SSO. The logged-in employee would be identified automatically, and manager permissions would be assigned based on the authenticated user.

### 3. Equipment Reservations

The MVP only allows employees to borrow equipment that is currently available.

A future version could allow employees to reserve equipment for a specific date and prevent conflicting reservations.

### 4. Return Dates & Reminders

Currently, the system only records when an item was borrowed.

A future version could include an expected return date and automatically remind employees when equipment is due or overdue.

### 5. Loan History

The current `Loan` model already represents each borrowing action as a separate event.

A future manager view could use this data to show:

* Who borrowed an item
* When it was borrowed
* When it was returned
* Previous borrowers
* Current holder

### 6. Inventory Management

The MVP uses a predefined equipment list.

A future manager interface could allow managers to:

* Add equipment
* Edit equipment
* Remove or deactivate equipment
* Manage categories
* Mark equipment as damaged or under maintenance

### 7. QR / NFC Support

Each physical item could eventually have a QR code or NFC tag.

Scanning the item could open it directly in the system, allowing an employee to borrow or return it without manually searching for the equipment.

---

## Decisions and Trade-offs

I intentionally did not add a manager approval process for borrowing. For an office with only a few dozen shared items, immediate borrowing provides a simpler experience and solves the main problem with fewer steps.

I also avoided introducing reservations, due dates, or additional states such as `PENDING`, `APPROVED`, and `OVERDUE`. This keeps the state machine small and appropriate for the MVP.

I separated `Item` and `Loan` even though a smaller implementation could store the current borrower directly on the item. Having a separate `Loan` entity means each borrowing action is represented independently and makes adding loan history later straightforward.

Item availability is derived from whether an active loan exists instead of storing the same information in multiple places. This keeps a single source of truth and avoids inconsistent states.

---

## AI Tools

I used Claude Code and AI tools to assist with planning, implementation, and reviewing the solution.

Some of the main prompts used were:

### Prompt 1 — Planning & Implementation

> Plan and implement a small MVP for an office equipment lending system using Next.js, TypeScript, and Tailwind. The interface should be Hebrew RTL, include Employee and Manager modes, use in-memory data only, and support immediate borrowing and returning. Keep the solution simple and avoid features outside the MVP requirements.

### Prompt 2 — Data Model & Permissions

> Review the data model and state machine. Make sure an item can have at most one active loan, employees can only return equipment they borrowed, and managers can return any borrowed item. All user-facing errors should be displayed in Hebrew.

### Prompt 3 — Pre-Submission Review

> Review the implementation as if you were evaluating the candidate assignment. Test borrowing and returning flows, switching users, Employee/Manager permissions, RTL behavior, responsiveness, and error states. Fix issues without expanding the scope of the MVP.
