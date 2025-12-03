import { Injectable } from "@nestjs/common";
import jwt from "jsonwebtoken";
import fs from "fs";
import path from "path";

@Injectable()
export class JwtService {
  private readonly privateKey: string;

  constructor() {
    const privateKeyPath = path.join(process.cwd(), "project", "seceret_keys", "jwt.private.pem");

    this.privateKey = fs.readFileSync(privateKeyPath, "utf8");
  }

  generateJwtToken(payload: object): string {
    return jwt.sign(payload, this.privateKey, {
      algorithm: "RS256",
      expiresIn: "1h",
      issuer: "cfo360",
      audience: "user",
    });
  }
}
