# Example 11: Dictionaries - key: value pairs, adding a key, and three ways to loop

# 1. CREATING & UPDATING
person = {
    "name": "Alice",
    "age": 30,
    "city": "New York",
}
print(person["name"])                 # Alice
person["email"] = "alice@email.com"   # add a new key: value pair
print(person)

# 2. LOOPING - three ways
for key in person:                    # keys only
    print(key)

for value in person.values():         # values only
    print(value)

for key, value in person.items():     # both key and value
    print(f"{key}: {value}")
