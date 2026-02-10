let users = [];

const form = document.getElementById("userForm");
const tableBody = document.getElementById("tableBody");
const editIndexInput = document.getElementById("editIndex");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const editIndex = editIndexInput.value;

  if (editIndex === "") {
    // CREATE
    users.push({ name, email });
  } else {
    // UPDATE
    users[editIndex] = { name, email };
    editIndexInput.value = "";
  }

  form.reset();
  displayUsers();
});

// READ
function displayUsers() {
  tableBody.innerHTML = "";

  users.forEach((user, index) => {
    tableBody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="editUser(${index})">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteUser(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

// EDIT
function editUser(index) {
  document.getElementById("name").value = users[index].name;
  document.getElementById("email").value = users[index].email;
  editIndexInput.value = index;
}

// DELETE
function deleteUser(index) {
  if (confirm("Are you sure you want to delete?")) {
    users.splice(index, 1);
    displayUsers();
  }
}
