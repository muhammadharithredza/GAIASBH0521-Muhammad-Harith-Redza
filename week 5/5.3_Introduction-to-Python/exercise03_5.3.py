# Exercise 3: To-Do List - a menu to show, add and complete tasks, move finished tasks to a Done list, show counts, and exit
todos = []
completed_tasks = []

# Add initial tasks
todos.append("Learn Python")
todos.append("Practice coding")
todos.append("Take a break")


def display_lists():
    """Display both to-do and completed task lists with counts"""
    print("\nPending Tasks:")
    if not todos:
        print("No tasks yet.")
    for index, task in enumerate(todos, 1):
        print(f"{index}. {task}")

    print("\nDone Tasks:")
    if not completed_tasks:
        print("No tasks yet.")
    for index, task in enumerate(completed_tasks, 1):
        print(f"{index}. {task}")

    print("\n--- Summary ---")
    print(f"Pending : {len(todos)} tasks")
    print(f"Done    : {len(completed_tasks)} tasks")


def add_task():
    """Ask user for a new task and add it to the to-do list"""
    task = input("Enter a new task: ").strip()
    if task:
        todos.append(task)
        print(f'Added: "{task}"')
    else:
        print("Task cannot be empty.")


def complete_task():
    """Mark a task as complete and move it to the completed list"""
    if not todos:
        print("There are no pending tasks.")
        return
    try:
        index = int(input("Enter the number of the task you finished: ")) - 1
        if index >= 0 and index < len(todos):
            task = todos.pop(index)
            completed_tasks.append(task)
            print(f'Well done! "{task}" moved to Done.')
        else:
            print("Invalid task number.")
    except ValueError:
        print("Please enter a number.")


# Main program loop
running = True
while running:
    print("\n=== TO-DO MENU ===")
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
