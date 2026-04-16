// input parameter ... miles
export function milesToKilometers(miles) {
    // processing
    let kilometers = 1.60934 * miles;
    // output
    return (kilometers)
}

if (import.meta.main) {
    console.log(`milesToKilometers(5) returns ${milesToKilometers(5)}`);
}