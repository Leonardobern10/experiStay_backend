import { PropertyType } from '../../types/PropertyType.js';
import { ResponseType } from '../../types/ResponseType.js';

export default class ResponseDTO {
    public readonly data: PropertyType[];
    public readonly total: number;
    public readonly page: number;
    public readonly limit: number;
    public readonly totalPages: number;
    public readonly hasNextPage: boolean;
    public readonly hasPrevPage: boolean;

    constructor(
        data: PropertyType[],
        total: number,
        page: number,
        limit: number,
        totalPages: number,
        hasNextPage: boolean,
        hasPrevPage: boolean,
    ) {
        this.data = data;
        this.total = total;
        this.page = page;
        this.limit = limit;
        this.totalPages = totalPages;
        this.hasNextPage = hasNextPage;
        this.hasPrevPage = hasPrevPage;
    }

    public createResponse = (): ResponseType => {
        return {
            data: this.data,
            meta: {
                total: this.total,
                page: this.page,
                limit: this.limit,
                totalPages: this.totalPages,
                hasNextPage: this.hasNextPage,
                hasPrevPage: this.hasPrevPage,
            },
        };
    };
}
