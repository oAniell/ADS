const express = require('express');
const app = express();
const port = 3000;

let users = require('./data/user');

app.use(express.json());

app.listen(port, () => {
  console.log(`Server is running on port http://localhost:${port}`);
});

app.get('/', (req, res) => {
  console.log('Received a request to the root endpoint');
  res.json({ message: 'Welcome to the User API!' });
});


app.get('/listen_users', (req, res) => {
  console.log('Received a request to list all users');
  res.json(users);
});

app.get('/listen_users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user_loc = users.find(u => u.id === id);
  if (!user_loc) {
    res.status(404).json({ error:'User not found' });
  } else {
    res.json(user_loc);
  }
});

app.delete('/delete_users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user_delete = users.filter(u => u.id === id);
    if (!user_delete.length) {
    res.status(404).json({ error:'User not found' });
    } else {
    users = users.filter(u => u.id !== id);
    res.json({ message: `User ${id} deleted successfully` });
  }});

  app.post('/add_users', (req, res) => {
    const new_user ={
      id: users.length + 1,
      name: req.body.name,
      lastname: req.body.lastname
    }
    if (!new_user.name || !new_user.lastname) {
      return res.status(400).json({ error: 'Name and lastname are required' });
    }
    if (users.find(u => u.id === new_user.id)) {
      return res.status(400).json({ error: 'User with this ID already exists' });
    }
    else {
    users.push(new_user);
    res.status(201).json({ message: `User added successfully`, user: new_user });
  }
  });

  app.put('/update_users/:id', (req, res) => {
    const updated_user = {
      id: parseInt(req.params.id),
      name: req.body.name,
      lastname: req.body.lastname
    };
    const user_index = users.findIndex(u => u.id === updated_user.id);
    if (user_index === -1) {
      return res.status(404).json({ error: 'User not found' });
    }
    users[user_index] = updated_user;
    res.json({ message: `User ${updated_user.id} updated successfully`, user: updated_user });
  });