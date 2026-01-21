import { PropertyType } from '../../types/PropertyType.js';
import { RepositoryResponse } from '../../types/RepositoryResponse.js';
import { PropertyDocument } from '../entities/property/PropertyDocument.js';
import PropertyRepositoryDAO from '../interfaces/PropertyRepositoryDAO.js';

export default class PropertyRepository implements PropertyRepositoryDAO {
    private model = PropertyDocument;

    constructor() {}

    public getAllProperties = async (
        skip: number,
        limit: number,
    ): Promise<RepositoryResponse> => {
        const all: PropertyType[] = await this.model
            .find({})
            .limit(limit)
            .skip(skip);
        const count: number = await this.model.countDocuments({});
        return { all, count };
    };

    public getById = async (id: string): Promise<PropertyType | null> => {
        const property: PropertyType | null = await this.model.findOne({
            _id: id,
        });
        return property;
    };

    public saveProperty = async (
        newProperty: PropertyType,
    ): Promise<PropertyType> => {
        const result = await this.model.create(newProperty);
        return result;
    };

    public deleteProperty = async (id: string): Promise<void> => {
        this.model.findOneAndDelete({ _id: id });
    };
}
