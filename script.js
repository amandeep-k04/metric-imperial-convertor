// Function to perform metric to imperial conversion
function convert() {
    // Get the value entered by the user
    const value = Number(document.getElementById("value").value);
    const conversion = document.getElementById("conversion").value;
    let result;

    // Check if input is a valid number
    if (isNaN(value)) {
        result = "Please enter a valid number.";
    } else {
        // Perform conversion based on selection
        switch(conversion) {
            case "cToF":
                result = `${value} °C = ${(value * 9/5 + 32).toFixed(2)} °F`;
                break;
            case "kmToMiles":
                result = `${value} km = ${(value * 0.621371).toFixed(2)} miles`;
                break;
            case "mToFeet":
                result = `${value} m = ${(value * 3.28084).toFixed(2)} ft`;
                break;
            case "kgToPounds":
                result = `${value} kg = ${(value * 2.20462).toFixed(2)} lbs`;
                break;
            default:
                result = "Conversion not supported.";
        }
    }

    // Display the result in the page
    document.getElementById("result").innerHTML = result;
}
