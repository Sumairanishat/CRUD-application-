const User = require('../models/user');

async function handlegetAllUsers(req, res) {
    const allDbUsers = await User.find({});
    return res.status(200).json(allDbUsers);
}

async function handleGetUserById(req, res) {
    const user = await User.findById(req.params.id);
    const html = `
  <ul>
    <li>First Name: ${user ? user.first_name : ''}</li>
    <li>Last Name: ${user ? user.last_name : ''}</li>
    <li>Email: ${user ? user.email : ''}</li>
    <li>gender: ${user ? user.gender : ''}</li>
  </ul>
  `;
    if (!user) {
        return res.status(404).json({ status: "error", message: "User not found" });
    }
    return res.status(200).send(html);
}

async function handleUpdateuserById(req, res) {
    const user = await User.findByIdAndUpdate(req.params.id, { last_name: "changed" });

    if (!user) {
        return res.status(404).json({ status: "error", message: "User not found" });
    }

    return res.status(200).json({ status: "success", user });

}

async function handleDeleteuserById(req, res) {
    const user = await User.findByIdAndDelete(req.params.id);
    return res.status(200).json({ status: "success", message: "User deleted successfully" });
}

async function handleCreateuserById(req, res){
const body = req.body;

  if (!body || !body.first_name || !body.last_name || !body.email || !body.gender || !body.job_title) {
    return res.status(400).json({ status: "error", message: "first_name, last_name, email, gender and job_title are required" });
  }

  const result = await User.create({
    first_name: body.first_name,
    last_name: body.last_name,
    email: body.email,
    gender: body.gender,
    job_title: body.job_title
  })
  console.log(result);
  return res.status(201).json({ status: "success", data: result });

}


module.exports = { handlegetAllUsers, handleGetUserById, handleUpdateuserById, handleDeleteuserById,handleCreateuserById };