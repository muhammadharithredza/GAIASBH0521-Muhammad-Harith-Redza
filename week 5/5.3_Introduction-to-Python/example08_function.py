# Example 8: Functions - a function with no input, a function with arguments that returns a value


# 1. BASIC FUNCTION - define once, call as many times as you want
def greet_user():
    print("Hello, welcome to the program!")
    print("I hope you have a great experience.")
    print("Let's get started!")


greet_user()
greet_user()


# 2. FUNCTION WITH ARGUMENTS - length and width are parameters, 2 and 3 are arguments
def calculate_area(length, width):
    area = length * width
    return area  # return sends the value back so it can be stored


result = calculate_area(2, 3)
print(f"Area: {result}")
