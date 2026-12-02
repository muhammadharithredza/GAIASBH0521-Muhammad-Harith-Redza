# Example 7: load the best weights from Example 6 and detect objects in a sample image - results are saved to runs/detect/predict
import os
from ultralytics import YOLO

os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Each training run creates a new folder: train, train2, train3, ... - change this to the run you want
RUN_NAME = "train"
model_path = os.path.join("runs", "detect", RUN_NAME, "weights", "best.pt")
if not os.path.exists(model_path):
    raise SystemExit(f"{model_path} not found. Run example06_training.py first (or change RUN_NAME).")

# Load a custom model
model = YOLO(model_path)

# Predict on an image and save the result
results = model("https://ultralytics.com/images/bus.jpg", save=True)

# Print what was found, then show the image with boxes
for box in results[0].boxes:
    print(f"{model.names[int(box.cls)]}: {float(box.conf):.2f}")
results[0].show()
