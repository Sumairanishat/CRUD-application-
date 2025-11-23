const express = require('express');
const{connectMongoDb} = require('./connection');

const userRouter = require('./routes/user');

const { logReqRes } = require('./middleware');

const app = express();
const port = 8000;


connectMongoDb('mongodb://127.0.0.1:27017/userDB').then(()=>
console.log("Connected to MongoDB"));

app.use(express.urlencoded({ extended: false }));
app.use(logReqRes("log.txt"));


app.use('/api/users', userRouter);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
});