# Example 9: validate the fine-tuned model (mAP scores) and predict on a random image from the validation set
import os
import random
from ultralytics import YOLO

os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Change RUN_NAME to the folder Example 8 created (train, train2, train3, ...)
RUN_NAME = "train"
model_path = os.path.join("runs", "detect", RUN_NAME, "weights", "best.pt")
if not os.path.exists(model_path):
    raise SystemExit(f"{model_path} not found. Run example08_fine-tuning.py first (or change RUN_NAME).")

# Load the custom model
model = YOLO(model_path)

# Validate the model: no arguments needed, the dataset and settings are remembered from training
metrics = model.val()
print("mAP50-95:", metrics.box.map)
print("mAP50:   ", metrics.box.map50)
print("mAP75:   ", metrics.box.map75)
print("mAP50-95 per class:")
for class_id, score in enumerate(metrics.box.maps):
    print(f"  {model.names[class_id]}: {score:.3f}")

# Predict on a random image from the validation set
val_images_path = os.path.join("data", "images", "val")
images = [f for f in os.listdir(val_images_path) if f.lower().endswith(('.jpg', '.jpeg', '.png', '.bmp', '.tiff'))]
if images:
    random_image = random.choice(images)
    image_path = os.path.join(val_images_path, random_image)
    print(f"Predicting on random validation image: {image_path}")
    results = model(image_path, save=True)
    results[0].show()
else:
    print("No images found in the validation set.")
