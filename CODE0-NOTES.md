# Code0 Development Activity Report

## Activity 1 – Backend Controller Security Review

**File reviewed:** `server/controllers/applicationController.js`

**Prompt given to Code0:**

Review applicationController.js. What inputs could cause errors or security problems? Explain simply. Do not change any files.

**Finding:**

Code0 identified missing authentication and ownership checks. Anyone who can reach the API may be able to read, create, update, or delete application records.

**Independent verification:**

Tested the API without authentication and confirmed that application records could be accessed and created.

**Outcome:**

Identified an access-control limitation. Authentication and user-specific ownership checks remain future improvements.

---

## Activity 2 – Frontend Code Review

**File reviewed:** `client/src/App.jsx`

**Prompt given to Code0:**

Review my React frontend App.jsx for bugs, input validation issues, API error handling, and potential problems in CRUD operations. Do not modify any files. Only provide findings and suggested improvements.

**Findings:**

1. Clearing a deadline during editing may not clear the existing database value.
2. API response handling may fail for invalid or empty JSON responses.
3. Delete and submit operations may overlap.
4. Unexpected API data may cause editing errors.
5. Input validation could be improved with length and date checks.
6. The frontend assumes API responses are always arrays.

**Independent verification:**

Reviewed the reported code locations and compared the findings with the frontend and backend implementation.

**Outcome:**

Identified possible improvements to frontend reliability, validation, and error handling. No files were modified during this review.

---

## Summary

Code0 was used as a code-review assistant during development. Its findings were reviewed against the project implementation, and the application was independently tested for relevant behaviour.

The reviews did not automatically modify project files.


---

## Activity 3 – Backend Validation and Error Handling Review

**Files reviewed:**
- `server/models/Application.js`
- `server/controllers/applicationController.js`
- `server/middleware/errorHandler.js`

**Prompt given to Code0:**

Review the backend files for missing input validation, invalid MongoDB IDs, incorrect error handling, unexpected input values and potential API crashes. Explain issues simply and suggest improvements. Do not modify any files.

**Findings reported:**

1. Invalid MongoDB IDs are not checked before database operations.
2. Request bodies are not fully validated.
3. Company and role fields lack maximum length restrictions.
4. Query parameters are not sufficiently validated.
5. Deadline values need stronger date validation.
6. Error responses may expose internal implementation details.
7. Unexpected errors and database failures need clearer handling.
8. Extra fields and unexpected payload types should be rejected.

**Independent verification:**

Review the reported locations in the model, controller and error middleware. Verify the relevant behaviour with controlled API requests before treating each finding as confirmed.

**Outcome:**

Identified potential backend reliability, validation and error-handling improvements. No application files were modified during the review.

---