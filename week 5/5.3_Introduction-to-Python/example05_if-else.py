# Example 5: If...Else - one decision with if/else, many conditions with if/elif/else

# 1. IF / ELSE
age = 20
if age >= 18:
    print("Adult.")
else:
    print("Minor.")

# 2. IF / ELIF / ELSE - Python checks top to bottom and stops at the first True
# >= greater or equal, <= less or equal, > greater, < less, == equal, != not equal
age = 19
if age >= 18 and age <= 20:
    print("Freshman")
elif age > 20 and age <= 22:
    print("Sophomore")
elif age > 22:
    print("Graduate")
else:
    print("Not in university yet")
