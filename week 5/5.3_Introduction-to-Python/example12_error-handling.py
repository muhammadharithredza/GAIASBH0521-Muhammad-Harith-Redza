# Example 12: Error Handling - try/except/finally, and try/except/else/finally
# No error -> try -> else -> finally
# Error    -> try -> except -> finally

# 1. TRY / EXCEPT / FINALLY
try:
    result = 10 / 0
except ZeroDivisionError:
    print("Error: cannot divide by zero.")
finally:
    print("Closing...")  # always runs

# 2. TRY / EXCEPT / ELSE / FINALLY
try:
    numerator = 10
    denominator = int(input("Enter a denominator: "))
    result = numerator / denominator
except ZeroDivisionError:
    print("Error: cannot divide by zero!")
except ValueError:
    print("Error: please enter a whole number!")
else:
    print(f"Success! Result = {result}")  # only runs when there was no error
finally:
    print("Closing...")
