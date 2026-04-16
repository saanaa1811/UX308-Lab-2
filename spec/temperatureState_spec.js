import { temperatureState } from "../temperatureState.js";

describe("it suggests clothing based on temperature", function(){
    it("suggests t-shirt for hot weather", function(){
        let result = temperatureState(30);
        expect(result).toBe("t-shirt");
    });
    it("suggests light jacket for mild weather", function(){
        let result = temperatureState(18);
        expect(result).toBe("light jacket");
    });
    it("suggests jacket for cool weather", function(){
        let result = temperatureState(10);
        expect(result).toBe("jacket");
    });
    it("suggests coat for cold weather", function(){
        let result = temperatureState(0);
        expect(result).toBe("coat");
    });
});