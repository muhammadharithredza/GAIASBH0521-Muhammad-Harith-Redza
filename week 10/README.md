# Week 10: Computer Vision and YOLO

| Folder | What is inside |
| --- | --- |
| `10.3_Introduction-to-Computer-Vision` | OpenCV: read, write, scale, rotate; scikit-image restoration. Needs `data/Astronaut.jpg` |
| `10.4_Label-Studio-and-YOLO` | Label Studio guide, YOLO training on coco8 (Example 6) and prediction (Example 7) |
| `10.5_Fine-Tuning-YOLO` | Fine-tuning on your own dataset (Example 8) and validation (Example 9) |
| `data/data.yaml` | Dataset config (12 construction PPE classes). Put `images/` and `labels/` next to it |

The dataset, `runs/` and the `.pt` weights are not included (too big). Ultralytics downloads `yolo26n.pt` and coco8 automatically the first time.

## Set up (once, in the week 10 folder)
```bash
cd "week 10"
python -m venv venv
venv\Scripts\activate          # macOS / Linux: source venv/bin/activate
pip install -r requirements.txt
```

## Run
```bash
python 10.3_Introduction-to-Computer-Vision/example01_reading-images.py   # press any key to close the windows
python 10.4_Label-Studio-and-YOLO/example06_training.py
python 10.4_Label-Studio-and-YOLO/example07_predict.py
python 10.5_Fine-Tuning-YOLO/example08_fine-tuning.py
python 10.5_Fine-Tuning-YOLO/example09_validation.py
```
The YOLO scripts switch to the week 10 folder themselves, so `runs/` is always created there. Training on a CPU is slow; 10 epochs on coco8 takes a few minutes.
