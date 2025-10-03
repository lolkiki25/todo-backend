import cors from "cors";
import express, { Application, Request, Response } from "express";
import { nanoid } from "nanoid";

const app: Application = express();
const port = 3000;

let tasks = [
  { id: "1", name: "shalaa ugaah" },
  { id: "2", name: " toosoo archih" },
];

app.use(cors());
app.use(express.json());

//anything
app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

//fetch database
app.get("/tasks", (req: Request, res: Response) => {
  res.send(tasks);
});

//add database
app.post("/tasks", (req: Request, res: Response) => {
  const id = nanoid();
  const { name } = req.body;
  tasks.unshift({ id, name });
  res.status(201).send({ id });
});

app.delete("/tasks/:id", (req: Request, res: Response) => {
  const id = req.params.id;
  const newTasks = tasks.filter((task) => task.id !== id);
  tasks = newTasks;
  res.sendStatus(204);
});

app.put("/tasks/id", (req: Request, res: Response) => {
  const id = req.params.id;
  res.send([]);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
