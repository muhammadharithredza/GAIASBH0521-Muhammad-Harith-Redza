# Example 4: Type Casting - converting between str, int, float and bool (input() always returns a string)

# 1. WHY CASTING EXISTS
num1 = input("Enter the first number: ")   # e.g. 5 -> stored as "5"
num2 = input("Enter the second number: ")  # e.g. 3 -> stored as "3"
print(num1 + num2)            # "53" - WRONG, + joins two strings
print(int(num1) + int(num2))  # 8 - cast to int first, now it is real maths

# 2. THE FOUR CASTING FUNCTIONS
print(int("42"))     # 42      str -> int
print(int(3.99))     # 3       float -> int (cuts the decimal, does NOT round)
print(float("42"))   # 42.0    str -> float
print(str(3.99))     # '3.99'  float -> str
print(bool(0))       # False   int -> bool (0 is False, anything else is True)
print(bool("hi"))    # True    str -> bool (empty "" is False, anything else is True)

# 3. REAL EXAMPLE
price = input("Enter the price: ")     # e.g. 19.99
quantity = input("Enter the quantity: ")  # e.g. 3
total = float(price) * int(quantity)   # cast before calculating!
print(f"Total: ${total:.2f}")          # 'Total: $59.97'
