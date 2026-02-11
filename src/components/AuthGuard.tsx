'use client';

import type { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { ROUTE_PATHS } from '@/constants';
import { useAppSelector } from '@/store/hooks';

type AuthGuardProps = {
    children: ReactNode;
    requireAuth: boolean;
    redirectTo?: string;
};

const AuthGuard = ({ children, requireAuth, redirectTo }: AuthGuardProps) => {
    const { isAuthenticated, hydrated } = useAppSelector((state) => state.user);
    const router = useRouter();

    useEffect(() => {
        if (!hydrated) {
            return;
        }

        if (requireAuth && !isAuthenticated) {
            router.replace(redirectTo ?? ROUTE_PATHS.LOGIN);
        }

        if (!requireAuth && isAuthenticated) {
            router.replace(redirectTo ?? ROUTE_PATHS.HOME);
        }
    }, [hydrated, isAuthenticated, requireAuth, redirectTo, router]);

    if (!hydrated) {
        return null;
    }

    if (requireAuth && !isAuthenticated) {
        return null;
    }

    if (!requireAuth && isAuthenticated) {
        return null;
    }

    return <>{children}</>;
};

export default AuthGuard;
