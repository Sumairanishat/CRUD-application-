const express = require('express');
const { handlegetAllUsers, handleGetUserById, handleUpdateuserById, handleDeleteuserById ,handleCreateuserById} = require('../controllers/user');

const router = express.Router();

router.route("/")
.get( handlegetAllUsers)
.post( handleCreateuserById);

router.route("/:id")
  .get(handleGetUserById)
  .patch(handleUpdateuserById)
  .delete(handleDeleteuserById)



module.exports = router;