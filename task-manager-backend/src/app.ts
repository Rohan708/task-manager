import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes";
import { authenticate } from "./middlewares/auth.middleware";
import taskRoutes from "./modules/tasks/task.routes";


const app = express();

app.use(cors());
app.use(express.json());


app.use("/auth", authRoutes);

app.get("/health", (_, res) => {
  res.json({ status: "OK" });
});



app.get("/protected", authenticate, (req, res) => {
  res.json({ message: "You are authorized" });
});
app.use("/tasks", taskRoutes);

export default app;
