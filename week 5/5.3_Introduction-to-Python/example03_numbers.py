# Example 3: Numbers - int and float arithmetic, four ways of rounding, and number formatting
import math

# 1. BASIC ARITHMETIC (mixing int and float gives a float)
x = 3
y = 2.5
print(x + y)  # 5.5
print(x - y)  # 0.5
print(x * y)  # 7.5
print(x / y)  # 1.2 (division always returns a float)

# 2. ROUNDING
z = 3.14159
print(round(z, 2))                 # 3.14  round() to nearest, 2 decimal places
print(math.floor(z))               # 3     always rounds DOWN
print(math.floor(z * 100) / 100)   # 3.14  floor(314.159) -> 314 -> 3.14
print(math.ceil(z))                # 4     always rounds UP
print(math.ceil(z * 100) / 100)    # 3.15  ceil(314.159) -> 315 -> 3.15

# 3. FORMATTING NUMBERS with f"{value:format_code}"
print(f"{z:.2f}")  # '3.14'    exactly 2 decimal places
print(f"{z:.2%}")  # '314.16%' multiplied by 100 and shown as a percentage
