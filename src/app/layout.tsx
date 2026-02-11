import 'antd/dist/reset.css';

import type { ReactNode } from 'react';
import type { Metadata } from 'next';

import { AntdRegistry } from '@ant-design/nextjs-registry';
import Providers from './providers';
import AppShell from './AppShell';

export const metadata: Metadata = {
    title: 'CHI Posts App',
    description: 'CHI Fullstack Posts App',
};

type RootLayoutProps = {
    children: ReactNode;
};

const RootLayout = ({ children }: RootLayoutProps) => {
    return (
        <html lang="en">
            <body>
                <AntdRegistry>
                    <Providers>
                        <AppShell>{children}</AppShell>
                    </Providers>
                </AntdRegistry>
            </body>
        </html>
    );
};

export default RootLayout;
