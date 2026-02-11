'use client';

import { useEffect } from 'react';
import { App as AntdApp } from 'antd';
import { usePathname } from 'next/navigation';

import { EVENTS, NOTIFICATION_DURATION_MS, ROUTE_PATHS } from '@/constants';
import { getSocket } from '@/services';
import type { NotificationPayload } from '@/types';

const Notifications = () => {
    const { notification } = AntdApp.useApp();
    const pathname = usePathname();

    useEffect(() => {
        const socket = getSocket();

        const handleNewPost = (
            payload: NotificationPayload & { user: string; message: string },
        ) => {
            const description = `${payload.user} added a new post with description: ${payload.message}`;

            notification.info({
                title: 'New post',
                description,
                duration: NOTIFICATION_DURATION_MS,
                placement: 'topRight',
            });

            if (pathname === ROUTE_PATHS.ROOT) {
                window.dispatchEvent(new CustomEvent(EVENTS.POST_CREATED));
            }
        };

        socket.on('newPost', handleNewPost);

        return () => {
            socket.off('newPost', handleNewPost);
        };
    }, [pathname, notification]);

    return null;
};

export default Notifications;
