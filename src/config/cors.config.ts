import {
  CorsOptions,
  CorsOptionsDelegate,
} from "@nestjs/common/interfaces/external/cors-options.interface";
import { Request } from "express";

const allowedOrigin: Array<string> = ["sfds"];
const allowedIPs: string[] = ["123424.2424.2424"];

export const corsConfig: CorsOptionsDelegate<Request> = (req: Request, callback) => {
  const origin = req.header("Origin");
  const ip = req.ip?.replace("::ffff:", "") ?? "";

  const isAllowedOrigin = !origin || allowedOrigin.includes(origin);
  const isAlllowedIPs = allowedIPs.includes(ip);

  if (isAlllowedIPs || isAllowedOrigin) {
    const options: CorsOptions = {
      origin: true,
      credentials: true,
      methods: "GET,POST,PUT,DELETE",
      allowedHeaders: ["Content-Type", "Authorization"],
    };

    callback(null, options);
  } else {
    const error = new Error(`Not allowed by Cors : ${origin}`);
    callback(error, { origin: false });
  }
};
