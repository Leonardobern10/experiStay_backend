export default class DocumentNull extends Error {
    constructor() {
        super('This collection is null.');
    }
}
