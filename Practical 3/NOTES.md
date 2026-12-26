# Practical 3: Student Registration Form with HTML Validation

## Aim
To design and develop a student registration form using varied HTML5 input types (`text`, `email`, `tel`, `date`, `radio`, `select`, `number`, `checkbox`, `url`, `file`, `password`, `textarea`) and built-in HTML validation attributes (`required`, `minlength`, `maxlength`, `min`, `max`, `pattern`, `accept`).

## Viva Questions & Answers

### 1. What is client-side HTML5 form validation and how does it work?
**Answer:** Client-side HTML5 validation uses native attributes like `required`, `type="email"`, `min`, `max`, `minlength`, and `pattern` so the browser checks input values before the form is submitted. If a field fails validation, the browser blocks submission and displays an error message without requiring JavaScript.

### 2. Why must radio buttons in the same group share the same `name` attribute?
**Answer:** Sharing the same `name` attribute (e.g., `name="gender"`) groups the radio buttons together so the browser allows only **one** option to be selected at a time and sends a single key-value pair on submission.

### 3. What is the difference between `<button type="submit">` and `<button type="reset">`?
**Answer:** A `submit` button triggers form validation and sends the form data to the URL in the `action` attribute. A `reset` button clears all user entries and restores every input in the form to its initial default value.

### 4. How do the CSS `:valid` and `:invalid` pseudo-classes help users?
**Answer:** They automatically style form fields based on their current validation state (for example, showing a red border for invalid inputs and a green border for valid ones), giving instant visual feedback as the user types.

### 5. Is HTML validation alone enough for security in a real web application?
**Answer:** No. Client-side HTML validation improves user experience, but attackers can bypass it using browser DevTools or direct HTTP requests. Real applications must always validate and sanitize all data on the server as well.
