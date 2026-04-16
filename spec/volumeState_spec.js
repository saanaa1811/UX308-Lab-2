import { volumeState } from "../volumeState.js";

describe("it calculates the volume of a cube", function () {

    it("calculates volume when edge is 1", function () {
        let result = volumeState(1);
        expect(result).toBe(1);
    });

    it("calculates volume when edge is 3", function () {
        let result = volumeState(3);
        expect(result).toBe(27);
    });

    it("calculates volume when edge is 0", function () {
        let result = volumeState(0);
        expect(result).toBe(0);
    });

});