# Practical 4: Calculator using Array & DOM + String, Array & Object Comparison

## Aim
To build a working calculator where buttons are stored in a JavaScript array and dynamically rendered into the DOM, and to differentiate between JavaScript String, Array, and Object data types with examples.

## Comparison: String vs. Array vs. Object

| Feature | String | Array | Object |
| :--- | :--- | :--- | :--- |
| **Meaning** | Stores text (sequence of characters) | Stores an ordered list of multiple values | Stores data as key-value pairs |
| **Syntax** | `"Hello"` or `'Hello'` | `[10, 20, 30]` | `{ name: "Neev", age: 18 }` |
| **Access** | By numeric index (`str[0]`) | By numeric index (`arr[0]`) | By property key (`obj.name` or `obj["name"]`) |
| **Mutability** | Immutable | Mutable | Mutable |

## Viva Questions & Answers

### 1. Why did we generate the calculator buttons from an Array using DOM manipulation instead of writing 17 `<button>` tags in HTML?
**Answer:** Storing the labels in an array and looping over them with `document.createElement("button")` and `appendChild()` eliminates repetitive HTML, keeps the markup clean, and makes it trivial to add, reorder, or change buttons in one place.

### 2. What is the difference between a String, an Array, and an Object in JavaScript?
**Answer:** A **String** is an immutable sequence of characters used for text (`"Neev"`). An **Array** is an ordered, zero-indexed collection of elements (`["HTML", "CSS", "JS"]`). An **Object** is a collection of unordered key-value pairs representing properties of an entity (`{ name: "Neev", course: "AI/ML" }`).

### 3. What is the difference between `textContent` and `innerHTML`?
**Answer:** `textContent` sets or reads plain text only, without parsing HTML tags, which makes it faster and safe from XSS injection. `innerHTML` parses the string as HTML markup and creates DOM nodes from any tags inside it.

### 4. Why do we wrap expression evaluation inside a `try...catch` block in `calculate()`?
**Answer:** If the user enters an incomplete or malformed expression (such as `5++` or `9/`), evaluating it throws a syntax error. Catching that error prevents the script from crashing and lets us display `"Error"` cleanly on the calculator screen.
