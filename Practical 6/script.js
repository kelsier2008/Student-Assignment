// Select HTML elements from the DOM
const heading = document.getElementById("mainHeading");
const nameInput = document.querySelector("#studentName");
const addButton = document.querySelector("#addButton");
const studentList = document.querySelector("#studentList");
const message = document.querySelector("#message");
const changeHeadingButton = document.querySelector("#changeHeadingButton");
const toggleButton = document.querySelector("#toggleButton");

// Add a new student when the button is clicked
addButton.addEventListener("click", function () {
  const studentName = nameInput.value.trim();

  if (studentName === "") {
    message.textContent = "Please enter a student name.";
    return;
  }

  // Create a new list item
  const listItem = document.createElement("li");
  listItem.textContent = studentName + " ";

  // Create a delete button
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.classList.add("deleteButton");

  // Add the delete event to the new button
  deleteButton.addEventListener("click", function () {
    listItem.remove();
  });

  // Add the button to the list item
  listItem.appendChild(deleteButton);

  // Add the list item to the student list
  studentList.appendChild(listItem);

  message.textContent = "Student added successfully.";
  nameInput.value = "";
  nameInput.focus();
});

// Delete the students already present in the HTML
const oldDeleteButtons = document.querySelectorAll(".deleteButton");

oldDeleteButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    button.parentElement.remove();
  });
});

// Change heading text using textContent
changeHeadingButton.addEventListener("click", function () {
  heading.textContent = "Our Class Students";
});

// Add or remove a CSS class using classList.toggle()
toggleButton.addEventListener("click", function () {
  studentList.classList.toggle("highlight");
});

// Press Enter to add a student
nameInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addButton.click();
  }
});
