import { milesToKilometers } from "../milesToKilometers.js";

describe("testing miles to kilometers", function(){
    it("tests for 1 mile", function(){
        let nOne = milesToKilometers(1);
        expect(nOne).toBeCloseTo(1.60934, 5);
    });
    it("tests for 3 miles", function(){
        let nThree = milesToKilometers(3);
        expect(nThree).toBeCloseTo(4.82802, 5);
    });
    it("tests for 0 miles", function(){
        let nZero = milesToKilometers(0);
        expect(nZero).toBe(0);
    });
});