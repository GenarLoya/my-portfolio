---
title: Pixel Hack Stylus — Pixel Art for Android
description: Android app for drawing pixel art with a stylus, with pinch to zoom and two-finger panning.
repo_url: https://github.com/GenarLoya/pixel-hack-stylus
date: 2024-12-26
tags:
  - android
  - stylus
  - pixel-art
  - canvas
  - gestures
technologies:
  - Kotlin
  - Jetpack Compose
  - Material 3
cover: ./images/cover.png
gallery:
  - ./images/screenshot-0.png
---

A small Android app for drawing **pixel art with a stylus**. It is an experiment in handling pen and touch input separately on one Jetpack Compose canvas: the stylus draws, the fingers move the canvas.

## Features

- **Stylus drawing** on a 30 × 20 pixel grid.
- **Pencil and eraser** modes.
- **Separate stylus and finger input**, so touching the screen never leaves a mark.
- **Pinch to zoom** and **two-finger panning**.
- **Live readout** of the canvas position, canvas size, stylus position and scale.

## How it works

Compose reports the type of every pointer, so the app handles each one in its own place:

| Input       | Handled by      | Effect                              |
|-------------|-----------------|-------------------------------------|
| Stylus      | The canvas      | Paints or erases the cell under it  |
| Two fingers | The outer box   | Moves and scales the canvas         |

The zoom factor is the distance between both fingers divided by their previous distance. Stylus positions are divided by the cell size to find the row and column, and anything outside the grid is ignored.
