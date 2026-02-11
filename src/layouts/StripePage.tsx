'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Alert, Empty, Space } from 'antd';

import { ControlBar, Pagination, Post } from '@/components';
import { EVENTS, PAGE_SIZE } from '@/constants';
import type { Exhibit } from '@/types';

type StripePageProps = {
    exhibits: Exhibit[];
    page: number;
    total: number;
    error?: string | null;
};

const StripePage = ({ exhibits, page, total, error }: StripePageProps) => {
    const router = useRouter();
    useEffect(() => {
        const handler = () => router.refresh();
        window.addEventListener(EVENTS.POST_CREATED, handler);
        return () => {
            window.removeEventListener(EVENTS.POST_CREATED, handler);
        };
    }, [router]);

    const handlePageChange = (nextPage: number) => {
        router.push(nextPage > 1 ? `/?page=${nextPage}` : '/');
    };

    const showEmpty = !error && exhibits.length === 0;

    return (
        <div style={{ padding: 24 }}>
            <ControlBar title="All posts" onRefresh={() => router.refresh()} />
            {error && <Alert type="error" message={error} showIcon style={{ marginBottom: 16 }} />}
            {showEmpty && <Empty description="No posts yet" />}
            <Space orientation="vertical" size="large" style={{ width: '100%' }}>
                {exhibits.map((exhibit) => (
                    <Post key={exhibit.id} exhibit={exhibit} />
                ))}
            </Space>
            <Pagination
                current={page}
                total={total}
                pageSize={PAGE_SIZE}
                onChange={(nextPage) => handlePageChange(nextPage)}
            />
        </div>
    );
};

export default StripePage;
