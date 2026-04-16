export function temperatureState(temp) {
    if (temp >= 25) {
        return "t-shirt";
    } else if (temp >= 15) {
        return "light jacket";
    } else if (temp >= 5) {
        return "jacket";
    } else {
        return "coat";
    }
}