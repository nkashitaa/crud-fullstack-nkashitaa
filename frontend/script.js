const API_URL = "http://localhost:5000";
let editingId = null;

// Add or Update User
async function saveUser() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    if (editingId) {
        // UPDATE
        await fetch(`${API_URL}/update/${editingId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email })
        });
        editingId = null;
    } else {
        // ADD
        await fetch(`${API_URL}/add`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email })
        });
    }

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";

    loadUsers();
}

// Delete user
async function deleteUser(id) {
    await fetch(`${API_URL}/delete/${id}`, { method: "DELETE" });
    loadUsers();
}

// Edit user
function editUser(id, name, email) {
    editingId = id;
    document.getElementById("name").value = name;
    document.getElementById("email").value = email;
}

// Load users
async function loadUsers() {
    const response = await fetch(`${API_URL}/users`);
    const users = await response.json();

    const table = document.getElementById("userTable");
    table.innerHTML = `
        <tr><th>Name</th><th>Email</th><th>Actions</th></tr>
    `;

    users.forEach(user => {
        table.innerHTML += `
            <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>
                    <button onclick="editUser('${user._id}', '${user.name}', '${user.email}')">Edit</button>
                    <button onclick="deleteUser('${user._id}')">Delete</button>
                </td>
            </tr>
        `;
    });
}

loadUsers();
