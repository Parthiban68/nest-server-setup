import { CanActivate, ExecutionContext, UnauthorizedException, Injectable } from "@nestjs/common";
import * as jwt from "jsonwebtoken";
import * as fs from "fs";
import * as path from "path";
import { Observable } from "rxjs";

@Injectable()
export class JwtAuthGuard implements CanActivate {
  private readonly publicKey: string;

  constructor() {
    const publicKeyPath = path.join(process.cwd(), "project", "seceret_keys", "jwt.public.pem");
    this.publicKey = fs.readFileSync(publicKeyPath, "utf8");
  }
  canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
    const req = context.switchToHttp().getRequest();
    const authHeader = req.headers["authorization"];

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new UnauthorizedException("Authorization is missing");
    }

    const token = authHeader.split(" ")[1];

    try {
      const decode = jwt.verify(token, this.publicKey, {
        algorithms: ["RS256"],
        issuer: "server",
        audience: "user",
      });

      req.user = decode;
      return true;
    } catch (error) {
      throw new UnauthorizedException("Invalid or expired token");
    }
  }
}
