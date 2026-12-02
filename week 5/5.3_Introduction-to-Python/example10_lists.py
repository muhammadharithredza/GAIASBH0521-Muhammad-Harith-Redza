# Example 10: Lists - add and remove items, useful methods, copying safely, looping with enumerate()

# 1. ADDING & REMOVING ITEMS
fruits = ["apple", "banana", "orange"]
fruits.append("grape")      # add to the end
fruits.insert(1, "mango")   # insert at index 1
fruits.remove("apple")      # remove the first "apple"
print(fruits)               # ['mango', 'banana', 'orange', 'grape']
print(fruits[0])            # mango (first item)
print(fruits[-1])           # grape (last item)

# 2. USEFUL LIST METHODS
numbers = [3, 1, 4, 1, 5, 9, 2]
numbers.sort()
print(numbers)              # [1, 1, 2, 3, 4, 5, 9]
numbers.reverse()
print(numbers)              # [9, 5, 4, 3, 2, 1, 1]
print(numbers.count(1))     # 2 - how many times 1 appears
print(numbers.index(1))     # 5 - index of the first 1

# 3. COPYING A LIST - a common trap
original = [3, 1, 2]
same = original             # WRONG: both names point to the SAME list
same.sort()
print(original)             # [1, 2, 3] - the original changed too!

original = [3, 1, 2]
copy = original.copy()      # RIGHT: a brand new, independent list
copy.sort()
print(original)             # [3, 1, 2] - original is safe
print(copy)                 # [1, 2, 3]

# 4. LOOPING THROUGH A LIST - enumerate() gives the number and the value
todos = []
todos.append("Buy groceries")
todos.append("Clean the house")
todos.append("Pay bills")
print("To-Do List:")
for index, task in enumerate(todos, 1):  # start counting from 1
    print(f"{index}. {task}")
