#!/usr/bin/env python3
"""
Simplified training script for Pneumonia Detection
"""

import os
import fastbook
fastbook.setup_book()

from fastai.vision.all import *
from pathlib import Path

# Set up paths
base_path = Path('chest_xray/chest_xray')
train_path = base_path/'train'

# Check if dataset exists
if not train_path.exists():
    print(f"Training data not found at {train_path}")
    print("Please ensure the dataset is properly organized")
    exit(1)

# Data augmentation and transforms
item_tfms = Resize(224)
batch_tfms = aug_transforms(mult=2)

# Create DataBlock
dblock = DataBlock(
    blocks=(ImageBlock, CategoryBlock),
    get_items=get_image_files,
    get_y=parent_label,
    splitter=RandomSplitter(seed=42, valid_pct=0.2),
    item_tfms=item_tfms,
    batch_tfms=batch_tfms
)

# Create DataLoaders
print("Creating DataLoaders...")
dls = dblock.dataloaders(train_path, bs=32)

# Show batch
print("Data classes:", dls.vocab)
print("Number of training examples:", len(dls.train_ds))
print("Number of validation examples:", len(dls.valid_ds))

# Create learner with ResNet50
print("Creating learner with ResNet50...")
learn = cnn_learner(dls, resnet50, metrics=accuracy)

# Find learning rate
print("Finding learning rate...")
lr_find = learn.lr_find(suggest_funcs=(minimum, steep, valley))
print(f"Suggested learning rate: {lr_find.valley}")

# Train the model
print("Training model...")
learn.fit_one_cycle(5, lr_find.valley)

# Save the model
print("Exporting model...")
learn.export('export.pkl')

print("Training completed! Model saved as export.pkl")
