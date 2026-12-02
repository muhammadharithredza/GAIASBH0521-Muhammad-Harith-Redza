# Exercise 4: To-Do List (Dictionary) - the same to-do app, but each task is a dictionary {"task": ..., "completed": ...}
todos = [
    {"task": "Learn Python", "completed": False},
    {"task": "Practice coding", "completed": False},
    {"task": "Take a break", "completed": False},
]


def get_pending():
    pending = []
    for todo in todos:
        if not todo["completed"]:
            pending.append(todo)
    return pending


def get_done():
    done = []
    for todo in todos:
        if todo["completed"]:
            done.append(todo)
    return done


def display_lists():
    """Display both pending and completed tasks with counts"""
    pending = get_pending()
    done = get_done()

    print("\nPending Tasks:")
    if not pending:
        print("No tasks yet.")
    for index, todo in enumerate(pending, 1):
        print(f"{index}. {todo['task']}")

    print("\nDone Tasks:")
    if not done:
        print("No tasks yet.")
    for index, todo in enumerate(done, 1):
        print(f"{index}. {todo['task']} ✔")

    print("\n--- Summary ---")
    print(f"Pending : {len(pending)} tasks")
    print(f"Done    : {len(done)} tasks")


def add_task():
    """Ask user for a new task and add it as a dictionary"""
    task = input("Enter a new task: ").strip()
    if task:
        todos.append({"task": task, "completed": False})
        print(f'Added: "{task}"')
    else:
        print("Task cannot be empty.")


def complete_task():
    """Mark a pending task as completed by changing its "completed" value"""
    pending = get_pending()
    if not pending:
        print("There are no pending tasks.")
        return
    try:
        index = int(input("Enter the number of the task you finished: ")) - 1
        if index >= 0 and index < len(pending):
            pending[index]["completed"] = True  # changes the same dictionary inside todos
            print(f'Well done! "{pending[index]["task"]}" moved to Done.')
        else:
            print("Invalid task number.")
    except ValueError:
        print("Please enter a number.")


# Main program loop
running = True
while running:
    print("\n=== TO-DO MENU (Dictionary) ===")
    print("1. Show tasks")
    print("2. Add a task")
    print("3. Complete a task")
    print("4. Exit")
    choice = input("Choose an option (1-4): ")

    if choice == "1":
        display_lists()
    elif choice == "2":
        add_task()
    elif choice == "3":
        complete_task()
    elif choice == "4":
        print("Goodbye!")
        running = False
    else:
        print("Invalid choice, please pick 1 to 4.")
