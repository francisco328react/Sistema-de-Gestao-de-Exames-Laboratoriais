import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Login } from "../pages/Login";
import { Register } from "../pages/Register";
import { Dashboard } from "../pages/Dashboard";
import { ExamesAgendados } from "../pages/ExamesAgendados";
import { AgendamentosPage } from "../pages/AgendamentosPage";
import { ReagendamentoExame } from "../pages/ReagendarExame";
import { PrivateRoute } from "./privateRoute";

export const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/cadastro" element={<Register />} />
                

                <Route element={<PrivateRoute />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/exames" element={<ExamesAgendados />} />
                    <Route path="/agendamentos" element={<AgendamentosPage />} />
                    <Route path="/reagendamentos" element={<ReagendamentoExame />} />
                </Route>

                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </BrowserRouter>
    )
}