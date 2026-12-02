<!-- Setup for 10.4: label your own images in Label Studio and export them in YOLO format for training -->
# 10.4 Label Studio and YOLO

Label Studio is an open-source tool for drawing bounding boxes (labels) on images. YOLO needs one `.txt` label file per image.

## 1. Install and start Label Studio
Use its own virtual environment so its packages do not clash with Ultralytics:
```bash
python -m venv .venv-label
.venv-label\Scripts\activate          # macOS / Linux: source .venv-label/bin/activate
pip install label-studio
label-studio start
```
It opens http://localhost:8080. Sign up with an email and password (stored only on your computer).

## 2. Create a project
**Create Project**, give it a name, then **Labeling Setup > Computer Vision > Object Detection with Bounding Boxes**.
Delete the sample labels and add your own classes, one per line, in the **same order as `data/data.yaml`** (e.g. `helmet`, `gloves`, `vest`, ...).

![Labeling setup with classes](screenshots/01_labeling-setup.png)

## 3. Import images
**Data Import**, drag in your images, then **Save**.

## 4. Label
Open each image, pick a class, and drag a box tightly around every object of that class. Click **Submit** for each image.

![Drawing bounding boxes](screenshots/02_bounding-boxes.png)

## 5. Export in YOLO format
**Export > YOLO** downloads a zip with `images/`, `labels/` and `classes.txt`. Each line in a label file is:
```
class_id x_center y_center width height     (all values 0 to 1, relative to the image size)
```

![Export as YOLO](screenshots/03_export-yolo.png)

## 6. Put the files where data.yaml expects them
```
week 10/
  data/
    data.yaml
    images/train  images/val  images/test
    labels/train  labels/val  labels/test
```
Split roughly 70% train, 20% val, 10% test. Each label file has the same name as its image (`img001.jpg` and `img001.txt`).
Then run `10.5_Fine-Tuning-YOLO/example08_fine-tuning.py`.
