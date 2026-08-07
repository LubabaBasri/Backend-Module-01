require("dotenv").config();

const errorMiddleware = require("./src/middleware/error.middleware");
const express = require("express");
const cors = require("cors");
const router = require("./src/routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", router);
app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});