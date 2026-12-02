# Example 7: For Loop - range(start, stop), break to stop early, continue to skip a round

# 1. BASIC FOR LOOP - range(1, 6) gives 1 2 3 4 5 (stops before 6)
for i in range(1, 6):
    print(f"Number: {i}")

# 2. BREAK - exit the loop when i is 3
for i in range(1, 6):
    print(f"Number: {i}")
    if i == 3:
        break
print("Loop ended")  # Output: 1, 2, 3, Loop ended

# 3. CONTINUE - skip even numbers (% gives the remainder: 6 % 2 = 0 means even)
for i in range(1, 11):
    if i % 2 == 0:
        continue
    print(f"Odd number: {i}")
print("Loop ended")  # Output: 1, 3, 5, 7, 9, Loop ended
