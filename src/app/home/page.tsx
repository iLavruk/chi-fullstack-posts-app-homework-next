'use client';

import { AuthGuard } from '@/components';
import HomePage from '@/layouts/HomePage';

const MyPostsPage = () => {
    return (
        <AuthGuard requireAuth>
            <HomePage />
        </AuthGuard>
    );
};

export default MyPostsPage;
