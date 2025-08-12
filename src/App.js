/*
import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
*/

/*
import React, { useEffect, useState } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/tasks')
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error('Error fetching tasks:', err));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Task List</h1>
      {tasks.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              {task.title} - <b>{task.status}</b>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
*/

/*
import React, { useEffect, useState } from 'react';
import { Container, Typography, List, ListItem, ListItemText, Paper } from '@mui/material';

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/tasks')
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error('Error fetching tasks:', err));
  }, []);

  return (
    <Container maxWidth="sm" style={{ marginTop: '2rem' }}>
      <Paper elevation={3} style={{ padding: '1rem' }}>
        <Typography variant="h4" gutterBottom>
          Task List
        </Typography>
        {tasks.length === 0 ? (
          <Typography>No tasks found</Typography>
        ) : (
          <List>
            {tasks.map((task) => (
              <ListItem key={task.id} divider>
                <ListItemText primary={task.title} secondary={`Status: ${task.status}`} />
              </ListItem>
            ))}
          </List>
        )}
      </Paper>
    </Container>
  );
}

export default App;
*/


/*import React, { useEffect, useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Box,
  TextField,
  Button,
  Stack,
  IconButton,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newTitle, setNewTitle] = useState('');
  const [newStatus, setNewStatus] = useState('pending');

  const [editTaskId, setEditTaskId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editStatus, setEditStatus] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/tasks')
      .then((res) => res.json())
      .then((data) => {
        setTasks(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching tasks:', err);
        setLoading(false);
      });
  }, []);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'success';
      case 'pending':
        return 'warning';
      case 'overdue':
        return 'error';
      default:
        return 'default';
    }
  };

  const addTask = () => {
    if (!newTitle.trim()) return alert('Please enter a task title');

    fetch('http://localhost:5000/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: newTitle.trim(),
        status: newStatus,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        setTasks((prev) => [...prev, data]);
        setNewTitle('');
        setNewStatus('pending');
      })
      .catch((err) => console.error('Error adding task:', err));
  };

  const deleteTask = (id) => {
    fetch(`http://localhost:5000/tasks/${id}`, {
      method: 'DELETE',
    })
      .then(() => {
        setTasks((prev) => prev.filter((task) => task.id !== id));
      })
      .catch((err) => console.error('Error deleting task:', err));
  };

  const startEdit = (task) => {
    setEditTaskId(task.id);
    setEditTitle(task.title);
    setEditStatus(task.status);
  };

  const cancelEdit = () => {
    setEditTaskId(null);
    setEditTitle('');
    setEditStatus('');
  };

  const saveEdit = () => {
    if (!editTitle.trim()) return alert('Task title cannot be empty');

    fetch(`http://localhost:5000/tasks/${editTaskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: editTitle.trim(),
        status: editStatus,
      }),
    })
      .then((res) => res.json())
      .then((updatedTask) => {
        setTasks((prev) =>
          prev.map((task) => (task.id === editTaskId ? updatedTask : task))
        );
        cancelEdit();
      })
      .catch((err) => console.error('Error updating task:', err));
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div">
            Easy Task Manager
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
        <Stack direction="row" spacing={2} mb={3}>
          <TextField
            label="Task Title"
            variant="outlined"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            fullWidth
          />
          <TextField
            label="Status"
            variant="outlined"
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value)}
            select
            SelectProps={{ native: true }}
            style={{ width: 130 }}
          >
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="overdue">Overdue</option>
          </TextField>
          <Button variant="contained" onClick={addTask}>
            Add
          </Button>
        </Stack>

        {loading ? (
          <Box display="flex" justifyContent="center" mt={4}>
            <CircularProgress />
          </Box>
        ) : tasks.length === 0 ? (
          <Typography variant="h6" align="center" color="textSecondary">
            No tasks found
          </Typography>
        ) : (
          tasks.map((task) => (
            <Card key={task.id} variant="outlined" sx={{ marginBottom: 2 }}>
              <CardContent
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                {editTaskId === task.id ? (
                  <>
                    <TextField
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      size="small"
                      sx={{ flexGrow: 1, mr: 2 }}
                    />
                    <TextField
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value)}
                      select
                      SelectProps={{ native: true }}
                      size="small"
                      sx={{ width: 120, mr: 2 }}
                    >
                      <option value="pending">Pending</option>
                      <option value="completed">Completed</option>
                      <option value="overdue">Overdue</option>
                    </TextField>
                    <IconButton color="success" onClick={saveEdit} size="small" aria-label="save">
                      <SaveIcon />
                    </IconButton>
                    <IconButton color="inherit" onClick={cancelEdit} size="small" aria-label="cancel">
                      <CancelIcon />
                    </IconButton>
                  </>
                ) : (
                  <>
                    <Typography variant="body1">{task.title}</Typography>
                    <div>
                      <Chip label={task.status} color={getStatusColor(task.status)} sx={{ mr: 1 }} />
                      <IconButton
                        aria-label="edit"
                        color="primary"
                        onClick={() => startEdit(task)}
                        size="small"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        aria-label="delete"
                        color="error"
                        onClick={() => deleteTask(task.id)}
                        size="small"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </Container>
    </>
  );
}

export default App;
*/

