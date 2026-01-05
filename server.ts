import express from "express";
import { prisma } from "./lib/prisma";

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

//Get All Routes
app.get("/users", async (req, res) => {
  const users = await prisma.user.findMany({
    include: {
      posts: true,
    },
  });
  res.status(200).json(users);
});

//Create a User
app.post("/users", async (req, res) => {
  const user = await prisma.user.create({
    data: req.body
  });
  res.status(201).json(user);
});

//Update a User
app.patch("/users/:id", async (req, res) => {
  const user = await prisma.user.update({
    where: {
      id: Number(req.params.id)
    },
    data: req.body
  });
  res.status(201).json(user);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
export default app;
