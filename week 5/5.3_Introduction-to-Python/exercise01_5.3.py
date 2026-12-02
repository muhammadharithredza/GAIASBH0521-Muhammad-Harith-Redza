# Exercise 1: Temperature Converter - read Celsius from the user, convert to Fahrenheit with (C x 9/5) + 32, print the result


def celsius_to_fahrenheit():
    try:
        # float() turns the typed text into a number (with decimals)
        celsius = float(input("Enter temperature in Celsius: "))
        fahrenheit = (celsius * 9 / 5) + 32
        print(f"{celsius}°C is equal to {fahrenheit:.2f}°F")
    except ValueError:
        # float() fails if the user types something like "abc"
        print("Please enter a valid number!")


celsius_to_fahrenheit()
