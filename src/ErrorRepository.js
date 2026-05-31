export default class ErrorRepository {
    constructor() {
        this.errors = new Map();
    }

    addError(code, message) {
        this.errors.set(code, message);
    }

    translate(code) {
        if(this.errors.has(code)) {
            return this.errors(code);
        }

        return 'Unknown error';
    }
}