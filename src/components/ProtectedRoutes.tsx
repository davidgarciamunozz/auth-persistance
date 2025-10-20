import { useSelector } from "react-redux"
import type { RootState } from "../redux/store"
import { Navigate } from "react-router-dom"

export default function ProtectedRoutes({children}: {children: React.ReactNode}) {

    const user = useSelector((state:RootState) => state.auth.userID)
    const loading = useSelector((state:RootState) => state.auth.loading)

    if (loading) {
        return <div>Cargando...</div>
    }

    if (!user) {
        return <Navigate to="/login" />
    }
    return children
}