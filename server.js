import dotenv from "dotenv";
import { app } from "./app.js";
import { mongoDB } from "./database/database.js";

// Load env variables
dotenv.config();

// Connect database
mongoDB();

// Start server
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT} in ${process.env.NODE_ENV || "development"} mode`
  );
});
