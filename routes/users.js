var express = require('express');
var router = express.Router();
let userModel = require('../schemas/users');


router.post('/enable', async function(req, res, next) {
  try {
    let { email, username } = req.body;
    if (!email || !username) {
      return res.status(400).send({ message: "Email and username are required" });
    }
    let user = await userModel.findOne({
      email: email,
      username: username,
      isDeleted: false
    });
    if (!user) {
      return res.status(404).send({ message: "User not found with provided email and username" });
    }
    user.status = true;
    await user.save();
    let result = await userModel.findById(user._id).populate('role');
    res.send(result);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

router.post('/disable', async function(req, res, next) {
  try {
    let { email, username } = req.body;
    if (!email || !username) {
      return res.status(400).send({ message: "Email and username are required" });
    }
    let user = await userModel.findOne({
      email: email,
      username: username,
      isDeleted: false
    });
    if (!user) {
      return res.status(404).send({ message: "User not found with provided email and username" });
    }
    user.status = false;
    await user.save();
    let result = await userModel.findById(user._id).populate('role');
    res.send(result);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});


router.get('/', async function(req, res, next) {
  try {
    let result = await userModel.find({ isDeleted: false }).populate('role');
    res.send(result);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});


router.get('/:id', async function(req, res, next) {
  try {
    let id = req.params.id;
    let result = await userModel.findOne({
      isDeleted: false,
      _id: id
    }).populate('role');
    if (result) {
      res.send(result);
    } else {
      res.status(404).send({ message: "User ID NOT FOUND" });
    }
  } catch (error) {
    res.status(404).send({ message: error.message });
  }
});


router.post('/', async function(req, res, next) {
  try {
    let newUser = new userModel({
      username: req.body.username,
      password: req.body.password,
      email: req.body.email,
      fullName: req.body.fullName,
      avatarUrl: req.body.avatarUrl,
      role: req.body.role,
      status: req.body.status
    });
    await newUser.save();
    let result = await userModel.findById(newUser._id).populate('role');
    res.send(result);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});


router.put('/:id', async function(req, res, next) {
  try {
    let id = req.params.id;
    await userModel.findByIdAndUpdate(id, req.body, { new: true });
    let updatedItem = await userModel.findById(id).populate('role');
    if (updatedItem) {
      res.send(updatedItem);
    } else {
      res.status(404).send({ message: "User ID NOT FOUND" });
    }
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});


router.delete('/:id', async function(req, res, next) {
  try {
    let id = req.params.id;
    await userModel.findByIdAndUpdate(id, { isDeleted: true }, { new: true });
    let updatedItem = await userModel.findById(id).populate('role');
    if (updatedItem) {
      res.send(updatedItem);
    } else {
      res.status(404).send({ message: "User ID NOT FOUND" });
    }
  } catch (error) {
    res.status(404).send({ message: error.message });
  }
});

module.exports = router;
