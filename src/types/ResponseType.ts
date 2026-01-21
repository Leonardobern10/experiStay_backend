import { PropertyType } from './PropertyType.js';

export type ResponseType = {
    data: PropertyType[];
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
        hasNextPage: boolean;
        hasPrevPage: boolean;
    };
};
