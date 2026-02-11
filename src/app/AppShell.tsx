'use client';

import type { ReactNode } from 'react';
import { Layout, Menu } from 'antd';
import type { MenuProps } from 'antd';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logout } from '@/store/slices/userSlice';
import { ROUTE_PATHS } from '@/constants';
import { disconnectSocket } from '@/services';
import { Notifications } from '@/components';

type AppShellProps = {
    children: ReactNode;
};

const AppShell = ({ children }: AppShellProps) => {
    const dispatch = useAppDispatch();
    const isAuthenticated = useAppSelector((state) => state.user.isAuthenticated);
    const pathname = usePathname();
    const router = useRouter();

    const handleMenuClick: MenuProps['onClick'] = (event) => {
        if (event.key === 'logout') {
            dispatch(logout());
            disconnectSocket();
            router.push(ROUTE_PATHS.LOGIN);
        }
    };

    const baseItems: MenuProps['items'] = [
        {
            key: ROUTE_PATHS.ROOT,
            label: <Link href={ROUTE_PATHS.ROOT}>All posts</Link>,
        },
    ];

    const authItems: MenuProps['items'] = [
        {
            key: ROUTE_PATHS.HOME,
            label: <Link href={ROUTE_PATHS.HOME}>My posts</Link>,
        },
        {
            key: ROUTE_PATHS.NEW_POST,
            label: <Link href={ROUTE_PATHS.NEW_POST}>New post</Link>,
        },
        {
            key: 'logout',
            label: 'Logout',
        },
    ];

    const guestItems: MenuProps['items'] = [
        {
            key: ROUTE_PATHS.LOGIN,
            label: <Link href={ROUTE_PATHS.LOGIN}>Login</Link>,
        },
        {
            key: ROUTE_PATHS.REGISTER,
            label: <Link href={ROUTE_PATHS.REGISTER}>Register</Link>,
        },
    ];

    const menuItems: MenuProps['items'] = [
        ...baseItems,
        ...(isAuthenticated ? authItems : guestItems),
    ];

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Notifications />
            <Layout.Header style={{ display: 'flex', alignItems: 'center' }}>
                <Menu
                    mode="horizontal"
                    theme="dark"
                    selectedKeys={[pathname ?? ROUTE_PATHS.ROOT]}
                    items={menuItems}
                    onClick={handleMenuClick}
                    style={{ flex: 1 }}
                />
            </Layout.Header>
            <Layout.Content style={{ padding: '24px 0' }}>{children}</Layout.Content>
        </Layout>
    );
};

export default AppShell;
