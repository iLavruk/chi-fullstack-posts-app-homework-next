'use client';

import { AuthGuard } from '@/components';
import RegisterPage from '@/layouts/RegisterPage';

const Register = () => {
    return (
        <AuthGuard requireAuth={false}>
            <RegisterPage />
        </AuthGuard>
    );
};

export default Register;
