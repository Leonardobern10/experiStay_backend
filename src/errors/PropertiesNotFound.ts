export default class PropertiesNotFound extends Error {
    constructor() {
        super('Documents not found.');
    }
}
