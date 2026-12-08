import { NextFunction, Request, Response } from "express";
import * as jwt from "jsonwebtoken";

export type AuthRequest = Request & {
    user?: { userId: string; role: string };
};

type TokenPayload = { userId: string; role: string };

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if(!authHeader) {
        res.status(401).json({ error: "Token ausente" });
        return
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as TokenPayload;
        req.user = { userId: decoded.userId, role: decoded.role };

        next();
    } catch (error) {
        res.status(401).json({ error: "Token inválido" });
        return
    }
}