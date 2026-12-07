import type {
    Request,
    Response,
    NextFunction
} from "express";

type LogFormat = {
    date: string;
    method: string;
    url: string;
    durationMs: number;
    status: number;
}

function logMiddleware(req: Request, res: Response, next: NextFunction): void {
    const start = Date.now();

    res.on('finish', () => {
        const log: LogFormat = {
            date: new Date().toISOString(),
            method: req.method,
            url: req.url,
            status: res.statusCode,
            durationMs: Date.now() - start,
        };

        console.log(log);
    });

    next();
}

export default logMiddleware;
