const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
const Task = require("./taskSchema")
const User = require("./userSchema")
const { createToken, authorization } = require("./auth")


const app = express()

app.use(express.json())
app.use(cors())

async function connectServerAndDb() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/db');
    console.log('MongoDB successfully connected.');
    app.listen(3000, async () => {
      console.log("server berjalan")
    })
  } catch (error) {
    console.error('Connection failed:', error);
  }
}

connectServerAndDb()
// get all data from user
app.get("/user", async (req, res) => {
  try {
    const user = await User.find()
    res.status(200).json({
      code: 200,
      data: user
    })
  }
  catch (err) {
    res.status(404).json({
      code: 404,
      data: err.message
    })
  }
})
// get all data from task
app.get("/task/all", async (req, res) => {
  try {
    const task = await Task.find()
    return res.status(200).json({
      data: task
    })
  }
  catch (err) {
    return res.status(404).json({
      code: 404,
      data: err.message
    })
  }
})
// get all task by user token
app.get("/task", authorization, async (req, res) => {
  const userId = req.user.id
  console.log({ id: userId })
  try {
    const task = await Task.find({
      user: userId
    })
    return res.status(200).json({
      data: task
    })
  }
  catch (err) {
    return res.status(404).json({
      code: 404,
      data: err.message
    })
  }
})
// login 
app.post("/user/login", async (req, res) => {
  try {
    const user = await User.findOne({ username: req.body.username, password: req.body.password })
    console.log(user)
    if (!user) {
      return res.status(401).json("invalid user")
    }
    const token = createToken({
      id: user._id
    })
    return res.status(200).json({
      status: 200,
      data: token,
      id: user._id
    })
  }
  catch (err) {
    return res.status(401).json(err.massage)
  }
})
// post new task 
app.post("/task/new", authorization, async (req, res) => {
  const userId = req.user.id
  try {
    const newTask = await Task.create({
      title: req.body.title,
      description: req.body.description,
      priority: req.body.priority,
      // status: req.body.status,
      dueDate: req.body.dueDate,
      user: userId
    })
    return res.status(200).json("ok")
  }
  catch (err) {
    console.log({ error: err.message })
    return res.status(404).json({ message: "invalid input" });
  }
})
// delete one by IDtask and userId
app.delete("/task/delete", authorization, async (req, res) => {
  try {
    const taskId = req.body.taskId
    const userId = req.user.id
    console.log({ taskId, userId })
    await Task.findByIdAndDelete({
      _id: taskId,
      user: userId
    })
    console.log({ idTask: taskId, idUser: userId })
    res.status(200).json({
      data: "Task deleted succesfull"
    })
  }
  catch (err) {
    console.log(err.message)
    res.status(401).json("invalid delete")
  }
})
// patch to Complete
app.patch("/task/complete", authorization, async (req, res) => {
  try {
    const taskId = req.body.id
    const updateTask = await Task.findByIdAndUpdate(
      taskId,
      {
        $set: {
          status: "Done"
        },
      },
      {
        new: true,
        runValidators: true,
      }
    )
    res.status(200).json({
      data: updateTask
    })
  }
  catch (err) {
    console.log(err.message)
    res.status(401).json("invalid delete")
  }
})

