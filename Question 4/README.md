# Assignment 4: Calculator (Array & DOM) and JS Data Types

---

## Question 1: Make a Calculator using Array and Document Object Model (DOM)

### Question Statement
Make a Calculator using JavaScript Array and Document Object Model (DOM) manipulation.

### Aim
To create a working calculator (`index.html`) where calculator buttons are stored in a JavaScript array and dynamically rendered into the DOM using a `for` loop.

### Concepts & DOM Methods Used
| Concept / Method | Purpose |
| :--- | :--- |
| `Array` (`buttons`) | Stores all calculator button labels (`0–9`, `.`, `=`, `+`, `-`, `*`, `/`, `%`) |
| `document.getElementById()` | Selects the `#buttons` container and `#display` input element |
| `document.createElement("button")` | Dynamically creates `<button>` elements inside the `for` loop |
| `container.appendChild(btn)` | Appends each generated button to the `#buttons` container |
| `onclick` event handler | Triggers `calculate()` for `=` and `addValue()` for digits/operators |

### Git Workflow
```bash
git add "Question 4" README.md
git commit -m "Question 4: Added calculator using Array & DOM and String/Array/Object comparison"
git push
```

### Result
The calculator dynamically renders all buttons from the `buttons` array into the DOM, supports basic arithmetic operations (`+`, `-`, `*`, `/`, `%`), handles `C` (clear) and `Del` (backspace), and displays `"Error"` for invalid expressions.

---

## Question 2: Differentiate between String, Array, and Object with example.

### 1. String
A string is a collection of characters used to store text. It is written inside single or double quotes.

**Example:**
```javascript
let name = "Neev Rambhia";
console.log(name);
```

**Output:**
```text
Neev Rambhia
```

---

### 2. Array
An array is used to store multiple values in a single variable. Array elements are stored using index numbers starting from `0`.

**Example:**
```javascript
let subjects = ["HTML", "CSS", "JavaScript"];
console.log(subjects);
console.log(subjects[0]);
console.log(subjects[1]);
```

**Output:**
```text
["HTML", "CSS", "JavaScript"]
HTML
CSS
```

---

### 3. Object
An object is used to store data in key-value pairs. Each value is accessed using its key.

**Example:**
```javascript
let student = {
    name: "Neev",
    age: 18,
    course: "B.Tech AI/ML"
};

console.log(student.name);
console.log(student.age);
console.log(student.course);
```

**Output:**
```text
Neev
18
B.Tech AI/ML
```

---

### Comparison Table

| Feature | String | Array | Object |
| :--- | :--- | :--- | :--- |
| **Meaning** | Stores text | Stores multiple values | Stores data in key-value pairs |
| **Syntax** | `"Hello"` | `[ ]` | `{ }` |
| **Access** | Using index | Using index | Using key |
| **Example** | `"Hello"` | `[10, 20, 30]` | `{ name: "Neev" }` |
| **Data** | Characters | Multiple elements | Properties and values |
