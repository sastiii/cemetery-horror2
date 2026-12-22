"use strict";

// ============================================================================
// Cemetery Path (G0232) - Core Game Foundation
// ============================================================================

const CANVAS_WIDTH = 900;
const CANVAS_HEIGHT = 500;

const GAME_STATES = {
  TITLE: "title",
  PLAYING: "playing",
};

// Level definitions structured to support three playable levels.
const LEVELS = [
  {
    id: 1,
    name: "Level 1: The Outer Gate",
    ambientColor: "#0e1118",
    fogAlpha: 0.25,
    description: "An iron gate creaks behind you.",
  },
  {
    id: 2,
    name: "Level 2: Whispering Graves",
    ambientColor: "#11101a",
    fogAlpha: 0.35,
    description: "The mist thickens between the headstones.",
  },
  {
    id: 3,
    name: "Level 3: The Forgotten Chapel",
    ambientColor: "#150e12",
    fogAlpha: 0.45,
    description: "A faint bell echoes in the dark.",
  },
];

const game = {
  canvas: null,
  ctx: null,
  titleScreen: null,
  startButton: null,
  state: GAME_STATES.TITLE,
  currentLevelIndex: 0,
  lastTimestamp: 0,
  elapsedTime: 0,
  animationFrameId: null,
};

// ----------------------------------------------------------------------------
// Initialization
// ----------------------------------------------------------------------------

function init() {
  game.canvas = document.getElementById("gameCanvas");
  game.ctx = game.canvas.getContext("2d");
  game.titleScreen = document.getElementById("titleScreen");
  game.startButton = document.getElementById("startButton");

  if (!game.canvas || !game.ctx) {
    console.error("Failed to initialize 2D canvas context.");
    return;
  }

  game.canvas.width = CANVAS_WIDTH;
  game.canvas.height = CANVAS_HEIGHT;

  bindEvents();
  loadLevel(0);

  game.lastTimestamp = performance.now();
  game.animationFrameId = requestAnimationFrame(gameLoop);
}

function bindEvents() {
  if (game.startButton) {
    game.startButton.addEventListener("click", startGame);
  }
}

function loadLevel(levelIndex) {
  if (levelIndex < 0 || levelIndex >= LEVELS.length) {
    console.warn(`Invalid level index: ${levelIndex}`);
    return;
  }
  game.currentLevelIndex = levelIndex;
}

function startGame() {
  game.state = GAME_STATES.PLAYING;
  loadLevel(0);

  if (game.titleScreen) {
    game.titleScreen.classList.add("hidden");
  }
}

// ----------------------------------------------------------------------------
// Main Game Loop
// ----------------------------------------------------------------------------

function gameLoop(timestamp) {
  const deltaTime = (timestamp - game.lastTimestamp) / 1000;
  game.lastTimestamp = timestamp;

  update(deltaTime);
  render();

  game.animationFrameId = requestAnimationFrame(gameLoop);
}

// ----------------------------------------------------------------------------
// Update
// ----------------------------------------------------------------------------

function update(deltaTime) {
  game.elapsedTime += deltaTime;

  if (game.state === GAME_STATES.PLAYING) {
    updatePlaying(deltaTime);
  }
}

function updatePlaying(_deltaTime) {
  // Placeholder for level-specific update logic.
}

// ----------------------------------------------------------------------------
// Rendering
// ----------------------------------------------------------------------------

function render() {
  const ctx = game.ctx;
  const currentLevel = LEVELS[game.currentLevelIndex];

  // Clear canvas
  ctx.fillStyle = currentLevel.ambientColor;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  if (game.state === GAME_STATES.TITLE) {
    renderTitleBackground(ctx);
  } else if (game.state === GAME_STATES.PLAYING) {
    renderLevel(ctx, currentLevel);
  }
}

function renderTitleBackground(ctx) {
  // Subtle moonlit horizon silhouette behind the title overlay
  ctx.fillStyle = "#161a24";
  ctx.beginPath();
  ctx.arc(720, 110, 42, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#08090d";
  ctx.fillRect(0, 360, CANVAS_WIDTH, 140);
}

function renderLevel(ctx, level) {
  // Ground
  ctx.fillStyle = "#08090d";
  ctx.fillRect(0, 370, CANVAS_WIDTH, 130);

  // Atmospheric fog band
  ctx.fillStyle = `rgba(180, 185, 200, ${level.fogAlpha * 0.15})`;
  ctx.fillRect(0, 320, CANVAS_WIDTH, 60);

  // Level header HUD
  ctx.fillStyle = "#d8d4cc";
  ctx.font = "18px Georgia, serif";
  ctx.textAlign = "left";
  ctx.fillText(level.name, 24, 36);

  ctx.fillStyle = "#8d868c";
  ctx.font = "italic 14px Georgia, serif";
  ctx.fillText(level.description, 24, 60);
}

window.addEventListener("DOMContentLoaded", init);
