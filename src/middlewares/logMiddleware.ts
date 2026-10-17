import type {
    Request,
    Response,
    NextFunction
} from "express";

type LogFormat = {
    date: string;
    method: string;
    url: string;
}

function logMiddleware(req: Request, _res: Response, next: NextFunction): void {
    const log: LogFormat = {
        date: new Date().toDateString(),
        method: req.method,
        url: req.url,
    }

    console.log(log);

    next();
}

export default logMiddleware;
