import axios from "axios";

const API_URL = "http://localhost:3001/users";

// READ - get all users
export const getUsers = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// CREATE - add new user
export const createUser = async (user) => {
  const response = await axios.post(API_URL, user);
  return response.data;
};

// UPDATE - update existing user
export const updateUser = async (id, user) => {
  const response = await axios.put(`${API_URL}/${id}`, user);
  return response.data;
};

// DELETE - delete user
export const deleteUser = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};
