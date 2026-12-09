let tmModel = null;
let webcam = null;
let posePrediction = "Waiting for a model";
let confidence = 0;
let poseReady = false;
let busy = false;
let currentPose = null;
let loadButton;

function setup() {
  const c = createCanvas(900, 540);
  c.parent("canvas-holder");
  textFont("system-ui");
  loadButton = document.getElementById("load-model");
  loadButton.addEventListener("click", loadPoseModel);
}

async function loadPoseModel() {
  const input = document.getElementById("model-url");
  const base = input.value.trim();
  const status = document.getElementById("status");
  if (!base.startsWith("https://")) {
    status.textContent = "Please paste the HTTPS shareable URL for your trained Teachable Machine Pose model.";
    return;
  }
  const normalized = base.endsWith("/") ? base : base + "/";
  status.textContent = "Loading your model and requesting camera access…";
  loadButton.disabled = true;
  try {
    tmModel = await tmPose.load(normalized + "model.json", normalized + "metadata.json");
    webcam = new tmPose.Webcam(400, 400, true);
    await webcam.setup();
    await webcam.play();
    poseReady = true;
    status.textContent = "Model loaded. Stand in view of the camera and try each trained pose.";
    requestAnimationFrame(classifyPose);
  } catch (error) {
    status.textContent = "Could not load the model or camera. Check the model URL and allow camera access. " + error.message;
    loadButton.disabled = false;
  }
}

async function classifyPose() {
  if (!poseReady || !webcam || busy) {
    requestAnimationFrame(classifyPose);
    return;
  }
  busy = true;
  try {
    webcam.update();
    const estimation = await tmModel.estimatePose(webcam.canvas);
    const pose = estimation.pose;
    const predictions = await tmModel.predict(estimation.posenetOutput);
    predictions.sort((a, b) => b.probability - a.probability);
    if (predictions.length) {
      posePrediction = predictions[0].className;
      confidence = predictions[0].probability;
    }
    currentPose = pose;
  } catch (error) {
    document.getElementById("status").textContent = "The pose classifier encountered an error: " + error.message;
  }
  busy = false;
  requestAnimationFrame(classifyPose);
}

function draw() {
  background(16, 20, 28);
  noStroke();
  fill(168, 217, 200);
  textAlign(LEFT);
  textSize(22);
  text("Your body, translated into a visual system", 34, 42);
  fill(181, 192, 206);
  textSize(12);
  text("Load your own Teachable Machine model to activate the camera and interaction.", 34, 65);

  if (poseReady && webcam) {
    push();
    translate(width - 34, 100);
    scale(-1, 1);
    image(webcam.canvas, 0, 0, 360, 360);
    pop();
  } else {
    noFill();
    stroke(65, 83, 104);
    rect(34, 100, 360, 360, 16);
    noStroke();
    fill(181, 192, 206);
    textAlign(CENTER, CENTER);
    textSize(15);
    text("Camera preview appears here", 214, 280);
  }

  drawCreativeResponse();
  noStroke();
  fill(168, 217, 200);
  textAlign(LEFT);
  textSize(16);
  text("Detected pose: " + posePrediction, 34, 500);
  fill(181, 192, 206);
  textSize(12);
  text("Confidence: " + (confidence * 100).toFixed(1) + "%", 34, 521);
}

function drawCreativeResponse() {
  const cx = 650, cy = 280;
  const label = posePrediction.toLowerCase();
  const isArms = label.includes("arm") || label.includes("raise");
  const isSquat = label.includes("squat") || label.includes("sit");
  const isStanding = label.includes("stand");
  push();
  translate(cx, cy);
  noFill();
  if (isArms) {
    stroke(168, 217, 200);
    strokeWeight(2);
    for (let i = 0; i < 9; i++) {
      const radius = 35 + i * 17 + sin(frameCount * 0.04 + i) * 5;
      circle(0, 0, radius * 2);
    }
  } else if (isSquat) {
    stroke(235, 164, 112);
    strokeWeight(3);
    for (let i = 0; i < 8; i++) {
      ellipse(0, 0, 95 + i * 25, 22 + i * 8);
    }
  } else if (isStanding) {
    stroke(135, 175, 235);
    strokeWeight(3);
    for (let i = -5; i <= 5; i++) {
      const x = i * 17;
      line(x, -120, x + sin(frameCount * 0.03 + i) * 8, 120);
    }
  } else {
    stroke(90, 112, 139);
    strokeWeight(1.5);
    for (let i = 0; i < 12; i++) {
      const angle = TWO_PI * i / 12;
      line(cos(angle) * 45, sin(angle) * 45, cos(angle) * 150, sin(angle) * 150);
      circle(cos(angle) * 150, sin(angle) * 150, 9);
    }
  }
  pop();
  noStroke();
  fill(181, 192, 206);
  textAlign(CENTER);
  textSize(13);
  text("POSE → VISUAL RESPONSE", cx, 465);
}