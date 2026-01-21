import ConcreteBuilderProperty from './ConcreteBuilderProperty.js';
import Property from './Property.js';

export default class DirectorBuilderProperty {
    static buildProperty(
        name: string,
        location: string,
        description: string,
        price: number,
        rating: number,
        liked: boolean,
        img: string,
        labels: string[],
        amenities: string[],
        features: string[],
    ): Property {
        return new ConcreteBuilderProperty()
            .buildName(name)
            .buildLocation(location)
            .buildDescription(description)
            .buildPrice(price)
            .buildRating(rating)
            .buildLiked(liked)
            .buildImg(img)
            .buildLabels(labels)
            .buildAmenities(amenities)
            .buildFeatures(features)
            .buildProperty();
    }
}
