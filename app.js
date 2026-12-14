const express = require('express');
const indexRouter = require('./routes/indexRoute');
const userRouter = require('./routes/userRoute');
const shipRouter = require('./routes/shipRoute');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', `${__dirname}/views`);

app.use('/', indexRouter);
app.use("/users", userRouter)
app.use("/ships", shipRouter)

app.listen(3001, () => {
  console.log('Server running on port 3001');
});