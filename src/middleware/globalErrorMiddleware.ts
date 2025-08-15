import { NextFunction, Request, Response } from "express";


export const globalErrorMiddleware = (error: { message: string, statusCode: number }, req: Request, res: Response, next: NextFunction) => {
    const { message, statusCode } = error;
    res.status(statusCode || 500).json({
        success: false,
        message: message || "Internal Server Error"
    })
}