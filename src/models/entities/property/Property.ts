export default class Property {
    private name!: string;
    private location!: string;
    private description!: string;
    private price!: number;
    private rating!: number;
    private liked!: boolean;
    private img!: string;
    private labels!: string[];
    private amenities!: string[];
    private features!: string[];

    constructor() {}

    public getName(): string {
        return this.name;
    }
    public setName(name: string): void {
        this.name = name;
    }

    public getLocation(): string {
        return this.location;
    }
    public setLocation(location: string): void {
        this.location = location;
    }

    public getDescription(): string {
        return this.description;
    }
    public setDescription(description: string): void {
        this.description = description;
    }

    public getPrice(): number {
        return this.price;
    }
    public setPrice(price: number): void {
        this.price = price;
    }

    public getRating(): number {
        return this.rating;
    }
    public setRating(rating: number): void {
        this.rating = rating;
    }

    public isLiked(): boolean {
        return this.liked;
    }
    public setLiked(liked: boolean): void {
        this.liked = liked;
    }

    public getImg(): string {
        return this.img;
    }
    public setImg(img: string): void {
        this.img = img;
    }

    public getLabels(): string[] {
        return this.labels;
    }
    public setLabels(labels: string[]): void {
        this.labels = labels;
    }

    public getAmenities(): string[] {
        return this.amenities;
    }
    public setAmenities(amenities: string[]): void {
        this.amenities = amenities;
    }

    public getFeatures(): string[] {
        return this.features;
    }
    public setFeatures(features: string[]): void {
        this.features = features;
    }
}
