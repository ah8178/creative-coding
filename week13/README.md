# Week 13 — Working with Models: Movement as Data

## Concept
This project explores how a machine-learning model interprets human movement. A Teachable Machine Pose classifier is trained to recognize three poses and maps each class to a visual response in p5.js.

- **Standing:** upright animated lines.
- **Squatting:** compressed elliptical forms.
- **Arms Raised:** expanding concentric circles.

## Train and connect your model
1. Open [Google Teachable Machine](https://teachablemachine.withgoogle.com/).
2. Choose **Pose Project**.
3. Create three classes with these exact names: `Standing`, `Squatting`, and `Arms Raised`.
4. Capture a large dataset for each class. Include examples from several different people, not only yourself, and vary distance, lighting, clothing, body shape, and camera framing. Ask participants for permission before recording them.
5. Train the model and test it with examples that were not used during training.
6. Choose **Export Model**, upload/share the model, and copy the shareable model URL.
7. Open the Week 13 page, paste the URL into the model field, and select **Load model**.
8. Allow camera access and test the three poses.

The page expects the standard Teachable Machine Pose model URL, which contains `model.json` and `metadata.json`. A trained model URL is intentionally not included here because the model must be trained and exported by the student.

## Reflection prompts
- Which pose was easiest for the model to recognize?
- When did it confuse two classes?
- How did camera angle, lighting, or distance affect classification?
- What information about the body is lost when movement is converted into a class label?

## Tools
- [Google Teachable Machine](https://teachablemachine.withgoogle.com/)
- [Teachable Machine community examples](https://github.com/googlecreativelab/teachablemachine-community)
- [p5.js](https://p5js.org/)

## Important limitation
The interaction depends on a student-trained model and browser camera permission. Classification accuracy depends on the examples used during training. The visual output is an interpretation of the model's label, not a complete understanding of a person's movement.