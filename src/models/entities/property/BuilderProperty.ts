import Property from './Property.js';

export interface BuilderProperty {
    reset(): void;
    buildName(name: string): this;
    buildLocation(location: string): this;
    buildDescription(description: string): this;
    buildPrice(price: number): this;
    buildRating(rating: number): this;
    buildLiked(isLiked: boolean): this;
    buildImg(img: string): this;
    buildLabels(labels: string[]): this;
    buildAmenities(amenities: string[]): this;
    buildFeatures(features: string[]): this;
    buildProperty(): Property;
}
