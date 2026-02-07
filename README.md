# Metric to Imperial Converter

## Part A: Backend Logic Check

1. **onclick="convert()"**  
   This attribute in the HTML button tells the browser to run the JavaScript function `convert()` when the button is clicked. It links the user’s action (clicking the button) to the function that performs the conversion calculation.

2. **document.getElementById("value").value**  
   This code retrieves the value typed by the user in the input field with the ID "value". For example, if the user enters 10, this expression returns the string "10".

3. **Purpose of Number(...)**  
   The `Number()` function converts the input string into a numeric value. Without this conversion, the input remains a string, and mathematical operations may give incorrect results or concatenate strings instead of performing arithmetic.

4. **Where and how the result is displayed**  
   The conversion result is displayed in the HTML element with ID `result` using `innerHTML`. The output appears clearly below the input fields as text showing both the original value and the converted value with units.

5. **Improvement suggestion**  
   A possible improvement is to check if the input field is empty or contains invalid characters. If so, display an error message like "Please enter a valid number" instead of performing the conversion.

---

## Part B: Project Description

### Overview
This project is a **Metric to Imperial Converter** that allows users to convert values between metric and imperial units directly in the browser. The page does not require a server or external libraries.

### Features
- Input field to enter numeric values  
- Dropdown menu to select conversion type  
- Convert button that triggers JavaScript logic  
- Result area showing the converted value with proper units  

### Conversion Types Implemented
1. Celsius → Fahrenheit  
2. Kilometers → Miles  
3. Meters → Feet  
4. Kilograms → Pounds  

### Example Usage
1. Enter a value (e.g., `10`) in the input field  
2. Select a conversion type (e.g., **Celsius → Fahrenheit**)  
3. Click **Convert**  
4. Result appears below the button:  
