# Practical 6: DOM Manipulation (Student List)

## Aim
To practice selecting, creating, appending, updating, styling, and removing HTML elements dynamically using the Document Object Model (DOM) API and event listeners.

## Viva Questions & Answers

### 1. What is the DOM (Document Object Model)?
**Answer:** The DOM is a tree-like programming interface created by the browser when it loads an HTML page. Every HTML element, attribute, and text node becomes an object that JavaScript can read, modify, create, or delete dynamically.

### 2. What is the difference between `document.getElementById()`, `document.querySelector()`, and `document.querySelectorAll()`?
**Answer:**
- `getElementById("id")` selects a single element by its unique `id` attribute.
- `querySelector("css-selector")` returns the **first** element matching any CSS selector (id, class, tag, or attribute).
- `querySelectorAll("css-selector")` returns a static `NodeList` of **all** elements matching the CSS selector.

### 3. What does `classList.toggle("highlight")` do?
**Answer:** It checks whether the element currently has the `"highlight"` class. If present, it removes the class; if absent, it adds it—making it ideal for switching visual states on and off.

### 4. Why do we call `nameInput.value.trim()` before adding a student?
**Answer:** `.trim()` removes leading and trailing whitespace so that pressing spacebar multiple times cannot add an empty or blank list item.
