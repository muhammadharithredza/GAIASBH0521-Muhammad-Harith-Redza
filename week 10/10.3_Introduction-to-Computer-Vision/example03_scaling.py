# Example 3: scale an image to twice its size with cv.resize and cubic interpolation, and show both
import os
import cv2 as cv

DATA_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data")
image_path = os.path.join(DATA_PATH, "Astronaut.jpg")

img = cv.imread(image_path)
if img is None:
    raise SystemExit(f"Error: image not found or unable to read: {image_path}")

# Extract dimensions, shape returns (height, width, channels)
height, width = img.shape[:2]

# cv.INTER_CUBIC uses a 4x4 pixel neighborhood to calculate the new pixel value (good for enlarging)
# Note: cv.resize takes (width, height), the opposite order of img.shape
res = cv.resize(img, (2 * width, 2 * height), interpolation=cv.INTER_CUBIC)
print(f"Original: {width}x{height}  ->  Resized: {res.shape[1]}x{res.shape[0]}")

# Display the original and resized images
cv.imshow("Original Image", img)
cv.imshow("Resized Image", res)

# Wait for a key press before closing the windows
cv.waitKey(0)
cv.destroyAllWindows()
