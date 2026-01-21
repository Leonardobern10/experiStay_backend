import mongoose, { Schema } from 'mongoose';
import { PropertyType } from '../../../types/PropertyType.js';

const PropertySchema: Schema<PropertyType> = new Schema({
    name: String,
    location: String,
    description: String,
    price: Number,
    rating: Number,
    liked: Boolean,
    img: String,
    labels: Array<string>,
    amenities: Array<string>,
    features: Array<string>,
});

export const PropertyDocument = mongoose.model('Property', PropertySchema);
