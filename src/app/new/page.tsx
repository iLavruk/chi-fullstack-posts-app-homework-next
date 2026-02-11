'use client';

import { AuthGuard } from '@/components';
import NewPost from '@/layouts/NewPost';

const NewPostPage = () => {
    return (
        <AuthGuard requireAuth>
            <NewPost />
        </AuthGuard>
    );
};

export default NewPostPage;
