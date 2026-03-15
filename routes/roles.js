var express = require('express');
var router = express.Router();
let roleModel = require('../schemas/roles');
let userModel = require('../schemas/users');


router.get('/', async function(req, res, next) {
  try {
    let result = await roleModel.find({});
    res.send(result);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});


router.post('/', async function(req, res, next) {
  try {
    let newRole = new roleModel({
      name: req.body.name,
      description: req.body.description
    });
    await newRole.save();
    res.send(newRole);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});


router.get('/:id/users', async function(req, res, next) {
  try {
    let roleId = req.params.id;
    let role = await roleModel.findOne({ _id: roleId });
    if (!role) {
      return res.status(404).send({ message: "Role ID NOT FOUND" });
    }
    let users = await userModel.find({
      role: roleId,
      isDeleted: false
    }).populate('role');
    res.send(users);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});


router.get('/:id', async function(req, res, next) {
  try {
    let id = req.params.id;
    let result = await roleModel.findOne({
      _id: id
    });
    if (result) {
      res.send(result);
    } else {
      res.status(404).send({ message: "Role ID NOT FOUND" });
    }
  } catch (error) {
    res.status(404).send({ message: error.message });
  }
});


router.put('/:id', async function(req, res, next) {
  try {
    let id = req.params.id;
    let updatedItem = await roleModel.findByIdAndUpdate(id, req.body, {
      new: true
    });
    if (updatedItem) {
      res.send(updatedItem);
    } else {
      res.status(404).send({ message: "Role ID NOT FOUND" });
    }
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});


router.delete('/:id', async function(req, res, next) {
  try {
    let id = req.params.id;
    let deletedRole = await roleModel.findByIdAndDelete(id);
    if (deletedRole) {
      res.send({ message: "Role deleted successfully", deletedRole: deletedRole });
    } else {
      res.status(404).send({ message: "Role ID NOT FOUND" });
    }
  } catch (error) {
    res.status(404).send({ message: error.message });
  }
});

module.exports = router;
