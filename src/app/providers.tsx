'use client';

import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { App as AntdApp } from 'antd';

import store from '@/store/store';
import { useAppDispatch } from '@/store/hooks';
import { setHydrated, setToken } from '@/store/slices/userSlice';

type ProvidersProps = {
    children: ReactNode;
};

const StoreHydrator = () => {
    const dispatch = useAppDispatch();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            dispatch(setToken(token));
        }
        dispatch(setHydrated(true));
    }, [dispatch]);

    return null;
};

const Providers = ({ children }: ProvidersProps) => {
    return (
        <Provider store={store}>
            <StoreHydrator />
            <AntdApp>{children}</AntdApp>
        </Provider>
    );
};

export default Providers;
