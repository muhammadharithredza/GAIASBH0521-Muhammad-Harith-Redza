# Example 6: train a YOLO object detection model on the small coco8 demo dataset (downloads automatically) for 10 epochs
# Run from anywhere: the script switches to the week 10 folder so the results go to week 10/runs/detect/train
import os
from ultralytics import YOLO

os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Load a model - three options, pick ONE:
# model = YOLO("yolo26n.yaml")                     # build a new model from YAML (starts from zero)
model = YOLO("yolo26n.pt")                          # load a pretrained model (recommended for training)
# model = YOLO("yolo26n.yaml").load("yolo26n.pt")  # build from YAML and transfer the pretrained weights

# Train the model (yolo26n.pt and coco8 are downloaded the first time)
results = model.train(data="coco8.yaml", epochs=10, imgsz=640)
