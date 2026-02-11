import StripePage from '@/layouts/StripePage';

import { API_URL, DEFAULT_PAGE, MESSAGES, PAGE_SIZE } from '@/constants';
import type { Exhibit, PaginatedResponse } from '@/types';

export const dynamic = 'force-dynamic';

type PageParams = {
    searchParams?: {
        page?: string | string[];
    };
};

const parsePage = (value: string | string[] | undefined) =>
    Number(Array.isArray(value) ? value[0] : value) || DEFAULT_PAGE;

const fetchExhibits = async (page: number) => {
    const url = new URL('/api/exhibits', API_URL);
    url.searchParams.set('page', String(page));
    url.searchParams.set('limit', String(PAGE_SIZE));

    const response = await fetch(url.toString(), { cache: 'no-store' });

    if (!response.ok) {
        throw new Error(`Failed to load exhibits (status: ${response.status})`);
    }

    const data = (await response.json()) as PaginatedResponse<Exhibit>;
    return data;
};

const HomePage = async ({ searchParams }: PageParams) => {
    const requestedPage = parsePage(searchParams?.page);

    let exhibits: Exhibit[] = [];
    let total = 0;
    let page = requestedPage;
    let error: string | null = null;

    try {
        const response = await fetchExhibits(requestedPage);
        exhibits = response.data;
        total = response.total;
        page = response.page;
    } catch {
        error = MESSAGES.loadPostsFailed;
    }

    return <StripePage exhibits={exhibits} page={page} total={total} error={error} />;
};

export default HomePage;
