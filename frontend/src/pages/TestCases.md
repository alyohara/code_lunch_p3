# Test Cases

## 1. Register a new user
- Input: Valid email and password
- Expected: Receives JWT token, redirected to tasks page

## 2. Register with existing email
- Input: Same email as before
- Expected: Error message "User already exists"

## 3. Login with correct credentials
- Input: Valid email and password
- Expected: Receives JWT token, redirected to tasks page

## 4. Login with wrong credentials
- Input: Wrong password
- Expected: Error message "Invalid credentials"

## 5. Add a new task
- Input: Task title
- Expected: Task appears in the list

## 6. Edit a task
- Input: Change task title
- Expected: Task title updates

## 7. Mark task as done
- Input: Click checkbox
- Expected: Task is marked as completed

## 8. Delete a task
- Input: Click delete
- Expected: Task is removed from the list

## 9. Logout
- Input: Click logout
- Expected: Redirected to login page
