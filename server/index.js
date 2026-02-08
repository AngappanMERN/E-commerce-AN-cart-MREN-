import dotenv from "dotenv";
import cors from "cors";
import app from "./app.js";
import connectDB from "./Database/database.js";

dotenv.config();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

connectDB();

const PORT = process.env.PORT || 3001;
const NODE_ENV= process.env.NODE_ENV;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT} ${NODE_ENV}` );
});
