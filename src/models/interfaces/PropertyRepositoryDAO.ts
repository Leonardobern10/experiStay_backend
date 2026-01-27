import { PropertyType } from '../../types/PropertyType.js';
import { RepositoryResponse } from '../../types/RepositoryResponse.js';

export default interface PropertyRepositoryDAO {
    getAllProperties(skip: number, limit: number): Promise<RepositoryResponse>;
    getById(id: string): Promise<PropertyType | null>;
    saveProperty(newProperty: PropertyType): Promise<PropertyType>;
    deleteProperty(id: string): Promise<void>;
}
