# Example 4: rotate an image 45 degrees around its center with getRotationMatrix2D and warpAffine
import os
import cv2 as cv

DATA_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data")
image_path = os.path.join(DATA_PATH, "Astronaut.jpg")

img = cv.imread(image_path)
if img is None:
    raise SystemExit(f"Error: image not found or unable to read: {image_path}")

# Get the dimensions of the image
height, width = img.shape[:2]

# Calculate the center of the image
center = (width // 2, height // 2)

# Rotate by 45 degrees (positive = counter-clockwise)
angle = 45

# cv.getRotationMatrix2D(center, angle, scale) returns a 2x3 affine transformation matrix
# that rotates the image around the given center point by the given angle
rotation_matrix = cv.getRotationMatrix2D(center, angle, 1.0)

# Apply the rotation to the image
rotated_img = cv.warpAffine(img, rotation_matrix, (width, height))

# Display the original and rotated images
cv.imshow("Original Image", img)
cv.imshow("Rotated Image", rotated_img)

# Wait for a key press before closing the windows
cv.waitKey(0)
cv.destroyAllWindows()
