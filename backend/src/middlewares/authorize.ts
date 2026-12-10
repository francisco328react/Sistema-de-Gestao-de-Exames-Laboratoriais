import {NextFunction, Response} from "express";
import {AuthRequest} from "./authMiddleware";

export const authorize = (...rolesPermitidos: string[]) => {
    return (req: AuthRequest, res: Response, next: NextFunction) => {
        const role = req.user?.role;

        if(!role || !rolesPermitidos.includes(role)) {
            res.status(403).json({ message: "Acesso negado" });
            return
        }
        next();
    }
}