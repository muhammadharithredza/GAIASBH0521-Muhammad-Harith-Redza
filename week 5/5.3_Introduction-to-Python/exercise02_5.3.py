# Exercise 2: Boolean Values - find values for a, b and c so that d = a and b and (not c) is True
# Rule: 0 is False, any other number is True
a = 1  # True
b = 1  # True
c = 0  # False, so (not c) is True
d = a and b and (not c)

print(f"a = {bool(a)}")                        # True
print(f"b = {bool(b)}")                        # True
print(f"c = {bool(c)}")                        # False
print(f"d = a and b and (not c) = {d}")        # True

# Guess a number: which number makes x False?
x = bool(0)
print(f"x = {x}")  # False, because 0 is the only number that is False
