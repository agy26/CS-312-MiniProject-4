import { users } from "../data/users.js";

export const signup = (req, res) => {
  const { userId, name, password } = req.body;
  if (users.find(u => u.userId === userId)) {
    return res.status(400).json({ message: "User already exists" });
  }
  users.push({ userId, name, password });
  res.json({ message: "Signup successful" });
};

export const signin = (req, res) => {
  const { userId, password } = req.body;
  const user = users.find(u => u.userId === userId && u.password === password);
  if (!user) return res.status(401).json({ message: "Invalid credentials" });
  res.json({ message: "Signin successful", user });
};
