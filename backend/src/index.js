import express from "express";
import cors from "cors";
import router from "./router.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use("/api", router);

app.listen(3029, () => console.log("app is running"));
