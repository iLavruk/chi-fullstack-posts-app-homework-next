'use client';

import { AuthGuard } from '@/components';
import LoginPage from '@/layouts/LoginPage';

const Login = () => {
    return (
        <AuthGuard requireAuth={false}>
            <LoginPage />
        </AuthGuard>
    );
};

export default Login;
