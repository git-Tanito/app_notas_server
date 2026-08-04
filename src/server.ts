import express from "express";
import { router } from "./routes/NotasRouter";
import dotenv from "dotenv";
import morgan from "morgan";
import { connectDB } from "./config/db";
import cors, { CorsOptions } from "cors";
dotenv.config();

connectDB();
const server = express();

const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    if (origin === process.env.FRONTEND_URL) {
      callback(null, true);
    } else {
      callback(new Error("Error De Cors"));
    }
  }
};
server.use(cors(corsOptions));

server.use(express.json());
server.use(morgan("dev"));

server.use("/api/notas", router);

export default server;
