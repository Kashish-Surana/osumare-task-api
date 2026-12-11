
const { randomUUID } = require("crypto");

// Store tasks in an array
let tasks = [];

// 1. GET all tasks

const getAllTasks = (req, res) => {
    let result = [...tasks];
  
    // Filter by completed status
    const { completed, sort } = req.query;
  
    if (completed !== undefined) {
      if (completed !== "true" && completed !== "false") {
        return res.status(400).json({
          success: false,
          message: "Completed must be true or false"
        });
      }
  
      result = result.filter(
        task => task.completed === (completed === "true")
      );
    }
  
    // Sort by creation date
    if (sort !== undefined) {
      if (sort !== "asc" && sort !== "desc") {
        return res.status(400).json({
          success: false,
          message: "Sort must be asc or desc"
        });
      }
  
      result.sort((a, b) => {
        return sort === "asc"
          ? new Date(a.createdAt) - new Date(b.createdAt)
          : new Date(b.createdAt) - new Date(a.createdAt);
      });
    }
  
    // Pagination
    const page = req.query.page === undefined
      ? 1 : Number(req.query.page);
  
    const limit = req.query.limit === undefined
      ? 5 : Number(req.query.limit);
  
    if (
      !Number.isInteger(page) ||
      !Number.isInteger(limit) ||
      page < 1 ||
      limit < 1 ||
      limit > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid page or limit"
      });
    }
  
    const startIndex = (page - 1) * limit;
    const paginatedTasks = result.slice(
      startIndex,
      startIndex + limit
    );
  
    res.status(200).json({
      success: true,
      totalTasks: result.length,
      currentPage: page,
      totalPages: Math.ceil(result.length / limit),
      tasks: paginatedTasks
    });
  };
  
  

// 2. GET task by ID
const getTaskById = (req, res) => {
  const id = req.params.id;

  const task = tasks.find((item) => item.id === id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  res.status(200).json({
    success: true,
    task: task
  });
};

// 3. POST - Create new task
const createTask = (req, res) => {
  const { title, description } = req.body;

  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof description !== "string" ||
    !description.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Title and description are required"
    });
  }

  const newTask = {
    id: randomUUID(),
    title: title.trim(),
    description: description.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);

  res.status(201).json({
    success: true,
    message: "Task created successfully",
    task: newTask
  });
};

// 4. PUT - Update task
const updateTask = (req, res) => {
  const id = req.params.id;
  const { title, description, completed } = req.body;

  const task = tasks.find((item) => item.id === id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof description !== "string" ||
    !description.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Title and description are required"
    });
  }

  if (completed !== undefined && typeof completed !== "boolean") {
    return res.status(400).json({
      success: false,
      message: "Completed must be true or false"
    });
  }

  task.title = title.trim();
  task.description = description.trim();

  if (completed !== undefined) {
    task.completed = completed;
  }

  res.status(200).json({
    success: true,
    message: "Task updated successfully",
    task: task
  });
};

// 5. DELETE - Delete task
const deleteTask = (req, res) => {
  const id = req.params.id;

  const taskIndex = tasks.findIndex((item) => item.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  const deletedTask = tasks.splice(taskIndex, 1)[0];

  res.status(200).json({
    success: true,
    message: "Task deleted successfully",
    task: deletedTask
  });
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};
