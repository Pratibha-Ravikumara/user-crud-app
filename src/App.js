import { useEffect, useState } from "react";
import UserForm from "./components/UserForm";
import UserTable from "./components/UserTable";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "./services/UserService";

const emptyUser = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  address: ""
};


function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // 1️⃣ Fetch users from API
  const loadUsers = async () => {
  const data = await getUsers();
  setUsers(data);
};


  // 2️⃣ Load users when app starts
  useEffect(() => {
    loadUsers();
  }, []);

  // 3️⃣ Create or Update user
  const handleSubmit = async (formData) => {
    if (editingUser) {
      // UPDATE
      await updateUser(editingUser.id, formData);
    } else {
      // CREATE
      await createUser(formData);
    }

    setShowForm(false);
    setEditingUser(null);
    loadUsers();
  };

  // 4️⃣ Delete user
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure?");
    if (confirmDelete) {
      await deleteUser(id);
      loadUsers();
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Management</h2>

      {/* Add User Button */}
      <button
        onClick={() => {
          setEditingUser(null);
          setShowForm(true);
        }}
      >
        Add User
      </button>

      {/* Show Form */}
      {showForm && (
        <UserForm
          initialData={editingUser || emptyUser}
          onSubmit={handleSubmit}
          onCancel={() => setShowForm(false)}
        />
      )}

      {/* User Table */}
      <UserTable
        users={users}
        onEdit={(user) => {
          setEditingUser(user);
          setShowForm(true);
        }}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
