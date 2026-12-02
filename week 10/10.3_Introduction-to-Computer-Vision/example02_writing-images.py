# Example 2: read the image in grayscale and save it as a new PNG file (data/Astronaut_gray.png)
import os
import cv2

DATA_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data")
image_path = os.path.join(DATA_PATH, "Astronaut.jpg")

# Grayscale image
image = cv2.imread(image_path, cv2.IMREAD_GRAYSCALE)

# Check if the image was loaded successfully
if image is None:
    print(f"Error: image not found or unable to read: {image_path}")
else:
    # The file extension decides the format (.png, .jpg, ...)
    output_path = os.path.join(DATA_PATH, "Astronaut_gray.png")
    cv2.imwrite(output_path, image)
    print(f"Grayscale image saved to {output_path}")
