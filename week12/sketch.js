const DATASET = "https://data.ny.gov/resource/wujg-7c2s.json";
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
let averages = { weekday: Array(24).fill(0), weekend: Array(24).fill(0) };
let loaded = false;
let message = "Loading MTA ridership data…";
let hoverInfo = null;

function setup() {
  const c = createCanvas(960, 570);
  c.parent("canvas-holder");
  textFont("system-ui");
  loadData();
}

async function loadData() {
  const end = new Date();
  const start = new Date(end);
  start.setDate(start.getDate() - 30);
  const stamp = d => d.toISOString().slice(0, 19);
  const params = new URLSearchParams({
    "$limit": "50000",
    "$order": "transit_timestamp DESC",
    "$where": "transit_timestamp >= '" + stamp(start) + "'"
  });
  try {
    const response = await fetch(DATASET + "?" + params.toString());
    if (!response.ok) throw new Error("Data service returned " + response.status);
    const rows = await response.json();
    const totals = { weekday: Array(24).fill(0), weekend: Array(24).fill(0) };
    const dates = { weekday: new Set(), weekend: new Set() };
    for (const row of rows) {
      if (!row.transit_timestamp || row.ridership === undefined) continue;
      const date = new Date(row.transit_timestamp);
      const riders = Number(row.ridership);
      if (!Number.isFinite(riders) || Number.isNaN(date.getTime())) continue;
      const day = date.getDay();
      const group = day === 0 || day === 6 ? "weekend" : "weekday";
      totals[group][date.getHours()] += riders;
      dates[group].add(date.toISOString().slice(0, 10));
    }
    for (const group of ["weekday", "weekend"]) {
      const count = Math.max(1, dates[group].size);
      averages[group] = totals[group].map(value => value / count);
    }
    loaded = true;
    message = "Loaded " + rows.length.toLocaleString() + " records from the last 30 days. Averages are calculated across the distinct dates returned for each group.";
    document.getElementById("status").textContent = message;
  } catch (error) {
    message = "Could not load live MTA data. Please refresh and check your connection. " + error.message;
    document.getElementById("status").textContent = message;
  }
}

function draw() {
  background(245, 242, 233);
  const left = 82, right = 35, top = 100, bottom = 100;
  const chartW = width - left - right, chartH = height - top - bottom;
  noStroke();
  fill(38, 51, 45);
  textAlign(LEFT);
  textSize(23);
  text("Two different daily rhythms", left, 38);
  fill(103, 115, 105);
  textSize(12);
  text("Average recorded riders per hour · rolling 30-day window", left, 61);

  if (!loaded) {
    textAlign(CENTER, CENTER);
    textSize(16);
    fill(90, 105, 95);
    text("Waiting for the MTA dataset…", width / 2, height / 2);
    return;
  }

  const maxVal = Math.max(1, ...averages.weekday, ...averages.weekend) * 1.12;
  stroke(210, 207, 194);
  strokeWeight(1);
  for (let i = 0; i <= 4; i++) {
    const y = top + chartH - chartH * i / 4;
    line(left, y, width - right, y);
    noStroke();
    fill(112, 119, 108);
    textAlign(RIGHT, CENTER);
    text((maxVal * i / 4 / 1000).toFixed(0) + "k", left - 12, y);
    stroke(210, 207, 194);
  }

  drawSeries(averages.weekday, maxVal, left, top, chartW, chartH, color(48, 112, 91));
  drawSeries(averages.weekend, maxVal, left, top, chartW, chartH, color(194, 119, 73));

  noStroke();
  fill(48, 112, 91);
  circle(left + 8, height - 54, 10);
  fill(50, 62, 53);
  textAlign(LEFT, CENTER);
  textSize(12);
  text("Weekday", left + 20, height - 54);
  fill(194, 119, 73);
  circle(left + 112, height - 54, 10);
  fill(50, 62, 53);
  text("Weekend", left + 124, height - 54);

  fill(103, 115, 105);
  textAlign(CENTER);
  textSize(11);
  text("Hour of day (24-hour clock)", width / 2, height - 22);
  for (let h = 0; h < 24; h += 2) {
    const x = left + chartW * h / 23;
    fill(103, 115, 105);
    text(String(h).padStart(2, "0"), x, top + chartH + 18);
  }
}

function drawSeries(values, maxVal, left, top, chartW, chartH, col) {
  noFill();
  stroke(col);
  strokeWeight(3);
  beginShape();
  for (let h = 0; h < 24; h++) {
    const x = left + chartW * h / 23;
    const y = top + chartH - (values[h] / maxVal) * chartH;
    vertex(x, y);
  }
  endShape();
  noStroke();
  fill(col);
  for (let h = 0; h < 24; h++) {
    const x = left + chartW * h / 23;
    const y = top + chartH - (values[h] / maxVal) * chartH;
    circle(x, y, 6);
  }
}