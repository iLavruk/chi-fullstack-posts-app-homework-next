import { axiosInstance } from '@/api';
import type { Exhibit, CreateExhibitPayload, PaginatedResponse } from '@/types';
import { DEFAULT_PAGE, PAGE_SIZE } from '@/constants';

const exhibitActions = {
    getAll: async (page = DEFAULT_PAGE, limit = PAGE_SIZE) => {
        const { data } = await axiosInstance.get<PaginatedResponse<Exhibit>>('/api/exhibits', {
            params: { page, limit },
        });
        return data;
    },

    getMine: async (page = DEFAULT_PAGE, limit = PAGE_SIZE) => {
        const { data } = await axiosInstance.get<PaginatedResponse<Exhibit>>(
            '/api/exhibits/my-posts',
            {
                params: { page, limit },
            },
        );
        return data;
    },

    getById: async (id: number) => {
        const { data } = await axiosInstance.get<Exhibit>(`/api/exhibits/post/${id}`);
        return data;
    },

    create: async (payload: CreateExhibitPayload) => {
        const formData = new FormData();
        formData.append('image', payload.image);
        if (payload.description) {
            formData.append('description', payload.description);
        }

        const { data } = await axiosInstance.post<Exhibit>('/api/exhibits', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return data;
    },

    remove: async (id: number) => {
        await axiosInstance.delete<void>(`/api/exhibits/${id}`);
    },
};

export default exhibitActions;
export type { Exhibit, CreateExhibitPayload };
