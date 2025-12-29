import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
    const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
    return isLoggedIn ? <>{children}</> : <Navigate to="/" replace />;
};

export default ProtectedRoute;
