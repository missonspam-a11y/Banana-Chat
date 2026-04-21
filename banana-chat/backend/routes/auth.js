const express = require('express');
const router = express.Router();

let usersDB = [];

router.post('/signup', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: "Username and password required" });
  
  if (usersDB.some(u => u.username === username.toLowerCase())) {
    return res.status(400).json({ error: "Duplicate name found! Choose another username." });
  }

  const newUser = {
    username: username.toLowerCase(),
    userId: username.toLowerCase() + '-' + Date.now().toString(36),
    name: username.charAt(0).toUpperCase() + username.slice(1),
    password
  };
  usersDB.push(newUser);
  res.json({ success: true, user: newUser });
});

router.post('/login', (req, res) => {
  const { username } = req.body;
  const user = usersDB.find(u => u.username === username.toLowerCase());
  if (user) {
    res.json({ success: true, user });
  } else {
    res.status(401).json({ error: "Username not found" });
  }
});

module.exports = router;