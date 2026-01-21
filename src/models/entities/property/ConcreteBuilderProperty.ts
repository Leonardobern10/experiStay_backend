import { BuilderProperty } from './BuilderProperty.js';
import Property from './Property.js';

export default class ConcreteBuilderProperty implements BuilderProperty {
    private property!: Property;

    constructor() {
        this.reset();
    }

    reset() {
        this.property = new Property();
    }

    buildName(name: string): this {
        this.property.setName(name);
        return this;
    }
    buildLocation(location: string): this {
        this.property.setLocation(location);
        return this;
    }
    buildDescription(description: string): this {
        this.property.setDescription(description);
        return this;
    }
    buildPrice(price: number): this {
        this.property.setPrice(price);
        return this;
    }
    buildRating(rating: number): this {
        this.property.setRating(rating);
        return this;
    }
    buildLiked(isLiked: boolean): this {
        this.property.setLiked(isLiked);
        return this;
    }
    buildImg(img: string): this {
        this.property.setImg(img);
        return this;
    }
    buildLabels(labels: string[]): this {
        this.property.setLabels(labels);
        return this;
    }
    buildAmenities(amenities: string[]): this {
        this.property.setAmenities(amenities);
        return this;
    }
    buildFeatures(features: string[]): this {
        this.property.setFeatures(features);
        return this;
    }
    buildProperty(): Property {
        const newProperty = this.property;
        this.reset();
        return newProperty;
    }
}
