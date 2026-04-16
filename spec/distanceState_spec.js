import { distanceState } from "../distanceState.js";

describe("it converts meters to yards", function(){
    it("converts 1 meter", function(){
        let result = distanceState(1);
        expect(result).toBeCloseTo(1.09361, 5);
    });
    it("converts 5 meters", function(){
        let result = distanceState(5);
        expect(result).toBeCloseTo(5.46805, 5);
    });
    it("converts 0 meters", function(){
        let result = distanceState(0);
        expect(result).toBe(0);
    });
});