import React, { useEffect, useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Box,
  TextField,
  Button,
  Stack,
  IconButton,
  Snackbar,
  Alert,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';

import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newTitle, setNewTitle] = useState('');
  const [newStatus, setNewStatus] = useState('pending');

  const [editTaskId, setEditTaskId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editStatus, setEditStatus] = useState('');

  // Snackbar state
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMsg, setSnackbarMsg] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('info'); // 'error', 'success', 'warning', 'info'

  useEffect(() => {
    fetch('http://localhost:5000/tasks')
      .then((res) => res.json())
      .then((data) => {
        setTasks(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching tasks:', err);
        setLoading(false);
      });
  }, []);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'success';
      case 'pending':
        return 'warning';
      case 'overdue':
        return 'error';
      default:
        return 'default';
    }
  };

  const showSnackbar = (message, severity = 'info') => {
    setSnackbarMsg(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const addTask = () => {
    const trimmedTitle = newTitle.trim();

    if (!trimmedTitle) {
      showSnackbar('Task title cannot be empty.', 'error');
      return;
    }

    // Check for duplicate title (case-insensitive)
    const duplicate = tasks.some(
      (task) => task.title.toLowerCase() === trimmedTitle.toLowerCase()
    );

    if (duplicate) {
      showSnackbar('Task with this title already exists.', 'warning');
      return;
    }

    fetch('http://localhost:5000/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: trimmedTitle,
        status: newStatus,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        setTasks((prev) => [...prev, data]);
        setNewTitle('');
        setNewStatus('pending');
        showSnackbar('Task added successfully!', 'success');
      })
      .catch((err) => {
        console.error('Error adding task:', err);
        showSnackbar('Failed to add task.', 'error');
      });
  };

  // ... rest of your functions (deleteTask, startEdit, cancelEdit, saveEdit) remain the same

  const deleteTask = (id) => {
    fetch(`http://localhost:5000/tasks/${id}`, {
      method: 'DELETE',
    })
      .then(() => {
        setTasks((prev) => prev.filter((task) => task.id !== id));
        showSnackbar('Task deleted successfully!', 'success');
      })
      .catch((err) => {
        console.error('Error deleting task:', err);
        showSnackbar('Failed to delete task.', 'error');
      });
  };

  const startEdit = (task) => {
    setEditTaskId(task.id);
    setEditTitle(task.title);
    setEditStatus(task.status);
  };

  const cancelEdit = () => {
    setEditTaskId(null);
    setEditTitle('');
    setEditStatus('');
  };

  const saveEdit = () => {
    const trimmedTitle = editTitle.trim();
    if (!trimmedTitle) {
      showSnackbar('Task title cannot be empty.', 'error');
      return;
    }

    // Check duplicate for update, exclude current task itself
    const duplicate = tasks.some(
      (task) =>
        task.id !== editTaskId && task.title.toLowerCase() === trimmedTitle.toLowerCase()
    );

    if (duplicate) {
      showSnackbar('Another task with this title already exists.', 'warning');
      return;
    }

    fetch(`http://localhost:5000/tasks/${editTaskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: trimmedTitle,
        status: editStatus,
      }),
    })
      .then((res) => res.json())
      .then((updatedTask) => {
        setTasks((prev) =>
          prev.map((task) => (task.id === editTaskId ? updatedTask : task))
        );
        cancelEdit();
        showSnackbar('Task updated successfully!', 'success');
      })
      .catch((err) => {
        console.error('Error updating task:', err);
        showSnackbar('Failed to update task.', 'error');
      });
  };

  // Prepare data for Chart.js
  const statusCounts = tasks.reduce(
    (acc, task) => {
      acc[task.status] = (acc[task.status] || 0) + 1;
      return acc;
    },
    { pending: 0, completed: 0, overdue: 0 }
  );

  const chartData = {
    labels: Object.keys(statusCounts),
    datasets: [
      {
        label: 'Number of Tasks',
        data: Object.values(statusCounts),
        backgroundColor: ['#fbc02d', '#4caf50', '#f44336'], // pending, completed, overdue
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Task Status Overview' },
    },
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div">
            Easy Task Manager
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
        <Stack direction="row" spacing={2} mb={3}>
          <TextField
            label="Task Title"
            variant="outlined"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            fullWidth
          />
          <TextField
            label="Status"
            variant="outlined"
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value)}
            select
            SelectProps={{ native: true }}
            style={{ width: 130 }}
          >
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="overdue">Overdue</option>
          </TextField>
          <Button variant="contained" onClick={addTask}>
            Add
          </Button>
        </Stack>

        {loading ? (
          <Box display="flex" justifyContent="center" mt={4}>
            <CircularProgress />
          </Box>
        ) : tasks.length === 0 ? (
          <Typography variant="h6" align="center" color="textSecondary">
            No tasks found
          </Typography>
        ) : (
          <>
            {tasks.map((task) => (
              <Card key={task.id} variant="outlined" sx={{ marginBottom: 2 }}>
                <CardContent
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  {editTaskId === task.id ? (
                    <>
                      <TextField
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        size="small"
                        sx={{ flexGrow: 1, mr: 2 }}
                      />
                      <TextField
                        value={editStatus}
                        onChange={(e) => setEditStatus(e.target.value)}
                        select
                        SelectProps={{ native: true }}
                        size="small"
                        sx={{ width: 120, mr: 2 }}
                      >
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                        <option value="overdue">Overdue</option>
                      </TextField>
                      <IconButton color="success" onClick={saveEdit} size="small" aria-label="save">
                        <SaveIcon />
                      </IconButton>
                      <IconButton color="inherit" onClick={cancelEdit} size="small" aria-label="cancel">
                        <CancelIcon />
                      </IconButton>
                    </>
                  ) : (
                    <>
                      <Typography variant="body1">{task.title}</Typography>
                      <div>
                        <Chip label={task.status} color={getStatusColor(task.status)} sx={{ mr: 1 }} />
                        <IconButton
                          aria-label="edit"
                          color="primary"
                          onClick={() => startEdit(task)}
                          size="small"
                        >
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          aria-label="delete"
                          color="error"
                          onClick={() => deleteTask(task.id)}
                          size="small"
                        >
                          <DeleteIcon />
                        </IconButton>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            ))}

            <Box mt={4}>
              <Bar options={chartOptions} data={chartData} />
            </Box>
          </>
        )}

        <Snackbar
          open={snackbarOpen}
          autoHideDuration={4000}
          onClose={handleSnackbarClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert onClose={handleSnackbarClose} severity={snackbarSeverity} sx={{ width: '100%' }}>
            {snackbarMsg}
          </Alert>
        </Snackbar>
      </Container>
    </>
  );
}

export default App;
