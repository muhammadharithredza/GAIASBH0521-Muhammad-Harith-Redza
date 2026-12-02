# Example 8: fine-tune a pretrained YOLO model on your own dataset (data/data.yaml, e.g. construction PPE) for 10 epochs
# Put the images and labels in week 10/data first (see 10.4). Results go to week 10/runs/detect/train*
import os
from ultralytics import YOLO

# data.yaml uses "path: .", so run from the week 10 folder
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Load a model - three options, pick ONE:
# model = YOLO("yolo26n.yaml")                     # build a new model from YAML
model = YOLO("yolo26n.pt")                          # load a pretrained model (recommended: fine-tuning reuses what it already knows)
# model = YOLO("yolo26n.yaml").load("yolo26n.pt")  # build from YAML and transfer weights

# Train the model on your dataset
results = model.train(data=os.path.join("data", "data.yaml"), epochs=10, imgsz=640)
