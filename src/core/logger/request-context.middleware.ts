import { Injectable, NestMiddleware } from "@nestjs/common";
import { v4 as uuid } from "uuid";

@Injectable()
export class RequestContextMiddleware implements NestMiddleware {
  use(req: any, res: any, next: (error?: any) => void) {
    req.requestId = uuid();
    res.setHeader("X-Request-Id", req.requestId);
    next();
  }
}
