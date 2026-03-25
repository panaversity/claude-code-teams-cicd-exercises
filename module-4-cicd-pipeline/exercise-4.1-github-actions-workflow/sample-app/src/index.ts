import express from "express";
import { requestLogger, errorHandler } from "./middleware";
import { getUsers, createUser, calculateDiscount } from "./handlers";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(requestLogger);

// Routes
app.get("/api/users", getUsers);
app.post("/api/users", createUser);
app.post("/api/calculate-discount", calculateDiscount);

// Error handler must be last
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
