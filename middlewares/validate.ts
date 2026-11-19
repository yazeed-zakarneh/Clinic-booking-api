import type {Request, Response, NextFunction} from "express";
import {z} from "zod";

export const validate = <T extends z.ZodType>(schema: T) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const result = schema.safeParse({
            body: req.body,
            params: req.params,
            query: req.query
        });

        if(!result.success)
            return res.status(400).json({error: result.error.issues});

        res.locals.validated = result.data;

        next();
    }
}