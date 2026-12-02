# Example 9: Global vs Local Variables - a local x inside a function, and the global keyword to change the global x
x = 10  # global variable


def without_global():
    x = 5  # a new local x, separate from the global x
    print(f"Local x: {x}")


without_global()          # Local x: 5
print(f"Global x: {x}")   # Global x: 10 (unchanged)


# Question: how do you change the global x from inside a function?
# Answer: use the global keyword
def with_global():
    global x  # tells Python to use the global x
    x = 5


with_global()
print(f"Global x: {x}")   # Global x: 5 (changed)

# Rule of thumb: avoid global when possible. Pass values in as arguments and return results instead.
