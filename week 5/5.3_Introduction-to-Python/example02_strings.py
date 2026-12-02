# Example 2: Strings - indexing, slicing, useful string methods and combining strings
x = "Welcome"

# 1. INDEXING - grab ONE character (seats start at 0)
# W  e  l  c  o  m  e
# 0  1  2  3  4  5  6
print(x[0])  # 'W'
print(x[1])  # 'e'
print(x[3])  # 'c'

# 2. SLICING - grab a RANGE [start : stop], stop is not included
print(x[3:6])  # 'com'
print(x[3:])   # 'come'
print(x[:5])   # 'Welco'

# 3. USEFUL STRING METHODS
print(x.upper())               # 'WELCOME'
print(x.lower())               # 'welcome'
print(len(x))                  # 7
print("come" in x)             # True
print("come1" in x)            # False
print(x.replace("Welc", "H"))  # 'Home'

# 4. COMBINING STRINGS (concatenation)
place = "Home"
print(x + " " + place)                       # Method A: + operator -> 'Welcome Home'
print(f"{x} {place}")                        # Method B: f-string -> 'Welcome Home'
print(f"{x} to Kuala Lumpur, {place}!")      # 'Welcome to Kuala Lumpur, Home!'
