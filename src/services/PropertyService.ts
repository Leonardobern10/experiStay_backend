import DocumentNull from '../errors/DocumentNull.js';
import PropertiesNotFound from '../errors/PropertiesNotFound.js';
import Logger from '../logs/Logger.js';
import PropertyRepository from '../models/repository/PropertyRepository.js';
import { PropertyType } from '../types/PropertyType.js';

export default class PropertyService {
    private repository: PropertyRepository;

    constructor(repository: PropertyRepository) {
        this.repository = repository;
    }

    public getAllProperties = async (
        skip: number,
        limit: number,
    ): Promise<{ all: PropertyType[]; count: number }> => {
        try {
            const { all, count } = await this.repository.getAllProperties(
                skip,
                limit,
            );

            if (!all) throw new PropertiesNotFound();
            if (all.length === 0) throw new DocumentNull();

            return { all, count };
        } catch (error) {
            Logger.appLogger.error(
                `Error on get all documents: ${(error as Error).message}`,
            );
            throw error;
        }
    };

    public getPropertyById = async (
        id: string,
    ): Promise<PropertyType | null> => {
        const property: PropertyType | null = await this.repository.getById(id);
        if (!property) return null;
        return property;
    };

    public saveProperty = async();
}
