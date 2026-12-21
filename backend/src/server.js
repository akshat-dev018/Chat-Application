import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "./lib/db.js";
import { server } from "./app/app.js";

const PORT = process.env.PORT || 5001;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB();
});
