# Example 1: read an image with OpenCV in three modes (color, grayscale, unchanged) and show them in resizable windows - press any key to close
import os
import cv2

# Build the path from this script's folder, so it works no matter where you run it from
DATA_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data")
image_path = os.path.join(DATA_PATH, "Astronaut.jpg")

# Decode in three different modes
image01 = cv2.imread(image_path, cv2.IMREAD_COLOR)      # 3 channels (BGR)
image02 = cv2.imread(image_path, cv2.IMREAD_GRAYSCALE)  # 1 channel
image03 = cv2.imread(image_path, cv2.IMREAD_UNCHANGED)  # as stored, including any alpha channel

# Check if the image was loaded successfully (imread returns None instead of raising an error)
if image01 is None:
    raise SystemExit(f"Error: image not found or unable to read: {image_path}")
print("Image loaded successfully!")
print("Color shape:", image01.shape, "| Grayscale shape:", image02.shape, "| Unchanged shape:", image03.shape)

# Make the windows resizable and a reasonable size
for name in ("Color Image", "Grayscale Image", "Unchanged Image"):
    cv2.namedWindow(name, cv2.WINDOW_NORMAL)
    cv2.resizeWindow(name, 600, 600)

# Display all three images
cv2.imshow("Color Image", image01)
cv2.imshow("Grayscale Image", image02)
cv2.imshow("Unchanged Image", image03)

# Wait for a key press before closing the windows
cv2.waitKey(0)
cv2.destroyAllWindows()
