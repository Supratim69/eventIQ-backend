import { Request, Response, NextFunction } from "express";

export const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const response: { message: string; stack?: string | undefined } = {
        message: err.message || "Internal Server Error",
    };

    if (process.env.NODE_ENV !== "production" && err.stack) {
        response.stack = err.stack;
    }

    res.status(500).json(response);
};
