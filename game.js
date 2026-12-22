const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");
const gameShell = document.querySelector(".game-shell");

const massEl = document.querySelector("#mass");
const scoreEl = document.querySelector("#score");
const stageEl = document.querySelector("#stage");
const timeEl = document.querySelector("#time");
const comboEl = document.querySelector("#combo");
const rankEl = document.querySelector("#rank");
const stabilityEl = document.querySelector("#stability");
const spinEl = document.querySelector("#spin");
const spinLabelEl = document.querySelector("#spinLabel");
const spinBarEl = document.querySelector("#spinBar");
const zoneEl = document.querySelector("#zone");
const leaderboardEl = document.querySelector("#leaderboard");
const eventFeedEl = document.querySelector("#eventFeed");
const notorietyEl = document.querySelector("#notoriety");
const notorietyStarsEl = document.querySelector("#notorietyStars");
const notorietyBarEl = document.querySelector("#notorietyBar");
const notorietyLevelEl = document.querySelector("#notorietyLevel");
const soundtrackEl = document.querySelector("#soundtrack");
const clashEl = document.querySelector("#clash");
const clashMarkerEl = document.querySelector("#clashMarker");
const clashStatusEl = document.querySelector("#clashStatus");
const clashSequenceEl = document.querySelector("#clashSequence");
const tutorialPromptEl = document.querySelector("#tutorialPrompt");
const tutorialStepEl = document.querySelector("#tutorialStep");
const tutorialTitleEl = document.querySelector("#tutorialTitle");
const tutorialTextEl = document.querySelector("#tutorialText");
const tutorialContinueButton = document.querySelector("#tutorialContinue");
const tutorialSkipButton = document.querySelector("#tutorialSkip");
const campaignObjectiveEl = document.querySelector("#campaignObjective");
const campaignChapterEl = document.querySelector("#campaignChapter");
const campaignObjectiveTitleEl = document.querySelector("#campaignObjectiveTitle");
const campaignObjectiveTextEl = document.querySelector("#campaignObjectiveText");
const campaignAnomalyEl = document.querySelector("#campaignAnomaly");
const campaignRouteEl = document.querySelector("#campaignRoute");
const campaignFlowValueEl = document.querySelector("#campaignFlowValue");
const campaignFlowBarEl = document.querySelector("#campaignFlowBar");
const mapViewportEl = document.querySelector("#mapViewport");
const mapCanvas = document.querySelector("#mapCanvas");
const mapCtx = mapCanvas.getContext("2d");
const overlay = document.querySelector("#overlay");
const overlayKicker = document.querySelector("#overlayKicker");
const overlayTitle = document.querySelector("#overlayTitle");
const overlaySubtitle = document.querySelector("#overlaySubtitle");
const startButton = document.querySelector("#start");
const randomMapButton = document.querySelector("#randomMap");
const solarMapButton = document.querySelector("#solarMap");
const campaignMapButton = document.querySelector("#campaignMap");
const combatTestMapButton = document.querySelector("#combatTestMap");
const experimentsMapButton = document.querySelector("#experimentsMap");
const experimentMenuEl = document.querySelector("#experimentMenu");
const experimentGridEl = document.querySelector("#experimentGrid");
const experimentBackButton = document.querySelector("#experimentBack");
const campaignTutorialButton = document.querySelector("#campaignTutorial");
const mapMenuEl = document.querySelector(".map-menu");
const campaignLevelMenuEl = document.querySelector("#campaignLevelMenu");
const campaignLevelGridEl = document.querySelector("#campaignLevelGrid");
const campaignLevelBackButton = document.querySelector("#campaignLevelBack");
const campaignContinueButton = document.querySelector("#campaignContinue");
const campaignGalaxyCanvas = document.querySelector("#campaignGalaxyCanvas");
const multiplayerEnabledInput = document.querySelector("#multiplayerEnabled");
const multiplayerNameInput = document.querySelector("#multiplayerName");
const multiplayerRoomInput = document.querySelector("#multiplayerRoom");
const multiplayerStatusEl = document.querySelector("#multiplayerStatus");
const audioButton = document.querySelector("#audioToggle");
const menuAudioButton = document.querySelector("#menuAudio");
const pauseButton = document.querySelector("#pause");
const restartButton = document.querySelector("#restart");
const pulseButton = document.querySelector("#pulse");
const dashButton = document.querySelector("#dash");
const repulsionButton = document.querySelector("#repulsion");
const flipSpinButton = document.querySelector("#flipSpin");
const launchMissileButton = document.querySelector("#launchMissile");
const absorptionBufferEl = document.querySelector("#absorptionBuffer");
const bufferWarningEl = document.querySelector("#bufferWarning");
const bufferCapacityEl = document.querySelector("#bufferCapacity");
const bufferTrackEl = document.querySelector("#bufferTrack");
const bufferGreenEl = document.querySelector("#bufferGreen");
const bufferNeutralEl = document.querySelector("#bufferNeutral");
const bufferRedEl = document.querySelector("#bufferRed");
const increaseSpinButton = document.querySelector("#increaseSpin");
const craftProjectileButton = document.querySelector("#craftProjectile");

const randomWorld = { width: 16000, height: 16000 };
const solarWorld = { width: 20000, height: 20000 };
const tutorialWorld = { width: 1800, height: 1300 };
const campaignWorld = { width: 7200, height: 7200 };
const outerReachExperimentWorld = { width: 14000, height: 14000 };
const combatTestWorld = { width: 2600, height: 1600 };
const world = { width: randomWorld.width, height: randomWorld.height };
const campaignSectorDefinitions = [
  { name: "Outer Reach", anchor: "Outer galactic disk", baseMass: 28, rivalCount: 2, rivalMass: [0.72, 0.84], palette: ["#7186a6", "#a9c3dc", "#dce9f4"], sky: ["#01030a", "#050b16", "#080611", "#020207"], matterKinds: ["iceBody", "asteroid", "comet"], landmark: "Wayfarer" },
  { name: "Perseus Passage", anchor: "Perseus Arm", baseMass: 60, rivalCount: 2, rivalMass: [0.78, 0.92], palette: ["#4a79b8", "#78b8dc", "#b9ecff"], sky: ["#010611", "#07182c", "#0a1028", "#02040c"], matterKinds: ["comet", "iceBody", "debris"], landmark: "Blue Lantern" },
  { name: "Orion Spur", anchor: "Orion Spur", baseMass: 120, rivalCount: 3, rivalMass: [0.8, 0.96], palette: ["#4f8f78", "#75d6a8", "#d1ffe9"], sky: ["#020a0b", "#09231f", "#101b24", "#03070a"], matterKinds: ["asteroid", "debris", "moon"], landmark: "The Nursery" },
  { name: "Sagittarius Corridor", anchor: "Inner spiral disk", baseMass: 240, rivalCount: 3, rivalMass: [0.84, 1], palette: ["#8d5ca8", "#c48be0", "#f1c8ff"], sky: ["#08030f", "#241033", "#1b0c2a", "#06020a"], matterKinds: ["nebula", "comet", "asteroid"], landmark: "Violet Crossing" },
  { name: "Galactic Bar", anchor: "Milky Way central bar", baseMass: 480, rivalCount: 4, rivalMass: [0.86, 1.03], palette: ["#a86d3f", "#e5a45d", "#ffe1a8"], sky: ["#0c0602", "#2b1609", "#26100b", "#080302"], matterKinds: ["asteroid", "moon", "planet"], landmark: "Bar Lantern" },
  { name: "Central Bulge", anchor: "Central stellar bulge", baseMass: 960, rivalCount: 4, rivalMass: [0.9, 1.06], palette: ["#b5524f", "#f08068", "#ffd0ad"], sky: ["#100403", "#32100d", "#2b1510", "#090302"], matterKinds: ["moon", "planet", "debris"], landmark: "Ancient Crown" },
  { name: "The Core", anchor: "Sagittarius A*", baseMass: 1920, rivalCount: 5, rivalMass: [0.92, 1.1], palette: ["#d7b45a", "#fff09a", "#ffffff"], sky: ["#080500", "#2d2107", "#241407", "#050300"], matterKinds: ["planet", "moon", "asteroid"], landmark: "Galactic Heart" },
];
let currentCampaignSectorIndex = 0;
let campaignCarryMass = null;
let campaignContinuePending = false;
let campaignFinaleComplete = false;
let campaignAdaptations = { momentum: 0, appetite: 0, control: 0 };
const solarEarthMapRadius = 20;
const solarStartBlackHoleRadius = solarEarthMapRadius / 100;
const comboWindow = 2.3;
const finalTargetMass = 820;
const baselineDecayRate = 0.00018;
const instabilityMassThreshold = 420;
const campaignAbsorptionBufferCapacity = 48;
const campaignAbsorptionParticleMass = 12;
const campaignAbsorptionProcessingSeconds = 1.7;
const campaignAbsorptionBatchSpreadSeconds = 0.9;
const campaignBufferEjectionGrace = 2.5;
const craftedProjectileGravityGrace = 2.5;
const craftedProjectileCoreMassCost = 6;
const craftedProjectileRecipe = { increase: 1, neutral: 1, decrease: 1 };
const craftedProjectileBlackHoleDamageRatio = 0.08;
const craftedProjectileMinimumDamage = 4;
const campaignSpinDecayRate = 0.00045;
const maximumBlackHoleSpin = 3.5;
const cameraZoomOutRadiusRatio = 0.3;
const experimentCameraZoomOutRadiusRatio = 0.115;
const campaignAbilityCosts = {
  pulse: { red: 1, massRatio: 0.018, minimumMass: 0.75 },
  dash: { red: 1, massRatio: 0.024, minimumMass: 1 },
  repulsion: { red: 2, massRatio: 0.035, minimumMass: 1.5 },
};
const defenseBeamChargeTime = 1.85;
const notorietyThreshold = 6;
const keys = new Set();
const pointer = {
  x: 0,
  y: 0,
};
const spinGesture = {
  lastTapAt: -Infinity,
  x: 0,
  y: 0,
};
const spinGestureWindowMs = 340;
const spinGestureMaxDistance = 54;

const audio = {
  context: null,
  master: null,
  ambientGain: null,
  muted: false,
  unlocked: false,
};
const audioMasterVolume = 0.42;
const soundtrackVolume = 0.18;
const blackHoleHybridAssetVersion = "20260628-hybrid-v2";
const spriteSources = {
  asteroid: "assets/sprites/asteroid.png",
  blackHoleHybrid: "assets/sprites/black-hole-hybrid.png",
  blackHoleMergerShock: "assets/sprites/black-hole-merger-shock.png",
  comet: "assets/sprites/comet.png",
  craftedProjectile: "assets/sprites/crafted-projectile.png",
  gasGiant: "assets/sprites/gas-giant.png",
  hunterAlien: "assets/sprites/hunter-alien.png",
  hunterStarship: "assets/sprites/hunter-starship.png",
  planet: "assets/sprites/planet.png",
  satellite: "assets/sprites/satellite.png",
  alienSatellite: "assets/sprites/alien-satellite.png",
  missile: "assets/sprites/anti-matter-missile.png",
  spaceStation: "assets/sprites/space-station.png",
};
const spriteImages = Object.fromEntries(
  Object.entries(spriteSources).map(([key, source]) => {
    const image = new Image();
    image.src = key === "blackHoleHybrid" ? `${source}?v=${blackHoleHybridAssetVersion}` : source;
    return [key, image];
  }),
);
const blackHoleWhirlpoolSprites = new Map();
spriteImages.blackHoleHybrid.addEventListener("load", () => blackHoleWhirlpoolSprites.clear());

function blackHoleHybridReady() {
  const image = spriteImages.blackHoleHybrid;
  return image.complete && image.naturalWidth > 0;
}

let width = 0;
let height = 0;
let dpr = 1;
let lastTime = 0;
let running = false;
let paused = false;
let endState = null;
let deathAnimation = null;
let cameraShake = 0;
let raceTime = 0;
let comboTimer = 0;
let comboMultiplier = 1;
let dangerPulse = 0;
let finalTarget = null;
let eventMessages = [];
let eventId = 0;
let lastLeaderboardMarkup = "";
let lastEventFeedMarkup = "";
let pendingAbsorptionEjections = [];
let whiteHoleStormTimer = 22;
let whiteHoleStormActive = 0;
let anchorSpawned = false;
let hawkingWarned = false;
let overgrowthInstability = 0;
let instabilityWarned = false;
let lastInstabilityBurst = 0;
let clash = null;
let playerSolidContacts = [];
let selectedMap = "random";
let campaignExperimentMode = null;
const campaignExperimentProfiles = {
  apex: {
    title: "Apex Ecosystem", color: "#ff667d", goal: "Trigger the crown collapse, then outgrow or defeat Cinder Apex.",
    description: "Eight rival weight classes compete while starbreakers create a late apex predator.",
    rivalScales: [0.35, 0.45, 0.55, 0.68, 0.8, 0.9, 1, 1.12, 1.35, 1.8, 3, 4.5, 7, 12], matterMultiplier: 1.45, fieldCount: 700,
  },
  feast: {
    title: "Comet Feast", color: "#75f6d0", goal: "Reach 240 mass before the 100-second feast ends.",
    description: "Dense comet streams, many edible scavengers, and immediate visible growth.",
    rivalScales: [0.25, 0.32, 0.4, 0.48, 0.56, 0.65, 0.72, 0.8, 0.88, 0.96, 1.05, 1.15], matterMultiplier: 2.25, fieldCount: 950, timeLimit: 100, targetMass: 240,
  },
  rally: {
    title: "Portal Rally", color: "#c792ff", goal: "Chain eight Light Gate jumps before 90 seconds expire.",
    description: "A navigation time trial about momentum, route choice, and cross-map shortcuts.",
    rivalScales: [0.45, 0.58, 0.7, 0.82, 0.94, 1.05, 1.18, 1.35], matterMultiplier: 1.5, fieldCount: 650, timeLimit: 90, targetJumps: 8,
  },
  gauntlet: {
    title: "Predator Gauntlet", color: "#ff9d5c", goal: "Survive 120 seconds while hunting rivals escalate.",
    description: "Combat-heavy survival where Dash, Pulse, Repulsion, and spin reads matter.",
    rivalScales: [0.55, 0.68, 0.8, 0.92, 1.05, 1.18, 1.35, 1.55, 1.8, 2.2, 3.1, 4.5], matterMultiplier: 1.65, fieldCount: 750, timeLimit: 120,
  },
  siege: {
    title: "Starbreaker Siege", color: "#ffcf5a", goal: "Survive the six-impact collapse and defeat the newborn apex.",
    description: "Four starbreakers bombard the crown while defenders and predators collide around it.",
    rivalScales: [0.45, 0.58, 0.7, 0.82, 0.95, 1.08, 1.22, 1.4, 1.7, 2.1, 3.2, 5], matterMultiplier: 1.65, fieldCount: 800, timeLimit: 150,
  },
};

function activeCampaignExperimentProfile() {
  return campaignExperimentMode ? campaignExperimentProfiles[campaignExperimentMode] || null : null;
}

function campaignExperimentActive(mode = null) {
  return Boolean(activeCampaignExperimentProfile()) && (!mode || campaignExperimentMode === mode);
}

function combatTestActive() {
  return selectedMap === "combat" && !tutorialActive;
}

function campaignCombatRulesEnabled() {
  return campaign.active || combatTestActive();
}
// Heavy civilization hazards remain out of the campaign until their authored
// encounters are ready. Rival black holes are part of every sector's core race.
const campaignCivilizationEncountersEnabled = false;
const campaignSaveKey = "intd_campaign_v1";
const campaign = {
  active: false,
  objectiveIndex: 0,
  capturedMissiles: 0,
  launchedMissiles: 0,
  createdBlackHoles: 0,
  rivalAbsorbed: false,
  rivalOutgrown: false,
  exit: null,
  portalRevealed: false,
  collapsibleStar: null,
  completed: false,
  completionTime: 0,
  beltBreaches: [],
  sectorEntryMass: campaignSectorDefinitions[0].baseMass,
  navigationRoute: null,
  navigationRouteCooldown: 0,
  navigationAnomaly: "Galactic current",
  navigationFlow: 0,
  navigationSurges: 0,
  routeTime: {},
  rivalsDefeated: 0,
  bufferOverflows: 0,
  sectorIntroTimer: 0,
  centerContestActive: false,
  centerControl: 0,
  centerControlRequired: 6,
  centerClaimed: false,
  centerContested: false,
  experimentElapsed: 0,
  experimentPortalJumps: 0,
  experimentBossSpawned: false,
  experimentBossDefeated: false,
  experimentComplete: false,
  experimentSiegeStallTimer: 0,
  experimentSiegeLastStability: null,
};

const campaignSystemCenter = { x: campaignWorld.width / 2, y: campaignWorld.height / 2 };
const campaignRegions = [
  { name: "Outer Orbit", minRadius: 1550, requiredMass: 60 },
  { name: "Planetary Ring", minRadius: 820, requiredMass: 85 },
  { name: "Inner System", minRadius: 0, requiredMass: Infinity },
];
const campaignBeltSpecs = [
  { radius: 1550, requiredMass: 60, asteroidCount: 176 },
  { radius: 820, requiredMass: 85, asteroidCount: 96 },
];
let tutorialActive = false;
let tutorialKind = "general";
let tutorialPaused = false;
let tutorialStepIndex = 0;
let tutorialStepElapsed = 0;
let tutorialStepCompleteTimer = 0;
let tutorialReturnMap = "random";
let tutorialStartX = 0;
let tutorialPulseAsteroidsSpawned = false;
let tutorialSwallowAsteroidSpawned = false;
let tutorialAsteroidSwallows = 0;
let tutorialDashUsed = false;
let tutorialRepulsionUsed = false;
let tutorialSpinFlipped = false;
let tutorialClashWon = false;
let tutorialClashRivalLaunched = false;
let tutorialAlertTriggered = false;
let tutorialSatellitesSpawned = false;
let tutorialHunterObserved = false;
let tutorialMissilesSpawned = false;
let tutorialMissilesShattered = 0;
let tutorialReadyForRealMap = false;
let tutorialStepActionStarted = false;
let tutorialAdvanceDelayTimer = null;

const player = {
  x: world.width / 2,
  y: world.height / 2,
  vx: 0,
  vy: 0,
  mass: 12,
  radius: 20,
  score: 0,
  invulnerable: 0,
  whiteHoleCooldown: 0,
  tideCooldown: 0,
  spin: 0,
  visualSpinSign: 1,
  phase: 0,
  lastMoveX: 1,
  lastMoveY: 0,
};

let entities = [];
let particles = [];
let swallowAnimations = [];
let blackHoleCollisionAnimations = [];
let singularitySplitAnimations = [];
let breakupFragments = [];
let hunterWreckAnimations = [];
let playerRepulsionHitBodies = new Set();
let playerRepulsionWaveFresh = false;
let rivals = [];
let whiteHoles = [];
let quantumAnchors = [];
let wormholes = [];
let darkMatterCurrents = [];
let campaignNavigationRoutes = [];
let campaignNavigationLandmarks = [];
let campaignSystemRings = [];
let accretionDisks = [];
let gammaBursts = [];
let vacuumBubbles = [];
let quasars = [];
let magnetars = [];
let stars = [];
let nebulaClouds = [];
let ambientStarLayers = [];
let ambientGalaxyLayers = [];
let satelliteSwallows = 0;
let civilizationAwareness = 0;
let threatStars = 0;
let alertMode = "awareness";
let threatGraceTimer = 0;
let threatDecayTimer = 0;
let hunterCraft = null;
let hunterMissiles = [];
let craftedProjectiles = [];
let projectileImpactEffects = [];
let nextOrdnanceOrder = 1;
let pendingStellarCollapses = [];
let defenseBeams = [];
let earthDefenseOffline = false;

const multiplayer = {
  socket: null,
  id: null,
  peers: new Map(),
  sendTimer: 0,
  reconnectTimer: 0,
  reconnectAttempts: 0,
  intentionalClose: false,
  connectedRoom: "",
};

const playerMinimumMass = 12;
const antiMatterMissileDodgePadding = 85;
const hunterMissileReloadTime = 6.2;
const campaignMissileSpeedScale = 0.72;
const randomMapRivalCount = 10;
const solarMapRivalCount = 4;
const antiMatterMissileScoreLossRatio = 0.18;
const repulsionMassCostRatio = 0.035;
const disruptedMissileFuseDuration = 8;
const disruptedMissileBlastRadius = 360;
const disruptedMissileCenterDamage = 0.18;
const disruptedMissileEdgeDamage = 0.05;
const swallowedMissileMass = 2;
const solidStarKinds = new Set(["star", "binaryStar", "neutronStar", "galacticCore"]);

const tiers = [
  { name: "Quantum Speck", mass: 0, color: "#75f6d0" },
  { name: "Dust Eater", mass: 18, color: "#9fffe6" },
  { name: "Pebble Well", mass: 36, color: "#d7e1ee" },
  { name: "Asteroid Maw", mass: 62, color: "#b8a99b" },
  { name: "Moon Snare", mass: 95, color: "#ffd166" },
  { name: "Orbital Predator", mass: 135, color: "#84d7ff" },
  { name: "Planet Breaker", mass: 185, color: "#8ee86f" },
  { name: "Gas Giant Reaper", mass: 255, color: "#d9b26f" },
  { name: "Stellar Wound", mass: 340, color: "#ffae58" },
  { name: "Nova Maw", mass: 440, color: "#ffcf5a" },
  { name: "Event Horizon", mass: 560, color: "#ff7a70" },
  { name: "Dark Star", mass: 720, color: "#c792ff" },
  { name: "Galactic Devourer", mass: 920, color: "#edf4ff" },
  { name: "Local Group Terror", mass: 1160, color: "#75f6d0" },
  { name: "Cluster Reaper", mass: 1450, color: "#84d7ff" },
  { name: "Supercluster Maw", mass: 1800, color: "#c792ff" },
  { name: "Cosmic Web Tear", mass: 2250, color: "#ffcf5a" },
  { name: "Observable Hunger", mass: 2800, color: "#ff7a70" },
  { name: "Universe Eater", mass: 3500, color: "#edf4ff" },
  { name: "Reality Sink", mass: 4400, color: "#ffffff" },
];

const spawnTypes = [
  { kind: "dust", mass: [2, 6], radius: [4, 8], color: "#9fffe6", count: 62 },
  { kind: "debris", mass: [6, 14], radius: [7, 12], color: "#b6c5d7", count: 26 },
  { kind: "comet", mass: [12, 26], radius: [10, 16], color: "#84d7ff", count: 22 },
  { kind: "satellite", mass: [8, 18], radius: [8, 14], color: "#d7e1ee", count: 14 },
  { kind: "alienSatellite", mass: [14, 30], radius: [12, 20], color: "#c792ff", count: 8 },
  { kind: "asteroid", mass: [20, 44], radius: [14, 24], color: "#b8a99b", count: 30 },
  { kind: "moon", mass: [48, 90], radius: [18, 42], color: "#d9d7c9", count: 18 },
  { kind: "planet", mass: [96, 190], radius: [30, 72], color: ["#69d38d", "#4ea7ff", "#d9b26f", "#d86f4f", "#75d6d4", "#8d7aff"], count: 13 },
  { kind: "planet", visualFamily: "crystal", mass: [110, 210], radius: [34, 76], color: "#3dd9ff", count: 8 },
  { kind: "planet", visualFamily: "living", mass: [130, 240], radius: [38, 86], color: "#7ac46a", count: 6 },
  { kind: "planet", visualFamily: "city", mass: [120, 230], radius: [36, 82], color: "#6f7c8d", count: 6 },
  { kind: "planet", visualFamily: "lava", mass: [150, 280], radius: [38, 88], color: "#ff7a40", count: 6 },
  { kind: "planet", visualFamily: "ocean", mass: [100, 210], radius: [36, 84], color: "#1f8fcf", count: 7 },
  { kind: "planet", visualFamily: "machine", mass: [160, 300], radius: [40, 90], color: "#9aa7b7", count: 5 },
  { kind: "moon", visualFamily: "hiveMoon", mass: [70, 130], radius: [24, 50], color: "#c792ff", count: 5 },
  { kind: "moon", visualFamily: "crystal", mass: [56, 118], radius: [22, 48], color: "#75f6d0", count: 5 },
  { kind: "ringedPlanet", mass: [150, 250], radius: [44, 80], color: "#d7a86f", count: 8 },
  { kind: "ringedPlanet", visualFamily: "shardRing", mass: [190, 330], radius: [50, 96], color: "#84d7ff", count: 5 },
  { kind: "gasGiant", mass: [210, 360], radius: [58, 104], color: ["#e98a56", "#d9b26f", "#75d6d4", "#b982ff"], count: 7 },
  { kind: "gasGiant", visualFamily: "auroraGiant", mass: [260, 440], radius: [66, 118], color: "#75f6d0", count: 4 },
  { kind: "gasGiant", visualFamily: "stormGiant", mass: [280, 470], radius: [68, 124], color: "#ff7a70", count: 4 },
  { kind: "star", mass: [390, 560], radius: [82, 112], color: ["#ffd36b", "#fff1a3", "#ff9f5f"], count: 5 },
  { kind: "spaceStation", mass: [70, 125], radius: [28, 42], color: "#ced9e8", count: 5 },
  { kind: "nebula", mass: [55, 120], radius: [56, 86], color: ["#75f6d0", "#c792ff", "#ff7a70"], count: 5 },
  { kind: "binaryStar", mass: [520, 720], radius: [72, 92], color: "#fff1a3", count: 2 },
  { kind: "supernovaRemnant", mass: [280, 460], radius: [72, 100], color: "#ff7a70", count: 3 },
  { kind: "neutronStar", mass: [580, 760], radius: [46, 60], color: "#a6d8ff", count: 2 },
];

const rivalPalette = ["#ff7a70", "#c792ff", "#ffcf5a", "#77a7ff"];
const rivalNames = [
  "Void_bot",
  "Nova_bot",
  "Orbit_bot",
  "Lag_bot",
  "Munch_bot",
  "Event_bot",
  "Dark_bot",
  "Clutch_bot",
  "Grav_bot",
  "Neb_bot",
  "Qsar_bot",
  "Astra_bot",
  "Yoink_bot",
  "Scope_bot",
  "Worm_bot",
  "Tiny_bot",
];

const zones = [
  { name: "Dust Field", radius: 900, color: "#75f6d0" },
  { name: "Asteroid Belt", radius: 1700, color: "#d7e1ee" },
  { name: "Planetary System", radius: 2450, color: "#ffd166" },
  { name: "Stellar Core", radius: Infinity, color: "#ff7a70" },
];

const abilities = {
  pulse: { cooldown: 0, maxCooldown: 7, active: 0 },
  dash: { cooldown: 0, maxCooldown: 4.5, active: 0 },
  repulsion: { cooldown: 0, maxCooldown: 9, active: 0 },
};

const whiteHoleColors = ["#edf4ff", "#a6d8ff", "#ffd166"];
const cosmicEvents = {
  bigBangTimer: 28,
  bigBangWave: null,
  darkEnergyTimer: 38,
  darkEnergyActive: 0,
  inflationZones: [],
};

function resize() {
  const rect = canvas.getBoundingClientRect();
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = Math.max(1, Math.floor(rect.width));
  height = Math.max(1, Math.floor(rect.height));
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function randomBlackHoleSpin() {
  const direction = Math.random() < 0.5 ? -1 : 1;
  return direction * randomBetween(0.22, 1);
}

function clamp(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}

function finiteNumber(value, fallback = 0) {
  return Number.isFinite(value) ? value : fallback;
}

function easeOutCubic(value) {
  return 1 - Math.pow(1 - clamp(value, 0, 1), 3);
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function addCameraShakeAt() {
  // Experiment branch: keep impact call sites intact while testing completely shake-free play.
  cameraShake = 0;
  return 0;
}

function updateAudioButton() {
  const label = audio.muted ? "Muted" : audio.unlocked ? "Audio On" : "Enable Audio";
  for (const button of [audioButton, menuAudioButton]) {
    if (!button) continue;
    button.textContent = label;
    button.classList.toggle("is-muted", audio.muted || !audio.unlocked);
    button.setAttribute("aria-pressed", String(audio.unlocked && !audio.muted));
  }
}

function ensureAudio() {
  if (audio.context) return true;

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    audio.muted = true;
    updateAudioButton();
    return false;
  }

  audio.context = new AudioContextClass();
  audio.master = audio.context.createGain();
  audio.master.gain.value = audio.muted ? 0 : audioMasterVolume;
  audio.master.connect(audio.context.destination);

  audio.ambientGain = audio.context.createGain();
  audio.ambientGain.gain.value = 0;
  audio.ambientGain.connect(audio.master);

  const lowHum = audio.context.createOscillator();
  lowHum.type = "sine";
  lowHum.frequency.value = 38;
  lowHum.connect(audio.ambientGain);
  lowHum.start();

  const upperHum = audio.context.createOscillator();
  upperHum.type = "triangle";
  upperHum.frequency.value = 57;
  upperHum.detune.value = -9;
  upperHum.connect(audio.ambientGain);
  upperHum.start();

  return true;
}

function audioTime() {
  return audio.context?.currentTime || 0;
}

function rampGain(gainNode, value, duration = 0.08) {
  if (!audio.context || !gainNode) return;

  const now = audioTime();
  gainNode.gain.cancelScheduledValues(now);
  gainNode.gain.setTargetAtTime(value, now, duration);
}

function updateAmbientAudio() {
  if (!audio.context || !audio.ambientGain) return;

  const target = !audio.muted && running && !paused && !endState ? 0.11 : 0;
  rampGain(audio.ambientGain, target, 0.24);
  updateSoundtrackAudio();
}

function updateSoundtrackAudio() {
  if (!soundtrackEl) return;

  soundtrackEl.loop = true;
  soundtrackEl.volume = audio.muted ? 0 : soundtrackVolume;

  const shouldPlay = audio.unlocked && !audio.muted && running && !paused && !endState;
  if (shouldPlay) {
    soundtrackEl.play().catch(() => {});
  } else {
    soundtrackEl.pause();
  }
}

function unlockAudio() {
  if (!ensureAudio()) return;

  audio.unlocked = true;
  if (audio.context.state === "suspended") {
    audio.context.resume().finally(() => updateAudioButton());
  }
  updateAudioButton();
  updateAmbientAudio();
  updateSoundtrackAudio();
}

function setAudioMuted(muted) {
  audio.muted = muted;
  if (ensureAudio()) {
    if (!muted) unlockAudio();
    rampGain(audio.master, muted ? 0 : audioMasterVolume, 0.05);
  }
  updateAudioButton();
  updateAmbientAudio();
  updateSoundtrackAudio();
}

function toggleAudio() {
  if (!audio.unlocked || audio.muted) {
    setAudioMuted(false);
    setTimeout(() => playAudioTestSound(), 80);
    return;
  }

  setAudioMuted(true);
}

function playTone(frequency, duration, options = {}) {
  if (audio.muted || !audio.unlocked || !ensureAudio()) return;

  const now = audioTime();
  const oscillator = audio.context.createOscillator();
  const gain = audio.context.createGain();
  const startFrequency = Math.max(1, frequency);
  const endFrequency = Math.max(1, options.endFrequency ?? frequency);
  oscillator.type = options.type || "sine";
  oscillator.frequency.setValueAtTime(startFrequency, now);
  oscillator.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
  if (options.detune) oscillator.detune.value = options.detune;

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(options.gain || 0.08, now + (options.attack || 0.01));
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  oscillator.connect(gain);
  gain.connect(audio.master);
  oscillator.start(now);
  oscillator.stop(now + duration + 0.03);
}

function playNoise(duration, options = {}) {
  if (audio.muted || !audio.unlocked || !ensureAudio()) return;

  const sampleRate = audio.context.sampleRate;
  const buffer = audio.context.createBuffer(1, Math.max(1, Math.floor(sampleRate * duration)), sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) {
    data[i] = randomBetween(-1, 1) * (1 - i / data.length);
  }

  const source = audio.context.createBufferSource();
  const filter = audio.context.createBiquadFilter();
  const gain = audio.context.createGain();
  const now = audioTime();
  source.buffer = buffer;
  filter.type = options.filterType || "bandpass";
  filter.frequency.value = options.frequency || 900;
  filter.Q.value = options.q || 0.9;
  gain.gain.setValueAtTime(options.gain || 0.04, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(audio.master);
  source.start(now);
  source.stop(now + duration + 0.02);
}

function playStartSound() {
  unlockAudio();
  playTone(74, 0.42, { endFrequency: 180, type: "sine", gain: 0.12 });
  playTone(440, 0.2, { endFrequency: 660, type: "triangle", gain: 0.06 });
}

function playAudioTestSound() {
  unlockAudio();
  playTone(330, 0.12, { endFrequency: 660, type: "triangle", gain: 0.09 });
  playTone(660, 0.16, { endFrequency: 880, type: "sine", gain: 0.055 });
}

function playConsumeSound(entity) {
  const scale = clamp(Math.sqrt(entity.mass || 8), 2, 28);
  playTone(220 + scale * 7, 0.12, { endFrequency: 95 + scale * 3, type: "sine", gain: 0.075 });
  if ((entity.mass || 0) > 120) playTone(70, 0.24, { endFrequency: 42, type: "triangle", gain: 0.1 });
}

function playPulseSound() {
  playTone(56, 0.36, { endFrequency: 26, type: "sine", gain: 0.14 });
  playNoise(0.24, { frequency: 460, gain: 0.075, filterType: "lowpass" });
}

function playMissileLaunchSound() {
  playTone(520, 0.18, { endFrequency: 210, type: "sawtooth", gain: 0.065 });
  playNoise(0.16, { frequency: 1600, gain: 0.05 });
}

function playMissileHitSound() {
  playTone(90, 0.34, { endFrequency: 30, type: "sawtooth", gain: 0.14 });
  playNoise(0.28, { frequency: 720, gain: 0.11, filterType: "lowpass" });
}

function playMissileShatterSound(count = 1) {
  playNoise(0.18, { frequency: 2200, gain: Math.min(0.13, 0.06 + count * 0.02) });
  playTone(760, 0.14, { endFrequency: 1320, type: "triangle", gain: 0.055 });
}

function playClashSound(kind) {
  if (kind === "start") {
    playTone(110, 0.32, { endFrequency: 82, type: "sine", gain: 0.06 });
    playTone(330, 0.18, { endFrequency: 220, type: "triangle", gain: 0.035 });
  } else if (kind === "key") {
    playTone(560, 0.075, { endFrequency: 780, type: "square", gain: 0.025 });
  } else if (kind === "miss") {
    playTone(180, 0.13, { endFrequency: 90, type: "sawtooth", gain: 0.035 });
  } else if (kind === "win") {
    playTone(260, 0.16, { endFrequency: 520, type: "triangle", gain: 0.05 });
    playTone(520, 0.18, { endFrequency: 1040, type: "triangle", gain: 0.035 });
  } else {
    playTone(170, 0.28, { endFrequency: 52, type: "sawtooth", gain: 0.065 });
  }
}

function playAbilitySound(kind) {
  if (kind === "dash") playTone(260, 0.12, { endFrequency: 520, type: "triangle", gain: 0.035 });
  if (kind === "repulsion") playTone(360, 0.24, { endFrequency: 520, type: "sine", gain: 0.04 });
}

function playGameOverSound() {
  playTone(160, 0.42, { endFrequency: 42, type: "sawtooth", gain: 0.08 });
  playNoise(0.34, { frequency: 320, gain: 0.055, filterType: "lowpass" });
  updateAmbientAudio();
}

function projectPointToSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const lengthSq = dx * dx + dy * dy || 1;
  const t = clamp(((px - ax) * dx + (py - ay) * dy) / lengthSq, 0, 1);
  return {
    x: ax + dx * t,
    y: ay + dy * t,
    t,
    distance: Math.hypot(px - (ax + dx * t), py - (ay + dy * t)),
  };
}

function radiusFromMass(mass) {
  return 13 + Math.sqrt(mass) * 2.05;
}

function playerRadiusFromMass(mass) {
  if (campaignExperimentActive() && finiteNumber(campaign?.sectorEntryMass, 0) > 0) {
    const entryMass = campaign.sectorEntryMass;
    const entryRadius = radiusFromMass(entryMass);
    const growthRatio = Math.max(0.25, mass / entryMass);
    return clamp(entryRadius * Math.pow(growthRatio, 0.62), entryRadius * 0.72, 230);
  }
  if (selectedMap !== "solar") return radiusFromMass(mass);
  const gainedMass = Math.max(0, mass - 12);
  return solarStartBlackHoleRadius + Math.pow(gainedMass, 0.58) * 0.18;
}

function campaignSectorCameraZoom() {
  if (selectedMap !== "campaign" || tutorialActive) return 1;
  const outerSectorRadius = radiusFromMass(campaignSectorDefinitions[0].baseMass);
  const entryRadius = radiusFromMass(campaign.sectorEntryMass);
  return outerSectorRadius / entryRadius;
}

function currentTier() {
  return tiers.reduce((best, tier) => (player.mass >= tier.mass ? tier : best), tiers[0]);
}

function spinDirectionLabel(spin) {
  const value = finiteNumber(spin, 0);
  if (Math.abs(value) < 0.08) return "Stable";
  return value > 0 ? "CW" : "CCW";
}

function spinStrengthPercent(spin) {
  return Math.round(clamp(Math.abs(finiteNumber(spin, 0)) / maximumBlackHoleSpin, 0, 1) * 100);
}

function spinMovementMultiplier(body) {
  const normalizedSpin = clamp(Math.abs(finiteNumber(body?.spin, 0)) / maximumBlackHoleSpin, 0, 1);
  const mass = Math.max(0, finiteNumber(body?.mass, 0));
  const sizeInfluence = 1 - clamp((mass - 185) / 70, 0, 1);
  const spinMultiplier = 0.78 + normalizedSpin * 0.44;
  return 1 + (spinMultiplier - 1) * sizeInfluence;
}

const spinMassKinds = new Set(["planet", "ringedPlanet", "gasGiant", "moon", "satellite", "alienSatellite"]);
const spinMassColors = {
  increase: "#75f6a0",
  decrease: "#ff625f",
  neutral: "#aeb9c8",
};
const repulsionStunDuration = 2.5;
const fracturedRepulsionStunDuration = 3.25;
const fracturedCombatStrengthMultiplier = 0.8;

function blackHoleIsStunned(body) {
  return finiteNumber(body?.repulsionStun, 0) > 0;
}

function blackHoleDashIsCounterable(body) {
  if (!body) return false;
  if (body === player) return abilities.dash.active > 0;
  if (finiteNumber(body.dashActive, 0) > 0) return true;
  return Boolean(
    body.combatIntent
      && body.combatIntent.type === "dash"
      && finiteNumber(body.combatIntent.timer, 1) <= 0.58,
  );
}

function blackHoleDashThreatens(body, target) {
  if (!blackHoleDashIsCounterable(body) || !target || body === target) return false;
  if (body.combatIntent?.type === "dash") return body.combatIntent.target === target;
  if (body.dashTarget) return body.dashTarget === target;
  return blackHoleClosingMomentum(body, target) > 0.15;
}

function applyRepulsionStun(body, duration = repulsionStunDuration) {
  if (!body) return false;
  if (body.singularityFractured && duration === repulsionStunDuration) {
    duration = fracturedRepulsionStunDuration;
  }
  body.repulsionStun = Math.max(finiteNumber(body.repulsionStun, 0), duration);
  if (body.combatIntent) body.combatIntent = null;
  return true;
}

function spinMassEffectFor(entity) {
  if (!entity) return "neutral";
  if (["increase", "decrease", "neutral"].includes(entity.spinMassEffect)) return entity.spinMassEffect;
  if (!spinMassKinds.has(entity.kind) && !campaignAbsorptionBufferEnabled()) return "neutral";

  const roll = Math.random();
  entity.spinMassEffect = roll < 0.45 ? "increase" : roll < 0.9 ? "decrease" : "neutral";
  return entity.spinMassEffect;
}

function fragmentSpinMassEffect(source) {
  const dominantEffect = spinMassEffectFor(source);
  if (dominantEffect === "neutral") return "neutral";
  const sequenceIndex = Math.max(0, Math.floor(finiteNumber(source.spinMassFragmentIndex, 0)));
  source.spinMassFragmentIndex = sequenceIndex + 1;
  return sequenceIndex % 5 === 4 ? "neutral" : dominantEffect;
}

function fragmentSpinMassColor(effect, fallback = spinMassColors.neutral) {
  return spinMassColors[effect] || fallback;
}

function campaignAbsorptionBufferEnabled() {
  // Experiment branch: keep the authored buffer implementation below for possible later use,
  // but make every swallowed object increase black-hole mass immediately.
  return false;
  /*
  return campaign.active
    || (typeof selectedMap !== "undefined" && selectedMap === "combat" && !tutorialActive)
    || (tutorialActive && tutorialKind === "campaign");
  */
}

function ensureAbsorptionBuffer(body) {
  if (!body) return [];
  if (!Array.isArray(body.absorptionBuffer)) body.absorptionBuffer = [];
  return body.absorptionBuffer;
}

function absorptionBufferCapacity() {
  return campaignAbsorptionBufferCapacity;
}

function makeAbsorptionBatch(entity, integratedMass, effectOverride) {
  const totalMass = Math.max(0, finiteNumber(integratedMass, 0));
  if (totalMass <= 0) return [];
  const forcedEffect = ["increase", "decrease", "neutral"].includes(effectOverride) ? effectOverride : null;
  const count = clamp(Math.ceil(totalMass / campaignAbsorptionParticleMass), 1, 48);
  const massPerItem = totalMass / count;
  return Array.from({ length: count }, (_, index) => ({
    effect: forcedEffect || fragmentSpinMassEffect(entity),
    mass: massPerItem,
    remaining: campaignAbsorptionProcessingSeconds + (count <= 1 ? 0 : (index / (count - 1)) * campaignAbsorptionBatchSpreadSeconds),
    duration: campaignAbsorptionProcessingSeconds + (count <= 1 ? 0 : (index / (count - 1)) * campaignAbsorptionBatchSpreadSeconds),
    label: labelForKind(entity?.kind || "debris"),
  }));
}

function tryStoreAbsorptionBatch(body, batch) {
  const buffer = ensureAbsorptionBuffer(body);
  const incoming = Array.isArray(batch) ? batch.filter(Boolean) : [];
  if (buffer.length + incoming.length > absorptionBufferCapacity(body)) {
    const overflow = [...buffer, ...incoming];
    body.absorptionBuffer = [];
    return { stored: false, overflow };
  }
  buffer.push(...incoming);
  return { stored: true, overflow: [] };
}

function tickAbsorptionBuffer(body, dt) {
  const buffer = ensureAbsorptionBuffer(body);
  const integrated = [];
  body.absorptionBuffer = buffer.filter((item) => {
    item.remaining = Math.max(0, finiteNumber(item.remaining, item.duration) - dt);
    if (item.remaining > 0) return true;
    integrated.push(item);
    return false;
  });
  return integrated;
}

function bufferedParticleCount(body, effect) {
  return ensureAbsorptionBuffer(body).filter((item) => item.effect === effect).length;
}

function removeBufferedParticles(body, effect, count) {
  const removed = [];
  const retained = [];
  for (const item of ensureAbsorptionBuffer(body)) {
    if (item.effect === effect && removed.length < count) removed.push(item);
    else retained.push(item);
  }
  body.absorptionBuffer = retained;
  return removed;
}

function campaignAbilityPaymentPreview(body, abilityKey) {
  const cost = campaignAbilityCosts[abilityKey];
  if (!cost) return { mode: "free", redCost: 0, massCost: 0, affordable: true };
  const redAvailable = bufferedParticleCount(body, "decrease");
  if (redAvailable >= cost.red) {
    return { mode: "red", redCost: cost.red, massCost: 0, affordable: true };
  }
  const massCost = Math.max(cost.minimumMass, Math.max(0, finiteNumber(body?.mass, 0)) * cost.massRatio);
  return { mode: "mass", redCost: cost.red, massCost, affordable: finiteNumber(body?.mass, 0) > 0 };
}

function payCampaignAbilityCost(body, abilityKey) {
  if (!campaignAbsorptionBufferEnabled()) return { paid: true, mode: "legacy", redSpent: 0, massSpent: 0 };
  const preview = campaignAbilityPaymentPreview(body, abilityKey);
  if (preview.mode === "red") {
    removeBufferedParticles(body, "decrease", preview.redCost);
    return { paid: true, mode: "red", redSpent: preview.redCost, massSpent: 0 };
  }
  body.mass = Math.max(0, finiteNumber(body.mass, 0) - preview.massCost);
  updateBlackHoleRadius(body);
  if (body.mass <= 0) {
    body.mass = 0;
    updateBlackHoleRadius(body);
    return { paid: false, mode: "mass", redSpent: 0, massSpent: preview.massCost, lethal: true };
  }
  return { paid: true, mode: "mass", redSpent: 0, massSpent: preview.massCost };
}

function useBufferedSpinParticles(body, effect, count = 1) {
  if (!campaignAbsorptionBufferEnabled() || effect !== "increase") return false;
  if (Math.abs(finiteNumber(body.spin, 0)) >= maximumBlackHoleSpin) return false;
  if (bufferedParticleCount(body, effect) < count) return false;
  const consumed = removeBufferedParticles(body, effect, count);
  const consumedMass = consumed.reduce((sum, item) => sum + Math.max(0, finiteNumber(item.mass, 0)), 0);
  const before = Math.abs(finiteNumber(body.spin, 0));
  const direction = Math.sign(finiteNumber(body.spin, 0)) || Math.sign(body.visualSpinSign) || 1;
  const change = clamp(Math.sqrt(Math.max(1, consumedMass)) / 18, 0.06, 0.24);
  const after = Math.min(maximumBlackHoleSpin, before + change);
  body.spin = direction * after;
  body.visualSpinSign = direction;
  return { effect, count, change: Math.abs(after - before), spin: body.spin };
}

function activatePlayerBufferedSpin(effect) {
  if (!running || paused || endState || !campaignCombatRulesEnabled() || blackHoleIsStunned(player)) return false;
  const result = useBufferedSpinParticles(player, effect, 1);
  if (!result) return false;
  if (Math.abs(player.spin) <= 0) {
    triggerCampaignBlackHoleDeath(player, "spin");
    return true;
  }
  addEvent("Green particles increased spin.", fragmentSpinMassColor(effect));
  playAbilitySound("dash");
  return true;
}

function queueAbsorptionEjection(body, item, index, total) {
  const angle = (index / Math.max(1, total)) * Math.PI * 2 + randomBetween(-0.24, 0.24);
  const speed = randomBetween(330, 540);
  pendingAbsorptionEjections.push({
    kind: "debris",
    x: body.x + Math.cos(angle) * (body.radius + 12),
    y: body.y + Math.sin(angle) * (body.radius + 12),
    vx: finiteNumber(body.vx, 0) * 0.25 + Math.cos(angle) * speed,
    vy: finiteNumber(body.vy, 0) * 0.25 + Math.sin(angle) * speed,
    mass: Math.max(0.5, finiteNumber(item.mass, 1)),
    radius: clamp(Math.sqrt(Math.max(0.5, finiteNumber(item.mass, 1))) * 1.7, 3, 13),
    color: fragmentSpinMassColor(item.effect),
    spinMassEffect: item.effect,
    spin: randomBetween(-1.4, 1.4),
    phase: Math.random() * Math.PI * 2,
    bufferCaptureGrace: campaignBufferEjectionGrace,
    bufferGravityGrace: campaignBufferEjectionGrace,
    bufferEjected: true,
  });
}

function captureIntoAbsorptionBuffer(body, entity, integratedMass, effectOverride) {
  if (!campaignAbsorptionBufferEnabled()) return false;
  const batch = makeAbsorptionBatch(entity, integratedMass, effectOverride);
  const result = tryStoreAbsorptionBatch(body, batch);
  if (!result.stored) {
    body.absorptionBufferOverflow = 1.1;
    result.overflow.forEach((item, index) => queueAbsorptionEjection(body, item, index, result.overflow.length));
    if (body === player) {
      if (campaign.active) campaign.bufferOverflows += 1;
      addEvent("BUFFER OVERFLOW: pending matter expelled.", "#ff7a70");
      addCameraShakeAt(player, 16);
      dangerPulse = Math.max(dangerPulse, 0.72);
    } else {
      addEvent(`${body.name} overflowed its absorption buffer.`, body.color);
    }
  }
  return true;
}

function updateAbsorptionBuffers(dt) {
  if (!campaignAbsorptionBufferEnabled()) return;
  for (const body of [player, ...rivals]) {
    body.absorptionBufferOverflow = Math.max(0, finiteNumber(body.absorptionBufferOverflow, 0) - dt);
    const integrated = tickAbsorptionBuffer(body, dt);
    if (integrated.length <= 0) continue;
    const massGain = integrated.reduce((sum, item) => sum + Math.max(0, finiteNumber(item.mass, 0)), 0);
    body.mass += massGain;
    updateBlackHoleRadius(body);
  }
}

function resetSoundtrackAudio() {
  if (!soundtrackEl) return;
  soundtrackEl.pause();
  try {
    soundtrackEl.currentTime = 0;
  } catch {
    // Some browsers reject seeking until media metadata is ready; playback will still restart once loaded.
  }
}

function flushAbsorptionEjections() {
  if (pendingAbsorptionEjections.length <= 0) return;
  entities.push(...pendingAbsorptionEjections);
  pendingAbsorptionEjections = [];
}

function applyConsumedSpinMass(body, entity, massScale = 1) {
  if (!body || !entity || (!spinMassKinds.has(entity.kind) && !entity.spinMassEffect)) return;

  const effect = spinMassEffectFor(entity);
  if (effect === "neutral") return;

  const before = clamp(Math.abs(finiteNumber(body.spin, 0)), 0, maximumBlackHoleSpin);
  const direction = Math.sign(finiteNumber(body.spin, 0)) || Math.sign(body.visualSpinSign) || 1;
  const change = clamp((Math.sqrt(Math.max(1, entity.mass)) / 70) * massScale, 0.025, 0.2);
  const after = effect === "increase" ? Math.min(maximumBlackHoleSpin, before + change) : Math.max(0, before - change);
  body.spin = direction * after;
  body.visualSpinSign = direction;

  if (body === player && Math.abs(after - before) >= 0.01) {
    const label = effect === "increase" ? "Green mass accelerated your spin" : "Red mass slowed your spin";
    addEvent(`${label}: ${spinStrengthPercent(body.spin)}%.`, spinMassColors[effect]);
  }
}

function spinRelationship(first, second) {
  const firstSpin = finiteNumber(first.spin, 0);
  const secondSpin = finiteNumber(second.spin, 0);
  if (Math.abs(firstSpin) < 0.12 || Math.abs(secondSpin) < 0.12) return "neutral";
  const sameDirection = Math.sign(firstSpin) === Math.sign(secondSpin);
  const speedMismatch = Math.abs(Math.abs(firstSpin) - Math.abs(secondSpin));
  if (sameDirection && speedMismatch <= 0.26) return "aligned";
  if (!sameDirection) return "opposed";
  return "skewed";
}

function describeSpinRelationship(first, second) {
  const relation = spinRelationship(first, second);
  if (relation === "aligned") return "Aligned spin: smooth absorption";
  if (relation === "opposed") return "Opposed spin: mass-shedding bounce";
  if (relation === "skewed") return "Skewed spin: unstable contact";
  return "Neutral spin: unstable contact";
}

function spinRelationshipLabel(first, second) {
  const relation = spinRelationship(first, second);
  if (relation === "aligned") return "Aligned";
  if (relation === "opposed") return "Opposed";
  if (relation === "skewed") return "Skewed";
  return "Neutral";
}

function adjustPlayerSpin(delta, reason, color = "#75f6d0") {
  const before = finiteNumber(player.spin, 0);
  player.spin = clamp(before + delta, -maximumBlackHoleSpin, maximumBlackHoleSpin);
  if (Math.abs(player.spin - before) < 0.015) return;
  addEvent(`${reason}: ${spinDirectionLabel(player.spin)} ${spinStrengthPercent(player.spin)} spin.`, color);
}

function stabilizePlayerSpin(amount, reason) {
  const before = finiteNumber(player.spin, 0);
  player.spin *= Math.max(0, 1 - amount);
  if (Math.abs(before - player.spin) > 0.015) {
    addEvent(`${reason}: spin stabilized to ${spinStrengthPercent(player.spin)}%.`, "#84d7ff");
  }
}

function visualSpinFor(body) {
  const spin = finiteNumber(body.spin, 0);
  if (Math.abs(spin) >= 0.08) {
    body.visualSpinSign = Math.sign(spin);
  } else if (!body.visualSpinSign) {
    body.visualSpinSign = Math.sign(spin) || 1;
  }
  return body.visualSpinSign * Math.max(0.38, Math.abs(spin));
}

function sanitizeBlackHoleBody(body, fallbackMass = 12) {
  if (!body) return null;

  body.mass = Math.max(campaignCombatRulesEnabled() ? 0 : 6, finiteNumber(body.mass, fallbackMass));
  updateBlackHoleRadius(body);
  body.spin = clamp(finiteNumber(body.spin, randomBlackHoleSpin()), -maximumBlackHoleSpin, maximumBlackHoleSpin);
  body.visualSpinSign = Math.sign(finiteNumber(body.visualSpinSign, Math.sign(body.spin) || 1)) || 1;
  body.vx = finiteNumber(body.vx, 0);
  body.vy = finiteNumber(body.vy, 0);
  body.phase = finiteNumber(body.phase, 0);
  body.blackHoleCollisionCooldown = Math.max(0, finiteNumber(body.blackHoleCollisionCooldown, 0));
  return body;
}

function blackHoleClashDistance(first, second) {
  const firstRadius = Math.max(3, finiteNumber(first.radius, 3));
  const secondRadius = Math.max(3, finiteNumber(second.radius, 3));
  const smallerRadius = Math.min(firstRadius, secondRadius);
  const largerRadius = Math.max(firstRadius, secondRadius);
  const tinyBonus = clamp(largerRadius * 0.65, 28, 140);
  return largerRadius + Math.max(smallerRadius * 0.95, tinyBonus);
}

function spinCollisionProfile(first, second) {
  const firstSpin = finiteNumber(first.spin, 0);
  const secondSpin = finiteNumber(second.spin, 0);
  const firstSign = Math.abs(firstSpin) < 0.08 ? 0 : Math.sign(firstSpin);
  const secondSign = Math.abs(secondSpin) < 0.08 ? 0 : Math.sign(secondSpin);
  const speedMismatch = Math.abs(Math.abs(firstSpin) - Math.abs(secondSpin));
  const sameDirection = firstSign !== 0 && firstSign === secondSign;
  const oppositeDirection = firstSign !== 0 && secondSign !== 0 && firstSign !== secondSign;
  const matched = sameDirection && speedMismatch <= 0.26;

  return {
    firstSpin,
    secondSpin,
    speedMismatch,
    sameDirection,
    oppositeDirection,
    matched,
    label: matched ? "Matched spin" : sameDirection ? "Shearing spin" : oppositeDirection ? "Opposed spin" : "Unstable spin",
  };
}

function namesForBlackHole(first, second, options = {}) {
  const firstName = options.firstName || (first === player ? "You" : first.name || "rival");
  const secondName = options.secondName || (second === player ? "you" : second.name || "rival");
  return { firstName, secondName };
}

function bounceBlackHolesApart(first, second, force = 520) {
  const dx = second.x - first.x;
  const dy = second.y - first.y;
  const dist = Math.max(1, Math.hypot(dx, dy));
  const nx = dx / dist;
  const ny = dy / dist;
  first.vx -= nx * force;
  first.vy -= ny * force;
  second.vx += nx * force;
  second.vy += ny * force;

  const overlap = Math.max(0, blackHoleClashDistance(first, second) - dist);
  if (overlap > 0) {
    const shift = overlap * 0.54 + 12;
    first.x = clamp(first.x - nx * shift, first.radius, world.width - first.radius);
    first.y = clamp(first.y - ny * shift, first.radius, world.height - first.radius);
    second.x = clamp(second.x + nx * shift, second.radius, world.width - second.radius);
    second.y = clamp(second.y + ny * shift, second.radius, world.height - second.radius);
  }
}

function spinBounceCollision(first, second, profile, options = {}) {
  const opposed = profile.oppositeDirection;
  const mismatchPressure = clamp(profile.speedMismatch / maximumBlackHoleSpin, 0, 1);
  const baseLoss = opposed ? 0.13 : 0.045;
  const lossPressure = baseLoss + mismatchPressure * (opposed ? 0.11 : 0.045);
  const firstLoss = drainBodyMass(first, Math.max(3, first.mass * lossPressure), options.color || "#ffcf5a");
  const secondLoss = drainBodyMass(second, Math.max(3, second.mass * lossPressure), options.color || "#ffcf5a");
  bounceBlackHolesApart(first, second, opposed ? 1080 : 560);
  first.blackHoleCollisionCooldown = opposed ? 0.58 : 0.75;
  second.blackHoleCollisionCooldown = opposed ? 0.58 : 0.75;
  addCameraShakeAt({ x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 }, opposed ? 32 : 16);
  gravitationalWaveBlast({ x: (first.x + second.x) / 2, y: (first.y + second.y) / 2, vx: 0, vy: 0, radius: Math.max(first.radius, second.radius) }, opposed ? 620 : 280, Math.max(560, first.radius * 6 + second.radius * 6));

  return { type: "bounce", firstLoss, secondLoss };
}

function canPlayerCounterDashRival(rival) {
  return Boolean(
    (campaign.active || (typeof selectedMap !== "undefined" && selectedMap === "combat" && !tutorialActive))
      && rival
      && blackHoleIsStunned(rival)
      && abilities.dash.active > 0
      && finiteNumber(rival.blackHoleCollisionCooldown, 0) <= 0
      && finiteNumber(player.blackHoleCollisionCooldown, 0) <= 0
      && rival.mass > player.mass,
  );
}

function startSingularitySplitAnimation(rival, secondFragment = null, repeatStrike = false) {
  singularitySplitAnimations.push({
    x: rival.x,
    y: rival.y,
    radius: Math.max(16, rival.radius),
    color: rival.color || "#ff7a70",
    secondFragment,
    life: repeatStrike ? 0.72 : 1.15,
    maxLife: repeatStrike ? 0.72 : 1.15,
    repeatStrike,
  });
}

function splitRivalSingularity(rival) {
  const originalMass = Math.max(1, finiteNumber(rival.mass, 1));
  const shedMass = originalMass * 0.1;
  const fragmentMass = Math.max(6, (originalMass - shedMass) / 2);
  const rootName = rival.singularityRootName || rival.name || "Rival";
  const dx = rival.x - player.x;
  const dy = rival.y - player.y;
  const dist = Math.max(1, Math.hypot(dx, dy));
  const awayX = dx / dist;
  const awayY = dy / dist;
  const splitX = -awayY;
  const splitY = awayX;
  const splitDistance = Math.max(54, rival.radius * 0.92);
  const inheritedBuffer = Array.isArray(rival.absorptionBuffer) ? rival.absorptionBuffer : [];
  const firstBuffer = inheritedBuffer.filter((_, index) => index % 2 === 0);
  const secondBuffer = inheritedBuffer.filter((_, index) => index % 2 === 1);
  const originalSnapshot = { ...rival };

  const fragmentBase = {
    mass: fragmentMass,
    radius: radiusFromMass(fragmentMass),
    singularityFractured: true,
    singularitySplitUsed: true,
    singularityRootName: rootName,
    combatIntent: null,
    target: null,
    targetTimer: 0,
    blackHoleCollisionCooldown: 1.05,
    repulsionStun: 0.95,
    tideCooldown: 0.8,
  };

  Object.assign(rival, fragmentBase, {
    name: `${rootName} α`,
    x: clamp(originalSnapshot.x + splitX * splitDistance, fragmentBase.radius, world.width - fragmentBase.radius),
    y: clamp(originalSnapshot.y + splitY * splitDistance, fragmentBase.radius, world.height - fragmentBase.radius),
    vx: finiteNumber(originalSnapshot.vx, 0) + awayX * 280 + splitX * 720,
    vy: finiteNumber(originalSnapshot.vy, 0) + awayY * 280 + splitY * 720,
    absorptionBuffer: firstBuffer,
  });

  const secondFragment = {
    ...originalSnapshot,
    ...fragmentBase,
    name: `${rootName} β`,
    x: clamp(originalSnapshot.x - splitX * splitDistance, fragmentBase.radius, world.width - fragmentBase.radius),
    y: clamp(originalSnapshot.y - splitY * splitDistance, fragmentBase.radius, world.height - fragmentBase.radius),
    vx: finiteNumber(originalSnapshot.vx, 0) + awayX * 280 - splitX * 720,
    vy: finiteNumber(originalSnapshot.vy, 0) + awayY * 280 - splitY * 720,
    spin: -finiteNumber(originalSnapshot.spin, 0.5),
    visualSpinSign: -(Math.sign(finiteNumber(originalSnapshot.spin, 0.5)) || 1),
    absorptionBuffer: secondBuffer,
    campaignPrimary: false,
  };

  const pieces = clamp(Math.ceil(shedMass / 5), 3, 8);
  for (let index = 0; index < pieces; index += 1) {
    ejectMassFragment(originalSnapshot, shedMass / pieces, "neutral");
  }

  startSingularitySplitAnimation(originalSnapshot, secondFragment);
  addCameraShakeAt(originalSnapshot, 28);
  dangerPulse = Math.max(dangerPulse, 0.82);
  addEvent(`${rootName} fractured into two weakened singularities.`, "#ffcf5a");
  return secondFragment;
}

function strikeFracturedSingularity(rival) {
  const loss = drainBodyMass(rival, Math.max(4, rival.mass * 0.08), "#aeb9c8");
  bounceBlackHolesApart(player, rival, 920);
  rival.repulsionStun = Math.max(finiteNumber(rival.repulsionStun, 0), 1.1);
  rival.blackHoleCollisionCooldown = Math.max(finiteNumber(rival.blackHoleCollisionCooldown, 0), 0.9);
  player.blackHoleCollisionCooldown = Math.max(finiteNumber(player.blackHoleCollisionCooldown, 0), 0.7);
  startSingularitySplitAnimation(rival, null, true);
  addCameraShakeAt(rival, 18);
  addEvent(`Your counter-Dash stripped ${Math.round(loss)} mass from fractured ${rival.name}.`, "#75f6d0");
  return { type: "fractureStrike", loss };
}

function resolvePlayerCounterDash(rival) {
  if (!canPlayerCounterDashRival(rival)) return null;
  if (rival.singularityFractured || rival.singularitySplitUsed) {
    return strikeFracturedSingularity(rival);
  }
  return { type: "split", spawned: splitRivalSingularity(rival) };
}

function resolveBlackHoleSpinCollision(first, second, options = {}) {
  sanitizeBlackHoleBody(first, first === player ? 12 : 10);
  sanitizeBlackHoleBody(second, second === player ? 12 : 10);
  if ((first.blackHoleCollisionCooldown || 0) > 0 || (second.blackHoleCollisionCooldown || 0) > 0) {
    return { type: "cooldown" };
  }

  const profile = spinCollisionProfile(first, second);
  const larger = first.mass >= second.mass ? first : second;
  const smaller = larger === first ? second : first;
  const massRatio = larger.mass / Math.max(1, smaller.mass);
  const names = namesForBlackHole(first, second, options);
  const largerName = larger === first ? names.firstName : names.secondName;
  const smallerName = smaller === first ? names.firstName : names.secondName;
  const dominantMass = massRatio >= 4.5;

  if (profile.oppositeDirection) {
    const bounce = spinBounceCollision(first, second, profile, { color: "#ff7a70" });
    if (first === player || second === player) {
      addEvent("Opposed spin dominates: both black holes repel and shed mass.", "#ff7a70");
      if (player.mass <= 6.5) finish("Event horizon collapsed", "Opposed spin loss");
    }
    return bounce;
  }

  if (dominantMass) {
    const spinPenalty = profile.speedMismatch > 0.42 ? 0.03 : 0.012;
    mergeBlackHoles(larger, smaller, { winnerName: largerName, loserName: smallerName });
    const penaltyLoss = drainBodyMass(larger, Math.max(2, larger.mass * spinPenalty), "#ffcf5a");
    if (larger === player) {
      addEvent(
        penaltyLoss > 3 ? `Overwhelming mass absorbed ${smallerName}, spin shear cost ${Math.round(penaltyLoss)} mass.` : `Overwhelming mass absorbed ${smallerName}.`,
        penaltyLoss > 3 ? "#ffcf5a" : "#75f6d0",
      );
      if (tutorialActive) tutorialClashWon = true;
    } else if (smaller === player) {
      finish(`${largerName} absorbed you`, "Overwhelmed by mass");
    } else {
      addEvent(`${largerName} overwhelmed ${smallerName}.`, larger.color || "#ffcf5a");
    }
    return { type: "absorb", removed: smaller };
  }

  const firstCombatStrength = blackHoleCombatStrength(first, second);
  const secondCombatStrength = blackHoleCombatStrength(second, first);
  const combatMargin = firstCombatStrength - secondCombatStrength;
  const combatWinner = combatMargin >= 0 ? first : second;
  const combatLoser = combatWinner === first ? second : first;
  const decisiveCombatAdvantage = Math.abs(combatMargin) >= 0.36 && combatWinner.mass >= combatLoser.mass * 0.72;

  if (decisiveCombatAdvantage) {
    const winnerName = combatWinner === first ? names.firstName : names.secondName;
    const loserName = combatLoser === first ? names.firstName : names.secondName;
    mergeBlackHoles(combatWinner, combatLoser, { winnerName, loserName });
    if (combatWinner === player) {
      addEvent(`Combat advantage: momentum and spin overcame ${loserName}.`, "#75f6d0");
      if (tutorialActive) tutorialClashWon = true;
    } else if (combatLoser === player) {
      finish(`${winnerName} absorbed you`, "Lost the close-combat advantage");
    } else {
      addEvent(`${winnerName} converted a combat advantage into a merger.`, combatWinner.color || "#ffcf5a");
    }
    return { type: "absorb", removed: combatLoser, combatMargin };
  }

  if (profile.matched && massRatio >= 1.18) {
    mergeBlackHoles(larger, smaller, { winnerName: largerName, loserName: smallerName });
    if (larger === player) {
      addEvent(`Matched spin: you absorbed ${smallerName}.`, "#75f6d0");
      if (tutorialActive) tutorialClashWon = true;
    } else if (smaller === player) {
      finish(`${largerName} absorbed you`, "Matched spin loss");
    } else {
      addEvent(`${largerName} absorbed ${smallerName} with matched spin.`, larger.color || "#ffcf5a");
    }
    return { type: "absorb", removed: smaller };
  }

  if (profile.sameDirection && massRatio >= 1.38) {
    mergeBlackHoles(larger, smaller, { winnerName: largerName, loserName: smallerName });
    drainBodyMass(larger, Math.max(4, larger.mass * clamp(profile.speedMismatch * 0.035, 0.01, 0.045)), "#ffcf5a");
    if (larger === player) {
      addEvent(`Shearing spin merger: you absorbed ${smallerName}, but lost mass.`, "#ffcf5a");
      if (tutorialActive) tutorialClashWon = true;
    } else if (smaller === player) {
      finish(`${largerName} absorbed you`, "Shearing spin loss");
    } else {
      addEvent(`${largerName} won a shearing spin merger.`, larger.color || "#ffcf5a");
    }
    return { type: "absorb", removed: smaller };
  }

  const bounce = spinBounceCollision(first, second, profile, { color: profile.oppositeDirection ? "#ff7a70" : "#ffcf5a" });
  if (first === player || second === player) {
    addEvent(
      profile.oppositeDirection
        ? "Opposed spin collision: both black holes lost mass."
        : "Spin speeds mismatched: merger failed and both holes shed mass.",
      profile.oppositeDirection ? "#ff7a70" : "#ffcf5a",
    );
    if (player.mass <= 6.5) finish("Event horizon collapsed", "Spin collision loss");
  }
  return bounce;
}

function formatTime(seconds) {
  const safeSeconds = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(safeSeconds / 60);
  const remainder = safeSeconds % 60;
  return `${minutes}:${remainder.toString().padStart(2, "0")}`;
}

function ordinal(value) {
  if (value === 1) return "1st";
  if (value === 2) return "2nd";
  if (value === 3) return "3rd";
  return `${value}th`;
}

function currentZoneFor(body) {
  const center = { x: world.width / 2, y: world.height / 2 };
  const dist = distance(body, center);
  return zones.find((zone) => dist <= zone.radius) || zones[zones.length - 1];
}

function addEvent(text, color = "#edf4ff") {
  eventMessages.unshift({ id: eventId, text, color, life: 4.8 });
  eventId += 1;
  eventMessages = eventMessages.slice(0, 4);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => (
    {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[char]
  ));
}

function standings() {
  return [
    { name: "You", score: player.score, mass: player.mass, color: "#75f6d0", player: true },
    ...rivals.map((rival) => ({
      name: rival.name,
      score: rival.score,
      mass: rival.mass,
      color: rival.color,
      player: false,
    })),
    ...multiplayerPeersForLeaderboard(),
  ].sort((a, b) => b.score - a.score);
}

function multiplayerPeersForLeaderboard() {
  return remoteMultiplayerPlayers().map((peer) => ({
    name: peer.name,
    score: finiteNumber(peer.score, 0),
    mass: finiteNumber(peer.mass, 12),
    color: peer.color || "#84d7ff",
    player: false,
  }));
}

function addPlayerScore(basePoints) {
  player.score += Math.round(basePoints * comboMultiplier);
  comboTimer = comboWindow;
  comboMultiplier = Math.min(5, comboMultiplier + 0.18);
}

function subtractPlayerScore(basePoints) {
  const loss = Math.max(0, Math.round(basePoints));
  if (loss <= 0) return 0;

  const actualLoss = Math.min(player.score, loss);
  player.score -= actualLoss;
  return actualLoss;
}

function labelForKind(kind) {
  return kind
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (letter) => letter.toUpperCase());
}

function normalizeInputKey(key) {
  return key.toLowerCase();
}

function isSatelliteEntity(entity) {
  const values = [entity.kind, entity.solarLabel, entity.label, entity.name].filter(Boolean);
  return values.some((value) => value.toLowerCase().includes("satellite"));
}

function absorptionEfficiency() {
  if (player.mass < 260) return 0.58;
  if (player.mass < instabilityMassThreshold) return 0.5;
  if (player.mass < 620) return 0.38;
  return 0.26;
}

function stabilityPercent() {
  return Math.max(0, Math.round(100 - overgrowthInstability));
}

function placementBlockers() {
  return [
    ...entities.filter((entity) => !entity.fragment && entity.radius > 10),
    ...rivals,
    ...whiteHoles,
    ...quantumAnchors,
    ...quasars,
    ...magnetars,
    ...(finalTarget ? [finalTarget] : []),
    player,
  ];
}

function isPlanetMoonPair(first, second) {
  const firstKind = first?.kind;
  const secondKind = second?.kind;
  const planetKinds = new Set(["planet", "ringedPlanet", "gasGiant"]);
  return (firstKind === "moon" && planetKinds.has(secondKind)) || (secondKind === "moon" && planetKinds.has(firstKind));
}

function objectSpacingPadding(first, second) {
  if (!first || !second) return 18;
  if (first === player || second === player) return 22;
  if (isPlanetMoonPair(first, second)) return 18;

  const combinedRadius = Math.max(1, finiteNumber(first.radius, 0) + finiteNumber(second.radius, 0));
  const firstLarge = finiteNumber(first.radius, 0) >= 28;
  const secondLarge = finiteNumber(second.radius, 0) >= 28;
  if (firstLarge || secondLarge) return clamp(combinedRadius * 0.42, 42, 170);
  return clamp(combinedRadius * 0.24, 14, 58);
}

function clearanceFromBlockers(x, y, candidate, padding = 18) {
  let clearance = Infinity;
  for (const body of placementBlockers()) {
    const required = candidate.radius + body.radius + Math.max(padding, objectSpacingPadding(candidate, body));
    clearance = Math.min(clearance, Math.hypot(x - body.x, y - body.y) - required);
  }
  return clearance;
}

function isOpenSpace(x, y, radius, padding = 18, kind = "object") {
  if (x < radius + 60 || x > world.width - radius - 60) return false;
  if (y < radius + 60 || y > world.height - radius - 60) return false;

  return clearanceFromBlockers(x, y, { radius, kind }, padding) >= 0;
}

function findOpenPosition(radius, nearPlayer = false, kind = "object") {
  let best = null;
  let bestClearance = -Infinity;
  const attempts = nearPlayer ? 240 : selectedMap === "random" ? 620 : 320;

  for (let attempt = 0; attempt < attempts; attempt += 1) {
    const angle = Math.random() * Math.PI * 2;
    const nearRange =
      kind === "blackHole"
        ? [1500, selectedMap === "random" ? 2800 : 2300]
        : kind === "whiteHole"
          ? [860, selectedMap === "random" ? 1900 : 1500]
          : selectedMap === "random"
            ? [360, 2600]
            : [620, 2100];
    const distanceFromPlayer = randomBetween(nearRange[0], nearRange[1]);
    const x = nearPlayer
      ? player.x + Math.cos(angle) * distanceFromPlayer
      : randomBetween(120 + radius, world.width - 120 - radius);
    const y = nearPlayer
      ? player.y + Math.sin(angle) * distanceFromPlayer
      : randomBetween(120 + radius, world.height - 120 - radius);
    const clampedX = clamp(x, 80 + radius, world.width - 80 - radius);
    const clampedY = clamp(y, 80 + radius, world.height - 80 - radius);
    const clearance = clearanceFromBlockers(clampedX, clampedY, { radius, kind });

    if (clearance >= 0) {
      return { x: clampedX, y: clampedY };
    }

    if (clearance > bestClearance) {
      bestClearance = clearance;
      best = { x: clampedX, y: clampedY };
    }
  }

  const gridStep = Math.max(140, radius * 4);
  const columns = Math.max(1, Math.floor((world.width - radius * 2 - 240) / gridStep));
  const rows = Math.max(1, Math.floor((world.height - radius * 2 - 240) / gridStep));
  const gridAttempts = Math.min(900, columns * rows);
  for (let attempt = 0; attempt < gridAttempts; attempt += 1) {
    const column = attempt % columns;
    const row = Math.floor(attempt / columns) % rows;
    const jitterX = randomBetween(-gridStep * 0.28, gridStep * 0.28);
    const jitterY = randomBetween(-gridStep * 0.28, gridStep * 0.28);
    const x = clamp(120 + radius + column * gridStep + jitterX, 120 + radius, world.width - 120 - radius);
    const y = clamp(120 + radius + row * gridStep + jitterY, 120 + radius, world.height - 120 - radius);
    const clearance = clearanceFromBlockers(x, y, { radius, kind });

    if (clearance >= 0) {
      return { x, y };
    }

    if (clearance > bestClearance) {
      bestClearance = clearance;
      best = { x, y };
    }
  }

  return best || {
    x: clamp(world.width / 2 + randomBetween(-radius * 4, radius * 4), 120 + radius, world.width - 120 - radius),
    y: clamp(world.height / 2 + randomBetween(-radius * 4, radius * 4), 120 + radius, world.height - 120 - radius),
  };
}

function makeEntity(type, nearPlayer = false) {
  const mass = randomBetween(type.mass[0], type.mass[1]);
  const radius = randomBetween(type.radius[0], type.radius[1]);
  const color = Array.isArray(type.color)
    ? type.color[Math.floor(Math.random() * type.color.length)]
    : type.color;
  const position = findOpenPosition(radius, nearPlayer, type.kind);
  const speedScale = type.kind === "comet" ? 4.2 : type.kind === "star" || type.kind === "neutronStar" ? 0.35 : 1;

  const entity = {
    x: position.x,
    y: position.y,
    vx: randomBetween(-12, 12) * speedScale,
    vy: randomBetween(-12, 12) * speedScale,
    mass,
    radius,
    kind: type.kind,
    color,
    visualFamily: type.visualFamily,
    spin: randomBetween(-1.2, 1.2),
    phase: Math.random() * Math.PI * 2,
  };
  addPlanetVisuals(entity);
  return entity;
}

function makeFixedEntity(config) {
  const entity = {
    x: config.x,
    y: config.y,
    vx: config.vx || 0,
    vy: config.vy || 0,
    mass: config.mass,
    radius: config.radius,
    kind: config.kind,
    color: config.color,
    spin: config.spin ?? randomBetween(-0.55, 0.55),
    phase: config.phase ?? Math.random() * Math.PI * 2,
    solarLabel: config.label,
  };
  addPlanetVisuals(entity);
  return entity;
}

function addPlanetVisuals(entity) {
  if (!["planet", "ringedPlanet", "gasGiant", "moon"].includes(entity.kind)) return;

  const palettes = {
    planet: [
      { base: "#4ea7ff", land: "#69d38d", cloud: "#edf4ff", ocean: "#1b5f9d" },
      { base: "#d86f4f", land: "#8f4935", cloud: "#ffd6a3", ocean: "#6c2e2a" },
      { base: "#75d6d4", land: "#d9b26f", cloud: "#edf4ff", ocean: "#2b8c8f" },
      { base: "#8d7aff", land: "#d7a86f", cloud: "#f4e7ff", ocean: "#443b9b" },
      { base: "#69d38d", land: "#2e8354", cloud: "#edf4ff", ocean: "#2d6d86" },
    ],
    moon: [
      { base: "#d9d7c9", land: "#9c978b", cloud: "#edf4ff", ocean: "#6f6c66" },
      { base: "#b8a99b", land: "#756a60", cloud: "#e6ded0", ocean: "#5d5650" },
      { base: "#c6b7a4", land: "#877a6b", cloud: "#f2eadb", ocean: "#625a51" },
    ],
    gasGiant: [
      { base: "#e98a56", land: "#d9b26f", cloud: "#fff1a3", ocean: "#7a3a28" },
      { base: "#d9b26f", land: "#8f6f4a", cloud: "#fff1a3", ocean: "#5f4632" },
      { base: "#75d6d4", land: "#4ea7ff", cloud: "#edf4ff", ocean: "#2e6d88" },
      { base: "#b982ff", land: "#c792ff", cloud: "#f4e7ff", ocean: "#573b86" },
    ],
    ringedPlanet: [
      { base: "#d7a86f", land: "#a87549", cloud: "#fff1a3", ocean: "#6b4a34" },
      { base: "#75d6d4", land: "#4ea7ff", cloud: "#edf4ff", ocean: "#2e6d88" },
      { base: "#e98a56", land: "#d9b26f", cloud: "#fff1a3", ocean: "#7a3a28" },
    ],
  };
  const familyPalette = {
    crystal: { base: "#3dd9ff", land: "#c792ff", cloud: "#edf4ff", ocean: "#1c416f", glow: "#75f6d0" },
    living: { base: "#415139", land: "#7ac46a", cloud: "#ffb6c8", ocean: "#273529", glow: "#ff7a70" },
    city: { base: "#2d3448", land: "#c6a86a", cloud: "#edf4ff", ocean: "#111827", glow: "#ffcf5a" },
    lava: { base: "#221018", land: "#ff7a40", cloud: "#ffcf5a", ocean: "#12070b", glow: "#ff4452" },
    ocean: { base: "#1f8fcf", land: "#75f6d0", cloud: "#edf4ff", ocean: "#073e74", glow: "#84d7ff" },
    machine: { base: "#6f7c8d", land: "#1d2532", cloud: "#75f6d0", ocean: "#0b101a", glow: "#75f6d0" },
    hiveMoon: { base: "#4d355f", land: "#ff7a70", cloud: "#f4e7ff", ocean: "#1d1425", glow: "#c792ff" },
    auroraGiant: { base: "#263b70", land: "#75f6d0", cloud: "#c792ff", ocean: "#101a38", glow: "#75f6d0" },
    stormGiant: { base: "#794437", land: "#ffcf5a", cloud: "#fff1a3", ocean: "#321d1b", glow: "#ff7a70" },
    shardRing: { base: "#373a60", land: "#84d7ff", cloud: "#edf4ff", ocean: "#15182c", glow: "#c792ff" },
  };
  const options = palettes[entity.kind] || palettes.planet;
  const randomMapBody = selectedMap === "random" && !tutorialActive && !entity.solarLabel;
  const familyPool =
    entity.kind === "moon"
      ? ["regular", "regular", "crystal", "hiveMoon", "machine"]
      : entity.kind === "gasGiant"
        ? ["regular", "stormGiant", "auroraGiant"]
        : entity.kind === "ringedPlanet"
          ? ["regular", "shardRing", "auroraGiant", "stormGiant"]
          : ["regular", "crystal", "living", "city", "lava", "ocean", "machine"];
  const family = randomMapBody
    ? entity.visualFamily || familyPool[Math.floor(Math.random() * familyPool.length)]
    : "regular";
  const palette = familyPalette[family] || options[Math.floor(Math.random() * options.length)];
  entity.visual = {
    palette,
    family,
    variant: Math.floor(randomBetween(0, 5)),
    bandTilt: randomBetween(-0.32, 0.32),
    cloudPhase: randomBetween(0, Math.PI * 2),
    ringTilt: randomBetween(-0.28, 0.28),
    cityLights: Array.from({ length: Math.floor(randomBetween(8, 16)) }, () => ({
      x: randomBetween(-0.62, 0.62),
      y: randomBetween(-0.5, 0.5),
      size: randomBetween(0.012, 0.026),
      pulse: randomBetween(0, Math.PI * 2),
    })),
    tendrils: Array.from({ length: Math.floor(randomBetween(5, 9)) }, () => ({
      angle: randomBetween(0, Math.PI * 2),
      curl: randomBetween(-0.8, 0.8),
      length: randomBetween(0.36, 0.78),
    })),
    facets: Array.from({ length: Math.floor(randomBetween(7, 13)) }, () => ({
      x: randomBetween(-0.55, 0.55),
      y: randomBetween(-0.48, 0.48),
      r: randomBetween(0.045, 0.13),
      a: randomBetween(0, Math.PI * 2),
    })),
    spots: Array.from({ length: Math.floor(randomBetween(2, 6)) }, () => ({
      x: randomBetween(-0.52, 0.52),
      y: randomBetween(-0.42, 0.42),
      rx: randomBetween(0.08, 0.24),
      ry: randomBetween(0.04, 0.14),
      a: randomBetween(-0.9, 0.9),
    })),
  };
}

function makeHunterCraft() {
  const angle = Math.random() * Math.PI * 2;
  const spawnDistance = Math.min(1800, Math.max(900, width * 1.2));
  const alien = Math.random() < 0.5;
  const spin = randomBlackHoleSpin();

  return {
    x: clamp(player.x + Math.cos(angle) * spawnDistance, 120, world.width - 120),
    y: clamp(player.y + Math.sin(angle) * spawnDistance, 120, world.height - 120),
    vx: 0,
    vy: 0,
    radius: alien ? 32 : 28,
    mass: alien ? 44 : 38,
    kind: alien ? "alien" : "starship",
    name: alien ? "Alien hunter" : "Starship hunter",
    color: alien ? "#c792ff" : "#edf4ff",
    accent: alien ? "#75f6d0" : "#ff4452",
    charge: 0,
    cooldown: alien ? 1.0 : 1.35,
    missileCooldown: alien ? 1.15 : 1.55,
    missileMagazineMax: alien ? 3 : 2,
    missileMagazine: alien ? 3 : 2,
    missileReloadTimer: 0,
    phase: 0,
    health: alien ? 120 : 100,
    maxHealth: alien ? 120 : 100,
    collisionCooldown: 0,
    burnLevel: 0,
    damageFlash: 0,
  };
}

function starSystemActive() {
  return (selectedMap === "random" || selectedMap === "campaign" || tutorialActive) && alertMode === "threat" && threatStars >= 1;
}

function triggerHunterCraft() {
  if (hunterCraft || endState) return;
  if (campaign.active && !campaignCivilizationEncountersEnabled) return;
  if (!starSystemActive()) return;
  hunterCraft = makeHunterCraft();
  addCameraShakeAt(hunterCraft, 10);
  dangerPulse = Math.max(dangerPulse, 0.75);
  addEvent(`${hunterCraft.name} launched: destabilizer missile lock active.`, hunterCraft.accent);
}

function startThreatMode(stars = 1) {
  alertMode = "threat";
  civilizationAwareness = 100;
  threatStars = clamp(stars, 1, notorietyThreshold);
  threatGraceTimer = 7;
  threatDecayTimer = 0;
  if (tutorialActive) {
    tutorialAlertTriggered = true;
    addEvent("Civilization alert maxed: threat stars active.", "#ff7a70");
    return;
  }
  triggerHunterCraft();
  addEvent("Civilization alert maxed: threat stars active.", "#ff7a70");
}

function handleSatelliteAlert(entity) {
  if (selectedMap !== "random" && selectedMap !== "campaign" && !tutorialActive) return;

  satelliteSwallows += 1;
  const alien = entity.kind === "alienSatellite";
  if (alertMode === "threat") {
    const previousStars = threatStars;
    threatStars = clamp(threatStars + (alien ? 2 : 1), 1, notorietyThreshold);
    threatGraceTimer = 7;
    threatDecayTimer = 0;
    if (threatStars > previousStars) addEvent(`Threat level increased to ${threatStars} stars.`, "#ff7a70");
    if (!hunterCraft) triggerHunterCraft();
    return;
  }

  const previousAwareness = civilizationAwareness;
  const gain = selectedMap === "campaign" ? 100 : alien ? 34 : 20;
  civilizationAwareness = clamp(civilizationAwareness + gain, 0, 100);
  if (previousAwareness < 35 && civilizationAwareness >= 35) addEvent("Civilization detected a gravity anomaly.", "#ffcf5a");
  if (previousAwareness < 70 && civilizationAwareness >= 70) addEvent("Civilization alert rising.", "#ff7a70");
  if (civilizationAwareness >= 100) startThreatMode(1);
}

function resetCivilizationThreatState() {
  satelliteSwallows = 0;
  civilizationAwareness = 0;
  threatStars = 0;
  alertMode = "awareness";
  threatGraceTimer = 0;
  threatDecayTimer = 0;
  hunterCraft = null;
  hunterMissiles = [];
  craftedProjectiles = [];
  projectileImpactEffects = [];
  nextOrdnanceOrder = 1;
}

function blackHoleClosingMomentum(body, opponent) {
  const dx = opponent.x - body.x;
  const dy = opponent.y - body.y;
  const length = Math.hypot(dx, dy) || 1;
  const relativeVx = finiteNumber(body.vx, 0) - finiteNumber(opponent.vx, 0);
  const relativeVy = finiteNumber(body.vy, 0) - finiteNumber(opponent.vy, 0);
  return clamp((relativeVx * dx / length + relativeVy * dy / length) / 620, -1, 1);
}

function blackHoleActiveCombatBonus(body) {
  if (body === player) {
    return (abilities.dash.active > 0 ? 0.48 : 0)
      + (abilities.pulse.active > 0 ? 0.16 : 0)
      + (abilities.repulsion.active > 0 ? 0.34 : 0);
  }
  return (finiteNumber(body.dashActive, 0) > 0 ? 0.48 : 0)
    + (finiteNumber(body.pulseActive, 0) > 0 ? 0.16 : 0)
    + (finiteNumber(body.repulsionActive, 0) > 0 ? 0.34 : 0);
}

function blackHoleCombatStrength(body, opponent) {
  const massStrength = Math.log2(Math.max(1, finiteNumber(body.mass, 1))) * 0.72;
  const spinStrength = Math.abs(finiteNumber(body.spin, 0)) * 0.9;
  const momentumStrength = blackHoleClosingMomentum(body, opponent) * 0.42;
  const fractureMultiplier = body?.singularityFractured ? fracturedCombatStrengthMultiplier : 1;
  return (massStrength + spinStrength + momentumStrength + blackHoleActiveCombatBonus(body)) * fractureMultiplier;
}

function predictedRivalThreat(rival) {
  const playerStrength = blackHoleCombatStrength(player, rival);
  const rivalStrength = blackHoleCombatStrength(rival, player);
  const margin = playerStrength - rivalStrength;
  const opposed = spinCollisionProfile(player, rival).oppositeDirection;
  const previous = rival.combatThreatLevel;
  let level;
  if (opposed && player.mass <= Math.max(9, rival.mass * 0.72)) level = "dangerous";
  else if (opposed) level = "uncertain";
  else if (previous === "favorable" && margin > 0.14) level = "favorable";
  else if (previous === "dangerous" && margin < -0.14) level = "dangerous";
  else if (margin >= 0.3) level = "favorable";
  else if (margin <= -0.3) level = "dangerous";
  else level = "uncertain";

  const imminent = Boolean(rival.combatIntent && finiteNumber(rival.combatIntent.timer, 1) <= 0.58);
  return { level: imminent ? "imminent" : level, baseLevel: level, margin, imminent };
}

function updateRivalThreatForecast(rival) {
  const forecast = predictedRivalThreat(rival);
  rival.combatThreatLevel = forecast.baseLevel;
  rival.combatThreat = forecast;
  return forecast;
}

const tutorialSteps = [
  {
    title: "Survival Goal",
    text: "Press Space to begin. There is no race timer anymore: the clock counts up, and the run lasts until your black hole is destroyed.",
    key: " ",
    completeOnKey: true,
  },
  {
    title: "Consume Matter",
    text: "Press W, A, S, or D to move around. Get bigger by moving toward objects and consuming them.",
    key: "d",
    acceptedKeys: ["w", "a", "s", "d"],
    onShow: () => spawnTutorialSwallowAsteroid(),
    objective: () =>
      tutorialStepActionStarted &&
      tutorialSwallowAsteroidSpawned &&
      !entities.some((entity) => entity.tutorialSwallowAsteroid),
  },
  {
    title: "Size Rules",
    text: "Press Space to continue. Objects with a red boundary are still too large; only equal-or-smaller solid objects can break apart or be swallowed.",
    key: " ",
    onShow: () => setupTutorialSizeRuleBody(),
    completeOnKey: true,
  },
  {
    title: "Gravity Pulse",
    text: "Press E or click the highlighted Pulse button to perform a gravity pulse.",
    key: "e",
    highlight: "pulse",
    onShow: () => {
      abilities.pulse.cooldown = 0;
      spawnTutorialPulseAsteroids();
    },
    action: () => triggerPulse(),
    objective: () => tutorialStepActionStarted,
  },
  {
    title: "Dash",
    text: "Press Shift or click the highlighted Dash button to perform a dash.",
    key: "shift",
    highlight: "dash",
    onShow: () => {
      abilities.dash.cooldown = 0;
      tutorialDashUsed = false;
    },
    action: () => triggerDash(),
    objective: () => tutorialStepActionStarted && tutorialDashUsed,
  },
  {
    title: "Repulsion Burst",
    text: "Right-click the playfield, press Q, or click the highlighted Repel button to push danger away. It costs mass, but can save you from bad collisions.",
    key: "q",
    highlight: "repulsion",
    onShow: () => {
      abilities.repulsion.cooldown = 0;
      tutorialRepulsionUsed = false;
    },
    action: () => triggerRepulsionBurst(),
    objective: () => tutorialStepActionStarted && tutorialRepulsionUsed,
  },
  {
    title: "Spin Control",
    text: "Double-click the play area to flip your black hole between clockwise and counterclockwise spin.",
    requiresSpinGesture: true,
    onShow: () => {
      tutorialSpinFlipped = false;
    },
    objective: () => tutorialStepActionStarted && tutorialSpinFlipped,
  },
  {
    title: "Spin Mergers",
    text: "Press Space to make a smaller rival charge you. Matched spin helps absorption; opposite spin causes a mass-shedding bounce.",
    key: " ",
    onShow: () => setupTutorialClashRival(),
    action: () => launchTutorialClashRival(),
    objective: () => tutorialStepActionStarted && tutorialClashWon,
  },
  {
    title: "Civilization Alert",
    text: "Press Space, then swallow satellites. Satellites fill the Civilization Alert bar; at 100%, the threat-star system activates.",
    key: " ",
    onShow: () => spawnTutorialSatellites(),
    objective: () => tutorialStepActionStarted && tutorialAlertTriggered,
  },
  {
    title: "Hunter Ships",
    text: "Press Space to continue. Hunter ships only appear after threat stars activate, fire destabilizer missiles, and can be swallowed if you are big enough.",
    key: " ",
    onShow: () => setupTutorialHunterShip(),
    completeOnKey: true,
  },
  {
    title: "Anti-Matter Missiles",
    text: "Right-click, press Q, or click Repel before impact. Perfect timing captures a missile; other timing disrupts it and starts an eight-second fuse. Use Pulse to pull disrupted missiles in and absorb them safely.",
    key: "q",
    highlight: "repulsion",
    onShow: () => setupTutorialMissiles(),
    action: () => triggerRepulsionBurst(),
    objective: () => tutorialStepActionStarted && tutorialMissilesSpawned && tutorialMissilesShattered > 0,
  },
  {
    title: "Late-Game Pressure",
    text: "Press Space to continue. As you grow, decay, instability, quantum anchors, white holes, magnetars, quasars, and the Galactic Core become survival pressure.",
    key: " ",
    completeOnKey: true,
  },
  {
    title: "Enter the Real Map",
    text: "Press Enter to start the selected map. Keep growing, survive the checks and balances, and play until something finally destroys you.",
    key: "enter",
    finishOnKey: true,
    objective: () => tutorialStepActionStarted && tutorialReadyForRealMap,
  },
];

function makeDefenseBeamNode(x, y) {
  return {
    x,
    y,
    vx: 0,
    vy: 0,
    radius: 28,
    range: randomBetween(780, 980),
    charge: 0,
    cooldown: randomBetween(1.2, 3.2),
    beamLife: 0,
    beamEnd: null,
    phase: Math.random() * Math.PI * 2,
  };
}

function updateMapButtons() {
  randomMapButton.classList.toggle("is-selected", selectedMap === "random");
  solarMapButton.classList.toggle("is-selected", selectedMap === "solar");
  campaignMapButton.classList.toggle("is-selected", selectedMap === "campaign");
  combatTestMapButton.classList.toggle("is-selected", selectedMap === "combat");
  experimentsMapButton.classList.toggle("is-selected", Boolean(campaignExperimentMode));
  campaignTutorialButton.hidden = selectedMap !== "campaign";
}

function renderExperimentMenu() {
  experimentGridEl.replaceChildren();
  Object.entries(campaignExperimentProfiles).forEach(([id, profile]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "experiment-option";
    button.style.setProperty("--experiment-color", profile.color);
    button.innerHTML = `<strong>${profile.title}</strong><small>${profile.description}</small><em>${profile.goal}</em>`;
    button.addEventListener("click", () => {
      campaignExperimentMode = id;
      currentCampaignSectorIndex = 0;
      campaignCarryMass = null;
      campaignContinuePending = false;
      experimentMenuEl.hidden = true;
      mapMenuEl.hidden = false;
      overlay.classList.remove("is-campaign-selection");
      selectMap("campaign");
      begin();
    });
    experimentGridEl.append(button);
  });
}

function openExperimentMenu() {
  renderExperimentMenu();
  mapMenuEl.hidden = true;
  campaignLevelMenuEl.hidden = true;
  experimentMenuEl.hidden = false;
  overlay.classList.add("is-campaign-selection");
  campaignTutorialButton.hidden = true;
  startButton.hidden = true;
  overlayKicker.textContent = "Gameplay Laboratory";
  overlayTitle.textContent = "Choose an experiment";
}

function closeExperimentMenu() {
  experimentMenuEl.hidden = true;
  mapMenuEl.hidden = false;
  overlay.classList.remove("is-campaign-selection");
  startButton.hidden = false;
}

function activeCampaignSector() {
  return campaignSectorDefinitions[currentCampaignSectorIndex] || campaignSectorDefinitions[0];
}

function campaignGalaxyRandom(seedState) {
  let state = seedState.value += 0x6d2b79f5;
  state = Math.imul(state ^ state >>> 15, state | 1);
  state ^= state + Math.imul(state ^ state >>> 7, state | 61);
  return ((state ^ state >>> 14) >>> 0) / 4294967296;
}

function drawCampaignGalaxy() {
  if (!campaignGalaxyCanvas || campaignLevelMenuEl.hidden) return;
  const bounds = campaignGalaxyCanvas.getBoundingClientRect();
  if (bounds.width < 1 || bounds.height < 1) return;
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  campaignGalaxyCanvas.width = Math.round(bounds.width * pixelRatio);
  campaignGalaxyCanvas.height = Math.round(bounds.height * pixelRatio);
  const galaxyCtx = campaignGalaxyCanvas.getContext("2d");
  galaxyCtx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  galaxyCtx.clearRect(0, 0, bounds.width, bounds.height);

  const centerX = bounds.width * 0.5;
  const centerY = bounds.height * 0.5;
  const maxRadius = Math.min(bounds.width * 0.47, bounds.height * 0.72);
  const flattening = 0.58;
  const seed = { value: 0x51a7c0de };
  const random = () => campaignGalaxyRandom(seed);
  const glow = galaxyCtx.createRadialGradient(centerX, centerY, 0, centerX, centerY, maxRadius * 0.42);
  glow.addColorStop(0, "rgba(255, 250, 218, 0.9)");
  glow.addColorStop(0.08, "rgba(255, 205, 113, 0.6)");
  glow.addColorStop(0.32, "rgba(142, 169, 255, 0.2)");
  glow.addColorStop(1, "rgba(40, 65, 132, 0)");
  galaxyCtx.fillStyle = glow;
  galaxyCtx.fillRect(0, 0, bounds.width, bounds.height);

  for (let index = 0; index < 3400; index += 1) {
    const arm = index % 4;
    const progress = Math.pow(random(), 0.72);
    const radius = maxRadius * (0.035 + progress * 0.96);
    const armAngle = arm * Math.PI * 0.5 + progress * Math.PI * 2.15 - 0.5;
    const scatter = (random() - 0.5) * (0.12 + progress * 0.48);
    const radialScatter = (random() - 0.5) * maxRadius * (0.03 + progress * 0.08);
    const finalRadius = radius + radialScatter;
    const x = centerX + Math.cos(armAngle + scatter) * finalRadius;
    const y = centerY + Math.sin(armAngle + scatter) * finalRadius * flattening;
    const size = random() < 0.025 ? 1.35 + random() * 1.4 : 0.3 + random() * 0.85;
    const alpha = (0.16 + random() * 0.7) * (1 - progress * 0.38);
    const palette = index % 11 === 0 ? "255, 193, 126" : index % 7 === 0 ? "155, 196, 255" : "224, 232, 255";
    galaxyCtx.fillStyle = `rgba(${palette}, ${alpha})`;
    galaxyCtx.beginPath();
    galaxyCtx.arc(x, y, size, 0, Math.PI * 2);
    galaxyCtx.fill();
  }

  for (let index = 0; index < 700; index += 1) {
    const angle = random() * Math.PI * 2;
    const radius = Math.pow(random(), 1.8) * maxRadius * 0.34;
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius * 0.72;
    const size = 0.35 + random() * 1.25;
    galaxyCtx.fillStyle = `rgba(255, ${Math.round(205 + random() * 45)}, ${Math.round(125 + random() * 100)}, ${0.28 + random() * 0.68})`;
    galaxyCtx.beginPath();
    galaxyCtx.arc(x, y, size, 0, Math.PI * 2);
    galaxyCtx.fill();
  }
}

function renderCampaignLevelMenu() {
  const mapPositions = [
    [10, 75],
    [22, 28],
    [40, 15],
    [73, 28],
    [78, 67],
    [57, 78],
    [50, 50],
  ];
  let campaignSave = null;
  try {
    campaignSave = JSON.parse(localStorage.getItem(campaignSaveKey) || "null");
  } catch (_error) {
    campaignSave = null;
  }
  const savedMedals = campaignSave?.medals || {};
  const checkpoint = campaignSave?.checkpoint;
  const checkpointValid = Number.isInteger(checkpoint?.sectorIndex)
    && checkpoint.sectorIndex > 0
    && checkpoint.sectorIndex < campaignSectorDefinitions.length
    && Number.isFinite(checkpoint.mass);
  campaignContinueButton.hidden = !checkpointValid;
  if (checkpointValid) {
    campaignContinueButton.textContent = `Continue · Sector ${checkpoint.sectorIndex + 1}`;
    campaignContinueButton.dataset.sectorIndex = String(checkpoint.sectorIndex);
  } else {
    delete campaignContinueButton.dataset.sectorIndex;
  }
  const medalNames = ["", "Bronze", "Silver", "Gold"];
  campaignLevelGridEl.replaceChildren();
  campaignSectorDefinitions.forEach((sector, index) => {
    const medalRank = clamp(Math.floor(finiteNumber(savedMedals[index], 0)), 0, 3);
    const medalName = medalNames[medalRank];
    const button = document.createElement("button");
    button.type = "button";
    button.className = `campaign-level-option${index === currentCampaignSectorIndex ? " is-selected" : ""}`;
    button.style.setProperty("--sector-x", `${mapPositions[index][0]}%`);
    button.style.setProperty("--sector-y", `${mapPositions[index][1]}%`);
    button.setAttribute("aria-label", `Sector ${index + 1}: ${sector.name}, ${sector.anchor}${medalName ? `, ${medalName} mastery` : ""}`);
    button.innerHTML = `<span class="campaign-sector-node"><b>${index + 1}</b></span><span class="campaign-sector-label"><strong>${sector.name}</strong><small>${sector.anchor}</small>${medalName ? `<em class="campaign-medal is-${medalName.toLowerCase()}">${medalName} mastery</em>` : ""}</span>`;
    button.addEventListener("click", () => {
      campaignExperimentMode = null;
      currentCampaignSectorIndex = index;
      campaignCarryMass = null;
      campaignContinuePending = false;
      campaignAdaptations = { momentum: 0, appetite: 0, control: 0 };
      closeCampaignLevelMenu();
      selectMap("campaign");
      begin();
    });
    campaignLevelGridEl.append(button);
  });
}

function openCampaignLevelMenu() {
  campaignExperimentMode = null;
  renderCampaignLevelMenu();
  mapMenuEl.hidden = true;
  campaignLevelMenuEl.hidden = false;
  overlay.classList.add("is-campaign-selection");
  campaignTutorialButton.hidden = false;
  startButton.hidden = true;
  overlayKicker.textContent = "Campaign";
  overlayTitle.textContent = "Choose a sector";
  requestAnimationFrame(drawCampaignGalaxy);
}

function closeCampaignLevelMenu() {
  mapMenuEl.hidden = false;
  campaignLevelMenuEl.hidden = true;
  overlay.classList.remove("is-campaign-selection");
  startButton.hidden = false;
}

function selectMap(map) {
  disconnectMultiplayer("map changed");
  if (map !== "campaign") campaignExperimentMode = null;
  selectedMap = map;
  if (selectedMap === "campaign") deactivateTutorialMode();
  running = false;
  paused = false;
  endState = null;
  updateMapButtons();
  resetGame();
  const sector = activeCampaignSector();
  const experimentProfile = activeCampaignExperimentProfile();
  overlayKicker.textContent = experimentProfile ? "Gameplay Experiment" : selectedMap === "campaign" ? `Campaign · Sector ${currentCampaignSectorIndex + 1} of ${campaignSectorDefinitions.length}` : selectedMap === "combat" ? "Combat Laboratory" : selectedMap === "solar" ? "Solar System" : "It's Not that Deep";
  overlayTitle.textContent = experimentProfile ? experimentProfile.title : selectedMap === "campaign" ? sector.name : selectedMap === "combat" ? "Combat Test" : "It's Not that Deep";
  overlaySubtitle.textContent = selectedMap === "campaign"
    ? experimentProfile ? `${experimentProfile.description} Goal: ${experimentProfile.goal}` : `${sector.anchor}. Feed, outgrow rival black holes, and claim the center.`
    : selectedMap === "combat"
      ? "Practice spin relationships, abilities, projectiles, and singularity clashes in a compact arena."
      : "Grow from a tiny singularity into a cosmic threat while rivals, civilizations, and unstable space push back.";
  startButton.textContent = experimentProfile ? "Run Experiment" : selectedMap === "campaign" ? "Enter Sector" : selectedMap === "combat" ? "Enter Arena" : "Begin Collapse";
  pauseButton.textContent = "||";
  overlay.hidden = false;
  updateAmbientAudio();
}

function normalizeMultiplayerToken(value, fallback, maxLength = 20) {
  const cleaned = String(value || "")
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, "")
    .slice(0, maxLength);
  return cleaned || fallback;
}

function multiplayerName() {
  return normalizeMultiplayerToken(multiplayerNameInput?.value, "Player", 16);
}

function multiplayerRoom() {
  return normalizeMultiplayerToken(multiplayerRoomInput?.value, selectedMap === "solar" ? "solar" : "deep-space", 20);
}

function multiplayerIsEnabled() {
  return Boolean(multiplayerEnabledInput?.checked);
}

function multiplayerServerUrl() {
  const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
  const host = window.location.host || "127.0.0.1:8765";
  return `${protocol}//${host}/multiplayer`;
}

function saveMultiplayerPrefs() {
  localStorage.setItem("intd_multiplayer_enabled", multiplayerIsEnabled() ? "1" : "0");
  localStorage.setItem("intd_multiplayer_name", multiplayerName());
  localStorage.setItem("intd_multiplayer_room", multiplayerRoom());
}

function loadMultiplayerPrefs() {
  if (!multiplayerEnabledInput || !multiplayerNameInput || !multiplayerRoomInput) return;
  multiplayerEnabledInput.checked = localStorage.getItem("intd_multiplayer_enabled") === "1";
  multiplayerNameInput.value = localStorage.getItem("intd_multiplayer_name") || `p${Math.floor(100 + Math.random() * 900)}`;
  multiplayerRoomInput.value = localStorage.getItem("intd_multiplayer_room") || "deep-space";
}

function setMultiplayerStatus(text, mode = "offline") {
  if (!multiplayerStatusEl) return;
  multiplayerStatusEl.textContent = text;
  multiplayerStatusEl.classList.remove("is-online", "is-connecting", "is-error");
  if (mode !== "offline") multiplayerStatusEl.classList.add(`is-${mode}`);
}

function remoteMultiplayerPlayers() {
  const now = performance.now();
  return Array.from(multiplayer.peers.values()).filter((peer) => peer.map === selectedMap && now - peer.lastSeen < 7000);
}

function multiplayerSnapshot() {
  return {
    type: "snapshot",
    map: selectedMap,
    name: multiplayerName(),
    color: "#75f6d0",
    x: player.x,
    y: player.y,
    vx: player.vx,
    vy: player.vy,
    mass: player.mass,
    radius: player.radius,
    score: player.score,
    spin: player.spin,
    visualSpinSign: player.visualSpinSign,
    phase: player.phase,
    alive: running && !endState,
  };
}

function sendMultiplayerSnapshot(force = false) {
  if (!multiplayer.socket || multiplayer.socket.readyState !== WebSocket.OPEN) return;
  if (!force && (!running || tutorialActive)) return;
  multiplayer.socket.send(JSON.stringify(multiplayerSnapshot()));
}

function applyMultiplayerPeer(rawPeer) {
  if (!rawPeer || rawPeer.id === multiplayer.id || !rawPeer.alive) {
    if (rawPeer?.id) multiplayer.peers.delete(rawPeer.id);
    return;
  }

  const previous = multiplayer.peers.get(rawPeer.id);
  const peer = previous || {
    id: rawPeer.id,
    x: finiteNumber(rawPeer.x, 0),
    y: finiteNumber(rawPeer.y, 0),
    vx: 0,
    vy: 0,
    mass: 12,
    radius: 20,
    score: 0,
    spin: 0,
    visualSpinSign: 1,
    phase: 0,
    color: "#84d7ff",
    name: "Player",
    map: selectedMap,
    isRemotePlayer: true,
    lastSeen: performance.now(),
  };

  peer.targetX = finiteNumber(rawPeer.x, peer.x);
  peer.targetY = finiteNumber(rawPeer.y, peer.y);
  peer.vx = finiteNumber(rawPeer.vx, 0);
  peer.vy = finiteNumber(rawPeer.vy, 0);
  peer.mass = Math.max(6, finiteNumber(rawPeer.mass, 12));
  peer.score = Math.max(0, finiteNumber(rawPeer.score, 0));
  peer.spin = clamp(finiteNumber(rawPeer.spin, 0), -maximumBlackHoleSpin, maximumBlackHoleSpin);
  peer.visualSpinSign = Math.sign(finiteNumber(rawPeer.visualSpinSign, Math.sign(peer.spin) || 1)) || 1;
  peer.phase = finiteNumber(rawPeer.phase, peer.phase);
  peer.color = /^#[0-9a-f]{6}$/i.test(rawPeer.color || "") ? rawPeer.color : "#84d7ff";
  peer.name = normalizeMultiplayerToken(rawPeer.name, "Player", 16);
  peer.map = rawPeer.map === "solar" ? "solar" : "random";
  peer.lastSeen = performance.now();
  updateBlackHoleRadius(peer);
  multiplayer.peers.set(rawPeer.id, peer);
}

function handleMultiplayerMessage(message) {
  let payload;
  try {
    payload = JSON.parse(message.data);
  } catch {
    return;
  }

  if (payload.type === "welcome") {
    multiplayer.id = payload.id;
    setMultiplayerStatus(`Online: ${payload.room}`, "online");
    sendMultiplayerSnapshot(true);
    return;
  }

  if (payload.type === "peers" && Array.isArray(payload.players)) {
    const seen = new Set();
    for (const peer of payload.players) {
      if (!peer.id || peer.id === multiplayer.id) continue;
      seen.add(peer.id);
      applyMultiplayerPeer(peer);
    }
    for (const id of multiplayer.peers.keys()) {
      if (!seen.has(id)) multiplayer.peers.delete(id);
    }
  }
}

function connectMultiplayer() {
  if (!multiplayerIsEnabled() || tutorialActive) return;
  if (multiplayer.socket && [WebSocket.OPEN, WebSocket.CONNECTING].includes(multiplayer.socket.readyState)) return;

  saveMultiplayerPrefs();
  multiplayer.intentionalClose = false;
  const room = multiplayerRoom();
  const url = new URL(multiplayerServerUrl());
  url.searchParams.set("room", room);
  url.searchParams.set("name", multiplayerName());
  url.searchParams.set("map", selectedMap);
  setMultiplayerStatus("Connecting", "connecting");

  try {
    multiplayer.socket = new WebSocket(url.toString());
  } catch {
    setMultiplayerStatus("Server unavailable", "error");
    return;
  }

  multiplayer.connectedRoom = room;
  multiplayer.socket.addEventListener("open", () => {
    multiplayer.reconnectAttempts = 0;
    setMultiplayerStatus(`Online: ${room}`, "online");
    sendMultiplayerSnapshot(true);
  });
  multiplayer.socket.addEventListener("message", handleMultiplayerMessage);
  multiplayer.socket.addEventListener("close", () => {
    multiplayer.socket = null;
    multiplayer.id = null;
    multiplayer.peers.clear();
    if (multiplayer.intentionalClose || !multiplayerIsEnabled()) {
      setMultiplayerStatus("Offline", "offline");
      return;
    }
    multiplayer.reconnectAttempts += 1;
    multiplayer.reconnectTimer = Math.min(8, 1 + multiplayer.reconnectAttempts * 0.8);
    setMultiplayerStatus("Reconnecting", "connecting");
  });
  multiplayer.socket.addEventListener("error", () => {
    setMultiplayerStatus("Server unavailable", "error");
  });
}

function disconnectMultiplayer(reason = "offline") {
  multiplayer.intentionalClose = true;
  multiplayer.reconnectTimer = 0;
  multiplayer.id = null;
  multiplayer.peers.clear();
  if (multiplayer.socket) {
    multiplayer.socket.close(1000, reason);
    multiplayer.socket = null;
  }
  setMultiplayerStatus(multiplayerIsEnabled() ? "Offline" : "Offline", "offline");
}

function startMultiplayerIfEnabled() {
  if (multiplayerIsEnabled()) connectMultiplayer();
  else disconnectMultiplayer("disabled");
}

function updateMultiplayer(dt) {
  if (!multiplayerIsEnabled()) {
    if (multiplayer.socket) disconnectMultiplayer("disabled");
    return;
  }

  if (!tutorialActive && running && !endState && !multiplayer.socket) {
    multiplayer.reconnectTimer = Math.max(0, multiplayer.reconnectTimer - dt);
    if (multiplayer.reconnectTimer <= 0) connectMultiplayer();
  }

  multiplayer.sendTimer += dt;
  if (multiplayer.sendTimer >= 0.1) {
    multiplayer.sendTimer = 0;
    sendMultiplayerSnapshot();
  }

  const now = performance.now();
  for (const [id, peer] of multiplayer.peers.entries()) {
    if (now - peer.lastSeen > 7000) {
      multiplayer.peers.delete(id);
      continue;
    }
    const blend = 1 - Math.pow(0.001, dt);
    peer.x += (finiteNumber(peer.targetX, peer.x) - peer.x) * blend;
    peer.y += (finiteNumber(peer.targetY, peer.y) - peer.y) * blend;
    peer.phase += finiteNumber(peer.spin, 0) * dt * 1.6;
  }
}

function drawRemoteMultiplayerLabels(cam) {
  const peers = remoteMultiplayerPlayers();
  if (!peers.length) return;

  ctx.save();
  ctx.font = "800 12px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const peer of peers) {
    if (!inCameraView(peer.x - cam.x, peer.y - cam.y, cam, peer.radius * 4)) continue;
    const x = peer.x - cam.x;
    const y = peer.y - cam.y - Math.max(26, peer.radius * 1.7);
    ctx.fillStyle = "rgba(5, 8, 14, 0.72)";
    const text = peer.name;
    const widthEstimate = Math.max(54, ctx.measureText(text).width + 18);
    ctx.fillRect(x - widthEstimate / 2, y - 12, widthEstimate, 24);
    ctx.strokeStyle = `${peer.color}99`;
    ctx.lineWidth = 1;
    ctx.strokeRect(x - widthEstimate / 2, y - 12, widthEstimate, 24);
    ctx.fillStyle = peer.color;
    ctx.fillText(text, x, y + 1);
  }
  ctx.restore();
}

function makeRival(index, nearPlayer = false) {
  const minMass = nearPlayer ? 18 : 14;
  const maxMass = nearPlayer ? Math.min(150, Math.max(36, player.mass * 0.65)) : 28;
  const mass = randomBetween(minMass, maxMass);
  const radius = radiusFromMass(mass);
  const position = findOpenPosition(radius, nearPlayer, "blackHole");
  const spin = randomBlackHoleSpin();

  return {
    x: position.x,
    y: position.y,
    vx: randomBetween(-50, 50),
    vy: randomBetween(-50, 50),
    mass,
    radius,
    color: rivalPalette[index % rivalPalette.length],
    name: rivalNames[index % rivalNames.length],
    score: 0,
    lastMilestone: "Dust",
    spin,
    visualSpinSign: Math.sign(spin) || 1,
    phase: Math.random() * Math.PI * 2,
    target: null,
    targetTimer: 0,
    biteCooldown: 0,
    whiteHoleCooldown: 0,
    tideCooldown: 0,
    blackHoleCollisionCooldown: 0,
    repulsionCooldown: randomBetween(0.4, 1.4),
    pulseCooldown: randomBetween(2, 6),
    dashCooldown: randomBetween(1, 4),
    spinDecisionCooldown: randomBetween(2, 5),
  };
}

function makeFinalTarget() {
  return {
    x: world.width - 620,
    y: world.height - 620,
    vx: 0,
    vy: 0,
    mass: finalTargetMass,
    radius: 132,
    kind: "galacticCore",
    color: "#fff1a3",
    spin: 0.35,
    phase: 0,
    finalTarget: true,
  };
}

function makeWhiteHole(index, nearPlayer = false, storm = false) {
  const mass = storm ? randomBetween(120, 210) : randomBetween(160, 310);
  const radius = radiusFromMass(mass) * 0.82;
  const position = findOpenPosition(radius, nearPlayer, "whiteHole");

  return {
    x: position.x,
    y: position.y,
    vx: randomBetween(-22, 22),
    vy: randomBetween(-22, 22),
    mass,
    radius,
    kind: "whiteHole",
    color: whiteHoleColors[index % whiteHoleColors.length],
    phase: Math.random() * Math.PI * 2,
    ejectTimer: randomBetween(1.2, 3.2),
    life: storm ? randomBetween(16, 24) : Infinity,
    storm,
  };
}

function makeQuantumAnchor(index) {
  const angle = (index / 3) * Math.PI * 2 + randomBetween(-0.35, 0.35);
  const distanceFromPlayer = randomBetween(560, 980);
  return {
    x: clamp(player.x + Math.cos(angle) * distanceFromPlayer, 120, world.width - 120),
    y: clamp(player.y + Math.sin(angle) * distanceFromPlayer, 120, world.height - 120),
    vx: randomBetween(-14, 14),
    vy: randomBetween(-14, 14),
    mass: 42,
    radius: 16,
    color: "#ffffff",
    phase: Math.random() * Math.PI * 2,
    pulse: randomBetween(0, Math.PI * 2),
  };
}

function makeWormholePair(index) {
  const margin = 520;
  return [
    {
      x: randomBetween(margin, world.width - margin),
      y: randomBetween(margin, world.height - margin),
      radius: 36,
      color: "#c792ff",
      pair: index,
      cooldown: 0,
      phase: Math.random() * Math.PI * 2,
    },
    {
      x: randomBetween(margin, world.width - margin),
      y: randomBetween(margin, world.height - margin),
      radius: 36,
      color: "#75f6d0",
      pair: index,
      cooldown: 0,
      phase: Math.random() * Math.PI * 2,
    },
  ];
}

function makeCampaignLightHolePair(index, label, first, second) {
  const makeEndpoint = (position, color, suffix) => ({
    x: campaignSystemCenter.x + Math.cos(position.angle) * position.radius,
    y: campaignSystemCenter.y + Math.sin(position.angle) * position.radius,
    radius: 52,
    color,
    pair: `outer-reach-light-${index}`,
    cooldown: 0,
    phase: index * 0.9 + (suffix === "A" ? 0 : Math.PI),
    campaignLightHole: true,
    label: `${label} ${suffix}`,
    destinationLabel: `${label} ${suffix === "A" ? "B" : "A"}`,
    exitAngle: position.angle + Math.PI / 2,
  });
  return [
    makeEndpoint(first, "#f4fbff", "A"),
    makeEndpoint(second, "#75f6d0", "B"),
  ];
}

function makeDarkMatterCurrent(index) {
  const horizontal = index % 2 === 0;
  const angle = horizontal ? randomBetween(-0.25, 0.25) : randomBetween(Math.PI / 2 - 0.25, Math.PI / 2 + 0.25);
  return {
    x: randomBetween(520, world.width - 520),
    y: randomBetween(520, world.height - 520),
    length: randomBetween(900, 1500),
    width: randomBetween(90, 140),
    angle,
    force: randomBetween(110, 170),
    color: "#4ea7ff",
    phase: Math.random() * Math.PI * 2,
  };
}

function makeAccretionDisk(index) {
  const type = spawnTypes.find((entry) => ["star", "neutronStar", "binaryStar"].includes(entry.kind));
  const body = makeEntity(type);
  return {
    x: body.x,
    y: body.y,
    radius: randomBetween(110, 170),
    innerRadius: randomBetween(46, 70),
    color: index % 2 === 0 ? "#ffcf5a" : "#ff7a70",
    phase: Math.random() * Math.PI * 2,
    spin: randomBetween(0.45, 0.8),
    heat: 0,
  };
}

function makeGammaBurst(source = null) {
  const x = source ? source.x : randomBetween(360, world.width - 360);
  const y = source ? source.y : randomBetween(360, world.height - 360);
  return {
    x,
    y,
    angle: Math.random() * Math.PI * 2,
    length: randomBetween(900, 1450),
    width: randomBetween(34, 54),
    life: randomBetween(4.5, 7),
    warmup: 1.1,
    color: "#a6d8ff",
  };
}

function makeVacuumBubble() {
  return {
    x: randomBetween(700, world.width - 700),
    y: randomBetween(700, world.height - 700),
    radius: 80,
    maxRadius: randomBetween(520, 760),
    growth: randomBetween(34, 48),
    life: randomBetween(18, 26),
    color: "#c792ff",
  };
}

function makeQuasar(index) {
  return {
    x: randomBetween(760, world.width - 760),
    y: randomBetween(760, world.height - 760),
    mass: randomBetween(680, 980),
    radius: randomBetween(96, 128),
    color: index % 2 === 0 ? "#ffcf5a" : "#a6d8ff",
    angle: Math.random() * Math.PI * 2,
    phase: Math.random() * Math.PI * 2,
  };
}

function makeMagnetar(index) {
  return {
    x: randomBetween(520, world.width - 520),
    y: randomBetween(520, world.height - 520),
    mass: randomBetween(360, 520),
    radius: randomBetween(52, 72),
    color: "#77a7ff",
    pulseTimer: randomBetween(1, 3),
    phase: index,
  };
}

function ejectMassFragment(source, mass, spinMassEffect = "neutral") {
  const angle = Math.random() * Math.PI * 2;
  const radius = radiusFromMass(mass) * 0.42;
  const speed = randomBetween(160, 340);
  const normalizedSpinMassEffect = ["increase", "decrease"].includes(spinMassEffect) ? spinMassEffect : "neutral";
  entities.push({
    x: clamp(source.x + Math.cos(angle) * (source.radius + radius + 4), 60, world.width - 60),
    y: clamp(source.y + Math.sin(angle) * (source.radius + radius + 4), 60, world.height - 60),
    vx: source.vx * 0.25 + Math.cos(angle) * speed,
    vy: source.vy * 0.25 + Math.sin(angle) * speed,
    mass,
    radius,
    kind: "massFragment",
    color: fragmentSpinMassColor(normalizedSpinMassEffect),
    spinMassEffect: normalizedSpinMassEffect,
    spin: randomBetween(-2.4, 2.4),
    phase: Math.random() * Math.PI * 2,
    fragment: true,
  });
}

function ejectWhiteHolePrize(hole) {
  const campaignExcludedKinds = campaign.active ? new Set(["supernovaRemnant"]) : new Set();
  const prizeTypes = spawnTypes.filter((type) =>
    ["comet", "spaceStation", "nebula", "supernovaRemnant"].includes(type.kind) && !campaignExcludedKinds.has(type.kind),
  );
  const type = prizeTypes[Math.floor(Math.random() * prizeTypes.length)];
  const prize = makeEntity(type);
  const angle = Math.random() * Math.PI * 2;
  const speed = randomBetween(180, 360);
  const candidateX = clamp(hole.x + Math.cos(angle) * (hole.radius + prize.radius + 8), 80, world.width - 80);
  const candidateY = clamp(hole.y + Math.sin(angle) * (hole.radius + prize.radius + 8), 80, world.height - 80);
  const position = isOpenSpace(candidateX, candidateY, prize.radius, 12, prize.kind)
    ? { x: candidateX, y: candidateY }
    : findOpenPosition(prize.radius, true, prize.kind);

  prize.x = position.x;
  prize.y = position.y;
  prize.vx = Math.cos(angle) * speed;
  prize.vy = Math.sin(angle) * speed;
  entities.push(prize);
}

function whiteHoleBlast(hole, power = 520) {
  for (const entity of entities) {
    const dist = Math.max(1, distance(entity, hole));
    const range = hole.radius * 8;
    if (dist > range) continue;

    const force = (1 - dist / range) * power;
    entity.vx += ((entity.x - hole.x) / dist) * force;
    entity.vy += ((entity.y - hole.y) / dist) * force;
  }

  addCameraShakeAt(hole, 12);
  burstParticles(hole, 24);
}

function buildStarfield() {
  const starCount = selectedMap === "random"
    ? 980
    : selectedMap === "campaign"
      ? 360 + currentCampaignSectorIndex * 105
      : 460;
  stars = Array.from({ length: starCount }, () => ({
    x: Math.random() * world.width,
    y: Math.random() * world.height,
    size: randomBetween(0.35, 2.65),
    alpha: randomBetween(0.24, 0.96),
    twinkle: randomBetween(0.4, 1.8),
    phase: Math.random() * Math.PI * 2,
    layer: randomBetween(0.08, 0.38),
    color: ["#ffffff", "#a6d8ff", "#ffefb0", "#d8c7ff", "#75f6d0", "#ffb37a"][Math.floor(Math.random() * 6)],
  }));

  const cloudColors = [
    ["rgba(117, 246, 208, 0.16)", "rgba(35, 120, 170, 0.06)"],
    ["rgba(199, 146, 255, 0.16)", "rgba(92, 36, 148, 0.07)"],
    ["rgba(255, 122, 112, 0.13)", "rgba(180, 46, 80, 0.06)"],
    ["rgba(255, 207, 90, 0.12)", "rgba(120, 70, 20, 0.05)"],
  ];
  nebulaClouds = Array.from({ length: selectedMap === "random" ? 34 : 12 }, (_, index) => {
    const palette = cloudColors[index % cloudColors.length];
    return {
      x: Math.random() * world.width,
      y: Math.random() * world.height,
      radius: randomBetween(520, selectedMap === "random" ? 1700 : 1100),
      layer: randomBetween(0.025, 0.11),
      alpha: randomBetween(0.35, 0.82),
      colorA: palette[0],
      colorB: palette[1],
      angle: Math.random() * Math.PI * 2,
      stretch: randomBetween(1.2, 2.8),
    };
  });

  const ambientLayerSpecs = [
    { size: 900, count: selectedMap === "random" ? 170 : 120, alpha: 0.72, parallax: 0.012 },
    { size: 560, count: selectedMap === "random" ? 92 : 68, alpha: 0.46, parallax: 0.028 },
  ];
  ambientStarLayers = ambientLayerSpecs.map((spec) => {
    const tile = document.createElement("canvas");
    tile.width = spec.size;
    tile.height = spec.size;
    const tileCtx = tile.getContext("2d");
    const palette = ["#ffffff", "#dcecff", "#b8dcff", "#fff0bf", "#e2d0ff"];

    for (let index = 0; index < spec.count; index += 1) {
      const x = Math.random() * spec.size;
      const y = Math.random() * spec.size;
      const bright = Math.random() < 0.13;
      const radius = bright ? randomBetween(1.15, 2.05) : randomBetween(0.38, 1.1);
      const color = palette[Math.floor(Math.random() * palette.length)];

      if (bright) {
        const glow = tileCtx.createRadialGradient(x, y, 0, x, y, radius * 5.2);
        glow.addColorStop(0, color);
        glow.addColorStop(0.16, `${color}b8`);
        glow.addColorStop(1, "rgba(255,255,255,0)");
        tileCtx.globalAlpha = randomBetween(0.28, 0.52);
        tileCtx.fillStyle = glow;
        tileCtx.beginPath();
        tileCtx.arc(x, y, radius * 5.2, 0, Math.PI * 2);
        tileCtx.fill();
      }

      tileCtx.globalAlpha = randomBetween(0.46, 0.96);
      tileCtx.fillStyle = color;
      tileCtx.beginPath();
      tileCtx.arc(x, y, radius, 0, Math.PI * 2);
      tileCtx.fill();
    }

    tileCtx.globalAlpha = 1;
    return { ...spec, tile };
  });

  const galaxyPalette = [
    { core: "rgba(255, 242, 205, 0.78)", glow: "rgba(255, 170, 92, 0.24)", edge: "rgba(210, 142, 255, 0.11)" },
    { core: "rgba(222, 245, 255, 0.76)", glow: "rgba(103, 202, 255, 0.22)", edge: "rgba(147, 125, 255, 0.1)" },
    { core: "rgba(240, 230, 255, 0.72)", glow: "rgba(204, 120, 255, 0.2)", edge: "rgba(88, 190, 220, 0.1)" },
  ];
  const galaxyLayerSpecs = [{ size: 1500, count: selectedMap === "random" ? 4 : 2, alpha: 0.52, parallax: 0.0045 }];
  ambientGalaxyLayers = galaxyLayerSpecs.map((spec) => {
    const tile = document.createElement("canvas");
    tile.width = spec.size;
    tile.height = spec.size;
    const tileCtx = tile.getContext("2d");

    for (let index = 0; index < spec.count; index += 1) {
      const x = randomBetween(spec.size * 0.1, spec.size * 0.9);
      const y = randomBetween(spec.size * 0.1, spec.size * 0.9);
      const radius = randomBetween(64, 150);
      const palette = galaxyPalette[index % galaxyPalette.length];

      tileCtx.save();
      tileCtx.translate(x, y);
      tileCtx.rotate(randomBetween(-0.9, 0.9));
      tileCtx.scale(randomBetween(1.5, 2.7), randomBetween(0.28, 0.52));
      const glow = tileCtx.createRadialGradient(0, 0, 0, 0, 0, radius);
      glow.addColorStop(0, palette.core);
      glow.addColorStop(0.12, palette.glow);
      glow.addColorStop(0.48, palette.edge);
      glow.addColorStop(1, "rgba(0,0,0,0)");
      tileCtx.globalAlpha = randomBetween(0.42, 0.74);
      tileCtx.fillStyle = glow;
      tileCtx.beginPath();
      tileCtx.arc(0, 0, radius, 0, Math.PI * 2);
      tileCtx.fill();

      tileCtx.globalAlpha *= 0.58;
      tileCtx.fillStyle = palette.core;
      tileCtx.beginPath();
      tileCtx.arc(0, 0, radius * 0.09, 0, Math.PI * 2);
      tileCtx.fill();
      tileCtx.restore();
    }

    return { ...spec, tile };
  });
}

const campaignObjectives = [
  {
    title: "Breach the outer asteroid belt",
    text: () => `Mass ${Math.floor(player.mass)}/${Math.ceil(campaignBeltSpecs[0].requiredMass)} · Grow until the boundary is edible, then carve an opening.`,
    complete: () => campaignRegionUnlocked(player, 1),
  },
  {
    title: "Breach the heliopause relay",
    text: () => "The inhabited satellite cluster remains active.",
    complete: () => satelliteSwallows > 0,
  },
  {
    title: "Secure a destabilizer missile",
    text: () => "No disrupted missile has entered your orbit yet.",
    complete: () => campaign.capturedMissiles > 0,
  },
  {
    title: "Breach the inner asteroid belt",
    text: () => `Mass ${Math.floor(player.mass)}/85 · Carve an opening into the Inner System.`,
    complete: () => campaignRegionUnlocked(player, 2),
  },
  {
    title: "Destabilize the marked star",
    text: () => "Captured missile ready · stellar target remains stable.",
    complete: () => campaign.launchedMissiles > 0,
  },
  {
    title: "Enter the system core",
    text: () => `Reach the Inner-System Gate. Rival defeats remain optional. (${Math.floor(player.mass)} mass)`,
    complete: () => Boolean(campaign.exit && distance(player, campaign.exit) <= campaign.exit.radius + player.radius),
  },
];

function campaignRouteChoiceText() {
  const names = campaignNavigationRoutes.map((route) => route.id);
  return names.length ? names.join(", ") : "scan the local currents";
}

const campaignExplorationObjectives = [
  {
    title: "Choose an inward current",
    text: () => `${campaign.navigationRoute || campaignRouteChoiceText()} · Grow to ${Math.ceil(campaignBeltSpecs[0].requiredMass)} mass and breach the outer boundary.`,
    complete: () => campaignRegionUnlocked(player, 1),
  },
  {
    title: "Breach the inner asteroid belt",
    text: () => `Mass ${Math.floor(player.mass)}/${Math.ceil(campaignBeltSpecs[1].requiredMass)} · Continue inward and carve an opening into the sector core.`,
    complete: () => campaignRegionUnlocked(player, 2),
  },
  {
    title: "Claim the sector center",
    text: () => campaign.centerContestActive
      ? `${campaign.centerContested ? "CONTESTED" : "CONTROL STABLE"} · Hold ${campaign.centerControl.toFixed(1)}/${campaign.centerControlRequired.toFixed(1)} seconds.`
      : `Continue inward to the central arena. (${Math.floor(player.mass)} mass)`,
    complete: () => campaign.centerClaimed,
  },
  {
    title: "Commit to the inward trajectory",
    text: () => "The center is reached. Enter the departure trajectory to cross the galactic distance.",
    complete: () => Boolean(campaign.exit && distance(player, campaign.exit) <= campaign.exit.radius + player.radius),
  },
];

function activeCampaignObjectives() {
  return campaignCivilizationEncountersEnabled ? campaignObjectives : campaignExplorationObjectives;
}

const campaignTutorialSteps = [
  {
    title: "Journey to the Core",
    text: "Press Space to begin. Each sector starts at its outer edge. Feed, choose an inward route, compete with rival black holes, and claim the center.",
    key: " ",
    completeOnKey: true,
  },
  {
    title: "Feed and Grow",
    text: "Use W, A, S, or D to capture nearby matter. Every object you absorb immediately adds mass and makes your black hole grow.",
    key: "d",
    acceptedKeys: ["w", "a", "s", "d"],
    onShow: () => spawnTutorialSwallowAsteroid(),
    objective: () => tutorialStepActionStarted && tutorialSwallowAsteroidSpawned && !entities.some((entity) => entity.tutorialSwallowAsteroid),
  },
  {
    title: "Become the Biggest",
    text: "Press Space to continue. Keep feeding to outgrow rival black holes. There is no absorption delay: swallowed mass is yours immediately.",
    key: " ",
    completeOnKey: true,
  },
  {
    title: "Unlock Inner Regions",
    text: "Press Space to continue. Each campaign begins in an outer ring. Reaching its mass threshold permanently unlocks the next region closer to the star.",
    key: " ",
    completeOnKey: true,
  },
  {
    title: "Rival Black Holes",
    text: "Press Space to face a smaller rival. Rivals consume the same resources and race inward. Mass and spin both matter when black holes clash.",
    key: " ",
    onShow: () => setupTutorialClashRival(),
    action: () => launchTutorialClashRival(),
    objective: () => tutorialStepActionStarted && tutorialClashWon,
  },
  {
    title: "Galactic Currents",
    text: "Press Space to continue. Routes trade speed, safety, and available matter. Staying inside a current builds Flow; filling it grants a mass surge.",
    key: " ",
    completeOnKey: true,
  },
  {
    title: "Combat Abilities",
    text: "Press Space to continue. Dash closes distance or escapes, Pulse disrupts nearby spin and ordnance, and Repulsion creates breathing room. Red buffer particles pay ability costs before permanent mass.",
    key: " ",
    completeOnKey: true,
  },
  {
    title: "Claim the Center",
    text: "Press Space to continue. Reaching the center begins a control encounter. Stay inside the marked gravity well; nearby rivals slow progress but never stop it completely.",
    key: " ",
    completeOnKey: true,
  },
  {
    title: "Mastery and Adaptation",
    text: "Press Space to continue. Flow, a rival defeat, and a clean buffer earn sector medals. Your most-used route also grants a stacking adaptation for the rest of a continuous run.",
    key: " ",
    completeOnKey: true,
  },
  {
    title: "Enter Outer Reach",
    text: "Press Enter to begin Sector 1. The campaign HUD reports the current objective, route Flow, and optional mastery conditions.",
    key: "enter",
    finishOnKey: true,
    objective: () => tutorialStepActionStarted && tutorialReadyForRealMap,
  },
];

function activeTutorialSteps() {
  return tutorialKind === "campaign" ? campaignTutorialSteps : tutorialSteps;
}

function campaignRivalName() {
  return rivals.find((rival) => rival.campaignPrimary)?.name || "your rival";
}

function resetCampaignState() {
  pendingStellarCollapses = [];
  campaign.active = selectedMap === "campaign" && !tutorialActive;
  campaign.objectiveIndex = 0;
  campaign.capturedMissiles = 0;
  campaign.launchedMissiles = 0;
  campaign.createdBlackHoles = 0;
  campaign.rivalAbsorbed = false;
  campaign.rivalOutgrown = false;
  campaign.exit = null;
  campaign.portalRevealed = false;
  campaign.collapsibleStar = null;
  campaign.completed = false;
  campaign.completionTime = 0;
  campaign.beltBreaches = [];
  campaign.navigationRoute = null;
  campaign.navigationRouteCooldown = 0;
  campaign.navigationAnomaly = "Galactic current";
  campaign.navigationFlow = 0;
  campaign.navigationSurges = 0;
  campaign.routeTime = {};
  campaign.rivalsDefeated = 0;
  campaign.bufferOverflows = 0;
  campaign.sectorIntroTimer = 5.2;
  campaign.centerContestActive = false;
  campaign.centerControl = 0;
  campaign.centerControlRequired = 6 + currentCampaignSectorIndex * 0.65;
  campaign.centerClaimed = false;
  campaign.centerContested = false;
  campaign.experimentElapsed = 0;
  campaign.experimentPortalJumps = 0;
  campaign.experimentBossSpawned = false;
  campaign.experimentBossDefeated = false;
  campaign.experimentComplete = false;
  campaign.experimentSiegeStallTimer = 0;
  campaign.experimentSiegeLastStability = null;
  campaignObjectiveEl.hidden = !campaign.active;
  mapViewportEl.hidden = !campaign.active;
  absorptionBufferEl.hidden = !campaignAbsorptionBufferEnabled();
  gameShell.classList.toggle("is-campaign", campaign.active);
  launchMissileButton.hidden = true;
}

function campaignRegionFor(body) {
  if (!campaign.active || !body) return null;
  const radialDistance = distance(body, campaignSystemCenter);
  const normalizedEarnedIndex = radialDistance < campaignRegions[1].minRadius
    ? 2
    : radialDistance < campaignRegions[0].minRadius
      ? 1
      : 0;
  const previousIndex = clamp(Math.floor(finiteNumber(body.campaignRegionIndex, 0)), 0, campaignRegions.length - 1);
  body.campaignRegionIndex = Math.max(previousIndex, normalizedEarnedIndex);
  return campaignRegions[body.campaignRegionIndex];
}

function campaignRegionUnlocked(body, regionIndex) {
  campaignRegionFor(body);
  return Math.floor(finiteNumber(body?.campaignRegionIndex, 0)) >= regionIndex;
}

function campaignNavigableMinRadius(body) {
  return campaignRegionFor(body)?.minRadius ?? 0;
}

function trackCampaignRegion(body) {
  if (!campaign.active || !body) return;
  campaignRegionFor(body);
}

function recordCampaignBeltBreach(entity, body) {
  if (!campaign.active || !entity?.campaignBeltAsteroid) return false;
  const beltIndex = Math.floor(finiteNumber(entity.campaignBeltIndex, -1));
  if (beltIndex < 0 || beltIndex >= campaignBeltSpecs.length) return false;
  if (body) {
    if (!Array.isArray(body.campaignBeltBreaches)) body.campaignBeltBreaches = [];
    if (body.campaignBeltBreaches[beltIndex]) return false;
    body.campaignBeltBreaches[beltIndex] = true;
  }
  if (!campaign.beltBreaches[beltIndex]) {
    campaign.beltBreaches[beltIndex] = {
      angle: Math.atan2(entity.y - campaignSystemCenter.y, entity.x - campaignSystemCenter.x),
      openedBy: body?.name || (body === player ? "You" : "a black hole"),
    };
    addEvent(`${body === player ? "You opened" : `${body?.name || "A rival"} opened`} a route through the ${beltIndex === 0 ? "outer" : "inner"} asteroid belt.`, body === player ? "#75f6d0" : body?.color || "#ffcf5a");
  }
  return true;
}

function updateCampaignObjective() {
  if (!campaign.active || campaign.completed) return;
  const experimentProfile = activeCampaignExperimentProfile();
  if (experimentProfile) {
    const remaining = experimentProfile.timeLimit
      ? Math.max(0, Math.ceil(experimentProfile.timeLimit - campaign.experimentElapsed))
      : null;
    campaignChapterEl.textContent = `Experiment · ${experimentProfile.title}`;
    campaignObjectiveTitleEl.textContent = experimentProfile.goal;
    if (campaignExperimentActive("feast")) {
      campaignObjectiveTextEl.textContent = `Mass ${Math.floor(player.mass)}/${experimentProfile.targetMass} · ${remaining}s remaining`;
    } else if (campaignExperimentActive("rally")) {
      campaignObjectiveTextEl.textContent = `Light Gate jumps ${campaign.experimentPortalJumps}/${experimentProfile.targetJumps} · ${remaining}s remaining`;
    } else if (campaignExperimentActive("gauntlet")) {
      campaignObjectiveTextEl.textContent = `Survive ${Math.floor(campaign.experimentElapsed)}/${experimentProfile.timeLimit}s · ${rivals.length} predators active`;
    } else if (campaignExperimentActive("siege")) {
      const stability = campaign.collapsibleStar?.stellarStability;
      campaignObjectiveTextEl.textContent = campaign.experimentBossSpawned
        ? "Cinder Apex active · outgrow or destroy it"
        : `Crown stability ${Number.isFinite(stability) ? stability : 0}/6 · ${remaining}s remaining`;
    } else {
      campaignObjectiveTextEl.textContent = campaign.experimentBossSpawned
        ? "Cinder Apex active · outgrow or destroy it"
        : `Feed, compete, and watch the crown · ${rivals.length} rivals active`;
    }
    return;
  }
  const objectives = activeCampaignObjectives();
  let objective = objectives[campaign.objectiveIndex];
  while (objective?.complete()) {
    addEvent(`Objective complete: ${objective.title}.`, "#75f6d0");
    campaign.objectiveIndex += 1;
    if (!campaignCivilizationEncountersEnabled && campaign.objectiveIndex >= objectives.length - 1 && !campaign.portalRevealed) {
      campaign.portalRevealed = true;
      addEvent("A stable inward trajectory has been calculated.", "#75f6d0");
    }
    objective = objectives[campaign.objectiveIndex];
  }

  if (!objective) {
    completeCampaignLevel();
    return;
  }

  campaignChapterEl.textContent = `Sector ${currentCampaignSectorIndex + 1} · ${activeCampaignSector().name}`;
  campaignObjectiveTitleEl.textContent = objective.title;
  campaignObjectiveTextEl.textContent = `${objective.text()} · ${campaignChallengeText()}`;
}

function campaignChallengeText() {
  const flow = campaign.navigationSurges > 0 ? "FLOW ✓" : "FLOW 0/1";
  const rival = campaign.rivalsDefeated > 0 ? "RIVAL ✓" : "RIVAL 0/1";
  const feast = player.mass >= campaign.sectorEntryMass * 1.5 ? "FEAST ✓" : "FEAST 0/1";
  return `MASTERY: ${flow} · ${rival} · ${feast}`;
}

function campaignMedalResult() {
  const completed = Number(campaign.navigationSurges > 0)
    + Number(campaign.rivalsDefeated > 0)
    + Number(player.mass >= campaign.sectorEntryMass * 1.5);
  if (completed >= 3) return { name: "Gold", rank: 3, color: "#ffcf5a" };
  if (completed >= 2) return { name: "Silver", rank: 2, color: "#d7e1ee" };
  return { name: "Bronze", rank: 1, color: "#d28a5d" };
}

function completeCampaignLevel() {
  if (campaign.completed) return;
  campaign.completed = true;
  campaign.completionTime = raceTime;
  const sector = activeCampaignSector();
  const hasNextSector = currentCampaignSectorIndex < campaignSectorDefinitions.length - 1;
  const medal = campaignMedalResult();
  const adaptation = awardCampaignRouteAdaptation();
  const save = {
    version: 4,
    furthestSector: currentCampaignSectorIndex,
    lastMass: player.mass,
    campaignComplete: !hasNextSector,
    medals: { [currentCampaignSectorIndex]: medal.rank },
    checkpoint: hasNextSector ? {
      sectorIndex: currentCampaignSectorIndex + 1,
      mass: player.mass,
      adaptations: { ...campaignAdaptations },
    } : null,
  };
  try {
    const previous = JSON.parse(localStorage.getItem(campaignSaveKey) || "null");
    save.furthestSector = Math.max(previous?.furthestSector || 0, currentCampaignSectorIndex);
    save.campaignComplete = Boolean(previous?.campaignComplete) || !hasNextSector;
    save.medals = {
      ...(previous?.medals || {}),
      [currentCampaignSectorIndex]: Math.max(previous?.medals?.[currentCampaignSectorIndex] || 0, medal.rank),
    };
    if (hasNextSector && finiteNumber(previous?.checkpoint?.sectorIndex, -1) > currentCampaignSectorIndex + 1) {
      save.checkpoint = previous.checkpoint;
    }
    localStorage.setItem(campaignSaveKey, JSON.stringify(save));
  } catch (_error) {
    // Campaign completion still succeeds when storage is unavailable.
  }
  campaignCarryMass = hasNextSector ? player.mass : null;
  campaignContinuePending = hasNextSector;
  campaignFinaleComplete = !hasNextSector;
  campaignObjectiveEl.hidden = true;
  overlayKicker.textContent = hasNextSector
    ? `${medal.name} mastery · ${formatTime(raceTime)} · ${adaptation.label} ${adaptation.level}`
    : `Campaign complete · ${medal.name} mastery · Final mass ${Math.floor(player.mass)}`;
  overlayTitle.textContent = hasNextSector ? `${sector.name} cleared` : "You became the Galactic Heart";
  const gainedMass = Math.max(0, player.mass - campaign.sectorEntryMass);
  overlaySubtitle.textContent = [
    `${medal.name} mastery · +${Math.floor(gainedMass)} mass · ${campaign.rivalsDefeated} rival${campaign.rivalsDefeated === 1 ? "" : "s"} defeated.`,
    `${campaign.navigationSurges} Flow surge${campaign.navigationSurges === 1 ? "" : "s"} · reached ${Math.floor(player.mass / Math.max(1, campaign.sectorEntryMass) * 100)}% of entry mass.`,
    `${adaptation.label} ${adaptation.level} acquired — ${adaptation.description}.`,
  ].join("\n");
  startButton.textContent = hasNextSector ? "Continue Inward" : "Return to Galaxy Map";
  endState = `${sector.name} cleared`;
  running = false;
  paused = false;
  overlay.hidden = false;
  playStartSound();
  addEvent(`${medal.name} sector mastery awarded.`, medal.color);
}

function drawAmbientGalaxies(cam) {
  if (!ambientGalaxyLayers.length) return;

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (const layer of ambientGalaxyLayers) {
    const offsetX = -((((cam.x * layer.parallax) % layer.size) + layer.size) % layer.size);
    const offsetY = -((((cam.y * layer.parallax) % layer.size) + layer.size) % layer.size);
    ctx.globalAlpha = layer.alpha;
    for (let x = offsetX - layer.size; x < width + layer.size; x += layer.size) {
      for (let y = offsetY - layer.size; y < height + layer.size; y += layer.size) {
        ctx.drawImage(layer.tile, x, y, layer.size, layer.size);
      }
    }
  }
  ctx.restore();
}

function drawAmbientStarfield(cam) {
  if (!ambientStarLayers.length) return;

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (const layer of ambientStarLayers) {
    const offsetX = -((((cam.x * layer.parallax) % layer.size) + layer.size) % layer.size);
    const offsetY = -((((cam.y * layer.parallax) % layer.size) + layer.size) % layer.size);
    ctx.globalAlpha = layer.alpha;
    for (let x = offsetX - layer.size; x < width + layer.size; x += layer.size) {
      for (let y = offsetY - layer.size; y < height + layer.size; y += layer.size) {
        ctx.drawImage(layer.tile, x, y, layer.size, layer.size);
      }
    }
  }
  ctx.restore();
}

function starLensingFor(screenX, screenY, star, cam) {
  let best = null;
  const holes = [player, ...rivals];
  for (const hole of holes) {
    if (!hole || !Number.isFinite(hole.x) || !Number.isFinite(hole.y)) continue;
    const holeScreen = worldToScreen(hole, cam);
    const holeRadius = Math.max(5, finiteNumber(hole.radius, 8) * cam.zoom);
    const lensRange = clamp(holeRadius * 7.5 + 140, 150, 760);
    const dx = holeScreen.x - screenX;
    const dy = holeScreen.y - screenY;
    const dist = Math.max(1, Math.hypot(dx, dy));
    if (dist > lensRange) continue;

    const falloff = 1 - dist / lensRange;
    const strength = falloff * falloff * clamp(holeRadius / 42, 0.35, 2.2);
    if (!best || strength > best.strength) {
      best = { dx, dy, dist, strength, holeRadius };
    }
  }

  if (!best || best.strength < 0.035) return null;

  const angleToHole = Math.atan2(best.dy, best.dx);
  const spinWarp = Math.sin(performance.now() * 0.003 + star.phase) * 0.22 * best.strength;
  return {
    angle: angleToHole + spinWarp,
    length: clamp(star.size * (3.2 + best.strength * 18), 2.5, 34),
    width: clamp(star.size * (0.85 + best.strength * 1.15), 0.6, 4.8),
    alphaBoost: clamp(best.strength * 0.38, 0, 0.42),
    strength: best.strength,
  };
}

function buildRandomMap() {
  finalTarget = makeFinalTarget();
  const spawnMultiplier = 4;

  spawnTypes.forEach((type) => {
    const count = Math.ceil(type.count * spawnMultiplier);
    for (let i = 0; i < count; i += 1) {
      entities.push(makeEntity(type));
    }
  });

  const localAssetChoices = [
    { kind: "dust" },
    { kind: "dust" },
    { kind: "debris" },
    { kind: "debris" },
    { kind: "comet" },
    { kind: "satellite" },
    { kind: "alienSatellite" },
    { kind: "asteroid" },
    { kind: "asteroid" },
    { kind: "moon" },
    { kind: "moon", visualFamily: "crystal" },
    { kind: "moon", visualFamily: "hiveMoon" },
    { kind: "planet" },
    { kind: "planet", visualFamily: "crystal" },
    { kind: "planet", visualFamily: "living" },
    { kind: "planet", visualFamily: "city" },
    { kind: "planet", visualFamily: "ocean" },
    { kind: "planet", visualFamily: "lava" },
    { kind: "spaceStation" },
  ];
  for (let i = 0; i < 160; i += 1) {
    const choice = localAssetChoices[Math.floor(Math.random() * localAssetChoices.length)];
    const type =
      spawnTypes.find((entry) => entry.kind === choice.kind && (!choice.visualFamily || entry.visualFamily === choice.visualFamily)) ||
      spawnTypes.find((entry) => entry.kind === choice.kind) ||
      spawnTypes[0];
    entities.push(makeEntity(type, true));
  }

  for (let i = 0; i < randomMapRivalCount; i += 1) {
    rivals.push(makeRival(i));
  }

  for (let i = 0; i < 4; i += 1) {
    whiteHoles.push(makeWhiteHole(i));
  }

  for (let i = 0; i < 2; i += 1) {
    wormholes.push(...makeWormholePair(i));
    darkMatterCurrents.push(makeDarkMatterCurrent(i));
    accretionDisks.push(makeAccretionDisk(i));
    quasars.push(makeQuasar(i));
    magnetars.push(makeMagnetar(i));
  }

  vacuumBubbles.push(makeVacuumBubble());
  addEvent("Survival started: grow until something finally stops you.", "#75f6d0");
}

function makeCombatTestParticle(x, y, effect, index) {
  return {
    x,
    y,
    vx: Math.cos(index * 1.7) * 8,
    vy: Math.sin(index * 1.7) * 8,
    mass: 2,
    radius: 4,
    kind: "massFragment",
    color: fragmentSpinMassColor(effect),
    spinMassEffect: effect,
    spin: (index % 2 === 0 ? 1 : -1) * 0.7,
    phase: index * 0.43,
    fragment: true,
  };
}

function buildCombatTestMap() {
  player.x = 760;
  player.y = world.height / 2;
  player.mass = 72;
  player.radius = radiusFromMass(player.mass);
  player.spin = 0.9;
  player.visualSpinSign = 1;

  const rival = makeRival(0, false);
  Object.assign(rival, {
    x: 1740,
    y: world.height / 2,
    vx: 0,
    vy: 0,
    mass: 80,
    radius: radiusFromMass(80),
    name: "Sparring Rival",
    color: "#ff7a70",
    spin: 0.82,
    visualSpinSign: 1,
    target: player,
    targetTimer: 99,
    campaignPredatory: true,
    campaignAggressive: true,
    campaignBlackHoleTarget: player,
    combatDecisionCooldown: 0.65,
    dashCooldown: 1.4,
    repulsionCooldown: 2.2,
    pulseCooldown: 3.2,
    absorptionBuffer: [],
  });
  rivals.push(rival);

  const effects = ["increase", "decrease", "neutral"];
  for (let index = 0; index < 30; index += 1) {
    const lane = index % 3;
    const column = Math.floor(index / 3);
    const x = 260 + column * 230 + lane * 26;
    const y = column % 2 === 0 ? 210 + lane * 38 : world.height - 210 - lane * 38;
    entities.push(makeCombatTestParticle(x, y, effects[index % effects.length], index));
  }

  const asteroidType = spawnTypes.find((type) => type.kind === "asteroid");
  const cometType = spawnTypes.find((type) => type.kind === "comet");
  for (let index = 0; index < 8; index += 1) {
    const column = index % 4;
    const upperLane = index < 4;
    const entity = makeFixedEntity({
      label: `Arena Asteroid ${index + 1}`,
      kind: "asteroid",
      x: 350 + column * 630,
      y: upperLane ? 330 : world.height - 330,
      mass: randomBetween(asteroidType.mass[0], asteroidType.mass[1]),
      radius: randomBetween(asteroidType.radius[0], asteroidType.radius[1]),
      color: asteroidType.color,
    });
    entity.spinMassEffect = effects[index % effects.length];
    entities.push(entity);
  }
  for (let index = 0; index < 4; index += 1) {
    const angle = (index / 4) * Math.PI * 2 + Math.PI / 4;
    const comet = makeFixedEntity({
      label: `Arena Comet ${index + 1}`,
      kind: "comet",
      x: world.width / 2 + Math.cos(angle) * 900,
      y: world.height / 2 + Math.sin(angle) * 650,
      vx: -Math.sin(angle) * 52,
      vy: Math.cos(angle) * 52,
      mass: randomBetween(cometType.mass[0], cometType.mass[1]),
      radius: randomBetween(cometType.radius[0], cometType.radius[1]),
      color: cometType.color,
    });
    comet.spinMassEffect = effects[index % effects.length];
    entities.push(comet);
  }

  addEvent("Combat Test: one slightly larger rival, full campaign combat rules.", "#ffcf5a");
  addEvent("Use Dash, Repulsion, Pulse, and crafted projectiles without traveling across a full level.", "#75f6d0");
}

function buildTutorialMap() {
  player.x = 260;
  player.y = world.height / 2;
  tutorialStartX = player.x;
  raceTime = 0;

  entities.push(
    makeFixedEntity({
      label: "Starter Asteroid",
      kind: "asteroid",
      x: 610,
      y: player.y,
      vx: 0,
      vy: 0,
      mass: 9,
      radius: 13,
      color: "#b8a99b",
    }),
    makeFixedEntity({
      label: "Practice Comet",
      kind: "comet",
      x: 920,
      y: player.y - 180,
      vx: 16,
      vy: 4,
      mass: 14,
      radius: 12,
      color: "#84d7ff",
    }),
    makeFixedEntity({
      label: "Practice Planet",
      kind: "planet",
      x: 1120,
      y: player.y + 150,
      vx: 0,
      vy: 0,
      mass: 42,
      radius: 18,
      color: "#4ea7ff",
    }),
  );

  const openingAsteroids = [
    { angle: -0.65, orbit: 150 },
    { angle: -0.28, orbit: 215 },
    { angle: 0.22, orbit: 180 },
    { angle: 0.58, orbit: 245 },
    { angle: 0.95, orbit: 170 },
    { angle: 1.34, orbit: 235 },
    { angle: -1.15, orbit: 205 },
    { angle: -1.48, orbit: 265 },
  ];
  openingAsteroids.forEach((config, index) => {
    entities.push(makeFixedEntity({
      label: index === 0 ? "Nearby Asteroids" : undefined,
      kind: "asteroid",
      x: clamp(player.x + Math.cos(config.angle) * config.orbit, 70, world.width - 70),
      y: clamp(player.y + Math.sin(config.angle) * config.orbit, 70, world.height - 70),
      vx: 0,
      vy: 0,
      mass: randomBetween(5, 8),
      radius: randomBetween(7, 10),
      color: "#b8a99b",
    }));
  });

  for (let row = 0; row < 5; row += 1) {
    for (let col = 0; col < 7; col += 1) {
      const x = 210 + col * 230 + randomBetween(-42, 42);
      const y = 165 + row * 230 + randomBetween(-38, 38);
      if (distance({ x, y }, player) < 210) continue;

      entities.push(makeFixedEntity({
        label: row === 0 && col === 0 ? "Tutorial Asteroid Field" : undefined,
        kind: "asteroid",
        x: clamp(x, 70, world.width - 70),
        y: clamp(y, 70, world.height - 70),
        vx: randomBetween(-8, 8),
        vy: randomBetween(-8, 8),
        mass: randomBetween(5, 11),
        radius: randomBetween(7, 13),
        color: "#b8a99b",
      }));
    }
  }

  whiteHoles.push({
    x: 1450,
    y: player.y - 220,
    vx: 0,
    vy: 0,
    mass: 120,
    radius: 36,
    color: "#a6d8ff",
    phase: 0,
    ejectTimer: 99,
    life: Infinity,
    storm: false,
  });

  addEvent("Tutorial arena loaded.", "#75f6d0");
}

function spawnTutorialPulseAsteroids() {
  if (tutorialPulseAsteroidsSpawned) return;

  tutorialPulseAsteroidsSpawned = true;
  const count = 12;
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2 + randomBetween(-0.12, 0.12);
    const orbit = randomBetween(player.radius + 92, player.radius + 190);
    const asteroid = makeFixedEntity({
      label: i === 0 ? "Pulse Asteroids" : undefined,
      kind: "asteroid",
      x: clamp(player.x + Math.cos(angle) * orbit, 70, world.width - 70),
      y: clamp(player.y + Math.sin(angle) * orbit, 70, world.height - 70),
      vx: Math.cos(angle + Math.PI / 2) * randomBetween(6, 16),
      vy: Math.sin(angle + Math.PI / 2) * randomBetween(6, 16),
      mass: randomBetween(5, 8),
      radius: randomBetween(7, 10),
      color: "#b8a99b",
    });
    asteroid.tutorialPulseAsteroid = true;
    entities.push(asteroid);
  }

  addEvent("Pulse practice: pull the surrounding asteroids into your horizon.", "#ffcf5a");
}

function spawnTutorialSwallowAsteroid() {
  if (tutorialSwallowAsteroidSpawned) return;

  tutorialSwallowAsteroidSpawned = true;
  const asteroid = makeFixedEntity({
    label: "Swallow Practice",
    kind: "asteroid",
    x: clamp(player.x + 170, 70, world.width - 70),
    y: clamp(player.y + 12, 70, world.height - 70),
    vx: 0,
    vy: 0,
    mass: 6,
    radius: 9,
    color: "#b8a99b",
  });
  asteroid.tutorialSwallowAsteroid = true;
  entities.push(asteroid);
  addEvent("Swallow practice: move into the marked asteroid.", "#ffcf5a");
}

function setupTutorialSizeRuleBody() {
  if (entities.some((entity) => entity.tutorialSizeRuleBody)) return;

  const planet = makeFixedEntity({
    label: "Too Large",
    kind: "planet",
    x: clamp(player.x + 430, 80, world.width - 80),
    y: clamp(player.y + 210, 80, world.height - 80),
    vx: 0,
    vy: 0,
    mass: 180,
    radius: Math.max(player.radius + 26, 54),
    color: "#d86f4f",
  });
  planet.tutorialSizeRuleBody = true;
  entities.push(planet);
  addEvent("Red boundary: too large to consume yet.", "#ff7a70");
}

function setupTutorialClashRival() {
  rivals = rivals.filter((entry) => entry.tutorialClashDemo);
  let rival = rivals.find((entry) => entry.tutorialClashDemo);
  if (!rival) {
    rival = {
      score: 0,
      lastMilestone: "Dust",
      biteCooldown: 0,
      whiteHoleCooldown: 0,
      tideCooldown: 0,
      tutorialPractice: true,
    };
    rivals.push(rival);
  }

  rival.x = clamp(player.x + 520, 90, world.width - 90);
  rival.y = clamp(player.y + 18, 90, world.height - 90);
  rival.vx = -80;
  rival.vy = 0;
  rival.mass = Math.max(10, Math.min(player.mass * 0.72, 24));
  rival.radius = radiusFromMass(rival.mass);
  rival.color = "#ff7a70";
  rival.name = "PracticeSpin_bot";
  rival.spin = clamp(finiteNumber(player.spin, 0.42) * 0.96, -maximumBlackHoleSpin, maximumBlackHoleSpin);
  rival.visualSpinSign = Math.sign(rival.spin) || 1;
  rival.phase = Math.random() * Math.PI * 2;
  rival.target = { x: rival.x, y: rival.y, waypoint: true };
  rival.targetTimer = 99;
  rival.tutorialClashDemo = true;
  rival.tutorialChargePlayer = false;
  tutorialClashRivalLaunched = false;
}

function launchTutorialClashRival() {
  setupTutorialClashRival();
  const rival = rivals.find((entry) => entry.tutorialClashDemo);
  if (!rival) return;

  rival.tutorialChargePlayer = true;
  rival.targetTimer = 99;
  tutorialClashRivalLaunched = true;
  addEvent("Practice rival incoming: match spin absorbs automatically.", "#ff7a70");
}

function spawnTutorialSatellites() {
  if (tutorialSatellitesSpawned) return;

  tutorialSatellitesSpawned = true;
  const satelliteCluster = [
    { x: 1220, y: player.y - 170, kind: "satellite", mass: 8, radius: 7, color: "#d7e1ee" },
    { x: 1270, y: player.y - 125, kind: "alienSatellite", mass: 9, radius: 8, color: "#c792ff" },
    { x: 1325, y: player.y - 178, kind: "satellite", mass: 8, radius: 7, color: "#d7e1ee" },
    { x: 1375, y: player.y - 132, kind: "alienSatellite", mass: 9, radius: 8, color: "#c792ff" },
    { x: 1435, y: player.y - 172, kind: "satellite", mass: 8, radius: 7, color: "#d7e1ee" },
    { x: 1495, y: player.y - 126, kind: "satellite", mass: 8, radius: 7, color: "#d7e1ee" },
    { x: 1548, y: player.y - 166, kind: "alienSatellite", mass: 9, radius: 8, color: "#c792ff" },
    { x: 1605, y: player.y - 118, kind: "satellite", mass: 8, radius: 7, color: "#d7e1ee" },
    { x: 1660, y: player.y - 170, kind: "satellite", mass: 8, radius: 7, color: "#d7e1ee" },
    { x: 1705, y: player.y - 122, kind: "alienSatellite", mass: 9, radius: 8, color: "#c792ff" },
    { x: 1238, y: player.y - 235, kind: "satellite", mass: 8, radius: 7, color: "#d7e1ee" },
    { x: 1305, y: player.y - 248, kind: "satellite", mass: 8, radius: 7, color: "#d7e1ee" },
    { x: 1382, y: player.y - 238, kind: "alienSatellite", mass: 9, radius: 8, color: "#c792ff" },
    { x: 1465, y: player.y - 250, kind: "satellite", mass: 8, radius: 7, color: "#d7e1ee" },
  ];

  satelliteCluster.forEach((satellite, index) => {
    const entity = makeFixedEntity({
      label: index === 0 ? "Practice Satellites" : undefined,
      vx: 0,
      vy: 0,
      ...satellite,
    });
    entity.tutorialSatellite = true;
    entities.push(entity);
  });
  addEvent("Practice satellites deployed: consume them to fill Civilization Alert.", "#ffcf5a");
}

function tutorialHunterScreenPosition() {
  const cam = camera();
  const fallbackWidth = width || 1280;
  const fallbackHeight = height || 720;
  return {
    x: clamp(cam.x + fallbackWidth * 0.84, 120, world.width - 120),
    y: clamp(cam.y + fallbackHeight * 0.24, 120, world.height - 120),
  };
}

function setupTutorialHunterShip() {
  const position = tutorialHunterScreenPosition();

  hunterCraft = {
    x: position.x,
    y: position.y,
    vx: 0,
    vy: 0,
    radius: 28,
    mass: 38,
    kind: "starship",
    name: "Tutorial starship",
    color: "#edf4ff",
    accent: "#ff4452",
    charge: 0,
    cooldown: 1.35,
    missileCooldown: 0.35,
    missileMagazineMax: 1,
    missileMagazine: 1,
    missileReloadTimer: 0,
    phase: 0,
    health: 100,
    maxHealth: 100,
    collisionCooldown: 0,
    burnLevel: 0,
    damageFlash: 0,
    tutorialHunter: true,
  };
  tutorialHunterObserved = true;
  alertMode = "threat";
  threatStars = Math.max(threatStars, 1);
  addEvent("Hunter ship sighted: it will fire destabilizer missiles.", "#ff4452");
}

function setupTutorialMissiles() {
  if (tutorialMissilesSpawned) return;

  tutorialMissilesSpawned = true;
  tutorialMissilesShattered = 0;
  abilities.repulsion.cooldown = 0;

  if (hunterMissiles.length > 0) {
    addEvent("Destabilizer missiles incoming: repulsion can shatter or redirect them.", "#ff4452");
    return;
  }

  const missileConfigs = [
    { angle: -0.25, distance: 128 },
    { angle: 0.12, distance: 330 },
    { angle: 0.48, distance: 390 },
  ];
  for (const config of missileConfigs) {
    const x = clamp(player.x + Math.cos(config.angle) * config.distance, 80, world.width - 80);
    const y = clamp(player.y + Math.sin(config.angle) * config.distance, 80, world.height - 80);
    const angleToPlayer = Math.atan2(player.y - y, player.x - x);
    hunterMissiles.push({
      x,
      y,
      vx: Math.cos(angleToPlayer) * 90,
      vy: Math.sin(angleToPlayer) * 90,
      radius: 10,
      turn: 0,
      speed: 150,
      life: 8,
      age: 0,
      closestDist: Infinity,
      missed: false,
      color: "#ff4452",
      alien: false,
      tutorialMissile: true,
    });
  }
  addEvent("Destabilizer missiles incoming: repulsion can shatter or redirect them.", "#ff4452");
}

function solarOrbitPoint(centerX, centerY, orbitRadius, angle, yScale = 0.42) {
  return {
    x: centerX + Math.cos(angle) * orbitRadius,
    y: centerY + Math.sin(angle) * orbitRadius * yScale,
  };
}

function solarOrbitRadius(au) {
  return 900 + (Math.log1p(au) / Math.log1p(30.05)) * 7800;
}

function addSolarDebrisRing({ label, count, innerAu, outerAu, kind, mass, radius, color }) {
  const centerX = world.width / 2;
  const centerY = world.height / 2;
  for (let i = 0; i < count; i += 1) {
    const au = randomBetween(innerAu, outerAu);
    const orbitRadius = solarOrbitRadius(au) + randomBetween(-130, 130);
    const angle = Math.random() * Math.PI * 2;
    const position = solarOrbitPoint(centerX, centerY, orbitRadius, angle + randomBetween(-0.05, 0.05), randomBetween(0.38, 0.48));
    const bodyRadius = randomBetween(radius[0], radius[1]);
    if (!isOpenSpace(position.x, position.y, bodyRadius, 10)) continue;

    entities.push(makeFixedEntity({
      label: Math.random() < 0.045 ? label : undefined,
      kind,
      x: position.x,
      y: position.y,
      vx: Math.sin(angle) * randomBetween(-14, 14),
      vy: Math.cos(angle) * randomBetween(-10, 10),
      mass: randomBetween(mass[0], mass[1]),
      radius: bodyRadius,
      color: Array.isArray(color) ? color[Math.floor(Math.random() * color.length)] : color,
    }));
  }
}

function buildSolarSystemMap() {
  const centerX = world.width / 2;
  const centerY = world.height / 2;
  player.x = 640;
  player.y = centerY + 1200;

  finalTarget = makeFixedEntity({
    label: "Sun",
    kind: "star",
    x: centerX,
    y: centerY,
    mass: 1800,
    radius: 760,
    color: "#fff1a3",
    spin: 0.28,
  });
  finalTarget.finalTarget = true;

  const earthRadius = 20;
  const planets = [
    { label: "Mercury", au: 0.39, angle: 3.42, kind: "moon", mass: 70, radius: earthRadius * 0.38, color: "#b8aa98" },
    { label: "Venus", au: 0.72, angle: 2.65, kind: "planet", mass: 145, radius: earthRadius * 0.95, color: "#d9a95f" },
    { label: "Earth", au: 1, angle: 3.03, kind: "planet", mass: 165, radius: earthRadius, color: "#4ea7ff" },
    { label: "Mars", au: 1.52, angle: 2.08, kind: "planet", mass: 105, radius: earthRadius * 0.53, color: "#d86f4f" },
    { label: "Jupiter", au: 5.2, angle: 0.26, kind: "gasGiant", mass: 760, radius: earthRadius * 11.2, color: "#e6a15f" },
    { label: "Saturn", au: 9.58, angle: 5.62, kind: "ringedPlanet", mass: 670, radius: earthRadius * 9.45, color: "#d9b26f" },
    { label: "Uranus", au: 19.2, angle: 1.12, kind: "gasGiant", mass: 470, radius: earthRadius * 4.0, color: "#75d6d4" },
    { label: "Neptune", au: 30.05, angle: 4.06, kind: "gasGiant", mass: 485, radius: earthRadius * 3.88, color: "#4f78ff" },
  ];

  const planetBodies = planets.map((planet) => {
    const position = solarOrbitPoint(centerX, centerY, solarOrbitRadius(planet.au), planet.angle);
    return makeFixedEntity({ ...planet, x: position.x, y: position.y });
  });
  entities.push(...planetBodies);

  const planetByLabel = Object.fromEntries(planetBodies.map((planet) => [planet.solarLabel, planet]));
  const moonConfigs = [
    { label: "Moon", parent: "Earth", angle: 1.4, distance: 70, mass: 42, radius: 5.5, color: "#d9d7c9" },
    { label: "Phobos", parent: "Mars", angle: 5.2, distance: 44, mass: 18, radius: 3.2, color: "#b8a99b" },
    { label: "Europa", parent: "Jupiter", angle: 2.8, distance: 286, mass: 48, radius: 6.2, color: "#d7d0bb" },
    { label: "Ganymede", parent: "Jupiter", angle: 0.8, distance: 330, mass: 62, radius: 8.2, color: "#c6b7a4" },
    { label: "Titan", parent: "Saturn", angle: 4.6, distance: 256, mass: 58, radius: 8, color: "#d9a95f" },
    { label: "Triton", parent: "Neptune", angle: 0.2, distance: 120, mass: 46, radius: 6.7, color: "#b7d9ff" },
  ];
  for (const moon of moonConfigs) {
    const parent = planetByLabel[moon.parent];
    if (!parent) continue;
    entities.push(makeFixedEntity({
      label: moon.label,
      kind: "moon",
      x: parent.x + Math.cos(moon.angle) * moon.distance,
      y: parent.y + Math.sin(moon.angle) * moon.distance * 0.72,
      mass: moon.mass,
      radius: moon.radius,
      color: moon.color,
    }));
  }

  const satelliteHosts = [
    { parent: "Earth", count: 12, distance: 42 },
    { parent: "Mars", count: 4, distance: 30 },
  ];
  for (const host of satelliteHosts) {
    const parent = planetByLabel[host.parent];
    if (!parent) continue;
    for (let i = 0; i < host.count; i += 1) {
      const angle = (i / host.count) * Math.PI * 2 + randomBetween(-0.14, 0.14);
      entities.push(makeFixedEntity({
        label: i === 0 ? `${host.parent} Satellites` : undefined,
        kind: "satellite",
        x: parent.x + Math.cos(angle) * host.distance,
        y: parent.y + Math.sin(angle) * host.distance * 0.72,
        vx: randomBetween(-10, 10),
        vy: randomBetween(-10, 10),
        mass: randomBetween(8, 18),
        radius: randomBetween(5, 9),
        color: "#d7e1ee",
      }));
    }
  }

  const dwarfPlanets = [
    { label: "Ceres", au: 2.77, angle: 5.1, mass: 68, radius: 13, color: "#b8a99b" },
    { label: "Pluto", au: 39.5, angle: 5.75, mass: 92, radius: 18, color: "#d4c0a8" },
    { label: "Eris", au: 67.7, angle: 0.72, mass: 110, radius: 20, color: "#d7e1ee" },
  ];
  for (const body of dwarfPlanets) {
    const orbit = Math.min(solarOrbitRadius(body.au), 9300);
    const position = solarOrbitPoint(centerX, centerY, orbit, body.angle, 0.42);
    entities.push(makeFixedEntity({ ...body, kind: "moon", x: position.x, y: position.y }));
  }

  addSolarDebrisRing({ label: "Zodiacal Dust", count: 70, innerAu: 0.45, outerAu: 1.35, kind: "dust", mass: [2, 7], radius: [3, 7], color: ["#9fffe6", "#d7e1ee"] });
  addSolarDebrisRing({ label: "Near-Earth Asteroid", count: 42, innerAu: 0.9, outerAu: 1.45, kind: "asteroid", mass: [9, 28], radius: [8, 18], color: "#b8a99b" });
  addSolarDebrisRing({ label: "Asteroid Belt", count: 120, innerAu: 2.15, outerAu: 3.35, kind: "asteroid", mass: [12, 52], radius: [10, 30], color: "#b8a99b" });
  addSolarDebrisRing({ label: "Jupiter Trojan", count: 46, innerAu: 4.9, outerAu: 5.45, kind: "trojanAsteroid", mass: [18, 62], radius: [12, 34], color: "#c0a895" });
  addSolarDebrisRing({ label: "Centaur", count: 48, innerAu: 9.8, outerAu: 19.4, kind: "centaur", mass: [22, 70], radius: [14, 38], color: "#aab7c5" });
  addSolarDebrisRing({ label: "Kuiper Belt", count: 95, innerAu: 30, outerAu: 48, kind: "iceBody", mass: [18, 76], radius: [12, 40], color: ["#a6d8ff", "#d7e1ee"] });
  addSolarDebrisRing({ label: "Long-Period Comet", count: 38, innerAu: 8, outerAu: 55, kind: "comet", mass: [12, 34], radius: [10, 18], color: "#84d7ff" });

  for (let i = 0; i < 12; i += 1) {
    const au = randomBetween(0.8, 38);
    const orbitRadius = solarOrbitRadius(au) + randomBetween(-220, 220);
    const angle = (i / 12) * Math.PI * 2 + randomBetween(-0.35, 0.35);
    const position = solarOrbitPoint(centerX, centerY, orbitRadius, angle, randomBetween(0.38, 0.48));
    if (distance(position, player) < 1650) continue;
    defenseBeams.push(makeDefenseBeamNode(position.x, position.y));
  }

  for (let i = 0; i < 45; i += 1) {
    const type = i % 3 === 0 ? spawnTypes.find((entry) => entry.kind === "comet") : spawnTypes.find((entry) => entry.kind === "debris");
    entities.push(makeEntity(type, i < 18));
  }

  for (let i = 0; i < 4; i += 1) {
    rivals.push(makeRival(i, i > 1));
  }

  for (let i = 0; i < 3; i += 1) {
    whiteHoles.push(makeWhiteHole(i));
  }

  for (let i = 0; i < 2; i += 1) {
    wormholes.push(...makeWormholePair(i));
    darkMatterCurrents.push(makeDarkMatterCurrent(i));
    magnetars.push(makeMagnetar(i));
  }

  quasars.push(makeQuasar(0));
  vacuumBubbles.push(makeVacuumBubble());
  addEvent("Solar System map: compressed orbital scale with realistic belts.", "#ffcf5a");
}

function buildCampaignHomeSystem() {
  const centerX = campaignSystemCenter.x;
  const centerY = campaignSystemCenter.y;
  const polar = (radius, angle) => ({
    x: centerX + Math.cos(angle) * radius,
    y: centerY + Math.sin(angle) * radius,
  });
  const playerStart = polar(2700, Math.PI);
  player.x = playerStart.x;
  player.y = playerStart.y;
  player.mass = 28;
  player.radius = playerRadiusFromMass(player.mass);
  player.spin = 0.72;
  player.visualSpinSign = 1;

  const addCluster = (x, y, count, kind = "asteroid", mass = [8, 20], radius = [7, 15], color = "#b8a99b") => {
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 + randomBetween(-0.24, 0.24);
      const spread = randomBetween(55, 220);
      entities.push(makeFixedEntity({
        kind,
        x: x + Math.cos(angle) * spread,
        y: y + Math.sin(angle) * spread * 0.72,
        vx: randomBetween(-5, 5),
        vy: randomBetween(-5, 5),
        mass: randomBetween(mass[0], mass[1]),
        radius: randomBetween(radius[0], radius[1]),
        color,
      }));
    }
  };

  const addRadialMatterBand = ({ innerRadius, outerRadius, particles: particleCount, comets: cometCount }) => {
    const addMatter = (kind, index, count) => {
      const angle = (index / Math.max(1, count)) * Math.PI * 2 + randomBetween(-0.18, 0.18);
      const radius = randomBetween(innerRadius, outerRadius);
      const tangentX = -Math.sin(angle);
      const tangentY = Math.cos(angle);
      const comet = kind === "comet";
      const orbitSpeed = comet ? randomBetween(18, 42) : randomBetween(3, 12);
      const spinMassEffect = ["increase", "decrease", "neutral"][index % 3];
      entities.push(makeFixedEntity({
        kind,
        x: centerX + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
        vx: tangentX * orbitSpeed,
        vy: tangentY * orbitSpeed,
        mass: comet ? randomBetween(8, 18) : randomBetween(1.5, 5),
        radius: comet ? randomBetween(8, 14) : randomBetween(3, 6),
        color: comet ? "#84d7ff" : fragmentSpinMassColor(spinMassEffect),
        spinMassEffect,
        campaignAmbientMatter: true,
      }));
    };
    for (let i = 0; i < particleCount; i += 1) addMatter(i % 2 === 0 ? "dust" : "debris", i, particleCount);
    for (let i = 0; i < cometCount; i += 1) addMatter("comet", i, cometCount);
  };

  const addAsteroidBelt = (spec, beltIndex) => {
    const asteroidRadius = radiusFromMass(spec.requiredMass);
    for (let i = 0; i < spec.asteroidCount; i += 1) {
      const angle = (i / spec.asteroidCount) * Math.PI * 2;
      const spinMassEffect = ["increase", "decrease", "neutral"][i % 3];
      const asteroid = makeFixedEntity({
        kind: "asteroid",
        x: centerX + Math.cos(angle) * spec.radius,
        y: centerY + Math.sin(angle) * spec.radius,
        vx: 0,
        vy: 0,
        mass: spec.requiredMass * 0.5,
        radius: asteroidRadius,
        color: "#766f68",
        spinMassEffect,
      });
      asteroid.campaignBeltAsteroid = true;
      asteroid.campaignBeltIndex = beltIndex;
      entities.push(asteroid);
    }
  };

  [
    { innerRadius: 1750, outerRadius: 3300, particles: 760, comets: 28 },
    { innerRadius: 850, outerRadius: 1750, particles: 520, comets: 34 },
    { innerRadius: 180, outerRadius: 850, particles: 480, comets: 42 },
  ].forEach(addRadialMatterBand);
  campaignBeltSpecs.forEach(addAsteroidBelt);

  const outerA = polar(2460, 2.8);
  const outerB = polar(2240, -2.45);
  const outerC = polar(1900, 2.1);
  const middleA = polar(1320, -2.05);
  const middleB = polar(1080, 2.55);
  addCluster(outerA.x, outerA.y, 12, "iceBody", [7, 17], [7, 14], "#a6d8ff");
  addCluster(outerB.x, outerB.y, 13, "asteroid", [9, 21], [8, 16], "#b8a99b");
  addCluster(outerC.x, outerC.y, 12, "comet", [10, 22], [9, 16], "#84d7ff");
  addCluster(middleA.x, middleA.y, 14, "asteroid", [12, 28], [10, 19], "#b8a99b");
  addCluster(middleB.x, middleB.y, 10, "iceBody", [14, 32], [11, 21], "#a6d8ff");

  const outerPlanets = [
    { label: "Asterion", kind: "ringedPlanet", ...polar(1760, 0.25), mass: 220, radius: 70, color: "#d9b26f" },
    { label: "Pelagos", kind: "gasGiant", ...polar(1280, -0.65), mass: 310, radius: 88, color: "#4f78ff" },
    { label: "Nix", kind: "moon", ...polar(980, 1.4), mass: 82, radius: 26, color: "#d7e1ee" },
  ];
  entities.push(...outerPlanets.map((planet) => makeFixedEntity(planet)));

  const relayCenter = polar(1180, Math.PI);
  for (let i = 0; i < 6; i += 1) {
    const angle = (i / 6) * Math.PI * 2;
    entities.push(makeFixedEntity({
      label: i === 0 ? "Heliopause Relay" : undefined,
      kind: "satellite",
      x: relayCenter.x + Math.cos(angle) * 115,
      y: relayCenter.y + Math.sin(angle) * 82,
      mass: 10,
      radius: 8,
      color: "#edf4ff",
    }));
  }

  const collapseStarPosition = polar(0, 0);
  campaign.collapsibleStar = makeFixedEntity({
    label: "Unstable Star",
    kind: "star",
    x: collapseStarPosition.x,
    y: collapseStarPosition.y,
    mass: 520,
    radius: 96,
    color: "#fff1a3",
    spin: -0.32,
  });
  campaign.collapsibleStar.campaignCollapsible = true;
  campaign.collapsibleStar.stellarClass = "veryMassive";
  campaign.collapsibleStar.stellarStabilityMax = 3;
  entities.push(campaign.collapsibleStar);

  const exitPosition = polar(300, 2.45);
  campaign.exit = {
    x: exitPosition.x,
    y: exitPosition.y,
    radius: 145,
    kind: "campaignExit",
    color: "#75f6d0",
  };

  const rivalStart = polar(2380, -2.7);
  const rival = makeRival(1, false);
  Object.assign(rival, {
    x: rivalStart.x,
    y: rivalStart.y,
    vx: 0,
    vy: 0,
    mass: 31,
    radius: radiusFromMass(31),
    name: "Vesper",
    color: "#c792ff",
    spin: -0.68,
    visualSpinSign: -1,
    campaignPrimary: true,
    campaignHomeRegion: 0,
    campaignArchetype: "denier",
  });
  rivals.push(rival);

  const outerRivalSpecs = [
    { name: "Morrow", radius: 2160, angle: -0.45, mass: 29, color: "#84d7ff", spin: 0.61, archetype: "forager" },
    { name: "Axiom", radius: 1960, angle: 1.15, mass: 27, color: "#75f6a0", spin: -0.57, archetype: "opportunist" },
    { name: "Nadir", radius: 2520, angle: 0.55, mass: 26, color: "#ff9f7a", spin: 0.54, archetype: "grazer" },
    { name: "Solace", radius: 2860, angle: -1.45, mass: 25, color: "#aeb9c8", spin: -0.5, archetype: "forager" },
  ];
  outerRivalSpecs.forEach((spec, index) => {
    const start = polar(spec.radius, spec.angle);
    const outerRival = makeRival(4 + index, false);
    Object.assign(outerRival, {
      x: start.x,
      y: start.y,
      vx: 0,
      vy: 0,
      mass: spec.mass,
      radius: radiusFromMass(spec.mass),
      name: spec.name,
      color: spec.color,
      spin: spec.spin,
      visualSpinSign: Math.sign(spec.spin),
      campaignRegionIndex: 0,
      campaignHomeRegion: 0,
      campaignArchetype: spec.archetype,
    });
    rivals.push(outerRival);
  });

  const middleRivalStart = polar(1320, 0.85);
  const middleRival = makeRival(2, false);
  Object.assign(middleRival, {
    x: middleRivalStart.x,
    y: middleRivalStart.y,
    vx: 0,
    vy: 0,
    mass: 58,
    radius: radiusFromMass(58),
    name: "Rook",
    color: "#ffcf5a",
    spin: 0.76,
    visualSpinSign: 1,
    campaignRegionIndex: 1,
    campaignHomeRegion: 1,
    campaignArchetype: "territorial",
  });
  rivals.push(middleRival);

  const innerRivalStart = polar(590, -0.35);
  const innerRival = makeRival(3, false);
  Object.assign(innerRival, {
    x: innerRivalStart.x,
    y: innerRivalStart.y,
    vx: 0,
    vy: 0,
    mass: 82,
    radius: radiusFromMass(82),
    name: "Umbra",
    color: "#ff7a70",
    spin: -0.84,
    visualSpinSign: -1,
    campaignRegionIndex: 2,
    campaignHomeRegion: 2,
    campaignArchetype: "predator",
  });
  rivals.push(innerRival);

  if (!campaignCivilizationEncountersEnabled) {
    rivals = [];
    addEvent("Legacy Home System prototype: civilization encounters excluded.", "#ffcf5a");
    addEvent("The production campaign uses the seven-sector rival-race builder.", "#75f6d0");
  } else {
    addEvent("Five rival singularities are competing throughout the outer system.", "#c792ff");
    addEvent("Grow inward by carving asteroid-belt routes; rivals you leave behind may follow.", "#75f6d0");
  }
}

function campaignNavigationProfile(index) {
  return [
    {
      anomaly: "Six-ring orbital drift",
      routes: [
        { id: "Comet Wake", note: "FAST · TURBULENT", color: "#84d7ff", width: 185, force: 230, cruiseSpeed: 560, lockStrength: 12, offsets: [0, -0.38, -0.62, -0.42, -0.18, 0] },
        { id: "Dust River", note: "SLOW · RESOURCE RICH", color: "#75f6d0", width: 220, force: 70, cruiseSpeed: 170, lockStrength: 3, richness: 1.7, offsets: [0, 0, 0.05, 0.02, 0, 0] },
        { id: "Wayfarer Arc", note: "TECHNICAL · MANUAL STEERING", color: "#ffcf5a", width: 190, force: 125, cruiseSpeed: 330, lockStrength: 7, offsets: [0, 0.4, 0.62, 0.48, 0.2, 0] },
      ],
      landmarks: [{ id: "Wayfarer", kind: "scenery", bodyKind: "planet", radius: 2050, offset: 0.58, massScale: 9, size: 118, range: 760, color: "#d6a766" }],
    },
    {
      anomaly: "Perseus-arm shear currents",
      routes: [
        { id: "Blue Current", note: "FAST · NARROW", color: "#78b8dc", width: 145, force: 280, offsets: [0, -0.12, 0.3, -0.24, 0.18, 0] },
        { id: "Ice Shelf", note: "WIDE · RESOURCE RICH", color: "#d8f5ff", width: 260, force: 82, richness: 1.65, offsets: [0, 0.42, 0.62, 0.44, 0.2, 0] },
        { id: "Crosswind", note: "SHORT · UNSTABLE", color: "#4ea7ff", width: 175, force: 190, offsets: [0, -0.42, -0.18, 0.34, -0.12, 0] },
      ],
      landmarks: [{ id: "Blue Lantern", kind: "pulse", bodyKind: "star", radius: 1720, offset: 0.48, massScale: 7, size: 66, range: 620, color: "#9ce5ff" }],
    },
    {
      anomaly: "Protostellar gravity chain",
      routes: [
        { id: "Cradle Chain", note: "SLINGSHOT SEQUENCE", color: "#75d6a8", width: 180, force: 155, offsets: [0, -0.34, -0.12, 0.3, 0.12, 0] },
        { id: "Molecular Shadow", note: "CALM · LOW YIELD", color: "#91a9ba", width: 245, force: 65, offsets: [0, 0.52, 0.72, 0.58, 0.3, 0] },
        { id: "Ion Nursery", note: "RICH · GRAVITY HEAVY", color: "#b0ffe0", width: 195, force: 105, richness: 1.8, offsets: [0, -0.55, -0.7, -0.38, -0.18, 0] },
      ],
      landmarks: [
        { id: "Seed One", kind: "gravity", bodyKind: "star", radius: 2150, offset: -0.42, massScale: 6, size: 58, range: 570, color: "#9effd5" },
        { id: "Seed Two", kind: "gravity", bodyKind: "star", radius: 1320, offset: 0.24, massScale: 7, size: 64, range: 620, color: "#d1ffe9" },
      ],
    },
    {
      anomaly: "Binary-star figure-eight",
      routes: [
        { id: "Violet Loop", note: "CLOCKWISE SLINGSHOT", color: "#c48be0", width: 185, force: 175, offsets: [0, -0.42, -0.72, -0.38, 0.2, 0] },
        { id: "Rose Loop", note: "COUNTERCLOCKWISE", color: "#ff8da1", width: 185, force: 175, offsets: [0, 0.42, 0.72, 0.38, -0.2, 0] },
        { id: "Lagrange Thread", note: "PRECISE · FASTEST", color: "#f1c8ff", width: 125, force: 310, offsets: [0, 0.08, -0.08, 0.06, -0.04, 0] },
      ],
      landmarks: [
        { id: "Violet Twin", kind: "orbital", bodyKind: "star", radius: 1520, offset: 0, massScale: 8, size: 70, range: 650, orbitRadius: 290, orbitSpeed: 0.22, phase: 0, color: "#c792ff" },
        { id: "Rose Twin", kind: "orbital", bodyKind: "star", radius: 1520, offset: 0, massScale: 8, size: 70, range: 650, orbitRadius: 290, orbitSpeed: 0.22, phase: Math.PI, color: "#ff7a8a" },
      ],
    },
    {
      anomaly: "Galactic-bar shear rails",
      routes: [
        { id: "Barline Express", note: "VERY FAST · EXPOSED", color: "#ffb661", width: 140, force: 340, offsets: [0, -0.05, 0.03, -0.03, 0.02, 0] },
        { id: "Amber Backroad", note: "LONG · RESOURCE RICH", color: "#ffe1a8", width: 230, force: 92, richness: 1.7, offsets: [0, 0.55, 0.85, 0.62, 0.3, 0] },
        { id: "Lantern Rail", note: "PULSED ACCELERATION", color: "#e58d45", width: 175, force: 210, offsets: [0, -0.5, -0.62, -0.26, 0.22, 0] },
      ],
      landmarks: [{ id: "Bar Lantern", kind: "pulse", bodyKind: "star", radius: 1400, offset: -0.24, massScale: 9, size: 76, range: 720, color: "#ffcf5a" }],
    },
    {
      anomaly: "Crowded stellar gravity lattice",
      routes: [
        { id: "Crown Weave", note: "TECHNICAL · HIGH FLOW", color: "#ff9d7e", width: 155, force: 235, offsets: [0, -0.45, 0.4, -0.36, 0.26, 0] },
        { id: "Quiet Halo", note: "WIDE · LONG ARC", color: "#ffd0ad", width: 255, force: 75, offsets: [0, 0.66, 1.0, 0.78, 0.4, 0] },
        { id: "Red Thread", note: "NARROW · RESOURCE RICH", color: "#f08068", width: 130, force: 185, richness: 1.8, offsets: [0, -0.2, -0.48, -0.18, 0.12, 0] },
      ],
      landmarks: [
        { id: "Ancient Crown A", kind: "gravity", bodyKind: "star", radius: 2100, offset: -0.3, massScale: 8, size: 72, range: 620, color: "#ff9d7e" },
        { id: "Ancient Crown B", kind: "gravity", bodyKind: "star", radius: 1500, offset: 0.48, massScale: 10, size: 82, range: 700, color: "#ffd0ad" },
        { id: "Ancient Crown C", kind: "pulse", bodyKind: "neutronStar", radius: 980, offset: -0.34, massScale: 11, size: 54, range: 580, color: "#ffffff" },
      ],
    },
    {
      anomaly: "Sagittarius A* accretion flow",
      routes: [
        { id: "Event Horizon Spiral", note: "INWARD ACCRETION CURRENT", color: "#fff09a", width: 190, force: 260, offsets: [0, 0.5, 1.08, 1.62, 2.1, 2.5] },
        { id: "Counterflow", note: "HARD · MAXIMUM YIELD", color: "#ff9d5c", width: 150, force: 150, richness: 2, offsets: [0, -0.45, -0.95, -1.48, -1.95, -2.35] },
        { id: "Polar Descent", note: "DIRECT · PULSE EXPOSED", color: "#ffffff", width: 120, force: 325, offsets: [0, 0.06, -0.05, 0.04, -0.02, 0] },
      ],
      landmarks: [{ id: "Core Beacon", kind: "pulse", bodyKind: "neutronStar", radius: 1120, offset: 0.05, massScale: 12, size: 58, range: 680, color: "#ffffff" }],
    },
  ][index] || null;
}

function buildCampaignNavigation(entryMass) {
  const profile = campaignNavigationProfile(currentCampaignSectorIndex);
  if (!profile) return;
  const startAngle = Math.PI + currentCampaignSectorIndex * 0.12;
  const navigationScale = campaignExperimentActive() ? 2 : 1;
  const routeRadii = [2920, 2400, 1810, 1240, 720, 390].map((radius) => radius * navigationScale);
  const polar = (radius, angle) => ({
    x: campaignSystemCenter.x + Math.cos(angle) * radius,
    y: campaignSystemCenter.y + Math.sin(angle) * radius,
  });

  campaign.navigationAnomaly = profile.anomaly;
  campaignNavigationRoutes = profile.routes.map((route) => ({
    ...route,
    cruiseSpeed: route.cruiseSpeed ?? clamp(route.force * 2.15, 170, 600),
    lockStrength: route.lockStrength ?? clamp(route.force / 20, 3, 12),
    points: routeRadii.map((radius, pointIndex) => polar(radius, startAngle + route.offsets[pointIndex])),
  }));

  for (const spec of profile.landmarks) {
      const anchor = polar(spec.radius * navigationScale, startAngle + spec.offset);
    const body = makeFixedEntity({
      label: spec.id,
      kind: spec.bodyKind,
      x: anchor.x + Math.cos(spec.phase || 0) * (spec.orbitRadius || 0),
      y: anchor.y + Math.sin(spec.phase || 0) * (spec.orbitRadius || 0),
      vx: 0,
      vy: 0,
      mass: entryMass * spec.massScale,
      radius: spec.size * (campaignExperimentActive() ? 2 : 1),
      color: spec.color,
      spin: spec.kind === "orbital" ? 0.42 : 0.18,
    });
    body.campaignNavigationLandmark = true;
    body.campaignNavigationScenery = spec.kind === "scenery";
    entities.push(body);
    campaignNavigationLandmarks.push({
      ...spec,
      body,
      anchorX: anchor.x,
      anchorY: anchor.y,
      pulseTimer: 2.4 + campaignNavigationLandmarks.length * 0.6,
      pulseFlash: 0,
    });
  }

  for (const route of campaignNavigationRoutes) {
    const totalMatter = Math.round(28 * (route.richness || 1) * (campaignExperimentActive() ? 2.4 : 1));
    for (let index = 0; index < totalMatter; index += 1) {
      const segmentIndex = index % (route.points.length - 1);
      const from = route.points[segmentIndex];
      const to = route.points[segmentIndex + 1];
      const rows = Math.ceil(totalMatter / (route.points.length - 1));
      const progress = clamp((Math.floor(index / (route.points.length - 1)) + randomBetween(0.25, 0.75)) / rows, 0.08, 0.94);
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const length = Math.max(1, Math.hypot(dx, dy));
      const spread = randomBetween(-route.width * 0.58, route.width * 0.58);
      const matterMass = entryMass * randomBetween(0.014, 0.034 * (route.richness || 1));
      const kind = route.force >= 260 ? "comet" : route.richness > 1.5 ? "debris" : activeCampaignSector().matterKinds[index % activeCampaignSector().matterKinds.length];
      const matter = makeFixedEntity({
        kind,
        x: from.x + dx * progress + (-dy / length) * spread,
        y: from.y + dy * progress + (dx / length) * spread,
        vx: route.force >= 260 ? (dx / length) * randomBetween(12, 34) : randomBetween(-5, 5),
        vy: route.force >= 260 ? (dy / length) * randomBetween(12, 34) : randomBetween(-5, 5),
        mass: matterMass,
        radius: clamp(radiusFromMass(matterMass) * 0.48, 4, 22),
        color: route.color,
        spinMassEffect: ["increase", "neutral", "decrease"][index % 3],
      });
      matter.campaignRouteMatter = route.id;
      entities.push(matter);
    }
  }

  addEvent(`${activeCampaignSector().name}: ${profile.anomaly}.`, activeCampaignSector().palette[1]);
  addEvent(`Choose: ${profile.routes.map((route) => route.id).join(" · ")}.`, "#ffcf5a");
}

function buildCampaignSector() {
  const sector = activeCampaignSector();
  const centerX = campaignSystemCenter.x;
  const centerY = campaignSystemCenter.y;
  const entryMass = Math.max(sector.baseMass, finiteNumber(campaignCarryMass, sector.baseMass));
  const polar = (radius, angle) => ({
    x: centerX + Math.cos(angle) * radius,
    y: centerY + Math.sin(angle) * radius,
  });

  campaign.sectorEntryMass = entryMass;
  const experimentProfile = activeCampaignExperimentProfile();
  const outerReachScale = experimentProfile ? 2 : 1;
  campaignRegions[0].minRadius = 1550 * outerReachScale;
  campaignRegions[1].minRadius = 820 * outerReachScale;
  campaignBeltSpecs[0].radius = 1550 * outerReachScale;
  campaignBeltSpecs[1].radius = 820 * outerReachScale;
  campaignRegions[0].name = `${sector.name} · Outer Reach`;
  campaignRegions[0].requiredMass = entryMass * 1.45;
  campaignRegions[1].name = `${sector.name} · Middle Reach`;
  campaignRegions[1].requiredMass = entryMass * 2;
  campaignRegions[2].name = `${sector.name} · Core Approach`;
  campaignBeltSpecs[0].requiredMass = entryMass * 1.45;
  campaignBeltSpecs[1].requiredMass = entryMass * 2;

  const playerStartAngle = Math.PI + currentCampaignSectorIndex * 0.12;
  const playerStart = polar(2920 * outerReachScale, playerStartAngle);
  player.x = playerStart.x;
  player.y = playerStart.y;
  player.mass = entryMass;
  player.radius = playerRadiusFromMass(player.mass);
  player.spin = 0.72;
  player.visualSpinSign = 1;

  const addMatterBand = ({ innerRadius, outerRadius, count, massRange, kindOffset = 0 }) => {
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 + randomBetween(-0.2, 0.2);
      const radius = randomBetween(innerRadius, outerRadius);
      const kind = sector.matterKinds[(i + kindOffset) % sector.matterKinds.length];
      const spinMassEffect = ["increase", "decrease", "neutral"][i % 3];
      const objectMass = entryMass * randomBetween(massRange[0], massRange[1]);
      const color = sector.palette[i % sector.palette.length];
      const tangentSpeed = randomBetween(3, 16) * (currentCampaignSectorIndex + 1) ** 0.25;
      entities.push(makeFixedEntity({
        kind,
        x: centerX + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
        vx: -Math.sin(angle) * tangentSpeed,
        vy: Math.cos(angle) * tangentSpeed,
        mass: objectMass,
        radius: clamp(radiusFromMass(objectMass) * 0.45, 3, 42),
        color,
        spinMassEffect,
        campaignAmbientMatter: true,
      }));
    }
  };

  const addExperimentTraffic = () => {
    if (!experimentProfile) return;
    const kinds = ["asteroid", "asteroid", "iceBody", "comet"];
    const addDrifter = (x, y, index, opening = false) => {
      const kind = kinds[index % kinds.length];
      const objectMass = entryMass * randomBetween(opening ? 0.035 : 0.018, opening ? 0.11 : 0.065);
      const angleFromCenter = Math.atan2(y - centerY, x - centerX);
      const speed = kind === "comet" ? randomBetween(24, 58) : randomBetween(5, 22);
      const drifter = makeFixedEntity({
        kind,
        x,
        y,
        vx: -Math.sin(angleFromCenter) * speed + randomBetween(-7, 7),
        vy: Math.cos(angleFromCenter) * speed + randomBetween(-7, 7),
        mass: objectMass,
        radius: clamp(radiusFromMass(objectMass) * (opening ? 0.55 : 0.46), 4, 18),
        color: sector.palette[index % sector.palette.length],
        spinMassEffect: ["increase", "decrease", "neutral"][index % 3],
      });
      drifter.campaignAmbientMatter = true;
      drifter.campaignExperimentTraffic = true;
      entities.push(drifter);
    };

    const openingCount = campaignExperimentActive("feast") ? 210 : 150;
    for (let index = 0; index < openingCount; index += 1) {
      const angle = (index / openingCount) * Math.PI * 2 + randomBetween(-0.16, 0.16);
      const distanceFromPlayer = randomBetween(150, 1450);
      addDrifter(
        clamp(player.x + Math.cos(angle) * distanceFromPlayer, 80, world.width - 80),
        clamp(player.y + Math.sin(angle) * distanceFromPlayer, 80, world.height - 80),
        index,
        true,
      );
    }

    for (let index = 0; index < experimentProfile.fieldCount; index += 1) {
      let x = randomBetween(120, world.width - 120);
      let y = randomBetween(120, world.height - 120);
      if (Math.hypot(x - centerX, y - centerY) < 1150) {
        const angle = Math.random() * Math.PI * 2;
        x = centerX + Math.cos(angle) * randomBetween(1200, 6500);
        y = centerY + Math.sin(angle) * randomBetween(1200, 6500);
      }
      addDrifter(clamp(x, 80, world.width - 80), clamp(y, 80, world.height - 80), index + openingCount);
    }
  };

  const addBoundary = (spec, beltIndex) => {
    const asteroidRadius = radiusFromMass(spec.requiredMass);
    for (let i = 0; i < spec.asteroidCount; i += 1) {
      const angle = (i / spec.asteroidCount) * Math.PI * 2;
      const asteroid = makeFixedEntity({
        kind: "asteroid",
        x: centerX + Math.cos(angle) * spec.radius,
        y: centerY + Math.sin(angle) * spec.radius,
        vx: 0,
        vy: 0,
        mass: spec.requiredMass * 0.5,
        radius: asteroidRadius,
        color: sector.palette[0],
        spinMassEffect: ["increase", "decrease", "neutral"][i % 3],
      });
      asteroid.campaignBeltAsteroid = true;
      asteroid.campaignBeltIndex = beltIndex;
      entities.push(asteroid);
    }
  };

  if (currentCampaignSectorIndex === 0) {
    const outerReachRingRadii = experimentProfile
      ? [6000, 5100, 4100, 3100, 1640, 760]
      : [3000, 2550, 2050, 1550, 820, 380];
    const ringNames = ["Fringe Ring", "Comet Ring", "Wayfarer Ring", "Dust Ring", "Ember Ring", "Crown Ring"];
    outerReachRingRadii.forEach((ringRadius, ringIndex) => {
      campaignSystemRings.push({
        radius: ringRadius,
        label: ringNames[ringIndex],
        color: sector.palette[ringIndex % sector.palette.length],
      });
      const halfWidth = experimentProfile
        ? ringIndex < 2 ? 260 : ringIndex < 4 ? 220 : 170
        : ringIndex < 2 ? 145 : ringIndex < 4 ? 120 : 92;
      addMatterBand({
        innerRadius: Math.max(150, ringRadius - halfWidth),
        outerRadius: ringRadius + halfWidth,
        count: Math.round((experimentProfile ? 170 + ringIndex * 16 : 92 + ringIndex * 8) * (experimentProfile?.matterMultiplier || 1)),
        massRange: [0.012 + ringIndex * 0.003, 0.03 + ringIndex * 0.006],
        kindOffset: ringIndex,
      });
      const planetAngle = playerStartAngle + 1.08 + ringIndex * 1.03;
      const planetMass = entryMass * (14 + ringIndex * 3);
      const planet = makeFixedEntity({
        label: `${ringNames[ringIndex]} Planet`,
        kind: "planet",
        x: centerX + Math.cos(planetAngle) * ringRadius,
        y: centerY + Math.sin(planetAngle) * ringRadius,
        vx: 0,
        vy: 0,
        mass: planetMass,
        radius: experimentProfile
          ? clamp(player.radius * (11 + ringIndex * 1.6), 270, 560)
          : clamp(player.radius * (8 + ringIndex * 1.35), 110, 230),
        color: sector.palette[(ringIndex + 1) % sector.palette.length],
        spin: ringIndex % 2 === 0 ? 0.12 : -0.12,
      });
      planet.campaignOrbitalPlanet = true;
      planet.campaignRingIndex = ringIndex;
      entities.push(planet);
    });
    const portalScale = experimentProfile ? 2 : 1;
    wormholes.push(
      ...makeCampaignLightHolePair(0, "FRINGE SKIP", { radius: 2740 * portalScale, angle: playerStartAngle + 0.3 }, { radius: 1460 * portalScale, angle: playerStartAngle + 0.72 }),
      ...makeCampaignLightHolePair(1, "CROSS-SYSTEM", { radius: 2280 * portalScale, angle: playerStartAngle - 0.78 }, { radius: 910 * portalScale, angle: playerStartAngle + 2.58 }),
      ...makeCampaignLightHolePair(2, "RETURN ARC", { radius: 570 * portalScale, angle: playerStartAngle - 1.35 }, { radius: 2520 * portalScale, angle: playerStartAngle + 2.15 }),
    );
  } else {
    addMatterBand({ innerRadius: 1700, outerRadius: 3300, count: 420, massRange: [0.012, 0.032] });
    addMatterBand({ innerRadius: 850, outerRadius: 1700, count: 340, massRange: [0.018, 0.045], kindOffset: 1 });
    addMatterBand({ innerRadius: 190, outerRadius: 850, count: 280, massRange: [0.026, 0.065], kindOffset: 2 });
  }
  addExperimentTraffic();
  campaignBeltSpecs.forEach(addBoundary);
  buildCampaignNavigation(entryMass);

  if (currentCampaignSectorIndex === 0 && wormholes.length > 0) {
    addEvent("Light Gates online: enter either endpoint to jump between distant rings.", "#f4fbff");
  }

  const landmarkMass = experimentProfile
    ? entryMass * 120
    : entryMass * (4.5 + currentCampaignSectorIndex * 0.35);
  campaign.collapsibleStar = makeFixedEntity({
    label: sector.landmark,
    kind: experimentProfile || currentCampaignSectorIndex === campaignSectorDefinitions.length - 1 ? "star" : "planet",
    x: centerX,
    y: centerY,
    mass: landmarkMass,
    radius: experimentProfile ? 900 : clamp(82 + currentCampaignSectorIndex * 9, 82, 145),
    color: sector.palette[2],
    spin: currentCampaignSectorIndex % 2 === 0 ? 0.28 : -0.28,
  });
  if (experimentProfile) {
    campaign.collapsibleStar.label = "Wayfarer Crown";
    campaign.collapsibleStar.campaignApexCollapse = campaignExperimentActive("apex") || campaignExperimentActive("siege");
    campaign.collapsibleStar.campaignCollapsible = true;
    campaign.collapsibleStar.stellarClass = "veryMassive";
    campaign.collapsibleStar.stellarStabilityMax = 6;
    campaign.collapsibleStar.stellarStability = 6;
  }
  entities.push(campaign.collapsibleStar);

  const exitPosition = polar(experimentProfile ? 1450 : 290, 2.35 + currentCampaignSectorIndex * 0.17);
  campaign.exit = {
    x: exitPosition.x,
    y: exitPosition.y,
    radius: 145,
    kind: "campaignExit",
    color: "#75f6d0",
  };

  rivals = [];
  const rivalMassRange = sector.rivalMass || [0.75, 0.95];
  const outerReachRivalScales = experimentProfile?.rivalScales || null;
  const rivalCount = outerReachRivalScales ? outerReachRivalScales.length : sector.rivalCount;
  for (let index = 0; index < rivalCount; index += 1) {
    const protectedEntryCone = 0.8;
    const rivalArc = Math.PI * 2 - protectedEntryCone * 2;
    const rivalOffset = rivalCount === 1
      ? Math.PI
      : protectedEntryCone + (index / (rivalCount - 1)) * rivalArc;
    const angle = playerStartAngle + rivalOffset;
    const openingAngles = [-0.72, 0.72, -0.28, 0.28];
    const start = experimentProfile && index < openingAngles.length
      ? {
          x: clamp(player.x + Math.cos(openingAngles[index]) * (760 + index * 190), 90, world.width - 90),
          y: clamp(player.y + Math.sin(openingAngles[index]) * (760 + index * 190), 90, world.height - 90),
        }
      : polar(experimentProfile ? randomBetween(4700, 6100) : randomBetween(2550, 3050), angle);
    const rival = makeRival(index + currentCampaignSectorIndex, false);
    const archetype = campaignRivalArchetype(currentCampaignSectorIndex, index, rivalCount);
    const massScale = outerReachRivalScales
      ? outerReachRivalScales[index]
      : randomBetween(rivalMassRange[0], rivalMassRange[1]) * archetype.massScale;
    Object.assign(rival, {
      x: start.x,
      y: start.y,
      vx: 0,
      vy: 0,
      mass: entryMass * massScale,
      radius: radiusFromMass(entryMass * massScale),
      campaignRacer: true,
      campaignArchetype: archetype.id,
      aggressionRange: campaignExperimentActive("gauntlet") ? 2600 + index * 140 : archetype.aggressionRange,
      feedingPriority: archetype.feedingPriority,
      inwardPriority: archetype.inwardPriority,
      combatTempo: archetype.combatTempo,
      campaignStarbreaker: Boolean(experimentProfile) && (campaignExperimentActive("siege") ? index % 2 === 0 && index < 7 : (campaignExperimentActive("apex") && (index === 2 || index === 5))),
      campaignStarOrbitAngle: angle,
      campaignEntryPeace: experimentProfile ? (campaignExperimentActive("gauntlet") ? 2 + index * 0.35 : 6 + index * 0.6) : 0,
      campaignRegionIndex: 0,
      campaignBeltBreaches: [],
      target: null,
      targetTimer: 0,
      scarcityCheckTimer: randomBetween(2, 4),
    });
    rival.name = `${archetype.label} ${rival.name.replace(/_bot$/i, "")}`;
    rivals.push(rival);
  }
  addEvent(`Sector ${currentCampaignSectorIndex + 1}: ${sector.name}.`, sector.palette[1]);
  addEvent(`${rivals.length} rival black holes entered this sector with you.`, "#ffcf5a");
  addEvent("Feed, choose a current, and race the rivals to the center.", "#75f6d0");
  const activeAdaptations = [
    ["Momentum", campaignAdaptations.momentum],
    ["Appetite", campaignAdaptations.appetite],
    ["Horizon", campaignAdaptations.control],
  ].filter(([, level]) => level > 0);
  if (activeAdaptations.length > 0) {
    addEvent(`Run adaptations: ${activeAdaptations.map(([name, level]) => `${name} ${level}`).join(" · ")}.`, "#c792ff");
  }
}

function campaignRivalArchetype(sectorIndex, rivalIndex, rivalCount) {
  if (sectorIndex >= 4 && rivalIndex === rivalCount - 1) {
    return { id: "apex", label: "Apex", massScale: 1.08, aggressionRange: 1500, feedingPriority: 1.05, inwardPriority: 1.2, combatTempo: 0.68 };
  }
  const experimentRosters = {
    apex: ["scavenger", "feeder", "starbreaker", "racer", "duelist", "starbreaker", "bruiser", "apex"],
    feast: ["scavenger", "feeder", "scavenger", "racer", "feeder", "scavenger"],
    rally: ["racer", "scavenger", "racer"],
    gauntlet: ["duelist", "bruiser", "racer", "duelist", "apex", "bruiser"],
    siege: ["starbreaker", "duelist", "starbreaker", "bruiser", "starbreaker", "apex", "starbreaker"],
  };
  const available = sectorIndex === 0 && campaignExperimentActive()
    ? experimentRosters[campaignExperimentMode]
    : sectorIndex === 0
      ? ["feeder", "racer"]
    : sectorIndex < 3
      ? ["feeder", "racer", "duelist"]
      : ["racer", "duelist", "feeder", "duelist"];
  const id = available[rivalIndex % available.length];
  if (id === "scavenger") {
    return { id, label: "Scavenger", massScale: 1, aggressionRange: 280, feedingPriority: 1.8, inwardPriority: 0.62, combatTempo: 1.3 };
  }
  if (id === "starbreaker") {
    return { id, label: "Starbreaker", massScale: 1, aggressionRange: 680, feedingPriority: 1.05, inwardPriority: 1.25, combatTempo: 0.82 };
  }
  if (id === "bruiser") {
    return { id, label: "Bruiser", massScale: 1, aggressionRange: 1700, feedingPriority: 1.2, inwardPriority: 0.9, combatTempo: 0.68 };
  }
  if (id === "apex") {
    return { id, label: "Apex", massScale: 1, aggressionRange: 2300, feedingPriority: 1.15, inwardPriority: 1.05, combatTempo: 0.58 };
  }
  if (id === "feeder") {
    return { id, label: "Feeder", massScale: 0.96, aggressionRange: 460, feedingPriority: 1.5, inwardPriority: 0.85, combatTempo: 1.25 };
  }
  if (id === "duelist") {
    return { id, label: "Duelist", massScale: 1.03, aggressionRange: 1250, feedingPriority: 0.9, inwardPriority: 1, combatTempo: 0.78 };
  }
  return { id: "racer", label: "Racer", massScale: 1, aggressionRange: 720, feedingPriority: 1, inwardPriority: 1.55, combatTempo: 1 };
}

function resetGame() {
  clearTutorialAdvanceDelay();
  resetSoundtrackAudio();
  const targetWorld = tutorialActive
    ? tutorialWorld
    : selectedMap === "campaign"
      ? campaignExperimentActive() ? outerReachExperimentWorld : campaignWorld
      : selectedMap === "combat" ? combatTestWorld : selectedMap === "solar" ? solarWorld : randomWorld;
  world.width = targetWorld.width;
  world.height = targetWorld.height;
  campaignSystemCenter.x = world.width / 2;
  campaignSystemCenter.y = world.height / 2;
  buildStarfield();

  player.x = world.width / 2;
  player.y = world.height / 2;
  player.vx = 0;
  player.vy = 0;
  player.mass = 12;
  player.radius = playerRadiusFromMass(player.mass);
  player.score = 0;
  player.invulnerable = 0;
  player.whiteHoleCooldown = 0;
  player.tideCooldown = 0;
  player.blackHoleCollisionCooldown = 0;
  player.campaignRegionIndex = 0;
  player.campaignBeltBreaches = [];
  player.spin = randomBlackHoleSpin();
  player.visualSpinSign = Math.sign(player.spin) || 1;
  player.phase = Math.random() * Math.PI * 2;
  player.lastMoveX = 1;
  player.lastMoveY = 0;
  player.absorptionBuffer = [];
  cameraShake = 0;
  raceTime = 0;
  comboTimer = 0;
  comboMultiplier = 1;
  dangerPulse = 0;
  endState = null;
  deathAnimation = null;
  particles = [];
  swallowAnimations = [];
  blackHoleCollisionAnimations = [];
  singularitySplitAnimations = [];
  hunterWreckAnimations = [];
  playerRepulsionHitBodies = new Set();
  playerRepulsionWaveFresh = false;
  breakupFragments = [];
  entities = [];
  rivals = [];
  whiteHoles = [];
  quantumAnchors = [];
  wormholes = [];
  darkMatterCurrents = [];
  campaignNavigationRoutes = [];
  campaignNavigationLandmarks = [];
  campaignSystemRings = [];
  accretionDisks = [];
  gammaBursts = [];
  vacuumBubbles = [];
  quasars = [];
  magnetars = [];
  finalTarget = null;
  eventMessages = [];
  eventId = 0;
  pendingAbsorptionEjections = [];
  whiteHoleStormTimer = 22;
  whiteHoleStormActive = 0;
  anchorSpawned = false;
  hawkingWarned = false;
  overgrowthInstability = 0;
  instabilityWarned = false;
  lastInstabilityBurst = 0;
  tutorialStepElapsed = 0;
  tutorialPulseAsteroidsSpawned = false;
  tutorialSwallowAsteroidSpawned = false;
  tutorialAsteroidSwallows = 0;
  tutorialDashUsed = false;
  tutorialRepulsionUsed = false;
  tutorialSpinFlipped = false;
  tutorialClashWon = false;
  tutorialClashRivalLaunched = false;
  tutorialAlertTriggered = false;
  tutorialSatellitesSpawned = false;
  tutorialHunterObserved = false;
  tutorialMissilesSpawned = false;
  tutorialMissilesShattered = 0;
  tutorialReadyForRealMap = false;
  tutorialStepActionStarted = false;
  clash = null;
  playerSolidContacts = [];
  clashEl.hidden = true;
  clashSequenceEl.textContent = "";
  resetCivilizationThreatState();
  defenseBeams = [];
  earthDefenseOffline = false;
  cosmicEvents.bigBangTimer = 28;
  cosmicEvents.bigBangWave = null;
  cosmicEvents.darkEnergyTimer = 38;
  cosmicEvents.darkEnergyActive = 0;
  cosmicEvents.inflationZones = [];
  abilities.pulse.cooldown = 0;
  abilities.pulse.active = 0;
  abilities.dash.cooldown = 0;
  abilities.dash.active = 0;
  abilities.repulsion.cooldown = 0;
  abilities.repulsion.active = 0;

  resetCampaignState();

  updateMapButtons();
  if (tutorialActive) buildTutorialMap();
  else if (selectedMap === "campaign") buildCampaignSector();
  else if (selectedMap === "combat") buildCombatTestMap();
  else if (selectedMap === "solar") buildSolarSystemMap();
  else buildRandomMap();
  updateCampaignObjective();
  updateHud();
}

function showTutorialStep(index) {
  clearTutorialAdvanceDelay();
  const steps = activeTutorialSteps();
  tutorialStepIndex = clamp(index, 0, steps.length - 1);
  const step = steps[tutorialStepIndex];
  tutorialPaused = true;
  tutorialStepElapsed = 0;
  tutorialStepCompleteTimer = 0;
  tutorialStepActionStarted = false;
  tutorialPromptEl.hidden = false;
  gameShell.classList.add("is-tutorial-frozen");
  tutorialStepEl.textContent = `${tutorialKind === "campaign" ? "Campaign Tutorial" : "Tutorial"} ${tutorialStepIndex + 1}/${steps.length}`;
  tutorialTitleEl.textContent = step.title;
  tutorialTextEl.textContent = step.text;
  tutorialContinueButton.hidden = Boolean(step.highlight || step.requiresSpinGesture);
  tutorialContinueButton.textContent = "Continue";
  if (step.onShow) step.onShow();
  updateHud();
  updateTutorialHighlights(step);
}

function hideTutorialPrompt() {
  tutorialPaused = false;
  tutorialStepElapsed = 0;
  tutorialStepCompleteTimer = 0;
  tutorialPromptEl.hidden = true;
  tutorialContinueButton.hidden = false;
  gameShell.classList.remove("is-tutorial-frozen");
  updateTutorialHighlights(null);
}

function deactivateTutorialMode() {
  clearTutorialAdvanceDelay();
  tutorialActive = false;
  tutorialPaused = false;
  tutorialPromptEl.hidden = true;
  tutorialContinueButton.hidden = false;
  gameShell.classList.remove("is-tutorial-frozen");
  updateTutorialHighlights(null);
}

function clearTutorialAdvanceDelay() {
  if (!tutorialAdvanceDelayTimer) return;

  clearTimeout(tutorialAdvanceDelayTimer);
  tutorialAdvanceDelayTimer = null;
}

function scheduleTutorialAdvanceDelay(stepIndex, finishAfterDelay = false) {
  clearTutorialAdvanceDelay();
  tutorialAdvanceDelayTimer = setTimeout(() => {
    tutorialAdvanceDelayTimer = null;
    if (!tutorialActive || tutorialPaused || tutorialStepIndex !== stepIndex) return;

    if (finishAfterDelay) finishTutorial();
    else advanceTutorialStep();
  }, 2000);
}

function updateTutorialHighlights(step) {
  for (const button of [pulseButton, dashButton, repulsionButton]) {
    button.classList.remove("tutorial-highlight");
  }

  if (!step || !step.highlight) return;

  const highlightedButton = {
    pulse: pulseButton,
    dash: dashButton,
    repulsion: repulsionButton,
  }[step.highlight];

  if (highlightedButton) highlightedButton.classList.add("tutorial-highlight");
}

function startTutorial(kind = "general") {
  disconnectMultiplayer("tutorial");
  tutorialKind = kind;
  tutorialReturnMap = selectedMap;
  tutorialActive = true;
  tutorialPaused = false;
  tutorialStepIndex = 0;
  selectedMap = tutorialReturnMap;
  resetGame();
  resetCivilizationThreatState();
  running = true;
  paused = false;
  endState = null;
  overlay.hidden = true;
  pauseButton.textContent = "||";
  updateAmbientAudio();
  showTutorialStep(0);
}

function finishTutorial() {
  clearTutorialAdvanceDelay();
  tutorialActive = false;
  tutorialPaused = false;
  tutorialPromptEl.hidden = true;
  gameShell.classList.remove("is-tutorial-frozen");
  updateTutorialHighlights(null);
  selectedMap = tutorialReturnMap;
  resetGame();
  running = true;
  paused = false;
  endState = null;
  overlay.hidden = true;
  pauseButton.textContent = "||";
  addEvent("Tutorial complete. Real map started.", "#75f6d0");
  updateAmbientAudio();
  startMultiplayerIfEnabled();
}

function skipTutorial() {
  clearTutorialAdvanceDelay();
  finishTutorial();
}

function advanceTutorialStep() {
  const nextIndex = tutorialStepIndex + 1;
  if (nextIndex >= activeTutorialSteps().length) {
    finishTutorial();
    return;
  }
  showTutorialStep(nextIndex);
}

function handleTutorialKey(key) {
  if (!tutorialActive) return false;
  key = normalizeInputKey(key);

  if (!tutorialPaused) {
    return key === " ";
  }

  const step = activeTutorialSteps()[tutorialStepIndex];
  const acceptedKeys = step.acceptedKeys || [step.key];
  if (!acceptedKeys.includes(key)) return key === " ";

  if (step.finishOnKey) {
    tutorialReadyForRealMap = true;
    tutorialStepActionStarted = true;
    hideTutorialPrompt();
    tutorialStepCompleteTimer = 0;
    scheduleTutorialAdvanceDelay(tutorialStepIndex, true);
    return true;
  }

  hideTutorialPrompt();
  tutorialStepActionStarted = true;
  if (step.action) step.action();
  if (step.completeOnKey) scheduleTutorialAdvanceDelay(tutorialStepIndex);
  if (step.advanceOnKey || (step.action && !step.objective)) advanceTutorialStep();
  return true;
}

function handleTutorialAbilityClick(key) {
  if (!tutorialActive || !tutorialPaused) return false;
  return handleTutorialKey(key);
}

function bindAbilityButton(button, tutorialKey, trigger) {
  const activate = () => {
    if (handleTutorialAbilityClick(tutorialKey)) return;
    trigger();
  };
  button.addEventListener("click", activate);
}

function handleTutorialSpinGesture() {
  if (!tutorialActive || !tutorialPaused) return false;

  const step = activeTutorialSteps()[tutorialStepIndex];
  if (!step.requiresSpinGesture) return false;

  hideTutorialPrompt();
  tutorialStepActionStarted = true;
  triggerSpinToggle();
  return true;
}

function updateTutorialProgress(dt) {
  if (!tutorialActive || tutorialPaused) return;

  tutorialStepElapsed += dt;
  const step = activeTutorialSteps()[tutorialStepIndex];
  if (step.objective && step.objective()) {
    tutorialStepCompleteTimer += dt;
  } else {
    tutorialStepCompleteTimer = 0;
  }

  if (tutorialStepCompleteTimer >= 2) {
    advanceTutorialStep();
  }
}

function burstParticles(source, amount = 18) {
  for (let i = 0; i < Math.min(amount, Math.floor(source.radius / 2)); i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const particleColor = campaignAbsorptionBufferEnabled()
      ? fragmentSpinMassColor(fragmentSpinMassEffect(source))
      : source.color;
    particles.push({
      x: source.x,
      y: source.y,
      vx: Math.cos(angle) * randomBetween(20, 140),
      vy: Math.sin(angle) * randomBetween(20, 140),
      life: randomBetween(0.3, 0.8),
      maxLife: 0.8,
      color: particleColor,
      radius: randomBetween(1.5, 4),
    });
  }
}

function breakupProfileFor(source) {
  if (["planet", "ringedPlanet", "gasGiant", "moon"].includes(source.kind)) {
    return { fragments: clamp(Math.round(source.radius * 0.42), 10, 34), core: true, rock: "#8f8175", dismantleBase: 3.2 };
  }
  if (["asteroid", "debris", "trojanAsteroid", "centaur", "iceBody"].includes(source.kind)) {
    return { fragments: clamp(Math.round(source.radius * 0.36), 7, 22), core: false, rock: source.color || "#b8a99b", dismantleBase: 2.2 };
  }
  if (["satellite", "alienSatellite", "spaceStation"].includes(source.kind)) {
    return { fragments: clamp(Math.round(source.radius * 0.34), 7, 24), core: true, rock: source.kind === "alienSatellite" ? "#c792ff" : "#ced9e8", dismantleBase: 2.4 };
  }
  if (source.kind === "comet") {
    return { fragments: clamp(Math.round(source.radius * 0.34), 7, 20), core: true, rock: "#84d7ff", dismantleBase: 2.0 };
  }
  if (["star", "binaryStar", "neutronStar", "galacticCore"].includes(source.kind)) {
    return { fragments: clamp(Math.round(source.radius * 0.24), 12, 38), core: true, rock: source.color || "#ffcf5a", dismantleBase: 5.2 };
  }
  return null;
}

function createBreakupFragments(source, target = player) {
  const profile = breakupProfileFor(source);
  if (!profile) return;
  if (!target || source.radius > target.radius) return;

  const dx = target.x - source.x;
  const dy = target.y - source.y;
  const pullAngle = Math.atan2(dy, dx);
  const fragmentCount = profile.fragments;
  const coreCount = profile.core ? clamp(Math.round(source.radius / 7), 3, 10) : 0;

  for (let i = 0; i < fragmentCount + coreCount; i += 1) {
    const core = i >= fragmentCount;
    const angle = (i / Math.max(1, fragmentCount)) * Math.PI * 2 + randomBetween(-0.38, 0.38);
    const surface = randomBetween(source.radius * 0.2, source.radius * (core ? 0.45 : 0.9));
    const shear = randomBetween(-1, 1);
    const ejection = core ? randomBetween(45, 135) : randomBetween(70, 220);
    const spiral = pullAngle + shear * randomBetween(0.8, 1.6);
    const categorizedParticle = campaignAbsorptionBufferEnabled() || spinMassKinds.has(source.kind);
    const spinMassEffect = categorizedParticle ? fragmentSpinMassEffect(source) : "neutral";
    const color = categorizedParticle
      ? fragmentSpinMassColor(spinMassEffect, profile.rock)
      : core
        ? ["#ffcf5a", "#ff7a70", "#fff1a3"][Math.floor(Math.random() * 3)]
        : profile.rock;

    const sides = core ? 7 : Math.floor(randomBetween(4, 7));
    breakupFragments.push({
      x: source.x + Math.cos(angle) * surface,
      y: source.y + Math.sin(angle) * surface,
      vx: Math.cos(angle) * ejection + Math.cos(spiral) * randomBetween(20, 70),
      vy: Math.sin(angle) * ejection + Math.sin(spiral) * randomBetween(20, 70),
      radius: core ? randomBetween(2.5, Math.max(4, source.radius * 0.1)) : randomBetween(2, Math.max(4, source.radius * 0.14)),
      sides,
      shape: Array.from({ length: sides }, () => randomBetween(0.72, 1.27)),
      color,
      spinMassEffect,
      core,
      angle: Math.random() * Math.PI * 2,
      spin: randomBetween(-5.5, 5.5),
      target,
      targetX: target.x,
      targetY: target.y,
      life: randomBetween(0.62, 1.08),
      maxLife: 1.08,
    });
  }
  capBreakupFragments();
}

function capBreakupFragments() {
  if (breakupFragments.length > 360) breakupFragments.splice(0, breakupFragments.length - 360);
}

function tidalBlackHoles() {
  return [player, ...rivals];
}

function clearTidalBreakupState(entity) {
  const hadTidalState = Boolean(
    entity.tidalTarget
    || finiteNumber(entity.tidalStress, 0) > 0
    || finiteNumber(entity.tidalDamage, 0) > 0
    || finiteNumber(entity.coreReveal, 0) > 0
    || finiteNumber(entity.tidalEmitTimer, 0) > 0,
  );
  entity.tidalStress = 0;
  entity.tidalDamage = 0;
  entity.coreReveal = 0;
  entity.tidalTarget = null;
  entity.tidalEmitTimer = 0;
  if (hadTidalState && breakupFragments.some((fragment) => fragment.source === entity)) {
    if (breakupFragments.some((fragment) => fragment.source === entity)) {
      breakupFragments = breakupFragments.filter((fragment) => fragment.source !== entity);
    }
  }
}

function playerCanConsumeEntity(entity) {
  return blackHoleCanConsumeEntity(player, entity);
}

function playerCanBreakUpEntity(entity) {
  return entity.radius <= player.radius && playerCanConsumeEntity(entity);
}

function updateBlackHoleRadius(body) {
  if (!body) return;
  if (body === player) {
    body.radius = playerRadiusFromMass(body.mass);
    return;
  }
  if (body.isRemotePlayer) {
    body.radius = selectedMap === "solar" ? playerRadiusFromMass(body.mass) : radiusFromMass(body.mass);
    return;
  }
  body.radius = radiusFromMass(body.mass);
}

function isIntangibleCampaignScenery(entity) {
  return Boolean(campaign.active && entity?.campaignNavigationScenery);
}

function isSolidSpaceObject(entity) {
  return Boolean(entity && !isIntangibleCampaignScenery(entity) && !entity.fragment && !entity.tidalDismantled && !entity.consumedByPBH && breakupProfileFor(entity));
}

function isBlackHoleSolidObstacle(entity) {
  return isSolidSpaceObject(entity) || quasars.includes(entity) || magnetars.includes(entity) || entity === finalTarget;
}

function blackHoleCanConsumeEntity(body, entity) {
  if (!body || !entity || body.radius < entity.radius) return false;
  if (entity.campaignBeltAsteroid) {
    const beltIndex = Math.floor(finiteNumber(entity.campaignBeltIndex, -1));
    if (beltIndex >= 0 && body.campaignBeltBreaches?.[beltIndex]) return false;
  }
  return true;
}

function blackHoleCanGravitate(body, target) {
  return blackHoleCanConsumeEntity(body, target) && !entityGravityImmune(target);
}

function entityGravityImmune(entity) {
  return finiteNumber(entity?.bufferGravityGrace, 0) > 0;
}

function updateBufferEjectionGrace(entity, dt) {
  const captureRemaining = Math.max(0, finiteNumber(entity.bufferCaptureGrace, 0) - dt);
  const gravityRemaining = Math.max(0, finiteNumber(entity.bufferGravityGrace, 0) - dt);
  entity.bufferCaptureGrace = captureRemaining <= 0.000001 ? 0 : captureRemaining;
  entity.bufferGravityGrace = gravityRemaining <= 0.000001 ? 0 : gravityRemaining;
  return entityGravityImmune(entity);
}

function blackHoleEntityContactDistance(body, entity) {
  return body.radius + entity.radius * 0.72;
}

function isStarLikeEntity(entity) {
  return Boolean(entity && solidStarKinds.has(entity.kind));
}

function starLightSiphonTarget(entity) {
  if (!isStarLikeEntity(entity)) return null;

  let best = null;
  let bestPressure = 0;
  for (const hole of tidalBlackHoles()) {
    if (!blackHoleCanConsumeEntity(hole, entity)) continue;
    const dist = Math.max(1, distance(entity, hole));
    const fieldRadius = hole.radius * 9 + entity.radius * 4;
    if (dist > fieldRadius) continue;

    const pressure = clamp(1 - dist / fieldRadius, 0, 1) * clamp(hole.radius / Math.max(entity.radius, 1), 0.35, 2.2);
    if (pressure > bestPressure) {
      bestPressure = pressure;
      best = { hole, dist, fieldRadius, pressure: clamp(pressure, 0, 1) };
    }
  }

  return best;
}

function updateTidalBreakup(entity, dt) {
  const profile = breakupProfileFor(entity);
  if (!profile) {
    clearTidalBreakupState(entity);
    return false;
  }

  const lightSiphon = starLightSiphonTarget(entity);
  if (lightSiphon) {
    entity.tidalStress = clamp((entity.tidalStress || 0) + lightSiphon.pressure * dt * 2.4, 0, 1);
    entity.tidalTarget = lightSiphon.hole;
    entity.tidalAngle = Math.atan2(lightSiphon.hole.y - entity.y, lightSiphon.hole.x - entity.x);
    entity.tidalDamage = Math.max(0, (entity.tidalDamage || 0) - dt * 0.2);
    entity.coreReveal = 0;
    entity.tidalEmitTimer = 0;
    entity.lightSiphonPhase = (entity.lightSiphonPhase || Math.random() * Math.PI * 2) + dt * (3.2 + lightSiphon.pressure * 4.4);
    breakupFragments = breakupFragments.filter((fragment) => fragment.source !== entity);
    return false;
  }

  let strongest = null;
  let strongestStress = 0;
  for (const hole of tidalBlackHoles()) {
    const dist = Math.max(1, distance(entity, hole));
    const fieldRadius = hole.radius * 9 + entity.radius * 4;
    if (dist > fieldRadius) continue;
    if (hole === player) {
      if (!playerCanBreakUpEntity(entity)) continue;
    } else if (entity.radius > hole.radius) {
      continue;
    }

    const sizePressure = clamp(1 - entity.radius / Math.max(hole.radius, 1), 0.04, 1);
    const stress = clamp((1 - dist / fieldRadius) * sizePressure * 1.35, 0, 1);
    if (stress > strongestStress) {
      strongestStress = stress;
      strongest = { hole, dist, fieldRadius };
    }
  }

  if (!strongest) {
    clearTidalBreakupState(entity);
    return false;
  }

  entity.tidalStress = clamp((entity.tidalStress || 0) + strongestStress * dt * 2.8, 0, 1);
  entity.tidalTarget = strongest.hole;
  entity.tidalAngle = strongest ? Math.atan2(strongest.hole.y - entity.y, strongest.hole.x - entity.x) : entity.tidalAngle;
  entity.tidalEmitTimer = Math.max(0, (entity.tidalEmitTimer || 0) - dt);
  if (entity.tidalStress > 0.26) {
    const massResistance = clamp(Math.sqrt(Math.max(1, entity.mass)) / 18, 0.75, 3.6);
    entity.tidalDamage = (entity.tidalDamage || 0) + dt * entity.tidalStress * (0.55 + strongestStress) / massResistance;
  } else {
    entity.tidalDamage = Math.max(0, (entity.tidalDamage || 0) - dt * 0.38);
  }

  const relativeSize = strongest ? entity.radius / Math.max(strongest.hole.radius, 1) : 0;
  const sizeDelay = Math.pow(Math.max(1, entity.radius) / 18, 1.28) + relativeSize * 2.4;
  const dismantleThreshold = profile.dismantleBase + sizeDelay;
  entity.coreReveal = clamp((entity.tidalDamage || 0) / Math.max(1, dismantleThreshold), 0, 1);
  if (entity.tidalDamage >= dismantleThreshold) {
    dismantleSolidEntity(entity, strongest.hole, profile);
    return true;
  }

  if (entity.tidalStress < 0.18 || entity.tidalEmitTimer > 0) return false;

  const burstCount = entity.tidalStress > 0.68 ? 3 : entity.tidalStress > 0.42 ? 2 : 1;
  for (let i = 0; i < burstCount; i += 1) {
    emitTidalBreakupFragment(entity, strongest.hole, profile, entity.tidalStress);
  }
  entity.tidalEmitTimer = randomBetween(0.045, 0.14) / clamp(entity.tidalStress + 0.25, 0.35, 1.2);
  return false;
}

function dismantleSolidEntity(entity, hole, profile = breakupProfileFor(entity)) {
  recordCampaignBeltBreach(entity, hole);
  entity.tidalDismantled = true;
  entity.tidalDismantler = hole;
  entity.tidalStress = 1;
  createBreakupFragments(entity, hole);
  burstParticles(entity, Math.max(14, Math.round(entity.radius * 0.8)));
  addCameraShakeAt(entity, hole === player ? 12 : 7);

  if (hole === player) {
    const integratedMass = entity.mass * absorptionEfficiency() * 0.72;
    if (!captureIntoAbsorptionBuffer(player, entity, integratedMass)) {
      player.mass += integratedMass;
      player.radius = playerRadiusFromMass(player.mass);
      applyConsumedSpinMass(player, entity, 0.72);
    }
    addPlayerScore(entity.mass * 7);
    if (isSatelliteEntity(entity)) handleSatelliteAlert(entity);
    if (entity.solarLabel === "Earth" && !earthDefenseOffline) {
      earthDefenseOffline = true;
      for (const beam of defenseBeams) {
        beam.charge = 0;
        beam.cooldown = Infinity;
        beam.beamLife = 0;
      }
      addEvent("Earth dismantled: defense beam network went dark.", "#75f6d0");
    }
    if (entity.mass >= 70 || profile?.core) {
      addEvent(`Tidal capture: your black hole tore apart the ${labelForKind(entity.kind).toLowerCase()}.`, "#ffcf5a");
    }
    return;
  }

  if (hole) {
    const integratedMass = entity.mass * 0.3;
    if (!captureIntoAbsorptionBuffer(hole, entity, integratedMass)) {
      hole.mass += integratedMass;
      hole.radius = radiusFromMass(hole.mass);
      applyConsumedSpinMass(hole, entity, 0.3);
    }
    if (typeof hole.score === "number") hole.score += Math.round(entity.mass * 6);
  }
}

function emitTidalBreakupFragment(entity, hole, profile, stress) {
  const angleToHole = Math.atan2(hole.y - entity.y, hole.x - entity.x);
  const sideAngle = angleToHole + randomBetween(-0.5, 0.5);
  const tangent = angleToHole + Math.PI / 2 + randomBetween(-0.55, 0.55);
  const hotCore = profile.core && stress > 0.48 && Math.random() < stress * 0.48;
  const radius = hotCore
    ? randomBetween(2.4, Math.max(3.8, entity.radius * 0.075))
    : randomBetween(1.6, Math.max(3, entity.radius * 0.08));
  const sides = hotCore ? 7 : Math.floor(randomBetween(4, 7));
  const pullSpeed = randomBetween(70, 170) * (0.45 + stress);
  const shearSpeed = randomBetween(-90, 90) * (0.4 + stress);
  const categorizedParticle = campaignAbsorptionBufferEnabled() || spinMassKinds.has(entity.kind);
  const spinMassEffect = categorizedParticle ? fragmentSpinMassEffect(entity) : "neutral";
  const color = categorizedParticle
    ? fragmentSpinMassColor(spinMassEffect, profile.rock)
    : hotCore
      ? ["#ffcf5a", "#ff7a70", "#fff1a3"][Math.floor(Math.random() * 3)]
      : profile.rock;

  breakupFragments.push({
    x: entity.x + Math.cos(sideAngle) * entity.radius * randomBetween(0.62, 0.98),
    y: entity.y + Math.sin(sideAngle) * entity.radius * randomBetween(0.62, 0.98),
    vx: entity.vx * 0.35 + Math.cos(angleToHole) * pullSpeed + Math.cos(tangent) * shearSpeed,
    vy: entity.vy * 0.35 + Math.sin(angleToHole) * pullSpeed + Math.sin(tangent) * shearSpeed,
    radius,
    sides,
    shape: Array.from({ length: sides }, () => randomBetween(0.7, 1.3)),
    color,
    spinMassEffect,
    core: hotCore,
    angle: Math.random() * Math.PI * 2,
    spin: randomBetween(-7, 7),
    target: hole,
    source: entity,
    targetX: hole.x,
    targetY: hole.y,
    life: randomBetween(0.74, 1.28),
    maxLife: 1.28,
  });
  capBreakupFragments();
}

function startSwallowAnimation(source, target = player) {
  const dx = target.x - source.x;
  const dy = target.y - source.y;
  const baseAngle = Math.atan2(dy, dx);
  const distanceToTarget = Math.max(1, Math.hypot(dx, dy));
  const strandCount = clamp(Math.round(source.radius / 5) + 5, 7, 18);
  const color = source.color || "#edf4ff";
  const strands = [];
  createBreakupFragments(source, target);

  for (let i = 0; i < strandCount; i += 1) {
    strands.push({
      angle: baseAngle + randomBetween(-0.95, 0.95),
      distance: randomBetween(source.radius * 0.45, Math.max(source.radius * 1.8, distanceToTarget * 0.36)),
      bend: randomBetween(-0.62, 0.62),
      width: randomBetween(1.1, 3.2),
      delay: randomBetween(0, 0.18),
      sparkle: Math.random(),
    });
  }

  swallowAnimations.push({
    x: source.x,
    y: source.y,
    target,
    targetX: target.x,
    targetY: target.y,
    sourceRadius: Math.max(8, source.radius),
    targetRadius: Math.max(8, target.radius || player.radius),
    color,
    life: 0.82,
    maxLife: 0.82,
    spin: finiteNumber(target.spin, finiteNumber(player.spin, 0.5)) * randomBetween(0.65, 1.25),
    strands,
  });
}

function startBlackHoleCollisionAnimation(loser, winner = player, merger = {}) {
  const color = loser.color || "#ff7a70";
  const winnerColor = winner === player ? "#75f6d0" : winner.color || "#75f6d0";
  const dx = winner.x - loser.x;
  const dy = winner.y - loser.y;
  const impactAngle = Math.atan2(dy, dx);
  const spinSign = Math.sign(finiteNumber(winner.spin, 0.65)) || 1;
  const chaos = clamp(finiteNumber(merger.spinChaos, 0.28), 0, 1);
  const streamCount = clamp(Math.round(loser.radius / 4) + 12, 14, 32);

  blackHoleCollisionAnimations.push({
    x: loser.x,
    y: loser.y,
    target: winner,
    targetX: winner.x,
    targetY: winner.y,
    sourceRadius: Math.max(10, loser.radius),
    targetRadius: Math.max(12, winner.radius),
    color,
    winnerColor,
    impactAngle,
    spin: finiteNumber(winner.spin, 0.5),
    spinSign,
    chaos,
    life: 1.25,
    maxLife: 1.25,
    streams: Array.from({ length: streamCount }, (_, index) => ({
      angle: impactAngle + randomBetween(-1.3, 1.3) + (index / streamCount) * spinSign * 0.42,
      distance: randomBetween(loser.radius * 0.35, loser.radius * (1.9 + chaos * 1.3)),
      bend: randomBetween(-0.85, 0.85) + spinSign * randomBetween(0.12, 0.42),
      width: randomBetween(1.4, 4.8) * (1 + chaos * 0.45),
      delay: randomBetween(0, 0.26),
      heat: Math.random(),
    })),
    rings: Array.from({ length: 4 }, (_, index) => ({
      delay: index * 0.1,
      scale: 1 + index * 0.34,
      tilt: randomBetween(-0.34, 0.34),
    })),
  });
}

function consume(entity) {
  recordCampaignBeltBreach(entity, player);
  const efficiency = absorptionEfficiency();
  const campaignAppetite = campaign.active ? 1 + finiteNumber(campaignAdaptations.appetite, 0) * 0.08 : 1;
  const integratedMass = entity.mass * efficiency * campaignAppetite;
  const buffered = captureIntoAbsorptionBuffer(player, entity, integratedMass);
  if (!buffered) player.mass += integratedMass;
  addPlayerScore(entity.mass * 10);
  player.radius = playerRadiusFromMass(player.mass);
  addCameraShakeAt(entity, Math.min(14, entity.radius * 0.08));
  startEntityConsumptionAnimation(entity, player);
  if (!isStarLikeEntity(entity)) burstParticles(entity);
  playConsumeSound(entity);
  if (!buffered) applyConsumedSpinMass(player, entity);

  if (!buffered && player.mass >= instabilityMassThreshold) {
    overgrowthInstability = Math.min(100, overgrowthInstability + entity.mass * 0.035);
  }

  if (!buffered && entity.kind === "comet") {
    const cometDirection = Math.sign(entity.vx * (entity.y - player.y) - entity.vy * (entity.x - player.x)) || Math.sign(entity.spin ?? 1);
    adjustPlayerSpin(cometDirection * clamp(entity.mass / 180, 0.06, 0.16), "Comet slingshot spun you up", "#84d7ff");
  }

  if (tutorialActive && ["asteroid", "debris", "trojanAsteroid", "centaur", "iceBody"].includes(entity.kind)) {
    tutorialAsteroidSwallows += 1;
  }

  if (isSatelliteEntity(entity)) handleSatelliteAlert(entity);

  if (entity.solarLabel === "Earth" && !earthDefenseOffline) {
    earthDefenseOffline = true;
    for (const beam of defenseBeams) {
      beam.charge = 0;
      beam.cooldown = Infinity;
      beam.beamLife = 0;
    }
    addEvent("Earth swallowed: defense beam network went dark.", "#75f6d0");
  }

  if (solidStarKinds.has(entity.kind)) {
    addEvent(`You swallowed ${labelForKind(entity.kind)}.`, "#ffcf5a");
  } else if (entity.mass >= 250 || entity.kind === "spaceStation" || entity.kind === "nebula") {
    addEvent(`You consumed ${labelForKind(entity.kind)}.`, "#75f6d0");
  }
}

function hurt(entity) {
  if (player.invulnerable > 0) return;

  const lossFactor = 0.24;
  const entityFactor = 0.2;
  const loss = Math.min(player.mass * lossFactor, entity.mass * entityFactor);
  player.mass = Math.max(6, player.mass - loss);
  player.radius = playerRadiusFromMass(player.mass);
  player.invulnerable = 1.1;
  addCameraShakeAt(entity, 18);

  const angle = Math.atan2(player.y - entity.y, player.x - entity.x);
  player.vx += Math.cos(angle) * 280;
  player.vy += Math.sin(angle) * 280;

  comboMultiplier = 1;
  comboTimer = 0;

  if (player.mass <= 6.5 && entity.mass > 120) {
    finish("Event horizon collapsed", "Lost in deep space");
  }
}

function playerAccretionContactRadius() {
  return player.radius * 2.75;
}

function resolvePlayerSolidDiskContact(entity, dt) {
  if (!entity || isIntangibleCampaignScenery(entity) || playerCanConsumeEntity(entity)) return false;
  const dx = player.x - entity.x;
  const dy = player.y - entity.y;
  const dist = Math.max(0.001, Math.hypot(dx, dy));
  const contactDistance = entity.radius + playerAccretionContactRadius();
  if (dist > contactDistance) return false;

  const nx = dx / dist;
  const ny = dy / dist;
  const tx = -ny;
  const ty = nx;
  const penetration = Math.max(0, contactDistance - dist);
  player.x += nx * penetration;
  player.y += ny * penetration;

  const entityVx = finiteNumber(entity.vx, 0);
  const entityVy = finiteNumber(entity.vy, 0);
  const relativeVx = player.vx - entityVx;
  const relativeVy = player.vy - entityVy;
  const inwardSpeed = relativeVx * nx + relativeVy * ny;
  const tangentSpeed = relativeVx * tx + relativeVy * ty;
  if (inwardSpeed < 0) {
    player.vx -= nx * inwardSpeed * 1.04;
    player.vy -= ny * inwardSpeed * 1.04;
  }

  const friction = Math.pow(0.965, dt * 60);
  player.vx = entityVx + (player.vx - entityVx) * friction;
  player.vy = entityVy + (player.vy - entityVy) * friction;
  const spinShear = (Math.sign(player.spin) || 1) * clamp(Math.abs(player.spin), 0.25, 1.5) * 92;
  player.vx += tx * spinShear * dt;
  player.vy += ty * spinShear * dt;

  const impactSpeed = Math.max(0, -inwardSpeed) + Math.abs(tangentSpeed) * 0.34;
  const heat = clamp(0.3 + impactSpeed / 520 + penetration / Math.max(12, player.radius * 0.8), 0.3, 1);
  const contactX = entity.x + nx * entity.radius;
  const contactY = entity.y + ny * entity.radius;
  const previousContact = playerSolidContacts.find((contact) => contact.entity === entity);
  const nextContact = {
    entity,
    x: contactX,
    y: contactY,
    nx,
    ny,
    tx,
    ty,
    heat,
    tangentSpeed,
    life: 0.16,
    phase: finiteNumber(previousContact?.phase, Math.random() * Math.PI * 2) + dt * (8 + heat * 12),
  };
  if (previousContact) Object.assign(previousContact, nextContact);
  else playerSolidContacts.push(nextContact);
  dangerPulse = Math.max(dangerPulse, 0.12 + heat * 0.22);
  return true;
}

function showGameOver(title, kicker) {
  endState = title;
  sendMultiplayerSnapshot(true);
  running = false;
  paused = false;
  overlayKicker.textContent = kicker;
  overlayTitle.textContent = title;
  overlaySubtitle.textContent = campaign.active
    ? "The sector checkpoint remains intact. Retry with the same carried mass and adaptations."
    : "Your singularity collapsed. Begin again and choose a different feeding line.";
  startButton.textContent = "Again";
  overlay.hidden = false;
  updateAmbientAudio();
  playGameOverSound();
}

function startBlackHoleDeath(title, kicker) {
  const specks = [];
  const count = 72;
  for (let index = 0; index < count; index += 1) {
    const angle = (index / count) * Math.PI * 2 + randomBetween(-0.12, 0.12);
    const distanceFromCore = randomBetween(player.radius * 0.35, player.radius * 2.9);
    const speed = randomBetween(18, 135);
    specks.push({
      x: Math.cos(angle) * distanceFromCore,
      y: Math.sin(angle) * distanceFromCore,
      vx: Math.cos(angle) * speed + randomBetween(-18, 18),
      vy: Math.sin(angle) * speed + randomBetween(-18, 18),
      radius: randomBetween(0.8, 3.4),
      alpha: randomBetween(0.45, 1),
      color: Math.random() < 0.72 ? "#75f6d0" : "#edf4ff",
    });
  }
  deathAnimation = { title, kicker, elapsed: 0, duration: 2.15, initialRadius: player.radius, initialSpin: player.spin, specks };
  running = false;
  paused = false;
  overlay.hidden = true;
  addEvent("The event horizon is losing cohesion.", "#ff7a70");
}

function triggerCampaignBlackHoleDeath(body, cause) {
  if (!body) return false;
  body.mass = Math.max(0, finiteNumber(body.mass, 0));
  body.spin = Math.sign(finiteNumber(body.spin, 0)) * Math.max(0, Math.abs(finiteNumber(body.spin, 0)));
  if (body === player) {
    if (!deathAnimation) startBlackHoleDeath(cause === "spin" ? "Spin collapsed" : "Event horizon collapsed", cause === "spin" ? "Rotational decay" : "Mass depleted");
    return true;
  }
  burstParticles(body, 30);
  removeCollapsedBlackHole(body);
  addEvent(`${body.name || "A rival"} dissolved after its ${cause} reached zero.`, body.color || "#ff7a70");
  return true;
}

function finish(title, kicker) {
  if (!deathAnimation && player.mass <= playerMinimumMass && /collapsed|collapse/i.test(title)) {
    startBlackHoleDeath(title, kicker);
    return;
  }
  showGameOver(title, kicker);
}

function updateBlackHoleDeath(dt) {
  if (!deathAnimation) return;
  deathAnimation.elapsed += dt;
  const progress = clamp(deathAnimation.elapsed / deathAnimation.duration, 0, 1);
  player.spin = deathAnimation.initialSpin * Math.pow(1 - progress, 2.4);
  player.phase += dt * player.spin * 1.7;
  player.radius = Math.max(0.2, deathAnimation.initialRadius * (1 - progress * 0.92));
  for (const speck of deathAnimation.specks) {
    speck.x += speck.vx * dt;
    speck.y += speck.vy * dt;
    speck.vx *= Math.pow(0.992, dt * 60);
    speck.vy *= Math.pow(0.992, dt * 60);
  }
  cameraShake = Math.max(0, cameraShake - dt * 9);
  if (progress < 1) return;
  const { title, kicker } = deathAnimation;
  deathAnimation = null;
  player.spin = 0;
  player.radius = 0.2;
  showGameOver(title, kicker);
}

function updateHud() {
  const tier = currentTier();
  const zone = currentZoneFor(player);
  const leaders = standings();
  const playerRank = leaders.findIndex((entry) => entry.player) + 1;
  massEl.textContent = Math.floor(player.mass).toString();
  scoreEl.textContent = player.score.toLocaleString();
  stageEl.textContent = tier.name;
  stageEl.style.color = tier.color;
  timeEl.textContent = formatTime(raceTime);
  comboEl.textContent = `x${comboMultiplier.toFixed(1)}`;
  comboEl.style.color = comboMultiplier > 1.1 ? "#ffd166" : "#edf4ff";
  rankEl.textContent = ordinal(playerRank);
  rankEl.style.color = playerRank === 1 ? "#75f6d0" : "#ffcf5a";
  const stability = stabilityPercent();
  stabilityEl.textContent = `${stability}%`;
  stabilityEl.style.color = stability < 35 ? "#ff7a70" : stability < 70 ? "#ffcf5a" : "#75f6d0";
  const spinLabel = spinDirectionLabel(player.spin);
  const spinPercent = spinStrengthPercent(player.spin);
  const movementPercent = Math.round(spinMovementMultiplier(player) * 100);
  const spinColor = spinLabel === "CW" ? "#75f6d0" : spinLabel === "CCW" ? "#ff7a70" : "#edf4ff";
  const spinText = spinLabel === "Stable" ? `Stable ${spinPercent}%` : `${spinLabel} ${spinPercent}%`;
  spinLabelEl.textContent = campaign.active ? "Speed" : "Spin";
  spinEl.textContent = campaign.active ? `${movementPercent}%` : `${spinText} · SPD ${movementPercent}%`;
  spinEl.title = movementPercent === 100
    ? "Spin no longer affects movement at this black hole size."
    : `Spin strength applies a ${movementPercent}% movement-speed multiplier at this size.`;
  spinEl.style.color = campaign.active ? "#75f6d0" : spinColor;
  spinBarEl.style.width = `${spinPercent / 2}%`;
  spinBarEl.style.background = spinColor;
  spinBarEl.style.transform = player.spin < 0 ? "translateX(-100%)" : "translateX(0)";
  zoneEl.textContent = campaign.active ? (campaignRegionFor(player)?.name || `${activeCampaignSector().name} · Outer Reach`) : zone.name;
  zoneEl.style.color = campaign.active ? "#75f6d0" : zone.color;

  const leaderboardMarkup = leaders
    .map(
      (entry, index) => `
        <div class="leader-row${entry.player ? " is-player" : ""}">
          <span>${index + 1}</span>
          <span style="color: ${entry.color}">${escapeHtml(entry.name)}</span>
          <span>${Math.round(entry.score).toLocaleString()}</span>
        </div>
      `,
    )
    .join("");
  if (leaderboardMarkup !== lastLeaderboardMarkup) {
    leaderboardEl.innerHTML = leaderboardMarkup;
    lastLeaderboardMarkup = leaderboardMarkup;
  }

  const eventFeedMarkup = eventMessages
    .map(
      (event) => `
        <div class="event-line" style="border-color: ${event.color}66">
          ${event.text}
        </div>
      `,
    )
    .join("");
  if (eventFeedMarkup !== lastEventFeedMarkup) {
    eventFeedEl.innerHTML = eventFeedMarkup;
    lastEventFeedMarkup = eventFeedMarkup;
  }

  updateAbilityButton(pulseButton, "Pulse", abilities.pulse.cooldown, "pulse");
  updateAbilityButton(dashButton, "Dash", abilities.dash.cooldown, "dash");
  updateAbilityButton(repulsionButton, "Repel", abilities.repulsion.cooldown, "repulsion");
  flipSpinButton.textContent = player.spin < 0 ? "Flip CW" : "Flip CCW";
  const orbitingOrdnance = orbitingOrdnanceFor(player).length;
  launchMissileButton.hidden = !campaign.active && orbitingOrdnance <= 0;
  launchMissileButton.disabled = orbitingOrdnance <= 0 || blackHoleIsStunned(player);
  launchMissileButton.textContent = orbitingOrdnance > 0
    ? `Eject · ${orbitingOrdnance}/${missileOrbitCapacity(player)}`
    : `Eject · 0/${missileOrbitCapacity(player)}`;
  launchMissileButton.title = "Aim with the cursor, then left-click or press Space during alignment to eject orbiting ordnance.";
  updateNotorietyHud();
  updateAbsorptionBufferHud();
  updateCampaignNavigationHud();
}

function updateCampaignNavigationHud() {
  if (!campaignAnomalyEl || !campaignRouteEl || !campaignFlowValueEl || !campaignFlowBarEl) return;
  const route = campaignNavigationRoutes.find((candidate) => candidate.id === campaign.navigationRoute);
  campaignAnomalyEl.textContent = campaign.navigationAnomaly;
  campaignRouteEl.textContent = route
    ? `${route.id} · ${Math.round(route.cruiseSpeed)} SPD`
    : "Choose a current";
  campaignRouteEl.style.color = route?.color || "#75f6d0";
  const flow = clamp(finiteNumber(campaign.navigationFlow, 0), 0, 100);
  campaignFlowValueEl.textContent = `${Math.round(flow)}%`;
  campaignFlowBarEl.style.width = `${flow}%`;
  campaignFlowBarEl.parentElement?.setAttribute("aria-valuenow", String(Math.round(flow)));
}

function updateAbsorptionBufferHud() {
  const bufferEnabled = campaignAbsorptionBufferEnabled();
  absorptionBufferEl.hidden = !bufferEnabled;
  if (!bufferEnabled) return;

  const capacity = absorptionBufferCapacity(player);
  const green = bufferedParticleCount(player, "increase");
  const neutral = bufferedParticleCount(player, "neutral");
  const red = bufferedParticleCount(player, "decrease");
  const total = green + neutral + red;
  const capacityPercent = capacity > 0 ? (total / capacity) * 100 : 0;
  const controlsDisabled = !running || paused || Boolean(endState) || Boolean(deathAnimation) || blackHoleIsStunned(player);

  bufferGreenEl.style.width = `${(green / capacity) * 100}%`;
  bufferNeutralEl.style.width = `${(neutral / capacity) * 100}%`;
  bufferRedEl.style.width = `${(red / capacity) * 100}%`;
  bufferCapacityEl.textContent = `${total}/${capacity}`;
  bufferTrackEl.setAttribute("aria-valuemax", String(capacity));
  bufferTrackEl.setAttribute("aria-valuenow", String(total));
  bufferTrackEl.setAttribute("aria-valuetext", `${green} green, ${neutral} neutral, ${red} red particles`);

  const overflowed = finiteNumber(player.absorptionBufferOverflow, 0) > 0;
  const nearlyFull = capacityPercent >= 80;
  absorptionBufferEl.classList.toggle("is-overflow", overflowed);
  absorptionBufferEl.classList.toggle("is-warning", nearlyFull && !overflowed);
  bufferWarningEl.textContent = overflowed ? "Buffer overflow" : nearlyFull ? "Almost full" : "";

  const spinAtMaximum = Math.abs(finiteNumber(player.spin, 0)) >= maximumBlackHoleSpin;
  increaseSpinButton.disabled = controlsDisabled || green <= 0 || spinAtMaximum;
  increaseSpinButton.setAttribute("aria-disabled", String(increaseSpinButton.disabled));
  increaseSpinButton.title = spinAtMaximum
    ? "Spin is already at its maximum."
    : green > 0
      ? `Use 1 of ${green} green particles to increase spin.`
      : "Requires a green particle.";

  const craftPreview = projectileCraftPreview(player);
  craftProjectileButton.disabled = controlsDisabled || !craftPreview.affordable;
  craftProjectileButton.setAttribute("aria-disabled", String(craftProjectileButton.disabled));
  craftProjectileButton.textContent = craftPreview.mode === "capacity"
    ? `Orbit Full · ${craftPreview.held}/${craftPreview.capacity}`
    : craftPreview.mode === "mass"
      ? `Craft Projectile · M−${craftedProjectileCoreMassCost}`
      : `Craft Projectile · G1 N1 R1`;
  craftProjectileButton.title = craftPreview.mode === "capacity"
    ? `Ordnance orbit full (${craftPreview.held}/${craftPreview.capacity}).`
    : craftPreview.mode === "partial"
      ? "Requires one green, one neutral, and one red particle; mass fallback is available only when the buffer is empty."
      : craftPreview.mode === "mass"
        ? `Empty-buffer fallback costs ${craftedProjectileCoreMassCost} permanent mass.`
        : "Consumes one green, one neutral, and one red particle.";
}

function updateAbilityButton(button, label, cooldown, abilityKey = null) {
  if (blackHoleIsStunned(player)) {
    button.textContent = "Stunned";
    button.disabled = true;
    return;
  }
  if (cooldown > 0) {
    button.textContent = `${Math.ceil(cooldown)}`;
    button.disabled = true;
    return;
  }

  if (campaignAbsorptionBufferEnabled() && abilityKey) {
    const preview = campaignAbilityPaymentPreview(player, abilityKey);
    if (preview.mode === "red") {
      button.textContent = `${label} · R×${preview.redCost}`;
      button.title = `${label} costs ${preview.redCost} red particle${preview.redCost === 1 ? "" : "s"}.`;
    } else {
      button.textContent = `${label} · M−${preview.massCost.toFixed(1)}`;
      button.title = `${label} costs ${preview.massCost.toFixed(1)} permanent mass because the buffer lacks enough red particles.`;
    }
    button.disabled = !running || paused || Boolean(endState) || Boolean(deathAnimation);
    return;
  }

  button.textContent = label;
  button.title = label;
  button.disabled = false;
}

function updateNotorietyHud() {
  const randomMode = selectedMap === "random" || selectedMap === "campaign" || tutorialActive;
  const civilizationAlertVisible = alertMode === "threat" || alertMode === "hiding" || civilizationAwareness > 0;
  notorietyEl.hidden = !randomMode || !civilizationAlertVisible;
  if (!randomMode || !civilizationAlertVisible) return;

  if (alertMode === "threat") {
    const stars = clamp(Math.round(threatStars), 1, notorietyThreshold);
    notorietyStarsEl.textContent = `${"*".repeat(stars)}${"-".repeat(notorietyThreshold - stars)}`;
    notorietyBarEl.style.width = "100%";
    notorietyLevelEl.textContent = `Threat level ${stars}`;
    return;
  }

  const awareness = clamp(civilizationAwareness, 0, 100);
  notorietyStarsEl.textContent = "";
  notorietyBarEl.style.width = `${awareness}%`;
  if (alertMode === "hiding") {
    notorietyLevelEl.textContent = awareness > 0 ? "Losing civilization lock" : "Hidden";
  } else if (awareness >= 70) {
    notorietyStarsEl.textContent = "";
    notorietyLevelEl.textContent = "Civilization mobilizing";
  } else if (awareness >= 35) {
    notorietyStarsEl.textContent = "";
    notorietyLevelEl.textContent = "Signal detected";
  } else {
    notorietyStarsEl.textContent = "";
    notorietyLevelEl.textContent = "Hidden";
  }
}

function spawnMaintenance() {
  if (tutorialActive || campaignCombatRulesEnabled()) return;

  const desired = selectedMap === "random" ? 980 : 190;
  while (entities.length < desired) {
    const affordableTypes = spawnTypes.filter((type) => type.mass[0] < player.mass * 1.7);
    const type = affordableTypes[Math.floor(Math.random() * affordableTypes.length)] || spawnTypes[0];
    entities.push(makeEntity(type, true));
  }

  const desiredRivals = selectedMap === "random" ? randomMapRivalCount : solarMapRivalCount;
  while (rivals.length < desiredRivals) {
    rivals.push(makeRival(rivals.length, true));
  }
}

function updateCivilizationAlert(dt) {
  if (tutorialActive) return;
  if ((selectedMap !== "random" && selectedMap !== "campaign") || endState) return;

  if (alertMode === "threat") {
    const hunterSeesPlayer = hunterCraft && distance(hunterCraft, player) < 1450;
    if (hunterSeesPlayer) {
      threatGraceTimer = 7;
      threatDecayTimer = 0;
      return;
    }

    threatGraceTimer = Math.max(0, threatGraceTimer - dt);
    if (threatGraceTimer > 0) return;

    threatDecayTimer += dt;
    if (threatDecayTimer >= 6) {
      threatDecayTimer = 0;
      threatStars = Math.max(0, threatStars - 1);
      if (threatStars > 0) {
        addEvent(`Threat level dropped to ${threatStars} stars.`, "#ffcf5a");
      } else {
        alertMode = "hiding";
        civilizationAwareness = 100;
        hunterCraft = null;
        hunterMissiles = [];
        addEvent("Threat stars cleared: disappear before awareness returns.", "#75f6d0");
      }
    }
    return;
  }

  if (alertMode === "hiding") {
    civilizationAwareness = Math.max(0, civilizationAwareness - dt * 9);
    if (civilizationAwareness <= 0) {
      alertMode = "awareness";
      civilizationAwareness = 0;
      addEvent("Civilization lost your trail.", "#75f6d0");
    }
  }
}

function trySwallowHunterCraft() {
  if (!hunterCraft) return false;

  const blackHoles = [player, ...rivals];
  for (const hole of blackHoles) {
    const hitDistance = hole.radius + hunterCraft.radius * 0.72;
    if (distance(hole, hunterCraft) > hitDistance) continue;
    if (!blackHoleCanConsumeEntity(hole, hunterCraft)) {
      const angle = Math.atan2(hunterCraft.y - hole.y, hunterCraft.x - hole.x);
      hunterCraft.vx += Math.cos(angle) * 180;
      hunterCraft.vy += Math.sin(angle) * 180;
      continue;
    }

    const craft = hunterCraft;
    startSwallowAnimation(craft, hole);
    burstParticles(craft, craft.kind === "alien" ? 24 : 20);
    addCameraShakeAt(craft, 14);
    dangerPulse = Math.max(dangerPulse, 0.42);

    if (hole === player) {
      const integratedMass = craft.mass * absorptionEfficiency();
      if (!captureIntoAbsorptionBuffer(player, craft, integratedMass)) {
        player.mass += integratedMass;
        player.radius = playerRadiusFromMass(player.mass);
      }
      addPlayerScore(craft.mass * 18);
      addEvent(`You swallowed the ${craft.name.toLowerCase()}.`, "#75f6d0");
      threatGraceTimer = Math.max(threatGraceTimer, 5);
    } else {
      const integratedMass = craft.mass * 0.42;
      if (!captureIntoAbsorptionBuffer(hole, craft, integratedMass)) {
        hole.mass += integratedMass;
        updateBlackHoleRadius(hole);
      }
      hole.score += Math.round(craft.mass * 12);
      addEvent(`${hole.name} swallowed the ${craft.name.toLowerCase()}.`, hole.color);
    }

    hunterCraft = null;
    return true;
  }

  return false;
}

function hunterCollisionObstacles() {
  return [
    ...entities.filter(isSolidSpaceObject),
    ...(finalTarget ? [finalTarget] : []),
    ...quasars,
    ...magnetars,
  ];
}

function emitHunterDamageParticles(craft, obstacle, amount = 10, burn = false) {
  const dx = craft.x - obstacle.x;
  const dy = craft.y - obstacle.y;
  const dist = Math.max(1, Math.hypot(dx, dy));
  const nx = dx / dist;
  const ny = dy / dist;
  const tangentX = -ny;
  const tangentY = nx;
  const count = burn ? amount + 4 : amount;
  for (let i = 0; i < count; i += 1) {
    const spread = randomBetween(-0.9, 0.9);
    const speed = burn ? randomBetween(70, 220) : randomBetween(120, 360);
    particles.push({
      x: craft.x - nx * craft.radius * randomBetween(0.1, 0.75),
      y: craft.y - ny * craft.radius * randomBetween(0.1, 0.75),
      vx: craft.vx * 0.18 + nx * speed + tangentX * spread * speed * 0.42,
      vy: craft.vy * 0.18 + ny * speed + tangentY * spread * speed * 0.42,
      life: randomBetween(burn ? 0.24 : 0.18, burn ? 0.72 : 0.52),
      maxLife: burn ? 0.72 : 0.52,
      color: burn ? ["#ffcf5a", "#ff7a70", "#fff1a3"][Math.floor(Math.random() * 3)] : craft.accent,
      radius: randomBetween(burn ? 2.2 : 1.5, burn ? 5.8 : 4.4),
    });
  }
}

function startHunterWreckAnimation(craft, obstacle, reason = "collision") {
  const color = craft.accent || "#ff4452";
  hunterWreckAnimations.push({
    x: craft.x,
    y: craft.y,
    vx: craft.vx * 0.18,
    vy: craft.vy * 0.18,
    radius: craft.radius,
    color,
    reason,
    life: 1.25,
    maxLife: 1.25,
    pieces: Array.from({ length: craft.kind === "alien" ? 16 : 13 }, () => ({
      angle: Math.random() * Math.PI * 2,
      speed: randomBetween(120, 420),
      radius: randomBetween(2.2, 6.4),
      spin: randomBetween(-7, 7),
      color: Math.random() < 0.45 ? color : ["#d7e1ee", "#ffcf5a", "#ff7a70"][Math.floor(Math.random() * 3)],
    })),
  });

  if (obstacle) emitHunterDamageParticles(craft, obstacle, 24, isStarLikeEntity(obstacle));
  burstParticles(craft, craft.kind === "alien" ? 26 : 22);
  addCameraShakeAt(craft, reason === "burnup" ? 20 : 16);
  dangerPulse = Math.max(dangerPulse, reason === "burnup" ? 0.7 : 0.46);
  addEvent(
    `${craft.name} ${reason === "burnup" ? "burned up" : "broke apart"} against ${obstacle ? labelForKind(obstacle.kind || "object") : "debris"}.`,
    color,
  );
}

function damageHunterCraft(amount, obstacle, reason = "collision") {
  if (!hunterCraft) return false;

  hunterCraft.health = Math.max(0, finiteNumber(hunterCraft.health, hunterCraft.maxHealth || 100) - Math.max(0, amount));
  hunterCraft.damageFlash = Math.max(hunterCraft.damageFlash || 0, 0.22);
  if (hunterCraft.health > 0) return false;

  const craft = hunterCraft;
  startHunterWreckAnimation(craft, obstacle, reason);
  hunterCraft = null;
  return true;
}

function updateHunterCraftObstacleDamage(dt) {
  if (!hunterCraft) return false;

  hunterCraft.collisionCooldown = Math.max(0, (hunterCraft.collisionCooldown || 0) - dt);
  hunterCraft.damageFlash = Math.max(0, (hunterCraft.damageFlash || 0) - dt);
  if ((hunterCraft.burnLevel || 0) > 0) {
    const activeBurn = clamp(hunterCraft.burnLevel || 0, 0, 1);
    if (Math.random() < dt * (8 + activeBurn * 18)) {
      emitHunterDamageParticles(hunterCraft, hunterCraft.burnSource || hunterCraft, 2, true);
    }
    if (damageHunterCraft((24 + hunterCraft.radius * 0.42) * activeBurn * dt, hunterCraft.burnSource || null, "burnup")) return true;
    hunterCraft.burnLevel = Math.max(0, activeBurn - dt * 0.16);
  }

  for (const obstacle of hunterCollisionObstacles()) {
    if (!obstacle || obstacle === hunterCraft) continue;
    const obstacleRadius = solidCollisionRadiusForEntity(obstacle);
    const minDistance = hunterCraft.radius * 0.72 + obstacleRadius;
    let dx = hunterCraft.x - obstacle.x;
    let dy = hunterCraft.y - obstacle.y;
    let dist = Math.hypot(dx, dy);
    if (dist > minDistance) continue;

    if (dist < 0.001) {
      const angle = Math.random() * Math.PI * 2;
      dx = Math.cos(angle);
      dy = Math.sin(angle);
      dist = 1;
    }

    const nx = dx / dist;
    const ny = dy / dist;
    const overlap = minDistance - dist;
    const speedIntoSurface = Math.max(0, -(hunterCraft.vx * nx + hunterCraft.vy * ny));
    hunterCraft.x += nx * overlap * 0.82;
    hunterCraft.y += ny * overlap * 0.82;

    if (isStarLikeEntity(obstacle)) {
      const burnPressure = clamp(overlap / Math.max(1, hunterCraft.radius * 0.75), 0.25, 1.4);
      const heatDamage = (38 + obstacle.radius * 0.28 + speedIntoSurface * 0.045) * burnPressure * dt;
      hunterCraft.burnLevel = Math.min(1, (hunterCraft.burnLevel || 0) + dt * (1.4 + burnPressure));
      hunterCraft.burnSource = obstacle;
      hunterCraft.vx += nx * (160 + obstacle.radius * 0.6) * dt;
      hunterCraft.vy += ny * (160 + obstacle.radius * 0.6) * dt;
      if (Math.random() < dt * 24) emitHunterDamageParticles(hunterCraft, obstacle, 3, true);
      if (damageHunterCraft(heatDamage, obstacle, "burnup")) return true;
      continue;
    }

    if (hunterCraft.collisionCooldown <= 0 || speedIntoSurface > 110) {
      const impactDamage = clamp(8 + obstacle.radius * 0.1 + speedIntoSurface * 0.12, 8, 42);
      hunterCraft.collisionCooldown = 0.38;
      emitHunterDamageParticles(hunterCraft, obstacle, 9, false);
      addEvent(`${hunterCraft.name} clipped ${labelForKind(obstacle.kind || "object")}.`, hunterCraft.accent);
      if (damageHunterCraft(impactDamage, obstacle, "collision")) return true;
    }

    const bounce = Math.max(130, speedIntoSurface * 0.72);
    hunterCraft.vx += nx * bounce;
    hunterCraft.vy += ny * bounce;
  }

  hunterCraft.x = clamp(hunterCraft.x, hunterCraft.radius, world.width - hunterCraft.radius);
  hunterCraft.y = clamp(hunterCraft.y, hunterCraft.radius, world.height - hunterCraft.radius);
  return false;
}

function updateHunterCraft(dt) {
  if (!hunterCraft || endState) return;
  if (!starSystemActive()) {
    hunterCraft = null;
    hunterMissiles = [];
    return;
  }

  hunterCraft.phase += dt * 4.2;
  hunterCraft.cooldown = Math.max(0, hunterCraft.cooldown - dt);
  hunterCraft.missileCooldown = Math.max(0, hunterCraft.missileCooldown - dt);
  hunterCraft.missileReloadTimer = Math.max(0, hunterCraft.missileReloadTimer - dt);
  if (hunterCraft.missileMagazine <= 0 && hunterCraft.missileReloadTimer <= 0) {
    hunterCraft.missileMagazine = hunterCraft.missileMagazineMax;
    hunterCraft.missileCooldown = Math.max(hunterCraft.missileCooldown, hunterCraft.kind === "alien" ? 1.15 : 1.45);
    addEvent(`${hunterCraft.name} missile rack reloaded.`, hunterCraft.accent);
  }

  const dist = Math.max(1, distance(hunterCraft, player));
  const dx = (player.x - hunterCraft.x) / dist;
  const dy = (player.y - hunterCraft.y) / dist;
  const desiredRange = hunterCraft.kind === "alien" ? 640 : 560;
  const chaseForce = dist > desiredRange ? 640 : -260;
  hunterCraft.vx += dx * chaseForce * dt;
  hunterCraft.vy += dy * chaseForce * dt;
  for (const obstacle of hunterCollisionObstacles()) {
    const obstacleRadius = solidCollisionRadiusForEntity(obstacle);
    const avoidRange = obstacleRadius + hunterCraft.radius + (isStarLikeEntity(obstacle) ? 420 : 180);
    const obstacleDist = Math.max(1, distance(hunterCraft, obstacle));
    if (obstacleDist > avoidRange) continue;

    const avoidStrength = (1 - obstacleDist / avoidRange) * (isStarLikeEntity(obstacle) ? 920 : 420);
    hunterCraft.vx += ((hunterCraft.x - obstacle.x) / obstacleDist) * avoidStrength * dt;
    hunterCraft.vy += ((hunterCraft.y - obstacle.y) / obstacleDist) * avoidStrength * dt;
  }
  hunterCraft.vx *= Math.pow(0.93, dt * 60);
  hunterCraft.vy *= Math.pow(0.93, dt * 60);
  hunterCraft.x += hunterCraft.vx * dt;
  hunterCraft.y += hunterCraft.vy * dt;
  hunterCraft.x = clamp(hunterCraft.x, hunterCraft.radius, world.width - hunterCraft.radius);
  hunterCraft.y = clamp(hunterCraft.y, hunterCraft.radius, world.height - hunterCraft.radius);

  if (updateHunterCraftObstacleDamage(dt)) return;
  if (trySwallowHunterCraft()) return;

  if (dist < 1120 && hunterCraft.missileCooldown <= 0 && hunterCraft.missileMagazine > 0) {
    const alertLevel = clamp(threatStars, 1, notorietyThreshold);
    const alertRatio = alertLevel / notorietyThreshold;
    const tutorialVolley = tutorialActive && hunterCraft.tutorialHunter;
    const volleyCount = tutorialVolley ? 2 : clamp(1 + Math.floor((alertLevel - 1) / 2), 1, 3);
    const missileSpeedScale = campaign.active ? campaignMissileSpeedScale : 1;
    const baseSpeed = (tutorialVolley ? 115 : hunterCraft.kind === "alien" ? 280 : 250) * missileSpeedScale;
    const baseTurn = tutorialVolley ? 95 : hunterCraft.kind === "alien" ? 380 : 310;
    for (let i = 0; i < volleyCount; i += 1) {
      const volleySpread = (i - (volleyCount - 1) / 2) * (hunterCraft.kind === "alien" ? 0.18 : 0.12);
      const jitter = hunterCraft.kind === "alien" ? randomBetween(-0.1, 0.1) : randomBetween(-0.06, 0.06);
      const launchAngle = Math.atan2(dy, dx) + volleySpread + jitter;
      hunterMissiles.push({
        x: hunterCraft.x + Math.cos(launchAngle) * hunterCraft.radius,
        y: hunterCraft.y + Math.sin(launchAngle) * hunterCraft.radius,
        vx: hunterCraft.vx * 0.25 + Math.cos(launchAngle) * 190 * missileSpeedScale,
        vy: hunterCraft.vy * 0.25 + Math.sin(launchAngle) * 190 * missileSpeedScale,
        radius: hunterCraft.kind === "alien" ? 12 : 10,
        turn: baseTurn + alertRatio * (hunterCraft.kind === "alien" ? 170 : 140),
        speed: baseSpeed + (tutorialVolley ? 0 : alertRatio * (hunterCraft.kind === "alien" ? 150 : 130) * missileSpeedScale),
        life: tutorialVolley ? 9.5 : campaign.active ? (hunterCraft.kind === "alien" ? 8.1 : 7.4) : hunterCraft.kind === "alien" ? 6.2 : 5.6,
        age: 0,
        closestDist: Infinity,
        missed: false,
        color: hunterCraft.accent,
        alien: hunterCraft.kind === "alien",
        tutorialMissile: tutorialVolley,
      });
    }
    hunterCraft.missileMagazine -= 1;
    hunterCraft.missileCooldown = hunterCraft.kind === "alien" ? randomBetween(1.45, 2.1) : randomBetween(1.75, 2.45);
    if (hunterCraft.missileMagazine <= 0) {
      hunterCraft.missileReloadTimer = hunterMissileReloadTime + randomBetween(-0.55, 0.75);
      hunterCraft.missileCooldown = hunterCraft.missileReloadTimer;
      addEvent(`${hunterCraft.name} reloading destabilizer missiles.`, hunterCraft.accent);
    }
    dangerPulse = Math.max(dangerPulse, 0.72);
    addEvent(`${hunterCraft.name} fired ${volleyCount > 1 ? "destabilizer missiles" : "a destabilizer missile"}.`, hunterCraft.accent);
    playMissileLaunchSound();
  }
}

function missileBlackHoleTargets() {
  return [player, ...rivals];
}

function missileHitTarget(missile) {
  let hit = null;
  let hitDistance = Infinity;
  for (const body of missileBlackHoleTargets()) {
    const dist = distance(missile, body);
    if (dist >= body.radius + missile.radius + 8) continue;
    if (dist < hitDistance) {
      hit = body;
      hitDistance = dist;
    }
  }
  return hit;
}

function removeCollapsedBlackHole(body) {
  if (body === player) return;
  if (body === campaign.experimentBoss) campaign.experimentBossDefeated = true;
  rivals = rivals.filter((rival) => rival !== body);
}

function antiMatterMissileHit(missile, target = player) {
  // Preserve access already earned before missile damage removes mass.
  campaignRegionFor(target);
  const previousMass = target.mass;
  const reducedMass = previousMass * 0.5;
  const targetIsPlayer = target === player;
  const targetName = targetIsPlayer ? "your horizon" : `${target.name || "black hole"} horizon`;
  const minimumMass = targetIsPlayer ? playerMinimumMass : 6.5;
  playMissileHitSound();
  if (reducedMass <= minimumMass) {
    const scoreLoss = targetIsPlayer ? subtractPlayerScore(player.score) : 0;
    target.mass = Math.max(0, reducedMass);
    updateBlackHoleRadius(target);
    addCameraShakeAt(target, 30);
    dangerPulse = Math.max(dangerPulse, 1);
    burstParticles(target, 30);
    if (targetIsPlayer) {
      finish(
        "Destabilizer missile collapsed your horizon",
        scoreLoss > 0 ? `Lost ${scoreLoss.toLocaleString()} score` : missile.alien ? "Alien retaliation" : "Starship retaliation",
      );
    } else {
      removeCollapsedBlackHole(target);
      addEvent(`Destabilizer missile collapsed ${target.name || "a black hole"}.`, missile.alien ? "#c792ff" : "#ff4452");
    }
    return { collapsed: true, target };
  }

  target.mass = reducedMass;
  updateBlackHoleRadius(target);
  if (targetIsPlayer) {
    const scoreLoss = subtractPlayerScore(Math.max(75, player.score * antiMatterMissileScoreLossRatio + (previousMass - target.mass) * 18));
    comboMultiplier = 1;
    comboTimer = 0;
    overgrowthInstability = Math.max(0, overgrowthInstability - 10);
    if (scoreLoss > 0) addEvent(`Destabilizer missile erased ${scoreLoss.toLocaleString()} score.`, missile.alien ? "#c792ff" : "#ff4452");
  }
  addCameraShakeAt(target, 26);
  dangerPulse = Math.max(dangerPulse, 0.95);
  burstParticles(target, 26);
  addEvent(
    `Destabilizer missile stripped ${Math.round(previousMass - target.mass)} mass from ${targetName}.`,
    missile.alien ? "#c792ff" : "#ff4452",
  );
  return { collapsed: false, target };
}

function missileOrbitCapacity(body) {
  const mass = finiteNumber(body?.mass, 0);
  if (mass < 60) return 1;
  if (mass < 150) return 2;
  if (mass < 300) return 3;
  if (mass < 600) return 4;
  return 5;
}

function orbitingCraftedProjectilesFor(owner) {
  return craftedProjectiles.filter((projectile) => !projectile.spent && projectile.orbitOwner === owner);
}

function orbitingOrdnanceFor(owner) {
  return [...capturedMissilesFor(owner), ...orbitingCraftedProjectilesFor(owner)]
    .sort((first, second) => finiteNumber(first.ordnanceOrder, 0) - finiteNumber(second.ordnanceOrder, 0));
}

function ordnanceTangent(ordnance, owner) {
  const spinSign = Math.sign(finiteNumber(owner?.spin, 0)) || Math.sign(owner?.visualSpinSign) || 1;
  return {
    x: -Math.sin(finiteNumber(ordnance?.orbitAngle, 0)) * spinSign,
    y: Math.cos(finiteNumber(ordnance?.orbitAngle, 0)) * spinSign,
  };
}

function ordnanceTangentialSpeed(ordnance, owner) {
  const orbitRadius = Math.max(1, finiteNumber(ordnance?.orbitRadius, finiteNumber(owner?.radius, 0) + finiteNumber(ordnance?.radius, 0) + 34));
  const angularSpeed = 0.72 + Math.abs(finiteNumber(owner?.spin, 0)) * 2.35;
  return angularSpeed * orbitRadius;
}

function ordnanceAimVector(owner, target = null) {
  if (target) {
    const length = Math.hypot(target.x - owner.x, target.y - owner.y) || 1;
    return { x: (target.x - owner.x) / length, y: (target.y - owner.y) / length };
  }
  const cam = camera();
  const dx = pointer.x - (owner.x - cam.x);
  const dy = pointer.y - (owner.y - cam.y);
  const length = Math.hypot(dx, dy) || 1;
  return { x: dx / length, y: dy / length };
}

function selectOrdnanceForAim(owner, target = null) {
  const aim = ordnanceAimVector(owner, target);
  let best = null;
  let bestDot = -Infinity;
  for (const ordnance of orbitingOrdnanceFor(owner)) {
    const tangent = ordnanceTangent(ordnance, owner);
    const dot = tangent.x * aim.x + tangent.y * aim.y;
    if (dot > bestDot) {
      best = ordnance;
      bestDot = dot;
    }
  }
  return { ordnance: best, dot: bestDot, aim };
}

function selectPlayerOrdnanceForReleaseLine() {
  const aim = ordnanceAimVector(player);
  let best = null;
  let bestDot = -Infinity;
  for (const ordnance of orbitingOrdnanceFor(player)) {
    const angle = finiteNumber(ordnance.orbitAngle, 0);
    const radial = { x: Math.cos(angle), y: Math.sin(angle) };
    const dot = radial.x * aim.x + radial.y * aim.y;
    if (dot > bestDot) {
      best = ordnance;
      bestDot = dot;
    }
  }
  return { ordnance: best, dot: bestDot, aim };
}

function ordnanceAlignmentValid(selection) {
  return Boolean(selection?.ordnance) && finiteNumber(selection.dot, -1) >= 0.975;
}

function projectileCraftPreview(body) {
  const held = orbitingOrdnanceFor(body).length;
  const capacity = missileOrbitCapacity(body);
  if (held >= capacity) return { mode: "capacity", affordable: false, held, capacity };
  const buffer = ensureAbsorptionBuffer(body);
  const completeRecipe = Object.entries(craftedProjectileRecipe).every(([effect, count]) => bufferedParticleCount(body, effect) >= count);
  if (completeRecipe) return { mode: "recipe", affordable: true, held, capacity };
  if (buffer.length > 0) return { mode: "partial", affordable: false, held, capacity };
  return {
    mode: "mass",
    affordable: finiteNumber(body?.mass, 0) > craftedProjectileCoreMassCost,
    massCost: craftedProjectileCoreMassCost,
    held,
    capacity,
  };
}

function craftBasicProjectile(body, aimTarget = null) {
  if (!body || blackHoleIsStunned(body)) return false;
  const preview = projectileCraftPreview(body);
  if (!preview.affordable) return false;

  let refundParticles;
  let projectileMass;
  if (preview.mode === "recipe") {
    refundParticles = Object.entries(craftedProjectileRecipe).flatMap(([effect, count]) => removeBufferedParticles(body, effect, count));
    projectileMass = refundParticles.reduce((total, item) => total + Math.max(0, finiteNumber(item.mass, 0)), 0);
  } else {
    body.mass -= craftedProjectileCoreMassCost;
    updateBlackHoleRadius(body);
    projectileMass = craftedProjectileCoreMassCost;
    refundParticles = Array.from({ length: 3 }, () => ({
      effect: "neutral",
      mass: craftedProjectileCoreMassCost / 3,
      remaining: campaignAbsorptionProcessingSeconds,
      duration: campaignAbsorptionProcessingSeconds,
      label: "crafted matter",
    }));
  }

  const aimAngle = body === player
    ? Math.atan2(pointer.y - (height / 2), pointer.x - (width / 2))
    : Math.atan2((aimTarget || body.campaignBlackHoleTarget || player).y - body.y, (aimTarget || body.campaignBlackHoleTarget || player).x - body.x);
  const spinSign = Math.sign(finiteNumber(body.spin, 0)) || Math.sign(body.visualSpinSign) || 1;
  const projectile = {
    kind: "craftedProjectile",
    x: body.x,
    y: body.y,
    vx: body.vx,
    vy: body.vy,
    mass: Math.max(1, projectileMass),
    radius: clamp(5 + Math.sqrt(Math.max(1, projectileMass)) * 0.72, 7, 13),
    color: "#84d7ff",
    orbitOwner: body,
    craftedBy: body,
    orbitAngle: aimAngle + Math.PI * spinSign,
    orbitRadius: body.radius + 48,
    ordnanceOrder: nextOrdnanceOrder++,
    refundParticles,
    launchGravityGrace: 0,
    spent: false,
    phase: 0,
  };
  craftedProjectiles.push(projectile);
  body.projectileCraftCooldown = randomBetween(5.5, 8.5);
  body.ordnanceLaunchTimer = Math.max(finiteNumber(body.ordnanceLaunchTimer, 0), randomBetween(1.2, 2.2));
  addEvent(`${body === player ? "You crafted" : `${body.name} crafted`} a basic projectile.`, body === player ? "#84d7ff" : body.color);
  return projectile;
}

function craftPlayerProjectile() {
  if (!running || paused || endState || !campaignCombatRulesEnabled()) return false;
  const projectile = craftBasicProjectile(player);
  if (projectile) {
    playAbilitySound("pulse");
    updateAbsorptionBufferHud();
  }
  return Boolean(projectile);
}

function ensureMissileState(missile) {
  if (!missile.state) {
    missile.state = missile.capturedBy ? "captured" : missile.launchedBy ? "relaunched" : "tracking";
  }
  return missile.state;
}

function startDisruptedMissileFuse(missile) {
  if (!Number.isFinite(missile.fuseTime)) missile.fuseTime = disruptedMissileFuseDuration;
  missile.fuseDuration = disruptedMissileFuseDuration;
  missile.disrupted = true;
}

function swallowDisruptedMissile(missile, owner) {
  if (!missile.disrupted || missile.consumed) return false;
  missile.consumed = true;
  missile.capturedBy = null;
  missile.launchedBy = null;
  missile.state = "spent";
  const buffered = captureIntoAbsorptionBuffer(owner, { ...missile, kind: "missile", spinMassEffect: "neutral" }, swallowedMissileMass, "neutral");
  if (!buffered) {
    owner.mass += swallowedMissileMass;
    updateBlackHoleRadius(owner);
  }
  burstParticles(missile, 10);
  const verb = buffered ? "buffered" : "absorbed";
  addEvent(`${owner === player ? `You ${verb}` : `${owner.name} ${verb}`} a disrupted missile worth ${swallowedMissileMass} mass.`, owner === player ? "#75f6d0" : owner.color);
  return true;
}

function detonateDisruptedMissile(missile) {
  shatterAntiMatterMissile(missile);
  gravitationalWaveBlast(missile, 460, disruptedMissileBlastRadius, { noFragments: true });
  const affected = [player, ...rivals];
  for (const body of affected) {
    const dist = distance(missile, body);
    if (dist > disruptedMissileBlastRadius + body.radius) continue;
    const proximity = clamp(1 - Math.max(0, dist - body.radius) / disruptedMissileBlastRadius, 0, 1);
    const ratio = disruptedMissileEdgeDamage + (disruptedMissileCenterDamage - disruptedMissileEdgeDamage) * proximity;
    const loss = drainBodyMass(body, body.mass * ratio, "#ff7a70");
    if (body === player && player.mass <= 6.5) finish("Event horizon collapsed", "Destabilizer blast");
    if (body !== player && body.mass <= 6.5) removeCollapsedBlackHole(body);
    if (loss > 0) addEvent(`${body === player ? "You lost" : `${body.name} lost`} ${Math.round(loss)} mass in a missile blast.`, "#ff7a70");
  }
  addCameraShakeAt(missile, 22);
  dangerPulse = Math.max(dangerPulse, 1);
  playMissileHitSound();
}

function ejectMissileImpactFragments(entity, count, totalMass) {
  const effect = spinMassEffectFor(entity);
  const fragmentMass = Math.max(1, totalMass / Math.max(1, count));
  for (let index = 0; index < count; index += 1) {
    const fragmentEffect = effect === "neutral" ? "neutral" : index % 5 === 4 ? "neutral" : effect;
    ejectMassFragment(entity, fragmentMass, fragmentEffect);
  }
}

function missileImpactStrength(missile) {
  return missile.disrupted ? 0.4 : 1;
}

function resolveMissileEntityImpact(missile, entity) {
  if (!entity || isStarLikeEntity(entity)) return false;
  const strength = missileImpactStrength(missile);
  const largeBody = ["planet", "ringedPlanet", "gasGiant"].includes(entity.kind) && entity.radius >= 60;
  const mediumBody = ["moon", "planet", "ringedPlanet", "gasGiant"].includes(entity.kind);

  if (largeBody) {
    entity.missileIntegrityMax = finiteNumber(entity.missileIntegrityMax, 3);
    entity.missileIntegrity = finiteNumber(entity.missileIntegrity, entity.missileIntegrityMax);
    entity.originalRadius = finiteNumber(entity.originalRadius, entity.radius);
    const integrityDamage = strength >= 1 ? 2 : 1;
    entity.missileIntegrity = Math.max(0, entity.missileIntegrity - integrityDamage);
    const shedMass = Math.min(entity.mass * (strength >= 1 ? 0.22 : 0.11), entity.mass - 4);
    entity.mass = Math.max(4, entity.mass - shedMass);
    entity.radius = entity.originalRadius * (0.72 + 0.28 * (entity.missileIntegrity / entity.missileIntegrityMax));
    ejectMissileImpactFragments(entity, strength >= 1 ? 7 : 4, Math.max(4, shedMass * 0.65));
    burstParticles(entity, 24);
    if (entity.missileIntegrity > 0) {
      addEvent(`${entity.solarLabel || labelForKind(entity.kind)} fractured: ${entity.missileIntegrity}/${entity.missileIntegrityMax} integrity.`, "#ffcf5a");
      return true;
    }
  }

  const fragmentCount = mediumBody ? (strength >= 1 ? 12 : 8) : strength >= 1 ? 7 : 4;
  ejectMissileImpactFragments(entity, fragmentCount, Math.max(2, entity.mass * (mediumBody ? 0.7 : 0.45)));
  burstParticles(entity, mediumBody ? 30 : 18);
  if (isSatelliteEntity(entity)) handleSatelliteAlert(entity);
  entities = entities.filter((candidate) => candidate !== entity);
  addEvent(`${entity.solarLabel || labelForKind(entity.kind)} was ${mediumBody ? "shattered" : "destroyed"} by a missile.`, "#ff7a70");
  return true;
}

function updateOrdnanceOrbits(dt) {
  for (const owner of [player, ...rivals]) {
    const held = orbitingOrdnanceFor(owner);
    if (held.length <= 0) continue;
    const spinSign = Math.sign(finiteNumber(owner.spin, 0)) || Math.sign(owner.visualSpinSign) || 1;
    const angularSpeed = (0.72 + Math.abs(finiteNumber(owner.spin, 0)) * 2.35) * spinSign;
    if (!Number.isFinite(owner.ordnanceOrbitPhase)) owner.ordnanceOrbitPhase = finiteNumber(held[0].orbitAngle, 0);
    owner.ordnanceOrbitPhase += angularSpeed * dt;
    held.forEach((ordnance, index) => {
      const targetAngle = owner.ordnanceOrbitPhase + (index / held.length) * Math.PI * 2;
      const currentAngle = finiteNumber(ordnance.orbitAngle, targetAngle);
      const angleDelta = Math.atan2(Math.sin(targetAngle - currentAngle), Math.cos(targetAngle - currentAngle));
      ordnance.orbitAngle = currentAngle + angleDelta * Math.min(1, dt * 7);
      ordnance.orbitRadius = owner.radius + ordnance.radius + 34;
      ordnance.x = owner.x + Math.cos(ordnance.orbitAngle) * ordnance.orbitRadius;
      ordnance.y = owner.y + Math.sin(ordnance.orbitAngle) * ordnance.orbitRadius;
      ordnance.vx = owner.vx;
      ordnance.vy = owner.vy;
    });
  }
}

function applyReleasedOrdnanceGravity(ordnance, dt) {
  ordnance.launchGravityGrace = Math.max(0, finiteNumber(ordnance.launchGravityGrace, 0) - dt);
  if (ordnance.launchGravityGrace > 0) return;
  for (const body of [player, ...rivals]) {
    if ((body.formationTimer || 0) > 0) continue;
    const dist = Math.max(1, distance(ordnance, body));
    const pullRange = body.radius * 10 + 460;
    if (dist > pullRange) continue;
    const force = (1 - dist / pullRange) * (150 + body.mass * 1.35);
    ordnance.vx += ((body.x - ordnance.x) / dist) * force * dt;
    ordnance.vy += ((body.y - ordnance.y) / dist) * force * dt;
  }
}

function returnCraftedProjectileToBuffer(projectile, owner) {
  if (!projectile || projectile.spent || projectile.craftedBy !== owner) return false;
  const batch = projectile.refundParticles.map((item) => ({
    ...item,
    remaining: campaignAbsorptionProcessingSeconds,
    duration: campaignAbsorptionProcessingSeconds,
  }));
  const result = tryStoreAbsorptionBatch(owner, batch);
  if (!result.stored) {
    owner.absorptionBufferOverflow = 1.1;
    result.overflow.forEach((item, index) => queueAbsorptionEjection(owner, item, index, result.overflow.length));
    addEvent(`${owner === player ? "Your" : `${owner.name}'s`} recalled projectile overflowed the buffer.`, owner === player ? "#ff7a70" : owner.color);
  } else {
    addEvent(`${owner === player ? "Your" : `${owner.name}'s`} crafted projectile returned to the buffer.`, owner === player ? "#84d7ff" : owner.color);
  }
  projectile.spent = true;
  burstParticles(projectile, 10);
  return true;
}

function resolveCraftedProjectileBlackHoleImpact(projectile, target) {
  if (target === projectile.craftedBy) return returnCraftedProjectileToBuffer(projectile, target);
  const damage = Math.max(craftedProjectileMinimumDamage, target.mass * craftedProjectileBlackHoleDamageRatio);
  const loss = drainBodyMass(target, damage, projectile.color);
  projectileImpactEffects.push({ x: target.x, y: target.y, radius: target.radius, damage: loss, life: 1.15, maxLife: 1.15, color: "#ff7a70" });
  projectile.spent = true;
  burstParticles(projectile, 16);
  addCameraShakeAt(projectile, 12);
  addEvent(`${target === player ? "You lost" : `${target.name} lost`} ${Math.round(loss)} mass to a crafted projectile.`, projectile.craftedBy === player ? "#84d7ff" : projectile.craftedBy?.color || "#ff7a70");
  if (target.mass <= 0) triggerCampaignBlackHoleDeath(target, "mass");
  return true;
}

function resolveCraftedProjectileEntityImpact(projectile, entity) {
  if (entity.campaignApexCollapse && isTargetableStar(entity)) {
    damageStarWithMissile(entity, { ...projectile, disrupted: false });
    projectile.spent = true;
    projectileImpactEffects.push({
      x: entity.x,
      y: entity.y,
      radius: entity.radius,
      damage: 1,
      life: 1.15,
      maxLife: 1.15,
      color: "#ffcf5a",
    });
    addEvent(`Starbreaker impact: ${Math.max(0, entity.stellarStability)}/${entity.stellarStabilityMax} crown stability.`, "#ffcf5a");
    return true;
  }
  const originalMass = Math.max(1, finiteNumber(entity.mass, 1));
  const removedMass = Math.min(entity.mass, Math.max(2, projectile.mass * 0.7));
  entity.mass = Math.max(0, entity.mass - removedMass);
  if (isStarLikeEntity(entity)) {
    entity.stellarLuminosity = Math.max(0.2, finiteNumber(entity.stellarLuminosity, 1) - Math.max(0.08, removedMass / originalMass * 0.35));
  }
  projectileImpactEffects.push({
    x: entity.x,
    y: entity.y,
    radius: entity.radius,
    damage: removedMass,
    life: 1.15,
    maxLife: 1.15,
    color: isStarLikeEntity(entity) ? "#ffcf5a" : "#84d7ff",
  });
  projectile.spent = true;
  ejectMissileImpactFragments(entity, entity.mass <= 0 ? 5 : 3, Math.max(2, removedMass * 0.65));
  burstParticles(entity, 14);
  if (entity.mass <= 0 || entity.radius <= projectile.radius * 1.5) {
    entities = entities.filter((candidate) => candidate !== entity);
  } else {
    entity.radius = Math.max(3, entity.radius * Math.sqrt(Math.max(0.1, 1 - removedMass / Math.max(removedMass + entity.mass, 1))));
  }
  addEvent(`${entity.solarLabel || labelForKind(entity.kind)} was struck by a crafted projectile.`, "#84d7ff");
  return true;
}

function applyPulseToCraftedProjectiles(owner, pulseRange, baseForce = 520) {
  for (const projectile of craftedProjectiles) {
    if (projectile.spent || projectile.orbitOwner) continue;
    const dist = Math.max(1, distance(owner, projectile));
    if (dist > pulseRange + projectile.radius) continue;
    const awayX = (projectile.x - owner.x) / dist;
    const awayY = (projectile.y - owner.y) / dist;
    const outwardSpeed = Math.max(0, projectile.vx * awayX + projectile.vy * awayY);
    const force = (1 - dist / (pulseRange + projectile.radius)) * baseForce + outwardSpeed * 1.2;
    projectile.vx += ((owner.x - projectile.x) / dist) * force;
    projectile.vy += ((owner.y - projectile.y) / dist) * force;
  }
}

function updateCraftedProjectiles(dt) {
  projectileImpactEffects = projectileImpactEffects
    .map((effect) => ({ ...effect, life: effect.life - dt }))
    .filter((effect) => effect.life > 0);
  craftedProjectiles = craftedProjectiles.filter((projectile) => {
    if (projectile.spent) return false;
    if (projectile.orbitOwner) {
      if (projectile.orbitOwner !== player && !rivals.includes(projectile.orbitOwner)) return false;
      return true;
    }

    applyReleasedOrdnanceGravity(projectile, dt);
    projectile.x += projectile.vx * dt;
    projectile.y += projectile.vy * dt;
    projectile.phase += dt * 5;
    resolveWorldBounds(projectile, projectile.radius, 0.72);

    const hitBlackHole = [player, ...rivals].find((body) =>
      (body.formationTimer || 0) <= 0 && distance(projectile, body) <= body.radius + projectile.radius + 5
    );
    if (hitBlackHole) {
      resolveCraftedProjectileBlackHoleImpact(projectile, hitBlackHole);
      return false;
    }
    const hitEntity = entities.find((entity) => distance(projectile, entity) <= entity.radius + projectile.radius);
    if (hitEntity) {
      resolveCraftedProjectileEntityImpact(projectile, hitEntity);
      return false;
    }
    return true;
  });
}

function startStellarSwallowAnimation(source, target = player) {
  const dx = target.x - source.x;
  const dy = target.y - source.y;
  const baseAngle = Math.atan2(dy, dx);
  const distanceToTarget = Math.max(1, Math.hypot(dx, dy));
  const strandCount = clamp(Math.round(source.radius / 4) + 8, 12, 26);
  swallowAnimations.push({
    stellar: true,
    x: source.x,
    y: source.y,
    target,
    targetX: target.x,
    targetY: target.y,
    sourceRadius: Math.max(12, source.radius),
    targetRadius: Math.max(8, target.radius || player.radius),
    color: source.color || "#ffcf5a",
    life: 1.25,
    maxLife: 1.25,
    spin: finiteNumber(target.spin, finiteNumber(player.spin, 0.5)) * 0.7,
    strands: Array.from({ length: strandCount }, (_, index) => ({
      angle: baseAngle + randomBetween(-0.38, 0.38),
      distance: randomBetween(source.radius * 0.15, Math.max(source.radius * 1.1, distanceToTarget * 0.24)),
      bend: randomBetween(-0.38, 0.38),
      width: randomBetween(1.4, 4.2) * (1 - Math.abs(index - strandCount / 2) / strandCount * 0.3),
      delay: randomBetween(0, 0.12),
      sparkle: 0,
    })),
  });
}

function startEntityConsumptionAnimation(source, target = player) {
  if (isStarLikeEntity(source)) {
    startStellarSwallowAnimation(source, target);
    return "stellar";
  }
  startSwallowAnimation(source, target);
  return "solid";
}

function updateHunterMissiles(dt) {
  updateOrdnanceOrbits(dt);
  updateCraftedProjectiles(dt);
  for (const rival of rivals) rival.repulsionCooldown = Math.max(0, (rival.repulsionCooldown || 0) - dt);
  hunterMissiles = hunterMissiles.filter((missile) => {
    if (missile.consumed) return false;
    ensureMissileState(missile);
    missile.life -= dt;
    missile.age = (missile.age || 0) + dt;
    if (missile.disrupted) {
      missile.fuseTime = Math.max(0, finiteNumber(missile.fuseTime, disruptedMissileFuseDuration) - dt);
      missile.beepTimer = finiteNumber(missile.beepTimer, 0) - dt;
      if (missile.beepTimer <= 0) {
        const fuseRatio = clamp(missile.fuseTime / disruptedMissileFuseDuration, 0, 1);
        missile.beepTimer = 0.12 + fuseRatio * 0.72;
        if (distance(missile, player) < 1400) {
          playTone(420 + (1 - fuseRatio) * 520, 0.055, { endFrequency: 500 + (1 - fuseRatio) * 620, type: "square", gain: 0.025 });
        }
      }
      if (missile.fuseTime <= 0) {
        detonateDisruptedMissile(missile);
        return false;
      }
    }

    if (missile.state === "stalled") {
      missile.stallElapsed = finiteNumber(missile.stallElapsed, 0) + dt;
      if (missile.stallElapsed < 0.42) {
        const damping = Math.pow(0.82, dt * 60);
        missile.vx *= damping;
        missile.vy *= damping;
      }
      const attractors = [player, ...rivals].filter((body) => (body.formationTimer || 0) <= 0);
      for (const body of attractors) {
        const dist = Math.max(1, distance(missile, body));
        const pullRange = body.radius * 10 + 460;
        if (dist > pullRange) continue;
        if (dist <= body.radius + missile.radius + 8) {
          swallowDisruptedMissile(missile, body);
          return false;
        }
        const force = (1 - dist / pullRange) * (190 + body.mass * 1.7);
        missile.vx += ((body.x - missile.x) / dist) * force * dt;
        missile.vy += ((body.y - missile.y) / dist) * force * dt;
      }
      missile.x += missile.vx * dt;
      missile.y += missile.vy * dt;
      return true;
    }

    if (missile.capturedBy) {
      const owner = missile.capturedBy;
      if (owner !== player && !rivals.includes(owner)) return false;
      missile.orbitTime = missile.fuseTime;
      return true;
    }

    if (missile.launchedBy) {
      applyReleasedOrdnanceGravity(missile, dt);
      const interceptor = rivals.find((rival) =>
        rival !== missile.launchedBy &&
        (rival.formationTimer || 0) <= 0 &&
        (rival.repulsionCooldown || 0) <= 0 &&
        missileCaptureProfile(missile, rival).active
      );
      if (interceptor) {
        if (payRivalMissileRepulsionCost(interceptor)) {
          interceptor.repulsionCooldown = abilities.repulsion.maxCooldown;
          addEvent(`${interceptor.name} countered a relaunched missile.`, interceptor.color);
          if (captureDestabilizerMissile(missile, interceptor)) return true;
          deflectAntiMatterMissile(missile, interceptor.radius * 8.2 + 360, interceptor);
          return true;
        }
      }
      for (const entity of entities) {
        if (!isTargetableStar(entity)) continue;
        if (distance(missile, entity) > entity.radius + missile.radius) continue;
        if (damageStarWithMissile(entity, missile)) return false;
      }
      const targets = [player, ...rivals].filter((body) => body !== missile.launchedBy);
      const target = targets.find((body) => distance(missile, body) <= body.radius + missile.radius + 8);
      if (target) {
        detonateDisruptedMissile(missile);
        return false;
      }
      if (hunterCraft && distance(missile, hunterCraft) <= hunterCraft.radius + missile.radius) {
        damageHunterCraft(80, missile.launchedBy, "missile");
        return false;
      }
      const struckEntity = entities.find((entity) =>
        !isStarLikeEntity(entity) && distance(missile, entity) <= entity.radius + missile.radius
      );
      if (struckEntity) {
        resolveMissileEntityImpact(missile, struckEntity);
        return false;
      }
      const struckBeam = defenseBeams.find((beam) => distance(missile, beam) <= (beam.radius || 24) + missile.radius);
      if (struckBeam) {
        defenseBeams = defenseBeams.filter((beam) => beam !== struckBeam);
        burstParticles(struckBeam, 20);
        addEvent("Relaunched missile destroyed a defense node.", "#75f6d0");
        return false;
      }
      missile.x += missile.vx * dt;
      missile.y += missile.vy * dt;
      return true;
    }

    if (!tutorialActive) {
      const interceptor = rivals.find((rival) =>
        (rival.formationTimer || 0) <= 0 &&
        (rival.repulsionCooldown || 0) <= 0 &&
        missileCaptureProfile(missile, rival).active
      );
      if (interceptor) {
        if (payRivalMissileRepulsionCost(interceptor)) {
          interceptor.repulsionCooldown = abilities.repulsion.maxCooldown;
          addEvent(`${interceptor.name} timed Repulsion to capture a missile.`, interceptor.color);
          if (captureDestabilizerMissile(missile, interceptor)) return true;
          deflectAntiMatterMissile(missile, interceptor.radius * 8.2 + 360, interceptor);
          return true;
        }
      }
    }

    const dist = Math.max(1, distance(missile, player));
    missile.closestDist = Math.min(missile.closestDist ?? Infinity, dist);

    const hitTarget = missileHitTarget(missile);
    if (hitTarget) {
      antiMatterMissileHit(missile, hitTarget);
      return false;
    }

    const struckEntity = entities.find((entity) =>
      !isStarLikeEntity(entity) && distance(missile, entity) <= entity.radius + missile.radius
    );
    if (struckEntity) {
      resolveMissileEntityImpact(missile, struckEntity);
      return false;
    }
    const struckStar = entities.find((entity) =>
      isTargetableStar(entity) && distance(missile, entity) <= entity.radius + missile.radius
    );
    if (struckStar) {
      damageStarWithMissile(struckStar, missile);
      return false;
    }
    if (hunterCraft && distance(missile, hunterCraft) <= hunterCraft.radius + missile.radius) {
      damageHunterCraft(100, null, "missile");
      return false;
    }
    const struckBeam = defenseBeams.find((beam) => distance(missile, beam) <= (beam.radius || 24) + missile.radius);
    if (struckBeam) {
      defenseBeams = defenseBeams.filter((beam) => beam !== struckBeam);
      burstParticles(struckBeam, 20);
      addEvent("A tracking missile destroyed a defense node.", "#ff7a70");
      return false;
    }

    const dx = (player.x - missile.x) / dist;
    const dy = (player.y - missile.y) / dist;
    missile.deflectGrace = Math.max(0, (missile.deflectGrace || 0) - dt);
    if (missile.deflectGrace <= 0) {
      missile.vx += dx * missile.turn * dt;
      missile.vy += dy * missile.turn * dt;
    }
    const speed = Math.max(1, Math.hypot(missile.vx, missile.vy));
    const targetSpeed = missile.speed;
    missile.vx = (missile.vx / speed) * Math.min(targetSpeed, speed + missile.turn * dt);
    missile.vy = (missile.vy / speed) * Math.min(targetSpeed, speed + missile.turn * dt);
    missile.x += missile.vx * dt;
    missile.y += missile.vy * dt;
    dangerPulse = dist < 560 ? Math.max(dangerPulse, 0.62) : dangerPulse;

    return true;
  });
}

function shatterAntiMatterMissile(missile) {
  const pieces = missile.alien ? 16 : 12;
  for (let i = 0; i < pieces; i += 1) {
    const angle = (i / pieces) * Math.PI * 2 + randomBetween(-0.22, 0.22);
    const speed = randomBetween(120, 360);
    particles.push({
      x: missile.x,
      y: missile.y,
      vx: missile.vx * 0.18 + Math.cos(angle) * speed,
      vy: missile.vy * 0.18 + Math.sin(angle) * speed,
      life: randomBetween(0.28, 0.72),
      maxLife: 0.72,
      color: missile.alien ? "#c792ff" : "#ff4452",
      radius: randomBetween(1.5, 4.2),
    });
  }
}

function updateDefenseBeams(dt) {
  if (tutorialActive) return;
  if (!defenseBeams.length || endState) return;

  for (const beam of defenseBeams) {
    beam.phase += dt * 2.4;
    beam.beamLife = Math.max(0, beam.beamLife - dt);

    if (earthDefenseOffline) {
      beam.charge = 0;
      continue;
    }

    beam.cooldown = Math.max(0, beam.cooldown - dt);
    const dist = distance(player, beam);
    if (dist < beam.range && beam.cooldown <= 0) {
      beam.charge += dt;
      dangerPulse = Math.max(dangerPulse, 0.28 + beam.charge * 0.22);
    } else {
      beam.charge = Math.max(0, beam.charge - dt * 1.7);
    }

    if (beam.charge >= defenseBeamChargeTime) {
      beam.beamLife = 0.38;
      beam.beamEnd = { x: player.x, y: player.y };
      addCameraShakeAt(player, 24);
      finish("Defense beam erased your horizon", "Solar defense grid");
      return;
    }
  }
}

function triggerPulse() {
  if (!running || paused || blackHoleIsStunned(player) || abilities.pulse.cooldown > 0) return false;

  const payment = payCampaignAbilityCost(player, "pulse");
  if (!payment.paid) {
    if (payment.lethal) triggerCampaignBlackHoleDeath(player, "mass");
    return false;
  }

  abilities.pulse.cooldown = abilities.pulse.maxCooldown * (campaignExperimentActive("feast") ? 0.72 : 1);
  abilities.pulse.active = 0.38;
  addCameraShakeAt(player, 8);
  addEvent("Gravity pulse released.", "#75f6d0");
  playPulseSound();

  const pulseRange = player.radius * 10 + 420;
  for (const entity of entities) {
    const dist = Math.max(1, distance(player, entity));
    if (dist > pulseRange || entity.mass > player.mass * 1.35) continue;

    const force = (1 - dist / pulseRange) * 520;
    entity.vx += ((player.x - entity.x) / dist) * force;
    entity.vy += ((player.y - entity.y) / dist) * force;
  }

  applyPulseToCraftedProjectiles(player, pulseRange, 520);

  for (const rival of rivals) {
    const dist = Math.max(1, distance(player, rival));
    if (dist > pulseRange + rival.radius) continue;

    const disruption = clamp(1 - dist / (pulseRange + rival.radius), 0, 1);
    const beforeSpin = finiteNumber(rival.spin, 0);
    rival.spin = clamp(beforeSpin * (1 - disruption * 0.55) - (Math.sign(beforeSpin) || 0) * disruption * 0.12, -maximumBlackHoleSpin, maximumBlackHoleSpin);
    rival.phase += disruption * 1.8;
    if (Math.abs(beforeSpin - rival.spin) > 0.08) {
      addEvent(`Pulse disrupted ${rival.name} rival spin.`, rival.color);
    }
  }

  return true;
}

function deflectAntiMatterMissile(missile, burstRange, owner = player) {
  const dist = Math.max(1, distance(owner, missile));
  const nx = (missile.x - owner.x) / dist;
  const ny = (missile.y - owner.y) / dist;
  const tangentSign = Math.sign(owner.spin) || owner.visualSpinSign || 1;
  const tangentX = -ny * tangentSign;
  const tangentY = nx * tangentSign;
  const speed = Math.max(120, Math.hypot(missile.vx, missile.vy));
  const approach = clamp(-((missile.vx / speed) * nx + (missile.vy / speed) * ny), 0, 1);
  const falloff = clamp(1 - dist / burstRange, 0, 1);
  const redirect = speed * (0.45 + approach * 0.45 + falloff * 0.35);

  missile.vx += nx * redirect + tangentX * redirect * 0.24;
  missile.vy += ny * redirect + tangentY * redirect * 0.24;
  missile.state = "stalled";
  missile.capturedBy = null;
  missile.launchedBy = null;
  missile.stallElapsed = 0;
  missile.turn = 0;
  startDisruptedMissileFuse(missile);
  missile.deflectGrace = Math.max(missile.deflectGrace || 0, 0.72 + falloff * 0.4);
  missile.life = Math.max(missile.life, disruptedMissileFuseDuration + 1);
  missile.closestDist = Infinity;

  particles.push({
    x: missile.x,
    y: missile.y,
    vx: nx * randomBetween(80, 180) + tangentX * randomBetween(-55, 55),
    vy: ny * randomBetween(80, 180) + tangentY * randomBetween(-55, 55),
    life: randomBetween(0.22, 0.42),
    maxLife: 0.42,
    radius: randomBetween(2, 4),
    color: missile.alien ? "#c792ff" : "#ff4452",
  });
}

function capturedMissilesFor(owner) {
  return hunterMissiles.filter((missile) => !missile.consumed && missile.capturedBy === owner);
}

function missileCaptureProfile(missile, owner) {
  const dist = Math.max(1, distance(missile, owner));
  const nx = (missile.x - owner.x) / dist;
  const ny = (missile.y - owner.y) / dist;
  const relativeVx = missile.vx - finiteNumber(owner.vx, 0);
  const relativeVy = missile.vy - finiteNumber(owner.vy, 0);
  const radialSpeed = relativeVx * nx + relativeVy * ny;
  const innerRadius = owner.radius + missile.radius + 34;
  const targetWindowSeconds = 0.75;
  const outerRadius = innerRadius + clamp(Math.abs(radialSpeed) * targetWindowSeconds, 118, 260);
  return {
    active: radialSpeed < -55 && dist >= innerRadius && dist <= outerRadius,
    dist,
    innerRadius,
    outerRadius,
    radialSpeed,
  };
}

function captureDestabilizerMissile(missile, owner) {
  if (missile.capturedBy || missile.state === "stalled") return false;
  const held = orbitingOrdnanceFor(owner);
  if (held.length >= missileOrbitCapacity(owner)) return false;

  missile.capturedBy = owner;
  missile.launchedBy = null;
  missile.state = "captured";
  startDisruptedMissileFuse(missile);
  missile.orbitAngle = Math.atan2(missile.y - owner.y, missile.x - owner.x);
  missile.orbitRadius = owner.radius + missile.radius + 34;
  missile.ordnanceOrder = nextOrdnanceOrder++;
  missile.orbitTime = missile.fuseTime;
  missile.life = Math.max(missile.life, disruptedMissileFuseDuration + 1);
  missile.turn = 0;
  missile.missed = false;
  missile.deflectGrace = 0;
  if (owner === player) {
    if (campaign.active) campaign.capturedMissiles += 1;
    addEvent("Destabilizer missile captured. Press F or Launch to fire it.", "#ffcf5a");
  } else {
    owner.ordnanceLaunchTimer = randomBetween(1.8, 3.4);
    owner.missileLaunchTarget = campaign.collapsibleStar && entities.includes(campaign.collapsibleStar) && Math.random() < 0.42
      ? campaign.collapsibleStar
      : player;
    addEvent(`${owner.name} is aiming a captured missile at ${owner.missileLaunchTarget === player ? "you" : "the unstable star"}.`, owner.color);
  }
  return true;
}

function payRivalMissileRepulsionCost(interceptor) {
  if (campaign.active) {
    const payment = payCampaignAbilityCost(interceptor, "repulsion");
    if (!payment.paid && payment.lethal) triggerCampaignBlackHoleDeath(interceptor, "mass");
    return payment.paid;
  }
  const cost = Math.min(interceptor.mass - playerMinimumMass, interceptor.mass * repulsionMassCostRatio);
  if (cost <= 0) return false;
  interceptor.mass -= cost;
  updateBlackHoleRadius(interceptor);
  return true;
}

function launchCapturedMissile(owner, selectedMissile = null) {
  if (!running || paused || endState) return false;
  const missile = selectedMissile || capturedMissilesFor(owner)[0];
  if (!missile) return false;
  if (owner === player) {
    if (campaign.active) campaign.launchedMissiles += 1;
    addEvent("Captured missile launched on a ballistic path.", "#ffcf5a");
  } else {
    addEvent(`${owner.name} launched its captured missile.`, owner.color);
  }

  const tangent = ordnanceTangent(missile, owner);
  const orbitalSpeed = ordnanceTangentialSpeed(missile, owner);
  missile.capturedBy = null;
  missile.launchedBy = owner;
  missile.state = "relaunched";
  startDisruptedMissileFuse(missile);
  missile.vx = tangent.x * orbitalSpeed + finiteNumber(owner.vx, 0);
  missile.vy = tangent.y * orbitalSpeed + finiteNumber(owner.vy, 0);
  missile.launchGravityGrace = craftedProjectileGravityGrace;
  missile.life = Math.max(missile.fuseTime, 0.25);
  missile.age = 0;
  missile.turn = 0;
  playMissileLaunchSound();
  return true;
}

function launchCraftedProjectile(owner, projectile) {
  if (!projectile || projectile.orbitOwner !== owner || projectile.spent) return false;
  const tangent = ordnanceTangent(projectile, owner);
  const orbitalSpeed = ordnanceTangentialSpeed(projectile, owner);
  projectile.orbitOwner = null;
  projectile.launchedBy = owner;
  projectile.vx = tangent.x * orbitalSpeed + finiteNumber(owner.vx, 0);
  projectile.vy = tangent.y * orbitalSpeed + finiteNumber(owner.vy, 0);
  projectile.launchGravityGrace = craftedProjectileGravityGrace;
  addEvent(`${owner === player ? "You launched" : `${owner.name} launched`} a crafted projectile.`, owner === player ? "#84d7ff" : owner.color);
  playMissileLaunchSound();
  return true;
}

function ejectOrbitingOrdnance(owner, target = null) {
  if (!running || paused || endState || blackHoleIsStunned(owner)) return false;
  const selection = owner === player ? selectPlayerOrdnanceForReleaseLine() : selectOrdnanceForAim(owner, target);
  if (!selection.ordnance) return false;
  if (owner === player && !ordnanceAlignmentValid(selection)) return false;
  if (selection.ordnance.kind === "craftedProjectile") return launchCraftedProjectile(owner, selection.ordnance);
  return launchCapturedMissile(owner, selection.ordnance);
}

function targetableStellarClass(star) {
  if (star.stellarClass) return star.stellarClass;
  if (star.mass < 450) return "low";
  if (star.mass < 600) return "sunLike";
  if (star.mass < 720) return "massive";
  return "veryMassive";
}

function defaultStellarStability(stellarClass) {
  return { low: 2, sunLike: 3, massive: 4, veryMassive: 5 }[stellarClass] || 3;
}

function isTargetableStar(entity) {
  return entity?.kind === "star" || entity?.kind === "binaryStar";
}

function damageStarWithMissile(star, missile) {
  if (!isTargetableStar(star) || star.stellarDeathPending || !entities.includes(star)) return false;
  star.stellarClass = targetableStellarClass(star);
  star.stellarStabilityMax = finiteNumber(star.stellarStabilityMax, defaultStellarStability(star.stellarClass));
  star.stellarStability = finiteNumber(star.stellarStability, star.stellarStabilityMax);
  star.originalRadius = finiteNumber(star.originalRadius, star.radius);
  star.originalMass = finiteNumber(star.originalMass, star.mass);
  star.originalColor = star.originalColor || star.color;
  star.stellarImpactCount = finiteNumber(star.stellarImpactCount, 0) + 1;
  const damage = missile.disrupted ? 1 : 2;
  star.stellarStability = Math.max(0, star.stellarStability - damage);
  const ratio = star.stellarStability / star.stellarStabilityMax;
  star.stellarLuminosity = 0.28 + ratio * 0.72;
  star.radius = star.originalRadius * (0.72 + ratio * 0.28);
  burstParticles(star, 28);
  ejectMissileImpactFragments(star, missile.disrupted ? 4 : 7, Math.max(8, star.originalMass * (missile.disrupted ? 0.025 : 0.05)));
  addCameraShakeAt(star, 18);
  if (star.stellarStability > 0) {
    addEvent(`${star.solarLabel || "Star"} destabilized: ${star.stellarStability}/${star.stellarStabilityMax} stability.`, "#ffcf5a");
    return true;
  }
  star.stellarDeathPending = true;
  pendingStellarCollapses.push({ star, timer: 1.8, duration: 1.8, vx: missile.vx, vy: missile.vy, stellarClass: star.stellarClass });
  addEvent(`${star.solarLabel || "Star"} reached critical instability.`, "#ff7a70");
  return true;
}

function createWhiteDwarfRemnant(star) {
  const remnant = makeFixedEntity({
    label: `${star.solarLabel || "Star"} Remnant`,
    kind: "whiteDwarf",
    x: star.x,
    y: star.y,
    vx: star.vx * 0.2,
    vy: star.vy * 0.2,
    mass: Math.max(12, star.originalMass * 0.12),
    radius: clamp(star.originalRadius * 0.24, 16, 34),
    color: star.stellarClass === "low" ? "#edf4ff" : "#a6d8ff",
    spin: star.spin,
  });
  remnant.spinMassEffect = "neutral";
  entities.push(remnant);
  addEvent(`${star.solarLabel || "Star"} shed its shell and left a white dwarf.`, "#a6d8ff");
}

function applySupernovaShockwave(star) {
  const radius = 600;
  for (const body of [player, ...rivals]) {
    const dist = distance(star, body);
    if (dist > radius + body.radius) continue;
    const proximity = clamp(1 - Math.max(0, dist - body.radius) / radius, 0, 1);
    const ratio = 0.03 + 0.09 * proximity;
    drainBodyMass(body, body.mass * ratio, "#ffcf5a");
  }
  gravitationalWaveBlast(star, 920, radius);
}

function createNeutronStarRemnant(star) {
  applySupernovaShockwave(star);
  entities.push(makeFixedEntity({
    label: `${star.solarLabel || "Star"} Pulsar`,
    kind: "neutronStar",
    x: star.x,
    y: star.y,
    vx: star.vx * 0.15,
    vy: star.vy * 0.15,
    mass: Math.max(120, star.originalMass * 0.35),
    radius: clamp(star.originalRadius * 0.32, 30, 52),
    color: "#a6d8ff",
    spin: star.spin * 1.4,
  }));
  addEvent(`${star.solarLabel || "Star"} erupted as a supernova and formed a pulsar.`, "#a6d8ff");
}

function createBlackHoleRemnant(star, vx, vy) {
  const newborn = makeRival(rivals.length + 2, false);
  const authoredSpin = finiteNumber(star.spin, -0.32);
  const isCinder = star === campaign.collapsibleStar || star.campaignCollapsible;
  const apexCollapse = Boolean(star.campaignApexCollapse);
  const remnantMass = apexCollapse ? Math.max(1800, campaign.sectorEntryMass * 65) : 46;
  Object.assign(newborn, {
    x: star.x,
    y: star.y,
    vx: vx * 0.16,
    vy: vy * 0.16,
    mass: remnantMass,
    radius: radiusFromMass(remnantMass),
    name: apexCollapse ? "Cinder Apex" : isCinder ? "Cinder" : newborn.name,
    color: apexCollapse ? "#ff4466" : isCinder ? "#ff7a70" : newborn.color,
    spin: clamp(authoredSpin, -maximumBlackHoleSpin, maximumBlackHoleSpin),
    visualSpinSign: Math.sign(authoredSpin) || 1,
    formationTimer: 2.5,
    campaignCreated: campaign.active,
    campaignArchetype: apexCollapse ? "apex" : newborn.campaignArchetype,
    aggressionRange: apexCollapse ? 3200 : newborn.aggressionRange,
    feedingPriority: apexCollapse ? 1.45 : newborn.feedingPriority,
    inwardPriority: apexCollapse ? 0.8 : newborn.inwardPriority,
    combatTempo: apexCollapse ? 0.52 : newborn.combatTempo,
  });
  rivals.push(newborn);
  if (apexCollapse && campaignExperimentActive()) {
    campaign.experimentBoss = newborn;
    campaign.experimentBossSpawned = true;
  }
  if (campaign.active) campaign.createdBlackHoles += 1;
  if (star === campaign.collapsibleStar) campaign.collapsibleStar = null;
  addEvent(apexCollapse
    ? "The Wayfarer Crown collapsed into Cinder Apex. Grow, flee, or fight."
    : `${isCinder ? "Cinder" : newborn.name} formed from direct stellar collapse.`, newborn.color);
}

function updatePendingStellarCollapses(dt) {
  pendingStellarCollapses = pendingStellarCollapses.filter((collapse) => {
    collapse.timer -= dt;
    if (collapse.timer > 0) {
      const progress = clamp(1 - collapse.timer / collapse.duration, 0, 1);
      const pulse = Math.sin(progress * Math.PI * 10) * (1 - progress) * 0.08;
      if (collapse.stellarClass === "sunLike") {
        collapse.star.radius = collapse.star.originalRadius * (0.72 + progress * 0.78 + pulse);
        collapse.star.color = progress > 0.35 ? "#ff7a40" : collapse.star.originalColor;
        collapse.star.stellarLuminosity = 0.45 + progress * 0.35;
      } else if (collapse.stellarClass === "massive") {
        collapse.star.radius = collapse.star.originalRadius * (0.74 + progress * 0.22 + pulse * 1.8);
        collapse.star.color = progress > 0.55 ? "#ffffff" : collapse.star.originalColor;
        collapse.star.stellarLuminosity = 0.55 + progress * 0.45;
      } else if (collapse.stellarClass === "veryMassive") {
        collapse.star.radius = collapse.star.originalRadius * (0.72 - progress * 0.46 + pulse);
        collapse.star.stellarLuminosity = Math.max(0.12, 0.48 - progress * 0.34);
      } else {
        collapse.star.radius = collapse.star.originalRadius * (0.72 + progress * 0.12 + pulse);
        collapse.star.stellarLuminosity = 0.4 + progress * 0.2;
      }
      return true;
    }
    const { star, vx, vy, stellarClass } = collapse;
    if (!entities.includes(star)) return false;
    entities = entities.filter((entity) => entity !== star);
    for (const entity of entities) {
      const dist = Math.max(1, distance(star, entity));
      if (dist > 520) continue;
      const force = (1 - dist / 520) * 390;
      entity.vx += ((entity.x - star.x) / dist) * force;
      entity.vy += ((entity.y - star.y) / dist) * force;
    }
    if (stellarClass === "low" || stellarClass === "sunLike") createWhiteDwarfRemnant(star);
    else if (stellarClass === "massive") createNeutronStarRemnant(star);
    else createBlackHoleRemnant(star, vx, vy);
    addCameraShakeAt(star, stellarClass === "massive" ? 38 : 28);
    dangerPulse = Math.max(dangerPulse, 1);
    burstParticles(star, stellarClass === "massive" ? 54 : 38);
    return false;
  });
}

function playerDashDodgeThreat() {
  const moveLength = Math.hypot(player.lastMoveX, player.lastMoveY) || 1;
  const moveX = player.lastMoveX / moveLength;
  const moveY = player.lastMoveY / moveLength;
  return rivals.find((rival) => {
    const intent = rival.combatIntent;
    if (!intent || intent.type !== "dash" || intent.target !== player || finiteNumber(intent.timer, 1) > 0.58) return false;
    const dist = Math.max(1, distance(player, rival));
    if (dist > player.radius + rival.radius + 520) return false;
    const towardRival = moveX * ((rival.x - player.x) / dist) + moveY * ((rival.y - player.y) / dist);
    return towardRival < 0.35;
  }) || null;
}

function triggerDash() {
  if (!running || paused || blackHoleIsStunned(player) || abilities.dash.cooldown > 0) return false;

  const dodgedThreat = playerDashDodgeThreat();

  const payment = payCampaignAbilityCost(player, "dash");
  if (!payment.paid) {
    if (payment.lethal) triggerCampaignBlackHoleDeath(player, "mass");
    return false;
  }

  abilities.dash.cooldown = abilities.dash.maxCooldown * (campaignExperimentActive("rally") ? 0.55 : 1);
  abilities.dash.active = 0.42;
  const length = Math.hypot(player.lastMoveX, player.lastMoveY) || 1;
  const dashImpulse = campaignExperimentActive("rally") ? 780 : 620;
  player.vx += (player.lastMoveX / length) * dashImpulse;
  player.vy += (player.lastMoveY / length) * dashImpulse;
  addCameraShakeAt(player, 6);
  playAbilitySound("dash");
  if (dodgedThreat) {
    abilities.dash.cooldown = 0;
    addEvent(`Perfect dodge: ${dodgedThreat.name}'s Dash refreshed your Dash.`, "#75f6d0");
  }
  if (tutorialActive) tutorialDashUsed = true;
  return true;
}

function repulsionWaveFrontRadius(activeTime) {
  const progress = clamp(1 - finiteNumber(activeTime, 0) / 0.46, 0, 1);
  const burstRange = player.radius * 8.2 + 360;
  return player.radius * 2.1 + progress * burstRange;
}

function updatePlayerRepulsionWaveHits(previousActive, currentActive) {
  if (previousActive <= 0) return;
  const previousRadius = playerRepulsionWaveFresh ? 0 : repulsionWaveFrontRadius(previousActive);
  const currentRadius = repulsionWaveFrontRadius(currentActive);
  const innerRadius = Math.min(previousRadius, currentRadius);
  const outerRadius = Math.max(previousRadius, currentRadius);
  const maximumRadius = repulsionWaveFrontRadius(0);

  for (const rival of rivals) {
    if (playerRepulsionHitBodies.has(rival)) continue;
    const dist = Math.max(1, distance(player, rival));
    const intersectsWaveFront = dist - rival.radius <= outerRadius && dist + rival.radius >= innerRadius;
    if (!intersectsWaveFront) continue;

    const falloff = clamp(1 - dist / (maximumRadius + rival.radius), 0, 1);
    const force = (360 + player.radius * 5) * falloff * falloff * clamp(player.mass / Math.max(1, rival.mass), 0.35, 1.45);
    rival.vx += ((rival.x - player.x) / dist) * force;
    rival.vy += ((rival.y - player.y) / dist) * force;
    rival.blackHoleCollisionCooldown = Math.max(rival.blackHoleCollisionCooldown || 0, 0.45);
    if (blackHoleDashThreatens(rival, player)) applyRepulsionStun(rival);
    playerRepulsionHitBodies.add(rival);
  }

  playerRepulsionWaveFresh = false;
  if (currentActive <= 0) playerRepulsionHitBodies.clear();
}

function triggerRepulsionBurst() {
  if (!running || paused || blackHoleIsStunned(player) || abilities.repulsion.cooldown > 0) return false;

  const payment = payCampaignAbilityCost(player, "repulsion");
  if (!payment.paid) {
    if (payment.lethal) triggerCampaignBlackHoleDeath(player, "mass");
    return false;
  }

  abilities.repulsion.cooldown = abilities.repulsion.maxCooldown;
  abilities.repulsion.active = 0.46;
  playerRepulsionHitBodies.clear();
  playerRepulsionWaveFresh = true;
  const burstRange = player.radius * 8.2 + 360;
  const massCost = campaign.active ? 0 : Math.max(0, Math.min(player.mass - playerMinimumMass, player.mass * repulsionMassCostRatio));
  const lostMass = campaign.active ? payment.massSpent : massCost > 0 ? drainBodyMass(player, massCost, "#75f6d0") : 0;
  let capturedMissiles = 0;
  let disruptedMissiles = 0;

  hunterMissiles = hunterMissiles.filter((missile) => {
    if (missile.capturedBy || missile.state === "stalled") return true;
    const dist = distance(player, missile);
    if (dist > burstRange) return true;

    if (missileCaptureProfile(missile, player).active && captureDestabilizerMissile(missile, player)) {
      capturedMissiles += 1;
      return true;
    }
    deflectAntiMatterMissile(missile, burstRange);
    disruptedMissiles += 1;
    return true;
  });

  for (const entity of entities) {
    const dist = Math.max(1, distance(player, entity));
    if (dist > burstRange + entity.radius) continue;

    const falloff = clamp(1 - dist / (burstRange + entity.radius), 0, 1);
    const force = (220 + player.radius * 4) * falloff * falloff;
    entity.vx += ((entity.x - player.x) / dist) * force;
    entity.vy += ((entity.y - player.y) / dist) * force;
  }

  if (hunterCraft && distance(player, hunterCraft) <= burstRange + hunterCraft.radius) {
    const dist = Math.max(1, distance(player, hunterCraft));
    const falloff = clamp(1 - dist / (burstRange + hunterCraft.radius), 0, 1);
    const force = (520 + player.radius * 5) * falloff;
    hunterCraft.vx += ((hunterCraft.x - player.x) / dist) * force;
    hunterCraft.vy += ((hunterCraft.y - player.y) / dist) * force;
  }

  addCameraShakeAt(player, 13);
  dangerPulse = Math.max(dangerPulse, 0.42);
  playAbilitySound("repulsion");
  if (capturedMissiles + disruptedMissiles > 0) playMissileShatterSound(capturedMissiles + disruptedMissiles);
  if (tutorialActive && capturedMissiles + disruptedMissiles > 0) tutorialMissilesShattered += capturedMissiles + disruptedMissiles;
  if (tutorialActive) tutorialRepulsionUsed = true;

  const missileText = capturedMissiles || disruptedMissiles
    ? ` ${capturedMissiles} captured, ${disruptedMissiles} disrupted.`
    : "";
  addEvent(
    `Repulsion burst pushed space away${lostMass > 0 ? `, venting ${lostMass.toFixed(1)} mass` : ""}.${missileText}`,
    capturedMissiles > 0 ? "#75f6d0" : "#ffcf5a",
  );
  return true;
}

function triggerSpinToggle() {
  if (!running || paused || endState || blackHoleIsStunned(player)) return false;

  const currentSpin = finiteNumber(player.spin, randomBlackHoleSpin());
  const currentSign = Math.sign(currentSpin) || Math.sign(player.visualSpinSign) || 1;
  const nextSign = -currentSign;
  const magnitude = clamp(Math.abs(currentSpin), 0, maximumBlackHoleSpin);
  const slowedMagnitude = magnitude * 0.72;
  player.spin = nextSign * slowedMagnitude;
  player.visualSpinSign = nextSign;
  player.phase += Math.PI * 0.18 * player.visualSpinSign;
  addCameraShakeAt(player, 4);
  addEvent(`Spin flipped with a slowdown: ${spinDirectionLabel(player.spin)} ${spinStrengthPercent(player.spin)}%.`, "#ffcf5a");
  playAbilitySound("pulse");
  if (tutorialActive) tutorialSpinFlipped = true;
  return true;
}

function updateAbilities(dt) {
  abilities.pulse.cooldown = Math.max(0, abilities.pulse.cooldown - dt);
  abilities.pulse.active = Math.max(0, abilities.pulse.active - dt);
  abilities.dash.cooldown = Math.max(0, abilities.dash.cooldown - dt);
  abilities.dash.active = Math.max(0, abilities.dash.active - dt);
  abilities.repulsion.cooldown = Math.max(0, abilities.repulsion.cooldown - dt);
  const previousRepulsionActive = abilities.repulsion.active;
  abilities.repulsion.active = Math.max(0, abilities.repulsion.active - dt);
  updatePlayerRepulsionWaveHits(previousRepulsionActive, abilities.repulsion.active);
}

const campaignScarcityEnterRatio = 0.3;
const campaignScarcityReleaseRatio = 0.45;

function campaignCurrentRegionIndex(body) {
  if (!campaign.active || !body) return 0;
  const radialDistance = distance(body, campaignSystemCenter);
  if (radialDistance < campaignRegions[1].minRadius) return 2;
  if (radialDistance < campaignRegions[0].minRadius) return 1;
  return 0;
}

function entityInCampaignRegion(entity, regionIndex) {
  const radialDistance = distance(entity, campaignSystemCenter);
  if (regionIndex === 2) return radialDistance < campaignRegions[1].minRadius;
  if (regionIndex === 1) return radialDistance >= campaignRegions[1].minRadius && radialDistance < campaignRegions[0].minRadius;
  return radialDistance >= campaignRegions[0].minRadius;
}

function campaignConsumableResourceSupply(rival, regionIndex = campaignCurrentRegionIndex(rival)) {
  return entities.reduce((total, entity) => {
    if (entity.campaignBeltAsteroid || !entityInCampaignRegion(entity, regionIndex)) return total;
    return blackHoleCanConsumeEntity(rival, entity) ? total + finiteNumber(entity.mass, 0) : total;
  }, 0);
}

function updateCampaignRivalAggression(rival, dt) {
  if (typeof selectedMap !== "undefined" && selectedMap === "combat" && !tutorialActive) {
    rival.campaignPredatory = true;
    rival.campaignBlackHoleTarget = player;
    return;
  }
  if (!campaign.active || tutorialActive || (rival.formationTimer || 0) > 0) {
    rival.campaignPredatory = false;
    rival.campaignBlackHoleTarget = null;
    return;
  }

  rival.scarcityCheckTimer = Math.max(0, finiteNumber(rival.scarcityCheckTimer, 0) - dt);
  if (rival.scarcityCheckTimer > 0) return;
  rival.scarcityCheckTimer = randomBetween(0.8, 1.2);

  const regionIndex = campaignCurrentRegionIndex(rival);
  const supply = campaignConsumableResourceSupply(rival, regionIndex);
  if (rival.scarcityRegionIndex !== regionIndex) {
    rival.scarcityRegionIndex = regionIndex;
    rival.scarcityResourceBaseline = supply;
    rival.campaignPredatory = false;
    rival.campaignBlackHoleTarget = null;
  } else {
    rival.scarcityResourceBaseline = Math.max(finiteNumber(rival.scarcityResourceBaseline, supply), supply);
  }

  const baseline = Math.max(1, rival.scarcityResourceBaseline);
  const enterThreshold = Math.max(70, baseline * campaignScarcityEnterRatio);
  const releaseThreshold = Math.max(105, baseline * campaignScarcityReleaseRatio);
  const wasPredatory = Boolean(rival.campaignPredatory);
  if (!wasPredatory && supply <= enterThreshold) rival.campaignPredatory = true;
  else if (wasPredatory && supply >= releaseThreshold) rival.campaignPredatory = false;

  if (rival.campaignPredatory !== wasPredatory) {
    rival.target = null;
    rival.campaignBlackHoleTarget = null;
    const regionName = campaignRegions[regionIndex]?.name || "the region";
    addEvent(
      rival.campaignPredatory
        ? `${rival.name} became predatory: resources are scarce in ${regionName}.`
        : `${rival.name} returned to feeding as ${regionName} recovered.`,
      rival.color,
    );
  }
}

function nearestAggressiveBlackHoleTarget(rival, maxDistance = 1120) {
  let best = null;
  let bestDistance = maxDistance;
  for (const candidate of [player, ...rivals]) {
    if (candidate === rival || (candidate.formationTimer || 0) > 0) continue;
    if (campaign.active && campaignCurrentRegionIndex(candidate) !== campaignCurrentRegionIndex(rival)) continue;
    const candidateDistance = distance(rival, candidate);
    if (candidateDistance >= bestDistance) continue;
    const strengthMargin = blackHoleCombatStrength(rival, candidate) - blackHoleCombatStrength(candidate, rival);
    if (!rival.campaignPredatory && strengthMargin < -0.18 && rival.mass < candidate.mass * 0.92) continue;
    best = candidate;
    bestDistance = candidateDistance;
  }
  return best;
}

function queueRivalCombatIntent(rival, type, target, duration) {
  if (rival.combatIntent || !target) return false;
  rival.combatIntent = {
    type,
    target,
    timer: duration,
    duration,
    aimX: type === "dash" ? target.x : null,
    aimY: type === "dash" ? target.y : null,
  };
  rival.target = target;
  rival.targetTimer = duration + 0.5;
  return true;
}

function executeRivalCombatIntent(rival) {
  const intent = rival.combatIntent;
  rival.combatIntent = null;
  if (!intent || !intent.target || intent.target === rival || blackHoleIsStunned(rival)) return false;
  const target = intent.target;
  if (target !== player && !rivals.includes(target)) return false;
  const targetDistance = Math.max(1, distance(rival, target));
  const payment = payCampaignAbilityCost(rival, intent.type === "repulsion" ? "repulsion" : intent.type);
  if (!payment.paid) {
    if (payment.lethal) triggerCampaignBlackHoleDeath(rival, "mass");
    return false;
  }

  if (intent.type === "dash") {
    const dashDx = finiteNumber(intent.aimX, target.x) - rival.x;
    const dashDy = finiteNumber(intent.aimY, target.y) - rival.y;
    const dashDistance = Math.max(1, Math.hypot(dashDx, dashDy));
    rival.vx += (dashDx / dashDistance) * 620;
    rival.vy += (dashDy / dashDistance) * 620;
    rival.dashActive = 0.42;
    rival.dashTarget = target;
    rival.dashCooldown = abilities.dash.maxCooldown;
    addEvent(`${rival.name} committed to a combat dash.`, rival.color);
  } else if (intent.type === "pulse") {
    const disruption = clamp(1 - targetDistance / (rival.radius + target.radius + 480), 0, 1);
    target.spin = clamp(target.spin * (1 - disruption * 0.3), -maximumBlackHoleSpin, maximumBlackHoleSpin);
    applyPulseToCraftedProjectiles(rival, rival.radius * 10 + 420, 520);
    rival.pulseActive = 0.38;
    rival.pulseCooldown = abilities.pulse.maxCooldown;
    addEvent(`${rival.name} released a combat pulse.`, rival.color);
  } else if (intent.type === "repulsion") {
    const burstRange = rival.radius * 8.2 + 360;
    for (const body of [player, ...rivals]) {
      if (body === rival) continue;
      const bodyDistance = Math.max(1, distance(rival, body));
      if (bodyDistance > burstRange + body.radius) continue;
      const falloff = clamp(1 - bodyDistance / (burstRange + body.radius), 0, 1);
      const force = (360 + rival.radius * 5) * falloff * falloff * clamp(rival.mass / Math.max(1, body.mass), 0.35, 1.45);
      body.vx += ((body.x - rival.x) / bodyDistance) * force;
      body.vy += ((body.y - rival.y) / bodyDistance) * force;
      body.blackHoleCollisionCooldown = Math.max(body.blackHoleCollisionCooldown || 0, 0.45);
      if (blackHoleDashThreatens(body, rival)) applyRepulsionStun(body);
    }
    rival.repulsionActive = 0.46;
    rival.repulsionCooldown = abilities.repulsion.maxCooldown;
    addEvent(`${rival.name} countered with Repulsion.`, rival.color);
  }
  return true;
}

function updateRivalCombatIntent(rival, dt) {
  if (blackHoleIsStunned(rival)) {
    rival.combatIntent = null;
    return false;
  }
  if (!rival.combatIntent) return false;
  rival.combatIntent.timer -= dt;
  if (rival.combatIntent.timer > 0) return true;
  executeRivalCombatIntent(rival);
  return true;
}

function nearestCampaignBlackHoleTarget(rival) {
  const candidates = [player, ...rivals.filter((other) => other !== rival && (other.formationTimer || 0) <= 0)];
  const viable = candidates.filter((target) => target.mass <= rival.mass * 1.35);
  const pool = viable.length > 0 ? viable : candidates;
  return pool.reduce((nearest, target) => (!nearest || distance(rival, target) < distance(rival, nearest) ? target : nearest), null);
}

function nearestRivalMeal(rival) {
  let target = null;
  let bestScore = -Infinity;

  for (const entity of entities) {
    if (!blackHoleCanConsumeEntity(rival, entity)) continue;
    if (campaign.active && !entityInCampaignRegion(entity, campaignCurrentRegionIndex(rival))) continue;
    const dist = distance(rival, entity);
    const travelCost = dist / 220;
    const growthValue = entity.mass * 10 * finiteNumber(rival.feedingPriority, 1);
    const urgency = dist < 500 ? 1.25 : 1;
    const inwardGain = campaign.active
      ? clamp((distance(rival, campaignSystemCenter) - distance(entity, campaignSystemCenter)) / 1200, -0.35, 0.75)
      : 0;
    const inwardValue = 1 + inwardGain * finiteNumber(rival.inwardPriority, 1);
    const score = (growthValue * urgency * Math.max(0.35, inwardValue)) / (travelCost + 1);

    if (score > bestScore) {
      bestScore = score;
      target = entity;
    }
  }

  return target;
}

function updateRivalMilestone(rival) {
  const tier = tiers.reduce((best, tier) => (rival.mass >= tier.mass ? tier : best), tiers[0]);
  if (tier.name === rival.lastMilestone) return;

  rival.lastMilestone = tier.name;
  if (tier.mass >= 80) {
    addEvent(`${rival.name} rival reached ${tier.name} mass.`, rival.color);
  }
}

function clearClashArena(rival) {
  const center = {
    x: (player.x + rival.x) / 2,
    y: (player.y + rival.y) / 2,
    vx: 0,
    vy: 0,
    radius: Math.max(player.radius, rival.radius),
  };
  const blastRadius = Math.max(560, player.radius + rival.radius + 420);
  const bodies = [
    ...entities,
    ...whiteHoles,
    ...quantumAnchors,
    ...quasars,
    ...magnetars,
    ...(finalTarget ? [finalTarget] : []),
    ...rivals.filter((entry) => entry !== rival),
  ];

  for (const body of bodies) {
    const dist = Math.max(1, distance(body, center));
    if (dist > blastRadius) continue;

    const fallbackAngle = Math.atan2((body.y || 0) + 17 - center.y, (body.x || 0) + 31 - center.x);
    const pushX = Math.abs(body.x - center.x) + Math.abs(body.y - center.y) < 0.001 ? Math.cos(fallbackAngle) : (body.x - center.x) / dist;
    const pushY = Math.abs(body.x - center.x) + Math.abs(body.y - center.y) < 0.001 ? Math.sin(fallbackAngle) : (body.y - center.y) / dist;
    const force = (1 - dist / blastRadius) * 1100 + 280;
    body.vx = (body.vx || 0) + pushX * force;
    body.vy = (body.vy || 0) + pushY * force;

    const displacement = Math.max(90, (blastRadius - dist) * 0.72);
    body.x = clamp(body.x + pushX * displacement, body.radius || 40, world.width - (body.radius || 40));
    body.y = clamp(body.y + pushY * displacement, body.radius || 40, world.height - (body.radius || 40));
  }

  for (let i = 0; i < 18; i += 1) {
    ejectMassFragment(center, randomBetween(2, 6), "neutral");
  }

  addCameraShakeAt(center, 18);
  dangerPulse = Math.max(dangerPulse, 0.9);
}

function clashRequiredPresses(rival) {
  const playerMass = Math.max(1, finiteNumber(player.mass, 12));
  const rivalMass = Math.max(1, finiteNumber(rival.mass, playerMass));
  const massRatio = rivalMass / playerMass;
  const massGap = Math.max(0, rivalMass - playerMass);
  const spinBurden = Math.max(0, Math.abs(finiteNumber(rival.spin, 0)) - Math.abs(finiteNumber(player.spin, 0))) * 10;
  return Math.round(clamp(18 + massRatio * 14 + massGap * 0.035 + spinBurden, 22, 86));
}

function clashTapPower(requiredPresses, relation) {
  const relationBonus = relation === "aligned" ? 0.004 : relation === "opposed" ? -0.003 : relation === "skewed" ? -0.0015 : 0;
  return clamp(0.56 / Math.max(1, finiteNumber(requiredPresses, 22)) + relationBonus, 0.008, 0.032);
}

function clashRivalPressure(rival, relation) {
  const playerMass = Math.max(1, finiteNumber(player.mass, 12));
  const rivalMass = Math.max(1, finiteNumber(rival.mass, playerMass));
  const massRatio = rivalMass / playerMass;
  const spinEdge = Math.max(0, Math.abs(finiteNumber(rival.spin, 0)) - Math.abs(finiteNumber(player.spin, 0)));
  const relationPressure = relation === "opposed" ? 0.035 : relation === "skewed" ? 0.018 : relation === "aligned" ? -0.018 : 0;
  return clamp(0.045 + massRatio * 0.045 + spinEdge * 0.028 + relationPressure, 0.05, 0.2);
}

function renderClashMash() {
  if (!clash) {
    clashSequenceEl.textContent = "";
    return;
  }

  clashSequenceEl.textContent = "";

  const prompt = document.createElement("div");
  prompt.className = `clash-mash-key${clash.tapFlash > 0 ? " active" : ""}`;
  prompt.textContent = "SPACE";
  clashSequenceEl.appendChild(prompt);

  const stats = document.createElement("div");
  stats.className = "clash-mash-stats";

  const taps = document.createElement("span");
  const requiredPresses = Math.max(1, Math.round(finiteNumber(clash.requiredPresses, 22)));
  taps.textContent = `${clash.spacePresses}/${requiredPresses} taps`;
  stats.appendChild(taps);

  const pressure = document.createElement("span");
  pressure.textContent = `Rival pressure ${Math.round(finiteNumber(clash.opponentPressure, 0.05) * 100)}%`;
  stats.appendChild(pressure);
  clashSequenceEl.appendChild(stats);

  const fill = document.createElement("div");
  fill.className = "clash-mash-progress";
  const bar = document.createElement("span");
  bar.style.width = `${clamp(clash.spacePresses / requiredPresses, 0, 1) * 100}%`;
  fill.appendChild(bar);
  clashSequenceEl.appendChild(fill);
}

function handleClashMashKey(key, repeat) {
  if (!clash) return false;
  key = normalizeInputKey(key);
  if (key !== " ") return false;
  if (repeat || clash.countdown > 0) return true;

  clash.spacePresses += 1;
  clash.tapFlash = 0.12;
  clash.mashMomentum = Math.min(1, (clash.mashMomentum || 0) + 0.08);
  const streakBonus = Math.min(0.008, clash.mashMomentum * 0.006);
  clash.value = clamp(clash.value + clash.tapPower + streakBonus, 0, 1);
  clashMarkerEl.style.left = `${clash.value * 100}%`;
  renderClashMash();
  playClashSound("key");
  return true;
}

function updateClashOpponent(dt) {
  const pressureSlow = clash.pressureSlow > 0 ? 0.42 : 1;
  clash.value = clamp(finiteNumber(clash.value, 0.5) - finiteNumber(clash.opponentPressure, 0.05) * pressureSlow * dt, 0, 1);
  clash.pressureSlow = Math.max(0, (clash.pressureSlow || 0) - dt);
}

function startSingularityClash(rival) {
  if (clash || endState) return;
  sanitizeBlackHoleBody(player, 12);
  sanitizeBlackHoleBody(rival, Math.max(12, player.mass));

  clearClashArena(rival);
  player.clashShield = true;
  rival.clashShield = true;
  const playerMass = Math.max(1, finiteNumber(player.mass, 12));
  const rivalMass = Math.max(1, finiteNumber(rival.mass, playerMass));
  const massRatio = rivalMass / playerMass;
  const spinAlignment = finiteNumber(player.spin, 0) * finiteNumber(rival.spin, 0);
  const relation = spinRelationship(player, rival);
  const relationShift = relation === "aligned" ? 0.08 : relation === "opposed" ? -0.1 : relation === "skewed" ? -0.04 : 0;
  const requiredPresses = Math.max(1, clashRequiredPresses(rival));
  clash = {
    rival,
    value: clamp(0.5 - (massRatio - 1) * 0.16 + spinAlignment * 0.08 + relationShift, 0.14, 0.86),
    time: clamp(5.3 + requiredPresses * 0.025, 5.8, 7.6),
    countdown: 3,
    requiredPresses,
    spacePresses: 0,
    tapPower: clashTapPower(requiredPresses, relation),
    opponentPressure: clashRivalPressure(rival, relation),
    tapFlash: 0,
    mashMomentum: 0,
    pressureSlow: 0,
    pulseUsed: false,
    repulsionUsed: false,
  };
  running = true;
  paused = false;
  clashEl.hidden = false;
  clashMarkerEl.style.left = `${clash.value * 100}%`;
  renderClashMash();
  clashStatusEl.textContent = `${describeSpinRelationship(player, rival)} | starts in 3.0s`;
  addEvent(`${describeSpinRelationship(player, rival)} vs ${rival.name}.`, relation === "opposed" ? "#ff7a70" : relation === "aligned" ? "#75f6d0" : "#ffcf5a");
  playClashSound("start");
}

function resolveSingularityClash(outcome) {
  if (!clash) return;

  const rival = clash.rival;
  clashEl.hidden = true;
  clashSequenceEl.textContent = "";
  clash = null;
  player.clashShield = false;
  rival.clashShield = false;

  if (!rivals.includes(rival)) return;

  const angle = Math.atan2(player.y - rival.y, player.x - rival.x);
  if (outcome === "win") {
    if (tutorialActive) tutorialClashWon = true;
    mergeBlackHoles(player, rival, { winnerName: "You", loserName: rival.name });
    rivals = rivals.filter((entry) => entry !== rival);
    addEvent(`You won the singularity clash.`, "#75f6d0");
    playClashSound("win");
    return;
  }

  if (outcome === "escape") {
    const loss = drainBodyMass(player, Math.max(8, player.mass * 0.08), rival.color);
    player.vx += Math.cos(angle) * 640;
    player.vy += Math.sin(angle) * 640;
    player.invulnerable = 1.4;
    addCameraShakeAt(player, 16);
    addEvent(`Escaped ${rival.name}, lost ${Math.round(loss)} mass.`, "#ffcf5a");
    return;
  }

  mergeBlackHoles(rival, player, { winnerName: rival.name, loserName: "you" });
  playClashSound("lose");
  finish(`${rival.name} absorbed you`, "Singularity lost");
}

function updateSingularityClash(dt) {
  if (!clash) return;

  const rival = clash.rival;
  if (!rivals.includes(rival)) {
    player.clashShield = false;
    rival.clashShield = false;
    clashEl.hidden = true;
    clashSequenceEl.textContent = "";
    clash = null;
    return;
  }

  if (clash.countdown > 0) {
    clash.countdown = Math.max(0, clash.countdown - dt);
    clashMarkerEl.style.left = `${clash.value * 100}%`;
    clashStatusEl.textContent =
      clash.countdown > 0 ? `Clash starts in ${clash.countdown.toFixed(1)}s` : "Mash SPACE";
    if (clash.countdown <= 0) renderClashMash();
    return;
  }

  clash.time -= dt;
  clash.tapFlash = Math.max(0, (clash.tapFlash || 0) - dt);
  clash.mashMomentum = Math.max(0, (clash.mashMomentum || 0) - dt * 0.72);
  clash.value = clamp(clash.value, 0, 1);

  updateClashOpponent(dt);
  clashMarkerEl.style.left = `${clash.value * 100}%`;
  clashStatusEl.textContent = `Mash SPACE ${clash.spacePresses}/${Math.max(1, Math.round(finiteNumber(clash.requiredPresses, 22)))} | ${Math.max(0, finiteNumber(clash.time, 0)).toFixed(1)}s`;

  if (clash.tapFlash > 0 || Math.random() < dt * 8) {
    renderClashMash();
  }

  if (!clash.pulseUsed && keys.has("e")) {
    clash.pulseUsed = true;
    clash.pressureSlow = 1.15;
    addEvent("Pulse weakened rival pressure.", "#75f6d0");
  }

  if (!clash.repulsionUsed && keys.has("q")) {
    clash.repulsionUsed = true;
    clash.time += 0.8;
    addEvent("Repulsion bought clash space.", "#75f6d0");
  }

  if (clash.value >= 0.92) resolveSingularityClash("win");
  else if (clash.value <= 0.08) resolveSingularityClash("lose");
  else if (clash.time <= 0) {
    if (clash.value >= 0.5) resolveSingularityClash("win");
    else resolveSingularityClash("lose");
  }
}

function updateRivals(dt) {
  for (const rival of rivals) {
    sanitizeBlackHoleBody(rival, 10);
    rival.formationTimer = Math.max(0, (rival.formationTimer || 0) - dt);
    rival.targetTimer -= dt;
    rival.biteCooldown = Math.max(0, rival.biteCooldown - dt);
    rival.whiteHoleCooldown = Math.max(0, rival.whiteHoleCooldown - dt);
    rival.tideCooldown = Math.max(0, rival.tideCooldown - dt);
    rival.blackHoleCollisionCooldown = Math.max(0, (rival.blackHoleCollisionCooldown || 0) - dt);
    rival.pulseCooldown = Math.max(0, (rival.pulseCooldown || 0) - dt);
    rival.dashCooldown = Math.max(0, (rival.dashCooldown || 0) - dt);
    rival.repulsionCooldown = Math.max(0, finiteNumber(rival.repulsionCooldown, 0) - dt);
    rival.combatDecisionCooldown = Math.max(0, finiteNumber(rival.combatDecisionCooldown, 0) - dt);
    rival.dashActive = Math.max(0, finiteNumber(rival.dashActive, 0) - dt);
    if (rival.dashActive <= 0) rival.dashTarget = null;
    rival.pulseActive = Math.max(0, finiteNumber(rival.pulseActive, 0) - dt);
    rival.repulsionActive = Math.max(0, finiteNumber(rival.repulsionActive, 0) - dt);
    rival.repulsionStun = Math.max(0, finiteNumber(rival.repulsionStun, 0) - dt);
    rival.spinDecisionCooldown = Math.max(0, (rival.spinDecisionCooldown || 0) - dt);
    rival.projectileCraftCooldown = Math.max(0, finiteNumber(rival.projectileCraftCooldown, 0) - dt);
    rival.ordnanceLaunchTimer = Math.max(0, finiteNumber(rival.ordnanceLaunchTimer, 0) - dt);
    rival.phase += dt * finiteNumber(rival.spin, 0) * 1.7;
    rival.campaignEntryPeace = Math.max(0, finiteNumber(rival.campaignEntryPeace, 0) - dt);
    if (blackHoleIsStunned(rival)) {
      rival.vx *= Math.pow(0.982, dt * 60);
      rival.vy *= Math.pow(0.982, dt * 60);
      rival.x += rival.vx * dt;
      rival.y += rival.vy * dt;
      resolveWorldBounds(rival, rival.radius, 0.55);
      trackCampaignRegion(rival);
      updateRivalMilestone(rival);
      continue;
    }
    if (campaignCombatRulesEnabled()) updateRivalThreatForecast(rival);
    updateCampaignRivalAggression(rival, dt);
    if (rival.campaignEntryPeace > 0) rival.campaignPredatory = false;
    const stellarTarget = rival.campaignStarbreaker
      && campaign.collapsibleStar?.campaignApexCollapse
      && entities.includes(campaign.collapsibleStar)
      ? campaign.collapsibleStar
      : null;
    const scarcityTarget = rival.campaignPredatory ? nearestCampaignBlackHoleTarget(rival) : null;
    const opportunisticTarget = campaignCombatRulesEnabled() && rival.campaignEntryPeace <= 0
      ? nearestAggressiveBlackHoleTarget(rival, finiteNumber(rival.aggressionRange, 1120))
      : null;
    const combatTarget = scarcityTarget || opportunisticTarget;
    rival.campaignAggressive = Boolean(combatTarget);
    rival.campaignBlackHoleTarget = combatTarget;
    const resolvingIntent = campaignCombatRulesEnabled() ? updateRivalCombatIntent(rival, dt) : false;

    if (stellarTarget && (rival.formationTimer || 0) <= 0 && distance(rival, stellarTarget) < 3400) {
      if (orbitingOrdnanceFor(rival).length <= 0 && rival.projectileCraftCooldown <= 0 && rival.mass > craftedProjectileCoreMassCost + 10) {
        craftBasicProjectile(rival, stellarTarget);
      }
      if (orbitingOrdnanceFor(rival).length > 0 && rival.ordnanceLaunchTimer <= 0 && ejectOrbitingOrdnance(rival, stellarTarget)) {
        rival.ordnanceLaunchTimer = randomBetween(3.2, 5.2);
        addEvent(`${rival.name} fired on the Wayfarer Crown.`, rival.color);
      }
    }

    if (campaignCombatRulesEnabled() && rival.campaignAggressive && combatTarget && (rival.formationTimer || 0) <= 0) {
      if (orbitingOrdnanceFor(rival).length <= 0 && rival.projectileCraftCooldown <= 0 && rival.mass > craftedProjectileCoreMassCost + 10) {
        craftBasicProjectile(rival);
      }
      if (orbitingOrdnanceFor(rival).length > 0 && rival.ordnanceLaunchTimer <= 0 && ejectOrbitingOrdnance(rival, combatTarget)) {
        rival.ordnanceLaunchTimer = randomBetween(4.5, 7.5);
      }
    }

    if (campaignCombatRulesEnabled() && (rival.formationTimer || 0) <= 0) {
      const playerDistance = Math.max(1, distance(rival, player));
      const combatDistance = combatTarget ? Math.max(1, distance(rival, combatTarget)) : Infinity;
      if (!resolvingIntent && combatTarget && rival.combatDecisionCooldown <= 0) {
        const contactDistance = blackHoleClashDistance(rival, combatTarget);
        const incomingPressure = blackHoleClosingMomentum(combatTarget, rival);
        if (combatDistance < contactDistance + 350 && rival.repulsionCooldown <= 0 &&
            (incomingPressure > 0.22 || finiteNumber(combatTarget.dashActive, combatTarget === player ? abilities.dash.active : 0) > 0)) {
          queueRivalCombatIntent(rival, "repulsion", combatTarget, 0.72);
        } else if (combatDistance > contactDistance + 70 && combatDistance < 920 && rival.dashCooldown <= 0) {
          queueRivalCombatIntent(rival, "dash", combatTarget, 0.92);
        } else if (combatDistance < rival.radius + combatTarget.radius + 480 && rival.pulseCooldown <= 0) {
          queueRivalCombatIntent(rival, "pulse", combatTarget, 0.82);
        }
        rival.combatDecisionCooldown = randomBetween(0.45, 0.75) * finiteNumber(rival.combatTempo, 1);
      }
      if (!combatTarget && player.mass > rival.mass * 1.08 && playerDistance < 620 && rival.dashCooldown <= 0) {
        const payment = payCampaignAbilityCost(rival, "dash");
        if (payment.paid) {
          rival.vx += ((rival.x - player.x) / playerDistance) * 430;
          rival.vy += ((rival.y - player.y) / playerDistance) * 430;
          rival.dashActive = 0.42;
          rival.dashCooldown = abilities.dash.maxCooldown;
          addEvent(`${rival.name} dashed out of danger.`, rival.color);
        } else if (payment.lethal) {
          triggerCampaignBlackHoleDeath(rival, "mass");
          continue;
        }
      }
      if (Math.abs(rival.spin) < 0.38 && bufferedParticleCount(rival, "increase") > 0) {
        useBufferedSpinParticles(rival, "increase", 1);
      }
      if (!resolvingIntent && combatTarget && combatDistance < 760 && rival.spinDecisionCooldown <= 0 && Math.sign(rival.spin) !== Math.sign(combatTarget.spin)) {
        const nextSign = -(Math.sign(rival.spin) || rival.visualSpinSign || 1);
        rival.spin = nextSign * Math.abs(rival.spin) * 0.72;
        rival.visualSpinSign = nextSign;
        rival.spinDecisionCooldown = randomBetween(6, 10);
        addEvent(`${rival.name} reversed spin and lost spin speed.`, rival.color);
      }
    }

    if (stellarTarget && !rival.campaignAggressive) {
      rival.campaignStarOrbitAngle += dt * (0.08 + 22 / Math.max(22, rival.mass));
      const orbitRadius = stellarTarget.radius + 1250 + (rivals.indexOf(rival) % 2) * 320;
      rival.target = {
        x: stellarTarget.x + Math.cos(rival.campaignStarOrbitAngle) * orbitRadius,
        y: stellarTarget.y + Math.sin(rival.campaignStarOrbitAngle) * orbitRadius,
        waypoint: true,
      };
      rival.targetTimer = 1;
    } else if (tutorialActive && rival.tutorialChargePlayer && !clash) {
      rival.target = { x: player.x, y: player.y, waypoint: true };
      rival.targetTimer = 99;
    } else {
      const targetExpired =
        !rival.target ||
        rival.targetTimer <= 0 ||
        (!rival.target.waypoint && !entities.includes(rival.target) && rival.target !== rival.campaignBlackHoleTarget);

      if (targetExpired) {
        rival.target = rival.campaignBlackHoleTarget || nearestRivalMeal(rival) || {
          x: randomBetween(160, world.width - 160),
          y: randomBetween(160, world.height - 160),
          waypoint: true,
        };
        rival.targetTimer = randomBetween(0.45, 1.1);
      }
    }

    let dx = rival.target.x - rival.x;
    let dy = rival.target.y - rival.y;

    if (!(tutorialActive && rival.tutorialChargePlayer)) {
      const threats = [player, ...rivals.filter((other) => other !== rival && other.mass > rival.mass * 1.08)];
      for (const threat of threats) {
        if (rival.campaignAggressive && threat === rival.campaignBlackHoleTarget) continue;
        const threatDistance = Math.max(1, distance(rival, threat));
        const avoidRange = threat.radius + rival.radius + 280;
        if (threatDistance >= avoidRange) continue;

        const pressure = (1 - threatDistance / avoidRange) * 850;
        dx += ((rival.x - threat.x) / threatDistance) * pressure;
        dy += ((rival.y - threat.y) / threatDistance) * pressure;
      }
    }

    const length = Math.hypot(dx, dy) || 1;
    const baseThrust = tutorialActive && rival.tutorialChargePlayer ? 720 : clamp(660 - rival.radius * 3.8, 260, 560);
    const thrust = baseThrust * spinMovementMultiplier(rival);
    rival.vx += (dx / length) * thrust * dt;
    rival.vy += (dy / length) * thrust * dt;
    rival.vx *= Math.pow(0.965, dt * 60);
    rival.vy *= Math.pow(0.965, dt * 60);
    rival.x += rival.vx * dt;
    rival.y += rival.vy * dt;

    resolveWorldBounds(rival, rival.radius, 0.55);
    trackCampaignRegion(rival);
    updateRivalMilestone(rival);
  }

  entities = entities.filter((entity) => {
    for (const rival of rivals) {
      if ((rival.formationTimer || 0) > 0) continue;
      const hitDistance = blackHoleEntityContactDistance(rival, entity);
      if (entity.bufferCaptureGrace > 0 || distance(rival, entity) > hitDistance || !blackHoleCanConsumeEntity(rival, entity)) continue;

      const integratedMass = entity.mass * 0.42;
      recordCampaignBeltBreach(entity, rival);
      const buffered = captureIntoAbsorptionBuffer(rival, entity, integratedMass);
      if (!buffered) rival.mass += integratedMass;
      rival.score += Math.round(entity.mass * 10);
      rival.radius = radiusFromMass(rival.mass);
      if (!buffered) applyConsumedSpinMass(rival, entity, 0.42);
      rival.target = null;
      startEntityConsumptionAnimation(entity, rival);
      if (!isStarLikeEntity(entity)) burstParticles(entity);
      if (isSatelliteEntity(entity)) handleSatelliteAlert(entity);
      if (entity.mass >= 150) {
        addEvent(`${rival.name} rival consumed ${labelForKind(entity.kind)}.`, rival.color);
      }
      return false;
    }
    return true;
  });

  const consumedRivals = new Set();
  for (let i = 0; i < rivals.length; i += 1) {
    for (let j = i + 1; j < rivals.length; j += 1) {
      const first = rivals[i];
      const second = rivals[j];
      if ((first.formationTimer || 0) > 0 || (second.formationTimer || 0) > 0) continue;
      if (consumedRivals.has(first) || consumedRivals.has(second)) continue;
      if (distance(first, second) > blackHoleClashDistance(first, second)) continue;

      const outcome = resolveBlackHoleSpinCollision(first, second, {
        firstName: first.name,
        secondName: second.name,
      });
      if (outcome.removed) consumedRivals.add(outcome.removed);
    }
  }
  rivals = rivals.filter((rival) => !consumedRivals.has(rival));

  const spawnedSplitRivals = [];
  rivals = rivals.filter((rival) => {
    if ((rival.formationTimer || 0) > 0) return true;
    const hitDistance = blackHoleClashDistance(player, rival);
    if (distance(player, rival) > hitDistance) return true;

    const counterOutcome = resolvePlayerCounterDash(rival);
    if (counterOutcome) {
      if (counterOutcome.spawned) spawnedSplitRivals.push(counterOutcome.spawned);
      return true;
    }

    const outcome = resolveBlackHoleSpinCollision(player, rival, { firstName: "You", secondName: rival.name });
    if (outcome.removed === rival && rival === campaign.experimentBoss) campaign.experimentBossDefeated = true;
    return outcome.removed !== rival;
  });
  rivals.push(...spawnedSplitRivals);
}

function drainBodyMass(body, amount, color = "#edf4ff") {
  body.mass = Math.max(6, finiteNumber(body.mass, 6));
  amount = Math.max(0, finiteNumber(amount, 0));
  const actualLoss = Math.min(Math.max(0, body.mass - 6), amount);
  if (actualLoss <= 0) return 0;

  body.mass -= actualLoss;
  updateBlackHoleRadius(body);
  const pieces = clamp(Math.ceil(actualLoss / 12), 1, 8);
  for (let i = 0; i < pieces; i += 1) {
    ejectMassFragment(body, Math.max(3, actualLoss / pieces), "neutral");
  }
  return actualLoss;
}

function gravitationalWaveBlast(origin, power, radius, options = {}) {
  const affectedEntities = [...entities, ...rivals, player];
  for (const body of affectedEntities) {
    if (body === origin) continue;
    const dist = Math.max(1, distance(body, origin));
    if (dist > radius) continue;

    const force = (1 - dist / radius) * power;
    body.vx += ((body.x - origin.x) / dist) * force;
    body.vy += ((body.y - origin.y) / dist) * force;
  }

  if (!options.noFragments) {
    for (let i = 0; i < 4; i += 1) {
      ejectMassFragment(origin, randomBetween(5, 14), "neutral");
    }
  }
}

function mergeBlackHoles(winner, loser, options = {}) {
  sanitizeBlackHoleBody(winner, winner === player ? 12 : 10);
  sanitizeBlackHoleBody(loser, loser === player ? 12 : 10);
  const winnerWasPlayer = winner === player;
  const loserWasPlayer = loser === player;
  const loserMass = Math.max(1, finiteNumber(loser.mass, 10));
  const winnerSpin = finiteNumber(winner.spin, 0);
  const loserSpin = finiteNumber(loser.spin, 0);
  const spinAlignment = winnerSpin * loserSpin;
  const spinMismatch = Math.abs(winnerSpin - loserSpin);
  const relation = spinRelationship(winner, loser);
  const alignedBonus = relation === "aligned" ? 0.16 : 0;
  const opposedRisk = relation === "opposed" ? 0.22 : relation === "skewed" ? 0.1 : 0;
  const spinChaos = clamp(0.34 - spinAlignment * 0.32 + spinMismatch * 0.26 + opposedRisk - alignedBonus * 0.5, 0, 1);
  const radiatedMass = loserMass * randomBetween(0.045 + spinChaos * 0.09, 0.085 + spinChaos * 0.2);
  const absorbedMass = loserMass * (0.7 + alignedBonus + (relation === "opposed" ? 0.12 : 0) - spinChaos * 0.2) - radiatedMass;
  const angle = Math.atan2(winner.y - loser.y, winner.x - loser.x) + randomBetween(-0.8, 0.8);
  const recoil = clamp((loserMass / Math.max(winner.mass, 1)) * 760 * (1 + spinChaos * 0.75), 120, 760);

  winner.mass += Math.max(0, absorbedMass);
  updateBlackHoleRadius(winner);
  winner.vx += Math.cos(angle) * recoil;
  winner.vy += Math.sin(angle) * recoil;
  winner.score += Math.round(loserMass * (winnerWasPlayer ? 26 : 22));
  winner.spin = clamp(
    (winnerSpin * winner.mass + loserSpin * loserMass) / Math.max(1, winner.mass + loserMass) +
      randomBetween(-0.18, 0.18) * spinChaos,
    -maximumBlackHoleSpin,
    maximumBlackHoleSpin,
  );
  winner.target = null;

  addCameraShakeAt(winner, (winnerWasPlayer || loserWasPlayer ? 28 : 18) * (1 + spinChaos * 0.45));
  gravitationalWaveBlast(winner, (520 + loserMass * 1.7) * (1 + spinChaos), winner.radius * 10 + 720);
  startSwallowAnimation(loser, winner);
  if (winnerWasPlayer && rivals.includes(loser)) {
    if (campaign.active) campaign.rivalsDefeated += 1;
    startBlackHoleCollisionAnimation(loser, winner, { spinChaos, relation, absorbedMass, radiatedMass });
  }
  burstParticles(loser, 34);

  if (spinChaos > 0.58) {
    const backfireMultiplier = relation === "opposed" ? 1.65 : 1;
    const backfireLoss = drainBodyMass(winner, Math.max(5, winner.mass * 0.035 * spinChaos * backfireMultiplier), "#ffcf5a");
    if (backfireLoss > 0) {
      addEvent(relation === "opposed" ? "Opposed spin merger backfired hard." : "Chaotic spin merger backfired.", "#ff7a70");
    }
  }

  if (winnerWasPlayer) {
    overgrowthInstability = Math.min(100, overgrowthInstability + 12 + loserMass * 0.05 + spinChaos * 28);
    comboMultiplier = Math.max(1, comboMultiplier - 0.8);
    addEvent(
      relation === "aligned"
        ? `Aligned spin merger retained extra mass.`
        : relation === "opposed"
          ? `Opposed spin merger paid off, but destabilized.`
          : spinChaos > 0.58
            ? `Chaotic spin merger with ${options.loserName || "rival"}.`
            : `Smooth spin merger with ${options.loserName || "rival"}.`,
      relation === "aligned" ? "#75f6d0" : relation === "opposed" || spinChaos > 0.58 ? "#ff7a70" : "#75f6d0",
    );
    if (winner.mass >= 560) {
      whiteHoleStormTimer = Math.min(whiteHoleStormTimer, 10);
    }
  } else {
    addEvent(
      `${options.winnerName || winner.name} ${spinChaos > 0.62 ? "chaotic" : "smooth"} spin merger.`,
      winner.color,
    );
  }

  return {
    absorbedMass,
    radiatedMass,
    spinChaos,
  };
}

function blackHoleBodies() {
  return [
    { body: player, name: "You", color: "#75f6d0", player: true },
    ...rivals.map((rival) => ({
      body: rival,
      name: rival.name,
      color: rival.color,
      player: false,
    })),
  ];
}

function updateBlackHoleTides(dt) {
  const bodies = blackHoleBodies();

  for (const entry of bodies) {
    entry.body.tideCooldown = Math.max(0, (entry.body.tideCooldown || 0) - dt);
  }

  for (let i = 0; i < bodies.length; i += 1) {
    for (let j = i + 1; j < bodies.length; j += 1) {
      const first = bodies[i];
      const second = bodies[j];
      const larger = first.body.radius >= second.body.radius ? first : second;
      const smaller = larger === first ? second : first;
      if (!blackHoleCanGravitate(larger.body, smaller.body)) continue;

      const massRatio = larger.body.mass / Math.max(1, smaller.body.mass);

      const dist = Math.max(1, distance(larger.body, smaller.body));
      const stripRange = larger.body.radius * 3.8 + smaller.body.radius * 2.4;
      if (dist > stripRange) continue;

      const pressure = 1 - dist / stripRange;
      const tug = pressure * Math.min(260, massRatio * 64);
      smaller.body.vx += ((larger.body.x - smaller.body.x) / dist) * tug * dt;
      smaller.body.vy += ((larger.body.y - smaller.body.y) / dist) * tug * dt;

      if (smaller.body.tideCooldown > 0 || pressure < 0.16) continue;

      const loss = Math.max(2, Math.min(smaller.body.mass * 0.045, (larger.body.mass - smaller.body.mass) * 0.018));
      const actualLoss = drainBodyMass(smaller.body, loss * (0.55 + pressure), larger.color);
      smaller.body.tideCooldown = 0.52;

      if (actualLoss <= 0) continue;

      larger.body.score += Math.round(actualLoss * (larger.player ? 10 : 7));
      addCameraShakeAt(
        { x: (larger.body.x + smaller.body.x) / 2, y: (larger.body.y + smaller.body.y) / 2 },
        larger.player || smaller.player ? 7 : 4,
      );

      if (smaller.player) {
        comboMultiplier = 1;
        comboTimer = 0;
        dangerPulse = Math.max(dangerPulse, 0.8);
        addEvent(`${larger.name} stripped mass from you.`, larger.color);
      } else if (larger.player && actualLoss >= 3) {
        addEvent(`You stripped mass from ${smaller.name}.`, "#75f6d0");
      }
    }
  }
}

function updateSpinFrameDragging(dt) {
  const spinningBodies = [player, ...rivals].filter((body) => Math.abs(finiteNumber(body.spin, 0)) > 0.05);
  const affectedBodies = [player, ...rivals, ...entities];

  for (const source of spinningBodies) {
    const spin = finiteNumber(source.spin, 0);
    const range = source.radius * 7 + Math.sqrt(source.mass) * 24;

    for (const body of affectedBodies) {
      if (body === source) continue;
      if (entityGravityImmune(body)) continue;
      if (!blackHoleCanGravitate(source, body)) continue;

      const dx = body.x - source.x;
      const dy = body.y - source.y;
      const dist = Math.max(1, Math.hypot(dx, dy));
      if (dist > range) continue;

      const pressure = 1 - dist / range;
      const massScale = Math.sqrt(source.mass) / Math.max(4, Math.sqrt(body.mass || 4));
      const force = spin * pressure * massScale * 72;
      body.vx += (-dy / dist) * force * dt;
      body.vy += (dx / dist) * force * dt;

      if (body === player && source !== player) {
        dangerPulse = Math.max(dangerPulse, 0.18);
      }
    }
  }
}

function updateWhiteHoles(dt) {
  if (campaignCombatRulesEnabled()) {
    // White-hole storms are an endless-mode pressure system, not part of the
    // authored campaign. Clear any carry-over and leave the timer untouched.
    whiteHoles = [];
    whiteHoleStormActive = 0;
    return;
  }

  const stormPressure = currentZoneFor(player).name === "Stellar Core" ? 2.2 : 1;
  whiteHoleStormTimer -= dt * stormPressure;
  whiteHoleStormActive = Math.max(0, whiteHoleStormActive - dt);

  if (whiteHoleStormTimer <= 0) {
    whiteHoleStormActive = 18;
    whiteHoleStormTimer = randomBetween(34, 52);
    addEvent("White-hole storm: gravity is reversing.", "#a6d8ff");
    for (let i = 0; i < 3; i += 1) {
      whiteHoles.push(makeWhiteHole(i + whiteHoles.length, true, true));
    }
  }

  for (const hole of whiteHoles) {
    hole.life -= dt;
    hole.phase += dt * 1.8;
    hole.ejectTimer -= dt;
    hole.vx *= Math.pow(0.986, dt * 60);
    hole.vy *= Math.pow(0.986, dt * 60);
    hole.x += hole.vx * dt;
    hole.y += hole.vy * dt;

    if (hole.x < hole.radius || hole.x > world.width - hole.radius) hole.vx *= -0.6;
    if (hole.y < hole.radius || hole.y > world.height - hole.radius) hole.vy *= -0.6;
    hole.x = clamp(hole.x, hole.radius, world.width - hole.radius);
    hole.y = clamp(hole.y, hole.radius, world.height - hole.radius);

    if (hole.ejectTimer <= 0) {
      hole.ejectTimer = hole.storm ? randomBetween(0.7, 1.5) : randomBetween(2.4, 4.4);
      if (Math.random() < 0.28) {
        ejectWhiteHolePrize(hole);
      } else {
        ejectMassFragment(hole, randomBetween(10, 28), "neutral");
      }
    }

    const bodies = [player, ...rivals];
    for (const body of bodies) {
      const dist = Math.max(1, distance(body, hole));
      const repelRange = hole.radius * 8 + body.radius * 3.2;
      if (dist < repelRange) {
        const force = (1 - dist / repelRange) * (hole.storm ? 900 : 680);
        body.vx += ((body.x - hole.x) / dist) * force * dt;
        body.vy += ((body.y - hole.y) / dist) * force * dt;
        if (body === player) dangerPulse = Math.max(dangerPulse, 0.62);
      }

      if (dist < body.radius + hole.radius * 0.78) {
        if (body.whiteHoleCooldown > 0) continue;
        const loss = drainBodyMass(body, body.mass * (body === player ? 0.16 : 0.12), hole.color);
        body.whiteHoleCooldown = 1.15;
        if (loss > 0 && body === player) {
          comboMultiplier = 1;
          comboTimer = 0;
          addCameraShakeAt(hole, 16);
          player.spin = clamp(finiteNumber(player.spin, 0) * 0.72, -maximumBlackHoleSpin, maximumBlackHoleSpin);
          addEvent(`White hole disrupted your spin: ${spinDirectionLabel(player.spin)} ${spinStrengthPercent(player.spin)}.`, "#a6d8ff");
        } else if (loss > 0) {
          body.score = Math.max(0, body.score - Math.round(loss * 8));
          addEvent(`${body.name} rival lost mass to a white hole.`, body.color);
        }
        if (loss > 0) {
          whiteHoleBlast(hole, body === player ? 620 : 520);
        }
      }
    }

    for (const entity of entities) {
      const dist = Math.max(1, distance(entity, hole));
      const repelRange = hole.radius * 7 + entity.radius * 2;
      if (dist >= repelRange) continue;

      const force = (1 - dist / repelRange) * 460;
      entity.vx += ((entity.x - hole.x) / dist) * force * dt;
      entity.vy += ((entity.y - hole.y) / dist) * force * dt;
    }
  }

  whiteHoles = whiteHoles.filter((hole) => hole.life > 0);
}

function updateQuantumAnchors(dt) {
  if (campaign.active && !campaignCivilizationEncountersEnabled) return;
  if (!anchorSpawned && player.mass >= 360) {
    anchorSpawned = true;
    addEvent("Quantum anchors detected: small objects, serious drag.", "#ffffff");
    for (let i = 0; i < 3; i += 1) {
      quantumAnchors.push(makeQuantumAnchor(i));
    }
  }

  if (anchorSpawned && quantumAnchors.length < 3 && player.mass >= 420) {
    quantumAnchors.push(makeQuantumAnchor(quantumAnchors.length));
  }

  for (const anchor of quantumAnchors) {
    anchor.phase += dt * 2.8;
    anchor.pulse += dt * 5;
    const dx = player.x - anchor.x;
    const dy = player.y - anchor.y;
    const dist = Math.max(1, Math.hypot(dx, dy));

    if (dist < 760) {
      const orbit = Math.atan2(dy, dx) + Math.PI / 2;
      anchor.vx += (dx / dist) * 120 * dt + Math.cos(orbit) * 80 * dt;
      anchor.vy += (dy / dist) * 120 * dt + Math.sin(orbit) * 80 * dt;
      const dragPressure = (1 - dist / 760) * Math.max(0, player.mass - 340) * 0.011;
      player.vx *= Math.pow(0.992 - Math.min(0.06, dragPressure * 0.001), dt * 60);
      player.vy *= Math.pow(0.992 - Math.min(0.06, dragPressure * 0.001), dt * 60);
      dangerPulse = Math.max(dangerPulse, 0.25);
    }

    anchor.vx *= Math.pow(0.965, dt * 60);
    anchor.vy *= Math.pow(0.965, dt * 60);
    anchor.x += anchor.vx * dt;
    anchor.y += anchor.vy * dt;
    anchor.x = clamp(anchor.x, anchor.radius, world.width - anchor.radius);
    anchor.y = clamp(anchor.y, anchor.radius, world.height - anchor.radius);
  }

  quantumAnchors = quantumAnchors.filter((anchor) => {
    if (distance(player, anchor) > player.radius + anchor.radius) return true;

    const loss = drainBodyMass(player, Math.max(18, player.mass * 0.08), "#ffffff");
    if (loss > 0) {
      addEvent("Quantum anchor tore mass loose.", "#ffffff");
      addCameraShakeAt(anchor, 20);
      comboMultiplier = 1;
      comboTimer = 0;
    }
    return false;
  });
}

function resolveWorldBounds(body, margin = 40, bounce = 0.55) {
  const safeMarginX = Math.min(margin, world.width * 0.5 - 1);
  const safeMarginY = Math.min(margin, world.height * 0.5 - 1);
  const minX = safeMarginX;
  const maxX = world.width - safeMarginX;
  const minY = safeMarginY;
  const maxY = world.height - safeMarginY;

  if (body.x < minX) {
    body.x = minX + 0.5;
    if (body.vx < 0) body.vx = Math.abs(body.vx) * bounce;
  } else if (body.x > maxX) {
    body.x = maxX - 0.5;
    if (body.vx > 0) body.vx = -Math.abs(body.vx) * bounce;
  }

  if (body.y < minY) {
    body.y = minY + 0.5;
    if (body.vy < 0) body.vy = Math.abs(body.vy) * bounce;
  } else if (body.y > maxY) {
    body.y = maxY - 0.5;
    if (body.vy > 0) body.vy = -Math.abs(body.vy) * bounce;
  }
}

function applyCampaignRouteVelocity(body, route, directionX, directionY, influence, dt) {
  const currentInfluence = clamp(finiteNumber(influence, 0), 0, 1);
  body.vx += directionX * finiteNumber(route.force, 0) * currentInfluence * dt;
  body.vy += directionY * finiteNumber(route.force, 0) * currentInfluence * dt;

  const forwardSpeed = body.vx * directionX + body.vy * directionY;
  const cruiseTarget = finiteNumber(route.cruiseSpeed, 0) * clamp(currentInfluence, 0.35, 1);
  if (forwardSpeed >= cruiseTarget) return;
  const lockBlend = 1 - Math.exp(-finiteNumber(route.lockStrength, 3) * dt);
  const speedCorrection = (cruiseTarget - forwardSpeed) * lockBlend;
  body.vx += directionX * speedCorrection;
  body.vy += directionY * speedCorrection;
}

function campaignRouteAdaptation(route) {
  if (finiteNumber(route?.richness, 1) > 1.25) {
    return { key: "appetite", label: "Deep Appetite", description: "+8% captured mass per level" };
  }
  if (finiteNumber(route?.cruiseSpeed, 0) >= 450) {
    return { key: "momentum", label: "Relativistic Momentum", description: "+8% thrust per level" };
  }
  return { key: "control", label: "Stable Horizon", description: "+15% center control per level" };
}

function awardCampaignRouteAdaptation() {
  const masteredRoute = campaignNavigationRoutes.reduce((best, route) => {
    const routeTime = finiteNumber(campaign.routeTime?.[route.id], 0);
    const bestTime = finiteNumber(campaign.routeTime?.[best?.id], -1);
    return routeTime > bestTime ? route : best;
  }, null) || campaignNavigationRoutes[0];
  const adaptation = campaignRouteAdaptation(masteredRoute);
  campaignAdaptations[adaptation.key] = Math.min(3, finiteNumber(campaignAdaptations[adaptation.key], 0) + 1);
  const level = campaignAdaptations[adaptation.key];
  addEvent(`${adaptation.label} ${level}: ${adaptation.description}.`, masteredRoute?.color || "#75f6d0");
  return { ...adaptation, level };
}

function updateCampaignNavigation(dt) {
  if (!campaign.active || campaignNavigationRoutes.length === 0) return;
  campaign.navigationRouteCooldown = Math.max(0, campaign.navigationRouteCooldown - dt);
  let insideCurrent = false;

  for (const landmark of campaignNavigationLandmarks) {
    if (!landmark.body) continue;
    landmark.pulseFlash = Math.max(0, finiteNumber(landmark.pulseFlash, 0) - dt);
    if (landmark.kind === "orbital") {
      landmark.phase += landmark.orbitSpeed * dt;
      landmark.body.x = landmark.anchorX + Math.cos(landmark.phase) * landmark.orbitRadius;
      landmark.body.y = landmark.anchorY + Math.sin(landmark.phase) * landmark.orbitRadius;
      landmark.body.vx = 0;
      landmark.body.vy = 0;
    }

    const dx = landmark.body.x - player.x;
    const dy = landmark.body.y - player.y;
    const dist = Math.max(1, Math.hypot(dx, dy));
    if (landmark.kind === "pulse") {
      landmark.pulseTimer -= dt;
      if (landmark.pulseTimer <= 0) {
        landmark.pulseTimer = 4.2;
        landmark.pulseFlash = 0.72;
        if (dist < landmark.range) {
          const impulse = (1 - dist / landmark.range) * 340;
          player.vx -= (dx / dist) * impulse;
          player.vy -= (dy / dist) * impulse;
          dangerPulse = Math.max(dangerPulse, 0.48);
          addEvent(`${landmark.id} released a gravity pulse.`, landmark.color);
        }
      }
    }

    if (["slingshot", "gravity", "orbital"].includes(landmark.kind) && dist < landmark.range) {
      const influence = 1 - dist / landmark.range;
      const pull = (landmark.kind === "gravity" ? 240 : 290) * influence;
      const tangent = landmark.kind === "gravity" ? 70 * influence : 230 * influence;
      player.vx += ((dx / dist) * pull + (-dy / dist) * tangent) * dt;
      player.vy += ((dy / dist) * pull + (dx / dist) * tangent) * dt;
      dangerPulse = Math.max(dangerPulse, influence * 0.22);
    }
  }

  const choiceOrigin = campaignNavigationRoutes[0].points[0];
  let nearest = null;

  for (const route of campaignNavigationRoutes) {
    for (let index = 0; index < route.points.length - 1; index += 1) {
      const from = route.points[index];
      const to = route.points[index + 1];
      const projected = projectPointToSegment(player.x, player.y, from.x, from.y, to.x, to.y);
      if (!nearest || projected.distance < nearest.projected.distance) {
        nearest = { route, from, to, projected };
      }
    }
  }

  if (distance(player, choiceOrigin) >= 260 && nearest && nearest.projected.distance <= nearest.route.width) {
    insideCurrent = true;
    const dx = nearest.to.x - nearest.from.x;
    const dy = nearest.to.y - nearest.from.y;
    const length = Math.max(1, Math.hypot(dx, dy));
    const influence = 1 - nearest.projected.distance / nearest.route.width;
    campaign.routeTime[nearest.route.id] = finiteNumber(campaign.routeTime[nearest.route.id], 0) + dt * influence;
    applyCampaignRouteVelocity(player, nearest.route, dx / length, dy / length, influence, dt);
    const speed = Math.max(1, Math.hypot(player.vx, player.vy));
    const alignment = clamp((player.vx * dx + player.vy * dy) / (speed * length), -1, 1);
    const flowGain = (8 + nearest.route.force * 0.035) * influence * clamp(alignment + 0.45, 0.2, 1.35);
    campaign.navigationFlow = Math.min(100, campaign.navigationFlow + flowGain * dt);

    if (campaign.navigationRoute !== nearest.route.id && campaign.navigationRouteCooldown <= 0) {
      campaign.navigationRoute = nearest.route.id;
      campaign.navigationRouteCooldown = 1.5;
      addEvent(
        `Current lock: ${nearest.route.id} · ${Math.round(nearest.route.cruiseSpeed)} cruise speed.`,
        nearest.route.color,
      );
    }
  }

  if (!insideCurrent) campaign.navigationFlow = Math.max(0, campaign.navigationFlow - 7 * dt);
  if (campaign.navigationFlow >= 100) {
    const surgeMass = Math.max(1, campaign.sectorEntryMass * 0.08);
    campaign.navigationFlow = 18;
    campaign.navigationSurges += 1;
    player.mass += surgeMass;
    player.radius = playerRadiusFromMass(player.mass);
    addPlayerScore(Math.round(500 + surgeMass * 30));
    burstParticles(player, 26);
    addEvent(`Flow surge ${campaign.navigationSurges}: spacetime wake converted into ${surgeMass.toFixed(1)} mass.`, "#75f6d0");
  }
}

function campaignCenterControlRadius() {
  const centralBodyRadius = campaign.collapsibleStar && entities.includes(campaign.collapsibleStar)
    ? finiteNumber(campaign.collapsibleStar.radius, 0)
    : 0;
  return Math.max(500 + player.radius, centralBodyRadius + 520);
}

function updateCampaignCenterContest(dt) {
  if (!campaign.active || campaign.completed || campaign.centerClaimed) return;
  const controlRadius = campaignCenterControlRadius();
  const playerInside = distance(player, campaignSystemCenter) <= controlRadius;
  if (playerInside && !campaign.centerContestActive) {
    campaign.centerContestActive = true;
    addEvent("Center control initiated. Hold the gravity well against rival interference.", "#ffcf5a");
  }
  if (!campaign.centerContestActive) return;

  const contestingRivals = rivals.filter((rival) =>
    (rival.formationTimer || 0) <= 0
      && distance(rival, campaignSystemCenter) <= controlRadius + 170,
  );
  campaign.centerContested = playerInside && contestingRivals.length > 0;

  for (const rival of rivals) {
    if (!rival.campaignRacer || campaignCurrentRegionIndex(rival) < 2) continue;
    rival.target = { ...campaignSystemCenter, waypoint: true };
    rival.targetTimer = Math.max(rival.targetTimer, 0.35);
  }

  if (playerInside) {
    const adaptationControl = 1 + finiteNumber(campaignAdaptations.control, 0) * 0.15;
    const controlRate = (campaign.centerContested ? 0.35 : 1) * adaptationControl;
    campaign.centerControl = Math.min(
      campaign.centerControlRequired,
      campaign.centerControl + dt * controlRate,
    );
  } else {
    campaign.centerControl = Math.max(0, campaign.centerControl - dt * 0.6);
  }

  if (campaign.centerControl < campaign.centerControlRequired) return;
  campaign.centerClaimed = true;
  campaign.centerContested = false;
  addPlayerScore(1500 + currentCampaignSectorIndex * 500);
  burstParticles(player, 40);
  addEvent("Sector center claimed. Inward trajectory unlocked.", "#75f6d0");
}

function updatePlayer(dt) {
  player.repulsionStun = Math.max(0, finiteNumber(player.repulsionStun, 0) - dt);
  let ax = 0;
  let ay = 0;

  if (!blackHoleIsStunned(player)) {
    if (keys.has("arrowleft") || keys.has("a")) ax -= 1;
    if (keys.has("arrowright") || keys.has("d")) ax += 1;
    if (keys.has("arrowup") || keys.has("w")) ay -= 1;
    if (keys.has("arrowdown") || keys.has("s")) ay += 1;
  }

  const length = Math.hypot(ax, ay) || 1;
  if (Math.hypot(ax, ay) > 0.05) {
    player.lastMoveX = ax / length;
    player.lastMoveY = ay / length;
  }
  const campaignMomentum = campaign.active ? 1 + finiteNumber(campaignAdaptations.momentum, 0) * 0.08 : 1;
  const experimentThrust = campaignExperimentActive("rally") ? 1.12 : campaignExperimentActive("feast") ? 1.06 : 1;
  const baseThrust = campaignExperimentActive()
    ? clamp(1280 - player.radius * 1.2, 1000, 1240)
    : clamp(900 - player.radius * 5, 420, 820);
  const thrust = baseThrust * spinMovementMultiplier(player) * campaignMomentum * experimentThrust;
  player.vx += (ax / length) * thrust * dt;
  player.vy += (ay / length) * thrust * dt;

  const drag = Math.pow(campaignExperimentActive() ? 0.955 : 0.94, dt * 60);
  player.vx *= drag;
  player.vy *= drag;

  player.x += player.vx * dt;
  player.y += player.vy * dt;

  resolveWorldBounds(player, player.radius, 0.48);
  trackCampaignRegion(player);
  player.phase += finiteNumber(player.spin, 0) * dt * 1.6;
  player.invulnerable = Math.max(0, player.invulnerable - dt);
  player.whiteHoleCooldown = Math.max(0, player.whiteHoleCooldown - dt);
  player.tideCooldown = Math.max(0, player.tideCooldown - dt);
  player.blackHoleCollisionCooldown = Math.max(0, (player.blackHoleCollisionCooldown || 0) - dt);
}

function campaignEnvironmentalGravityEnabled() {
  return !campaign.active || currentCampaignSectorIndex !== 0;
}

function updateEntities(dt) {
  playerSolidContacts = playerSolidContacts.filter((contact) => {
    contact.life = Math.max(0, contact.life - dt);
    contact.heat = Math.max(0, contact.heat - dt * 2.4);
    return contact.life > 0 && entities.includes(contact.entity);
  });
  for (const entity of entities) {
    if (isIntangibleCampaignScenery(entity)) {
      entity.phase += entity.spin * dt;
      continue;
    }
    const gravityImmune = updateBufferEjectionGrace(entity, dt);
    if (!gravityImmune && updateTidalBreakup(entity, dt)) continue;

    const dx = player.x - entity.x;
    const dy = player.y - entity.y;
    const dist = Math.max(1, Math.hypot(dx, dy));
    const pullRange = player.radius * 8 + entity.radius * 3;

    if (dist < pullRange && blackHoleCanGravitate(player, entity)) {
      const force = (player.radius / Math.max(entity.radius, 1)) * 72 * (1 - dist / pullRange);
      entity.vx += (dx / dist) * force * dt;
      entity.vy += (dy / dist) * force * dt;
    }

    if (campaignEnvironmentalGravityEnabled() && dist < entity.radius * 7 && entity.mass > player.mass * 1.45) {
      const pull = (entity.mass / Math.max(player.mass, 1)) * 16 * (1 - dist / (entity.radius * 7));
      player.vx -= (dx / dist) * pull * dt;
      player.vy -= (dy / dist) * pull * dt;
      dangerPulse = Math.max(dangerPulse, 0.45);
    }

    if (!gravityImmune) {
      entity.vx *= Math.pow(0.985, dt * 60);
      entity.vy *= Math.pow(0.985, dt * 60);
    }
    entity.x += entity.vx * dt;
    entity.y += entity.vy * dt;
    entity.phase += entity.spin * dt;

    if (entity.x < 40 || entity.x > world.width - 40) entity.vx *= -0.7;
    if (entity.y < 40 || entity.y > world.height - 40) entity.vy *= -0.7;
    entity.x = clamp(entity.x, 40, world.width - 40);
    entity.y = clamp(entity.y, 40, world.height - 40);
  }

  entities = entities.filter((entity) => !entity.tidalDismantled);

  updateSpaceObjectSeparation();

  entities = entities.filter((entity) => {
    if (isIntangibleCampaignScenery(entity)) return true;
    if (entity.bufferCaptureGrace <= 0 && playerCanConsumeEntity(entity)) {
      const hitDistance = player.radius + entity.radius * 0.72;
      if (distance(player, entity) > hitDistance) return true;
      consume(entity);
      return false;
    }

    resolvePlayerSolidDiskContact(entity, dt);
    return true;
  });
}

function updateSpaceObjectSeparation() {
  const bodies = placementBlockers().filter((body) => body !== player && !body.fragment && !body.campaignBeltAsteroid && body.radius > 10 && !entityGravityImmune(body));
  const maxRadius = bodies.reduce((largest, body) => Math.max(largest, finiteNumber(body.radius, 0)), 0);
  const cellSize = clamp(maxRadius * 2 + 220, 560, 1600);
  const cells = new Map();

  bodies.forEach((body, index) => {
    const cellX = Math.floor(body.x / cellSize);
    const cellY = Math.floor(body.y / cellSize);
    const key = `${cellX},${cellY}`;
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key).push(index);
  });

  for (let i = 0; i < bodies.length; i += 1) {
    const firstCellX = Math.floor(bodies[i].x / cellSize);
    const firstCellY = Math.floor(bodies[i].y / cellSize);

    for (let offsetX = -1; offsetX <= 1; offsetX += 1) {
      for (let offsetY = -1; offsetY <= 1; offsetY += 1) {
        const neighborIndices = cells.get(`${firstCellX + offsetX},${firstCellY + offsetY}`);
        if (!neighborIndices) continue;

        for (const j of neighborIndices) {
          if (j <= i) continue;

          const first = bodies[i];
          const second = bodies[j];
          const firstLocked = first.finalTarget;
          const secondLocked = second.finalTarget;
          if (firstLocked && secondLocked) continue;

          const minDistance = first.radius + second.radius + objectSpacingPadding(first, second);
          let dx = second.x - first.x;
          let dy = second.y - first.y;
          let dist = Math.hypot(dx, dy);

          if (dist >= minDistance) continue;
          if (dist < 0.001) {
            const angle = Math.random() * Math.PI * 2;
            dx = Math.cos(angle);
            dy = Math.sin(angle);
            dist = 0;
          }

          const normalDistance = Math.max(1, Math.hypot(dx, dy));
          const nx = dx / normalDistance;
          const ny = dy / normalDistance;
          const push = (minDistance - dist) * 0.5;
          const firstMass = Math.max(1, finiteNumber(first.mass, first.radius));
          const secondMass = Math.max(1, finiteNumber(second.mass, second.radius));
          const firstBias = firstLocked ? 0 : secondLocked ? 1 : secondMass / (firstMass + secondMass);
          const secondBias = secondLocked ? 0 : firstLocked ? 1 : firstMass / (firstMass + secondMass);

          first.x -= nx * push * firstBias;
          first.y -= ny * push * firstBias;
          second.x += nx * push * secondBias;
          second.y += ny * push * secondBias;

          first.vx = finiteNumber(first.vx, 0) - nx * 6 * firstBias;
          first.vy = finiteNumber(first.vy, 0) - ny * 6 * firstBias;
          second.vx = finiteNumber(second.vx, 0) + nx * 6 * secondBias;
          second.vy = finiteNumber(second.vy, 0) + ny * 6 * secondBias;

          if (!firstLocked) {
            first.x = clamp(first.x, first.radius, world.width - first.radius);
            first.y = clamp(first.y, first.radius, world.height - first.radius);
          }
          if (!secondLocked) {
            second.x = clamp(second.x, second.radius, world.width - second.radius);
            second.y = clamp(second.y, second.radius, world.height - second.radius);
          }
        }
      }
    }
  }
}

function solidRadiusForStarObstacle(obstacle) {
  if (obstacle.kind === "galacticCore") return obstacle.radius * 0.84;
  if (obstacle.kind === "neutronStar") return obstacle.radius * 0.92;
  return obstacle.radius * 1.05;
}

function solidCollisionRadiusForEntity(entity) {
  if (solidStarKinds.has(entity.kind)) return solidRadiusForStarObstacle(entity);
  return entity.radius * 0.94;
}

function separateBodyFromSolidObstacle(body, obstacle) {
  if (!isBlackHoleSolidObstacle(obstacle)) return;
  if (blackHoleCanConsumeEntity(body, obstacle)) return;

  const obstacleRadius = solidCollisionRadiusForEntity(obstacle);
  const minDistance = body.radius + obstacleRadius;
  let dx = body.x - obstacle.x;
  let dy = body.y - obstacle.y;
  let dist = Math.hypot(dx, dy);

  if (dist >= minDistance) return;
  if (dist < 0.001) {
    const angle = Math.random() * Math.PI * 2;
    dx = Math.cos(angle);
    dy = Math.sin(angle);
    dist = 0;
  }

  const normalDistance = Math.max(1, Math.hypot(dx, dy));
  const nx = dx / normalDistance;
  const ny = dy / normalDistance;
  const push = minDistance - dist;
  body.x += nx * push;
  body.y += ny * push;
  body.vx += nx * Math.min(220, push * 7);
  body.vy += ny * Math.min(220, push * 7);

  body.x = clamp(body.x, body.radius, world.width - body.radius);
  body.y = clamp(body.y, body.radius, world.height - body.radius);
}

function separateBlackHolesFromSolidObstacles() {
  const obstacles = [
    ...entities.filter(isSolidSpaceObject),
    ...(finalTarget ? [finalTarget] : []),
    ...quasars,
    ...magnetars,
  ];
  if (!obstacles.length) return;

  const blackHoles = [player, ...rivals];
  for (const body of blackHoles) {
    for (const obstacle of obstacles) {
      separateBodyFromSolidObstacle(body, obstacle);
    }
  }
}

function updateFinalTarget(dt) {
  if (!finalTarget) return;

  finalTarget.phase += finalTarget.spin * dt;
  if (updateTidalBreakup(finalTarget, dt)) {
    const playerDismantled = finalTarget.tidalDismantler === player;
    finalTarget = null;
    if (playerDismantled) addEvent("Galactic core dismantled: survival continues.", "#75f6d0");
    return;
  }

  const dist = Math.max(1, distance(player, finalTarget));
  const pullRange = finalTarget.radius * 5.8;

  if (dist < pullRange && !blackHoleCanConsumeEntity(player, finalTarget)) {
    const pull = 44 * (1 - dist / pullRange);
    player.vx += ((finalTarget.x - player.x) / dist) * pull * dt;
    player.vy += ((finalTarget.y - player.y) / dist) * pull * dt;
    dangerPulse = Math.max(dangerPulse, 0.7);
  }

  if (dist > player.radius + finalTarget.radius * 0.72) return;

  if (blackHoleCanConsumeEntity(player, finalTarget)) {
    addPlayerScore(finalTarget.mass * 24);
    player.mass += finalTarget.mass * 0.82;
    player.radius = playerRadiusFromMass(player.mass);
    startSwallowAnimation(finalTarget, player);
    burstParticles(finalTarget, 44);
    finalTarget = null;
    addEvent("Galactic core consumed: survival continues.", "#75f6d0");
    return;
  }

  hurt(finalTarget);
}

function updateMassPressure(dt) {
  if (campaignCombatRulesEnabled()) {
    const bodies = [player, ...rivals];
    for (const body of bodies) {
      const spin = finiteNumber(body.spin, 0);
      const magnitude = Math.max(0, Math.abs(spin) - campaignSpinDecayRate * dt);
      body.spin = (Math.sign(spin) || Math.sign(body.visualSpinSign) || 1) * magnitude;
      if (magnitude <= 0) triggerCampaignBlackHoleDeath(body, "spin");
    }
    return;
  }

  const decayBodies = [player, ...rivals];
  for (const body of decayBodies) {
    const floor = body === player ? 12 : 10;
    const loss = Math.max(0.0015, body.mass * baselineDecayRate) * dt;
    body.mass = Math.max(floor, body.mass - loss);
    updateBlackHoleRadius(body);
  }

  if (player.mass < 300) return;

  if (!hawkingWarned) {
    hawkingWarned = true;
    addEvent("Hawking pressure rising: large mass now decays.", "#ffcf5a");
  }

  const overMass = player.mass - 300;
  const anchorPressure = quantumAnchors.length * 0.32;
  const decayRate = Math.pow(overMass / 260, 2) * (1.25 + anchorPressure);
  const loss = decayRate * dt;
  player.mass = Math.max(12, player.mass - loss);
  player.radius = playerRadiusFromMass(player.mass);

  if (Math.random() < decayRate * dt * 0.12) {
    ejectMassFragment(player, randomBetween(3, 9), "neutral");
  }
}

function triggerInstabilityBurst() {
  const loss = drainBodyMass(player, Math.max(30, player.mass * 0.14), "#ffcf5a");
  if (loss <= 0) return;

  overgrowthInstability = 42;
  lastInstabilityBurst = raceTime;
  addCameraShakeAt(player, 24);
  dangerPulse = Math.max(dangerPulse, 1);
  comboMultiplier = 1;
  comboTimer = 0;
  addEvent("Event horizon instability shed mass.", "#ffcf5a");

  for (let i = 0; i < 2; i += 1) {
    quantumAnchors.push(makeQuantumAnchor(quantumAnchors.length + i));
  }

  if (!campaign.active && whiteHoles.length < 8) {
    whiteHoles.push(makeWhiteHole(whiteHoles.length, true, true));
  }
}

function updateOvergrowthChecks(dt) {
  if (campaignCombatRulesEnabled()) return;
  if (player.mass < instabilityMassThreshold) {
    overgrowthInstability = Math.max(0, overgrowthInstability - dt * 8);
    return;
  }

  if (!instabilityWarned) {
    instabilityWarned = true;
    addEvent("Overgrowth check active: stability now matters.", "#ffcf5a");
  }

  const massPressure = Math.max(0, player.mass - instabilityMassThreshold) / 260;
  const comboPressure = Math.max(0, comboMultiplier - 1) * 0.18;
  const anchorPressure = quantumAnchors.length * 0.012;
  overgrowthInstability = Math.min(
    110,
    overgrowthInstability + (massPressure * 5.2 + comboPressure + anchorPressure) * dt,
  );

  if (player.vx * player.vx + player.vy * player.vy < 900) {
    overgrowthInstability = Math.max(0, overgrowthInstability - dt * 1.8);
  }

  if (overgrowthInstability >= 45 && quantumAnchors.length < 5) {
    quantumAnchors.push(makeQuantumAnchor(quantumAnchors.length));
    addEvent("Containment anchor locked onto your horizon.", "#ffffff");
  }

  if (!campaign.active && overgrowthInstability >= 68 && whiteHoleStormTimer > 8) {
    whiteHoleStormTimer = 8;
  }

  if (overgrowthInstability >= 100 && Math.abs(raceTime - lastInstabilityBurst) > 4) {
    triggerInstabilityBurst();
  }
}

function moveBody(body, dt, margin = 40) {
  body.x += body.vx * dt;
  body.y += body.vy * dt;
  resolveWorldBounds(body, margin, 0.72);
}

function affectBlackHoles(callback) {
  callback(player, true);
  for (const rival of rivals) callback(rival, false);
}

function updateWormholes(dt) {
  for (const wormhole of wormholes) {
    wormhole.phase += dt * (wormhole.campaignLightHole ? 1.35 : 2.2);
    wormhole.cooldown = Math.max(0, wormhole.cooldown - dt);
  }
  for (let i = 0; i < wormholes.length; i += 2) {
    const a = wormholes[i];
    const b = wormholes[i + 1];
    if (!a || !b) continue;
    affectBlackHoles((body) => {
      for (const [from, to] of [[a, b], [b, a]]) {
        if (from.cooldown > 0 || distance(body, from) > from.radius + body.radius * 0.35) continue;
        if (from.campaignLightHole) {
          const exitAngle = finiteNumber(to.exitAngle, Math.atan2(to.y - from.y, to.x - from.x));
          const clearance = to.radius + body.radius + 24;
          body.x = to.x + Math.cos(exitAngle) * clearance;
          body.y = to.y + Math.sin(exitAngle) * clearance;
          body.vx *= 0.92;
          body.vy *= 0.92;
        } else {
          body.x = to.x + randomBetween(-to.radius, to.radius);
          body.y = to.y + randomBetween(-to.radius, to.radius);
          body.vx *= 0.75;
          body.vy *= 0.75;
        }
        from.cooldown = 1.35;
        to.cooldown = 1.35;
        if (body === player) {
          if (from.campaignLightHole && campaignExperimentActive("rally")) campaign.experimentPortalJumps += 1;
          addEvent(from.campaignLightHole ? `Light Gate jump → ${to.label}.` : "Wormhole transit.", from.color || "#c792ff");
          dangerPulse = Math.max(dangerPulse, 0.28);
        }
      }
    });
  }
}

function updateCosmicMechanics(dt) {
  cosmicEvents.bigBangTimer -= dt;
  cosmicEvents.darkEnergyTimer -= dt;
  cosmicEvents.darkEnergyActive = Math.max(0, cosmicEvents.darkEnergyActive - dt);

  if (cosmicEvents.bigBangTimer <= 0) {
    cosmicEvents.bigBangTimer = randomBetween(42, 62);
    cosmicEvents.bigBangWave = {
      x: randomBetween(600, world.width - 600),
      y: randomBetween(600, world.height - 600),
      radius: 40,
      speed: 720,
      life: 3.5,
    };
    cosmicEvents.inflationZones.push({
      x: randomBetween(700, world.width - 700),
      y: randomBetween(700, world.height - 700),
      radius: 120,
      maxRadius: randomBetween(460, 680),
      life: 14,
    });
    addEvent("Big Bang shockwave expanding.", "#ffcf5a");
  }

  if (cosmicEvents.darkEnergyTimer <= 0) {
    cosmicEvents.darkEnergyTimer = randomBetween(46, 72);
    cosmicEvents.darkEnergyActive = 10;
    addEvent("Dark energy surge: the map is stretching.", "#c792ff");
  }

  if (cosmicEvents.bigBangWave) {
    const wave = cosmicEvents.bigBangWave;
    wave.radius += wave.speed * dt;
    wave.life -= dt;
    const bodies = [player, ...rivals, ...entities];
    for (const body of bodies) {
      const dist = Math.max(1, distance(body, wave));
      const band = Math.abs(dist - wave.radius);
      if (band > 44) continue;
      const force = (1 - band / 44) * 650;
      body.vx += ((body.x - wave.x) / dist) * force;
      body.vy += ((body.y - wave.y) / dist) * force;
    }
    if (wave.life <= 0 || wave.radius > world.width * 1.2) cosmicEvents.bigBangWave = null;
  }

  cosmicEvents.inflationZones = cosmicEvents.inflationZones.filter((zone) => {
    zone.life -= dt;
    zone.radius = Math.min(zone.maxRadius, zone.radius + 44 * dt);
    const bodies = [player, ...rivals, ...entities];
    for (const body of bodies) {
      const dist = Math.max(1, distance(body, zone));
      if (dist > zone.radius) continue;
      const force = (1 - dist / zone.radius) * 150;
      body.vx += ((body.x - zone.x) / dist) * force * dt;
      body.vy += ((body.y - zone.y) / dist) * force * dt;
    }
    return zone.life > 0;
  });

  if (cosmicEvents.darkEnergyActive > 0) {
    const center = { x: world.width / 2, y: world.height / 2 };
    const bodies = [player, ...rivals, ...entities];
    for (const body of bodies) {
      const dist = Math.max(1, distance(body, center));
      const force = 28;
      body.vx += ((body.x - center.x) / dist) * force * dt;
      body.vy += ((body.y - center.y) / dist) * force * dt;
    }
  }

  for (const current of darkMatterCurrents) {
    current.phase += dt;
    const ax = current.x - Math.cos(current.angle) * current.length * 0.5;
    const ay = current.y - Math.sin(current.angle) * current.length * 0.5;
    const bx = current.x + Math.cos(current.angle) * current.length * 0.5;
    const by = current.y + Math.sin(current.angle) * current.length * 0.5;
    const bodies = [player, ...rivals, ...entities];
    for (const body of bodies) {
      const projected = projectPointToSegment(body.x, body.y, ax, ay, bx, by);
      if (projected.distance > current.width) continue;
      const force = (1 - projected.distance / current.width) * current.force;
      body.vx += Math.cos(current.angle) * force * dt;
      body.vy += Math.sin(current.angle) * force * dt;
    }
  }

  for (const disk of accretionDisks) {
    disk.phase += disk.spin * dt;
    const dist = distance(player, disk);
    if (dist < disk.radius && dist > disk.innerRadius) {
      const angle = Math.atan2(player.y - disk.y, player.x - disk.x) + Math.PI / 2;
      player.vx += Math.cos(angle) * 120 * dt;
      player.vy += Math.sin(angle) * 120 * dt;
      addPlayerScore(18 * dt);
      overgrowthInstability = Math.min(100, overgrowthInstability + 4 * dt);
      dangerPulse = Math.max(dangerPulse, 0.18);
    }
  }

  if (Math.random() < dt * 0.09 && gammaBursts.length < 2) {
    const source = magnetars[Math.floor(Math.random() * magnetars.length)] || null;
    gammaBursts.push(makeGammaBurst(source));
    addEvent("Gamma-ray burst detected.", "#a6d8ff");
  }
  gammaBursts = gammaBursts.filter((burst) => {
    burst.life -= dt;
    burst.warmup = Math.max(0, burst.warmup - dt);
    if (burst.warmup <= 0) {
      const ax = burst.x;
      const ay = burst.y;
      const bx = burst.x + Math.cos(burst.angle) * burst.length;
      const by = burst.y + Math.sin(burst.angle) * burst.length;
      const hit = projectPointToSegment(player.x, player.y, ax, ay, bx, by);
      if (hit.distance < burst.width + player.radius * 0.35) {
        drainBodyMass(player, Math.max(0.8, player.mass * 0.015 * dt), burst.color);
        dangerPulse = Math.max(dangerPulse, 0.9);
      }
    }
    return burst.life > 0;
  });

  vacuumBubbles = vacuumBubbles.filter((bubble) => {
    bubble.life -= dt;
    bubble.radius = Math.min(bubble.maxRadius, bubble.radius + bubble.growth * dt);
    if (distance(player, bubble) < bubble.radius) {
      player.vx *= Math.pow(0.982, dt * 60);
      player.vy *= Math.pow(0.982, dt * 60);
      drainBodyMass(player, Math.max(0.4, player.mass * 0.006 * dt), bubble.color);
      dangerPulse = Math.max(dangerPulse, 0.45);
    }
    return bubble.life > 0;
  });
  if (vacuumBubbles.length < 1 && Math.random() < dt * 0.025) {
    vacuumBubbles.push(makeVacuumBubble());
    addEvent("Vacuum decay bubble forming.", "#c792ff");
  }

  for (const quasar of quasars) {
    quasar.phase += dt;
    quasar.angle += dt * 0.35;
    const dist = Math.max(1, distance(player, quasar));
    if (dist < quasar.radius * 8) {
      const pull = (1 - dist / (quasar.radius * 8)) * 35;
      player.vx += ((quasar.x - player.x) / dist) * pull * dt;
      player.vy += ((quasar.y - player.y) / dist) * pull * dt;
    }
    for (const beamAngle of [quasar.angle, quasar.angle + Math.PI]) {
      const bx = quasar.x + Math.cos(beamAngle) * quasar.radius * 7;
      const by = quasar.y + Math.sin(beamAngle) * quasar.radius * 7;
      const hit = projectPointToSegment(player.x, player.y, quasar.x, quasar.y, bx, by);
      if (hit.distance < 44) {
        player.vx += Math.cos(beamAngle) * 260 * dt;
        player.vy += Math.sin(beamAngle) * 260 * dt;
        dangerPulse = Math.max(dangerPulse, 0.5);
      }
    }
    if (dist < player.radius + quasar.radius * 0.72) {
      if (blackHoleCanConsumeEntity(player, quasar)) {
        addPlayerScore(quasar.mass * 18);
        player.mass += quasar.mass * 0.34;
        player.radius = playerRadiusFromMass(player.mass);
        startSwallowAnimation(quasar, player);
        burstParticles(quasar, 40);
        quasar.consumed = true;
        addEvent("Quasar consumed: jets destabilized your horizon.", "#ffcf5a");
        overgrowthInstability = Math.min(100, overgrowthInstability + 28);
      } else {
        hurt(quasar);
      }
    }
  }
  quasars = quasars.filter((quasar) => !quasar.consumed);

  for (const magnetar of magnetars) {
    magnetar.phase += dt * 1.8;
    magnetar.pulseTimer -= dt;
    if (magnetar.pulseTimer <= 0) {
      magnetar.pulseTimer = randomBetween(3.8, 6.5);
      const dist = Math.max(1, distance(player, magnetar));
      if (dist < 760) {
        player.vx += ((player.x - magnetar.x) / dist) * 360;
        player.vy += ((player.y - magnetar.y) / dist) * 360;
        abilities.pulse.cooldown = Math.max(abilities.pulse.cooldown, 1.2);
        abilities.dash.cooldown = Math.max(abilities.dash.cooldown, 1.2);
        abilities.repulsion.cooldown = Math.max(abilities.repulsion.cooldown, 1.2);
        dangerPulse = Math.max(dangerPulse, 0.75);
        addEvent("Magnetar pulse disrupted abilities.", "#77a7ff");
      }
      gammaBursts.push(makeGammaBurst(magnetar));
    }
  }
}

function updateRace(dt) {
  if (tutorialActive) {
    raceTime = 0;
    comboTimer = Math.max(0, comboTimer - dt);
    dangerPulse = Math.max(0, dangerPulse - dt);
    eventMessages = eventMessages
      .map((event) => ({ ...event, life: event.life - dt }))
      .filter((event) => event.life > 0);
    return;
  }

  raceTime += dt;
  comboTimer = Math.max(0, comboTimer - dt);
  dangerPulse = Math.max(0, dangerPulse - dt);
  eventMessages = eventMessages
    .map((event) => ({ ...event, life: event.life - dt }))
    .filter((event) => event.life > 0);

  if (comboTimer <= 0) {
    comboMultiplier = Math.max(1, comboMultiplier - dt * 1.6);
  }
}

function updateParticles(dt) {
  particles = particles.filter((particle) => {
    particle.life -= dt;
    particle.x += particle.vx * dt;
    particle.y += particle.vy * dt;
    particle.vx *= Math.pow(0.91, dt * 60);
    particle.vy *= Math.pow(0.91, dt * 60);
    return particle.life > 0;
  });
}

function updateBreakupFragments(dt) {
  breakupFragments = breakupFragments.filter((fragment) => {
    fragment.life -= dt;
    if (fragment.target) {
      fragment.targetX = fragment.target.x;
      fragment.targetY = fragment.target.y;
    }

    const dx = fragment.targetX - fragment.x;
    const dy = fragment.targetY - fragment.y;
    const dist = Math.max(1, Math.hypot(dx, dy));
    const nx = dx / dist;
    const ny = dy / dist;
    const tangentX = -ny;
    const tangentY = nx;
    const progress = 1 - fragment.life / fragment.maxLife;
    const gravity = (fragment.core ? 950 : 760) * (0.35 + progress * 1.4);
    const spiral = (fragment.core ? 220 : 160) * (1 - progress);

    fragment.vx += (nx * gravity + tangentX * spiral * Math.sign(fragment.spin || 1)) * dt;
    fragment.vy += (ny * gravity + tangentY * spiral * Math.sign(fragment.spin || 1)) * dt;
    fragment.vx *= Math.pow(0.955, dt * 60);
    fragment.vy *= Math.pow(0.955, dt * 60);
    fragment.x += fragment.vx * dt;
    fragment.y += fragment.vy * dt;
    fragment.angle += fragment.spin * dt;
    fragment.radius *= Math.pow(0.988, dt * 60);

    return fragment.life > 0 && dist > Math.max(2, fragment.radius * 0.4);
  });
}

function updateSwallowAnimations(dt) {
  swallowAnimations = swallowAnimations.filter((animation) => {
    animation.life -= dt;
    if (animation.target) {
      animation.targetX = animation.target.x;
      animation.targetY = animation.target.y;
      animation.targetRadius = Math.max(8, animation.target.radius || animation.targetRadius);
    }
    return animation.life > 0;
  });
}

function updateBlackHoleCollisionAnimations(dt) {
  blackHoleCollisionAnimations = blackHoleCollisionAnimations.filter((animation) => {
    animation.life -= dt;
    if (animation.target) {
      animation.targetX = animation.target.x;
      animation.targetY = animation.target.y;
      animation.targetRadius = Math.max(12, animation.target.radius || animation.targetRadius);
    }
    return animation.life > 0;
  });
}

function updateSingularitySplitAnimations(dt) {
  singularitySplitAnimations = singularitySplitAnimations.filter((animation) => {
    animation.life -= dt;
    return animation.life > 0;
  });
}

function updateHunterWreckAnimations(dt) {
  hunterWreckAnimations = hunterWreckAnimations.filter((animation) => {
    animation.life -= dt;
    animation.x += animation.vx * dt;
    animation.y += animation.vy * dt;
    animation.vx *= Math.pow(0.9, dt * 60);
    animation.vy *= Math.pow(0.9, dt * 60);
    return animation.life > 0;
  });
}

function finishCampaignExperiment(success, detail) {
  if (campaign.experimentComplete) return;
  campaign.experimentComplete = true;
  const profile = activeCampaignExperimentProfile();
  finish(success ? `${profile.title} complete` : `${profile.title} ended`, detail);
}

function updateCampaignExperiment(dt) {
  const profile = activeCampaignExperimentProfile();
  if (!profile || campaign.experimentComplete) return;
  campaign.experimentElapsed += dt;

  if (campaignExperimentActive("siege") && campaign.collapsibleStar?.campaignApexCollapse && !campaign.collapsibleStar.stellarDeathPending) {
    const currentStability = finiteNumber(campaign.collapsibleStar.stellarStability, 6);
    if (campaign.experimentSiegeLastStability === null || currentStability < campaign.experimentSiegeLastStability) {
      campaign.experimentSiegeLastStability = currentStability;
      campaign.experimentSiegeStallTimer = 0;
    } else {
      campaign.experimentSiegeStallTimer += dt;
    }
    if (campaign.experimentSiegeStallTimer >= 22) {
      const attacker = rivals.find((rival) => rival.campaignStarbreaker);
      damageStarWithMissile(campaign.collapsibleStar, {
        disrupted: true,
        vx: attacker ? campaign.collapsibleStar.x - attacker.x : 0,
        vy: attacker ? campaign.collapsibleStar.y - attacker.y : 0,
      });
      addEvent("Starbreaker focus fire breaches the Wayfarer Crown.", "#ffcf5a");
      campaign.experimentSiegeLastStability = finiteNumber(campaign.collapsibleStar?.stellarStability, 0);
      campaign.experimentSiegeStallTimer = 0;
    }
  }

  if (campaignExperimentActive("feast") && player.mass >= profile.targetMass) {
    finishCampaignExperiment(true, `Reached ${Math.floor(player.mass)} mass with ${Math.max(0, Math.ceil(profile.timeLimit - campaign.experimentElapsed))} seconds left.`);
  } else if (campaignExperimentActive("rally") && campaign.experimentPortalJumps >= profile.targetJumps) {
    finishCampaignExperiment(true, `${campaign.experimentPortalJumps} jumps chained in ${campaign.experimentElapsed.toFixed(1)} seconds.`);
  } else if (campaignExperimentActive("gauntlet") && campaign.experimentElapsed >= profile.timeLimit) {
    finishCampaignExperiment(true, `Survived with ${Math.floor(player.mass)} mass and ${campaign.rivalsDefeated} rivals defeated.`);
  } else if ((campaignExperimentActive("apex") || campaignExperimentActive("siege")) && campaign.experimentBossDefeated) {
    finishCampaignExperiment(true, `Cinder Apex defeated at ${Math.floor(player.mass)} mass.`);
  } else if (profile.timeLimit && campaign.experimentElapsed >= profile.timeLimit && !campaignExperimentActive("gauntlet")) {
    finishCampaignExperiment(false, campaignExperimentActive("feast")
      ? `Finished at ${Math.floor(player.mass)}/${profile.targetMass} mass.`
      : campaignExperimentActive("rally")
        ? `Completed ${campaign.experimentPortalJumps}/${profile.targetJumps} Light Gate jumps.`
        : "The Wayfarer Crown encounter outlasted you.");
  }
}

function update(dt) {
  if (tutorialActive && tutorialPaused) {
    updateHud();
    return;
  }

  updateRace(dt);
  if (campaign.active) campaign.sectorIntroTimer = Math.max(0, campaign.sectorIntroTimer - dt);
  updateAbilities(dt);
  updateCampaignNavigation(dt);
  updatePlayer(dt);
  updateEntities(dt);
  updateRivals(dt);
  updateCampaignCenterContest(dt);
  updateAbsorptionBuffers(dt);
  flushAbsorptionEjections();
  updateBlackHoleTides(dt);
  updateSpinFrameDragging(dt);
  updateWhiteHoles(dt);
  updateWormholes(dt);
  updateQuantumAnchors(dt);
  updateFinalTarget(dt);
  separateBlackHolesFromSolidObstacles();
  updateMassPressure(dt);
  updateOvergrowthChecks(dt);
  updateCivilizationAlert(dt);
  updateDefenseBeams(dt);
  updateHunterCraft(dt);
  updateHunterMissiles(dt);
  updatePendingStellarCollapses(dt);
  updateSwallowAnimations(dt);
  updateBlackHoleCollisionAnimations(dt);
  updateSingularitySplitAnimations(dt);
  updateHunterWreckAnimations(dt);
  updateBreakupFragments(dt);
  updateParticles(dt);
  spawnMaintenance();
  updateTutorialProgress(dt);
  if (campaign.active) {
    updateCampaignExperiment(dt);
    const primaryRival = rivals.find((rival) => rival.campaignPrimary);
    if (!primaryRival) campaign.rivalAbsorbed = true;
    else if (player.mass >= primaryRival.mass * 1.25) campaign.rivalOutgrown = true;
    updateCampaignObjective();
  }
  updateMultiplayer(dt);
  cameraShake = Math.max(0, cameraShake - dt * 18);
  updateHud();
}

function camera() {
  const viewportExtent = Math.min(width, height);
  const zoomOutRadiusRatio = campaignExperimentActive()
    ? experimentCameraZoomOutRadiusRatio
    : cameraZoomOutRadiusRatio;
  const adaptiveZoom = clamp(
    viewportExtent / Math.max(viewportExtent, player.radius / zoomOutRadiusRatio),
    0.28,
    1,
  );
  const zoom = clamp(adaptiveZoom * campaignSectorCameraZoom(), 0.08, 1);
  const viewWidth = width / zoom;
  const viewHeight = height / zoom;
  return {
    x: player.x - viewWidth / 2,
    y: player.y - viewHeight / 2,
    zoom,
  };
}

function worldToScreen(body, cam) {
  return {
    x: (body.x - cam.x) * cam.zoom,
    y: (body.y - cam.y) * cam.zoom,
  };
}

function beginWorldDraw(cam) {
  ctx.save();
  ctx.scale(cam.zoom, cam.zoom);
}

function endWorldDraw() {
  ctx.restore();
}

function inCameraView(x, y, cam, margin) {
  return x >= -margin && x <= width / cam.zoom + margin && y >= -margin && y <= height / cam.zoom + margin;
}

function drawBackground(cam) {
  const time = performance.now() * 0.001;
  const skyColors = selectedMap === "campaign" ? activeCampaignSector().sky : ["#020511", "#07111e", "#120817", "#05030a"];
  const sky = ctx.createLinearGradient(0, 0, width, height);
  sky.addColorStop(0, skyColors[0]);
  sky.addColorStop(0.42, skyColors[1]);
  sky.addColorStop(0.72, skyColors[2]);
  sky.addColorStop(1, skyColors[3]);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  const nebulaShiftX = ((-cam.x * 0.045) % width) - width * 0.18;
  const nebulaShiftY = ((-cam.y * 0.035) % height) - height * 0.14;
  ctx.save();
  ctx.globalAlpha = 0.58;
  let cloud = ctx.createRadialGradient(
    nebulaShiftX + width * 0.78,
    nebulaShiftY + height * 0.28,
    20,
    nebulaShiftX + width * 0.78,
    nebulaShiftY + height * 0.28,
    Math.max(width, height) * 0.62,
  );
  cloud.addColorStop(0, "rgba(117, 246, 208, 0.16)");
  cloud.addColorStop(0.36, "rgba(199, 146, 255, 0.09)");
  cloud.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = cloud;
  ctx.fillRect(0, 0, width, height);

  cloud = ctx.createRadialGradient(
    nebulaShiftX + width * 0.16,
    nebulaShiftY + height * 0.78,
    10,
    nebulaShiftX + width * 0.16,
    nebulaShiftY + height * 0.78,
    Math.max(width, height) * 0.52,
  );
  cloud.addColorStop(0, "rgba(255, 207, 90, 0.12)");
  cloud.addColorStop(0.42, "rgba(255, 122, 112, 0.08)");
  cloud.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = cloud;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();

  drawAmbientGalaxies(cam);
  drawAmbientStarfield(cam);

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (const cloudLayer of nebulaClouds) {
    const parallaxX = cloudLayer.x - cam.x * cloudLayer.layer;
    const parallaxY = cloudLayer.y - cam.y * cloudLayer.layer;
    const screenX = ((parallaxX % (width + cloudLayer.radius)) + width + cloudLayer.radius) % (width + cloudLayer.radius) - cloudLayer.radius * 0.5;
    const screenY = ((parallaxY % (height + cloudLayer.radius)) + height + cloudLayer.radius) % (height + cloudLayer.radius) - cloudLayer.radius * 0.5;
    const radius = cloudLayer.radius * (0.34 + cloudLayer.layer * 2.4);

    ctx.save();
    ctx.translate(screenX, screenY);
    ctx.rotate(cloudLayer.angle + time * 0.01);
    ctx.scale(cloudLayer.stretch, 0.72);
    ctx.globalAlpha = cloudLayer.alpha;
    const nebula = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    nebula.addColorStop(0, cloudLayer.colorA);
    nebula.addColorStop(0.48, cloudLayer.colorB);
    nebula.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = nebula;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.lineCap = "round";
  for (let i = 0; i < 3; i += 1) {
    const drift = time * (5 + i * 2);
    const y = ((height * (0.22 + i * 0.24) + drift) % (height + 240)) - 120;
    ctx.globalAlpha = 0.06 + i * 0.018;
    ctx.strokeStyle = i === 1 ? "rgba(117, 246, 208, 0.55)" : "rgba(199, 146, 255, 0.45)";
    ctx.lineWidth = 18 + i * 10;
    ctx.beginPath();
    ctx.moveTo(-160, y);
    ctx.bezierCurveTo(width * 0.25, y - 160, width * 0.54, y + 170, width + 160, y - 60);
    ctx.stroke();
  }
  ctx.restore();

  ctx.save();
  for (const star of stars) {
    const x = ((star.x % world.width) + world.width) % world.width;
    const y = ((star.y % world.height) + world.height) % world.height;
    const screenX = x - cam.x * star.layer;
    const screenY = y - cam.y * star.layer;
    if (screenX < -40 || screenX > width + 40 || screenY < -40 || screenY > height + 40) continue;

    const lensing = starLensingFor(screenX, screenY, star, cam);
    ctx.globalAlpha = clamp(
      star.alpha + Math.sin(time * star.twinkle + star.phase) * 0.12 + (lensing?.alphaBoost || 0),
      0.12,
      1,
    );
    ctx.fillStyle = star.color;
    if (lensing) {
      ctx.save();
      ctx.translate(screenX, screenY);
      ctx.rotate(lensing.angle);
      ctx.globalCompositeOperation = "lighter";
      const streak = ctx.createLinearGradient(-lensing.length * 0.55, 0, lensing.length * 0.55, 0);
      streak.addColorStop(0, "rgba(255,255,255,0)");
      streak.addColorStop(0.5, star.color);
      streak.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = streak;
      ctx.beginPath();
      ctx.ellipse(0, 0, lensing.length, lensing.width, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      ctx.beginPath();
      ctx.arc(screenX, screenY, star.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
}

function drawIrregularBody(entity, wobble = 0.14) {
  ctx.beginPath();
  for (let i = 0; i < 12; i += 1) {
    const angle = (i / 12) * Math.PI * 2;
    const roughness = 0.84 + Math.sin(entity.phase * 2 + i * 1.8) * wobble;
    const r = entity.radius * roughness;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  ctx.save();
  ctx.globalAlpha *= 0.34;
  ctx.fillStyle = "rgba(255,255,255,0.72)";
  ctx.beginPath();
  ctx.arc(-entity.radius * 0.22, -entity.radius * 0.28, Math.max(1, entity.radius * 0.16), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function getSprite(key) {
  const image = spriteImages[key];
  return image && image.complete && image.naturalWidth > 0 ? image : null;
}

function drawSpriteImage(key, width, height = width) {
  const image = getSprite(key);
  if (!image) return false;

  ctx.drawImage(image, -width / 2, -height / 2, width, height);
  return true;
}

function drawObjectShadow(radius, alpha = 0.28) {
  const shadow = ctx.createRadialGradient(-radius * 0.18, radius * 0.2, radius * 0.22, 0, 0, radius * 1.22);
  shadow.addColorStop(0, `rgba(0,0,0,${alpha * 0.12})`);
  shadow.addColorStop(0.64, `rgba(0,0,0,${alpha})`);
  shadow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 1.22, 0, Math.PI * 2);
  ctx.fill();
}

function drawAtmosphericRim(entity, color = "#edf4ff", alpha = 0.34) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = color;
  ctx.globalAlpha *= alpha;
  ctx.lineWidth = Math.max(1.2, entity.radius * 0.045);
  ctx.beginPath();
  ctx.arc(0, 0, entity.radius * 1.02, Math.PI * 0.62, Math.PI * 1.52);
  ctx.stroke();
  ctx.globalAlpha *= 0.72;
  ctx.lineWidth = Math.max(1, entity.radius * 0.025);
  ctx.beginPath();
  ctx.arc(0, 0, entity.radius * 1.08, Math.PI * 1.42, Math.PI * 2.15);
  ctx.stroke();
  ctx.restore();
}

function drawRockDetails(entity, craterColor = "rgba(35,31,29,0.32)") {
  ctx.save();
  ctx.globalAlpha *= 0.82;
  ctx.fillStyle = craterColor;
  const craterCount = clamp(Math.round(entity.radius / 7), 3, 9);
  for (let i = 0; i < craterCount; i += 1) {
    const angle = i * 2.31 + entity.phase * 0.2;
    const distanceFromCenter = entity.radius * (0.2 + ((i * 37) % 43) / 100);
    const craterRadius = entity.radius * (0.055 + ((i * 19) % 17) / 210);
    ctx.beginPath();
    ctx.ellipse(
      Math.cos(angle) * distanceFromCenter,
      Math.sin(angle * 0.8) * distanceFromCenter,
      craterRadius * 1.35,
      craterRadius,
      angle,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }
  ctx.restore();
}

function drawMetalGlints(entity, color = "#edf4ff") {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = color;
  ctx.globalAlpha *= 0.54;
  ctx.lineWidth = Math.max(1, entity.radius * 0.045);
  for (let i = 0; i < 3; i += 1) {
    const y = (i - 1) * entity.radius * 0.28;
    ctx.beginPath();
    ctx.moveTo(-entity.radius * 0.72, y);
    ctx.lineTo(entity.radius * 0.72, y - entity.radius * 0.18);
    ctx.stroke();
  }
  ctx.restore();
}

function drawPlanetRing(entity, front = false) {
  const visual = entity.visual || {};
  const tilt = visual.ringTilt || -0.16;
  const palette = visual.palette || { cloud: "#fff1a3", base: entity.color };
  const shardRing = visual.family === "shardRing";
  ctx.save();
  ctx.rotate(tilt);
  ctx.beginPath();
  if (front) {
    ctx.rect(-entity.radius * 2.2, -entity.radius * 0.02, entity.radius * 4.4, entity.radius * 1.25);
  } else {
    ctx.rect(-entity.radius * 2.2, -entity.radius * 1.25, entity.radius * 4.4, entity.radius * 1.23);
  }
  ctx.clip();

  const bands = [
    { scale: shardRing ? 1.92 : 1.78, alpha: front ? 0.76 : 0.48, width: shardRing ? 0.065 : 0.11, color: palette.cloud || "#fff1a3" },
    { scale: shardRing ? 1.62 : 1.55, alpha: front ? 0.54 : 0.34, width: shardRing ? 0.038 : 0.055, color: shardRing ? palette.glow || "#84d7ff" : "#d7a86f" },
    { scale: shardRing ? 2.18 : 1.98, alpha: front ? 0.38 : 0.24, width: 0.035, color: "#edf4ff" },
  ];
  const baseAlpha = ctx.globalAlpha;
  for (const band of bands) {
    ctx.strokeStyle = band.color;
    ctx.globalAlpha = baseAlpha * band.alpha;
    ctx.lineWidth = Math.max(1.4, entity.radius * band.width);
    ctx.beginPath();
    ctx.ellipse(0, 0, entity.radius * band.scale, entity.radius * (0.34 + band.width), 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (shardRing) {
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 18; i += 1) {
      const angle = i * 0.92 + entity.phase * 0.18;
      const ringRadius = entity.radius * randomShardScale(i);
      const x = Math.cos(angle) * ringRadius;
      const y = Math.sin(angle) * ringRadius * 0.28;
      ctx.fillStyle = i % 2 ? `${palette.glow || "#84d7ff"}aa` : "rgba(237,244,255,0.62)";
      ctx.beginPath();
      ctx.moveTo(x, y - entity.radius * 0.045);
      ctx.lineTo(x + entity.radius * 0.12, y);
      ctx.lineTo(x, y + entity.radius * 0.055);
      ctx.lineTo(x - entity.radius * 0.11, y);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}

function randomShardScale(index) {
  return 1.54 + ((index * 37) % 76) / 100;
}

function drawSciFiPlanetFeatures(entity, palette) {
  const visual = entity.visual;
  if (!visual || visual.family === "regular") return;

  const glow = palette.glow || palette.cloud || entity.color;
  const family = visual.family;
  ctx.save();
  ctx.globalCompositeOperation = family === "machine" ? "source-over" : "lighter";

  if (family === "crystal") {
    for (const facet of visual.facets) {
      ctx.fillStyle = `${glow}88`;
      ctx.strokeStyle = "rgba(237,244,255,0.5)";
      ctx.lineWidth = Math.max(1, entity.radius * 0.012);
      ctx.beginPath();
      for (let i = 0; i < 5; i += 1) {
        const angle = facet.a + i * 1.256;
        const x = (facet.x + Math.cos(angle) * facet.r) * entity.radius;
        const y = (facet.y + Math.sin(angle) * facet.r * 0.8) * entity.radius;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  } else if (family === "living" || family === "hiveMoon") {
    ctx.lineCap = "round";
    ctx.strokeStyle = family === "living" ? "rgba(255, 122, 112, 0.58)" : "rgba(199, 146, 255, 0.6)";
    ctx.lineWidth = Math.max(1.2, entity.radius * 0.028);
    for (const tendril of visual.tendrils) {
      const sx = Math.cos(tendril.angle) * entity.radius * 0.16;
      const sy = Math.sin(tendril.angle) * entity.radius * 0.12;
      const ex = Math.cos(tendril.angle + tendril.curl) * entity.radius * tendril.length;
      const ey = Math.sin(tendril.angle + tendril.curl) * entity.radius * tendril.length * 0.72;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo((sx + ex) * 0.4, (sy + ey) * 0.9, ex, ey);
      ctx.stroke();
    }
    ctx.fillStyle = family === "living" ? "rgba(255, 207, 90, 0.74)" : "rgba(117, 246, 208, 0.68)";
    for (let i = 0; i < 3; i += 1) {
      const angle = entity.phase * 0.2 + i * 2.1;
      ctx.beginPath();
      ctx.ellipse(Math.cos(angle) * entity.radius * 0.34, Math.sin(angle) * entity.radius * 0.22, entity.radius * 0.05, entity.radius * 0.028, angle, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (family === "city") {
    ctx.globalCompositeOperation = "source-over";
    ctx.strokeStyle = "rgba(237,244,255,0.24)";
    ctx.lineWidth = Math.max(1, entity.radius * 0.01);
    for (let i = -4; i <= 4; i += 1) {
      ctx.beginPath();
      ctx.ellipse(0, i * entity.radius * 0.16, entity.radius * 0.86, entity.radius * 0.026, visual.bandTilt * 0.4, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalCompositeOperation = "lighter";
    for (const light of visual.cityLights) {
      ctx.fillStyle = iColor(light.pulse + entity.phase, glow);
      ctx.beginPath();
      ctx.arc(light.x * entity.radius, light.y * entity.radius, Math.max(1, entity.radius * light.size), 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (family === "lava") {
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(255, 122, 64, 0.78)";
    ctx.lineWidth = Math.max(1.4, entity.radius * 0.032);
    for (let i = 0; i < 9; i += 1) {
      const angle = i * 0.73 + entity.phase * 0.08;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * entity.radius * 0.08, Math.sin(angle) * entity.radius * 0.08);
      ctx.lineTo(Math.cos(angle + 0.2) * entity.radius * 0.72, Math.sin(angle + 0.46) * entity.radius * 0.58);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(255, 207, 90, 0.42)";
    ctx.beginPath();
    ctx.arc(entity.radius * 0.22, -entity.radius * 0.18, entity.radius * 0.18, 0, Math.PI * 2);
    ctx.fill();
  } else if (family === "ocean") {
    ctx.strokeStyle = "rgba(237,244,255,0.5)";
    ctx.lineWidth = Math.max(1, entity.radius * 0.022);
    for (let i = 0; i < 7; i += 1) {
      const y = (i - 3) * entity.radius * 0.15;
      ctx.beginPath();
      ctx.bezierCurveTo(-entity.radius * 0.78, y, -entity.radius * 0.2, y + Math.sin(entity.phase + i) * entity.radius * 0.08, entity.radius * 0.78, y - Math.cos(entity.phase + i) * entity.radius * 0.06);
      ctx.stroke();
    }
    ctx.strokeStyle = `${glow}aa`;
    ctx.lineWidth = Math.max(1.5, entity.radius * 0.03);
    ctx.beginPath();
    ctx.arc(entity.radius * 0.28, entity.radius * 0.16, entity.radius * 0.18, 0.4, Math.PI * 1.74);
    ctx.stroke();
  } else if (family === "machine") {
    ctx.globalCompositeOperation = "source-over";
    ctx.strokeStyle = "rgba(12,18,28,0.62)";
    ctx.lineWidth = Math.max(1, entity.radius * 0.018);
    for (let i = 0; i < 10; i += 1) {
      const angle = i * 0.628 + visual.bandTilt;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * entity.radius * 0.16, Math.sin(angle) * entity.radius * 0.16);
      ctx.lineTo(Math.cos(angle) * entity.radius * 0.92, Math.sin(angle) * entity.radius * 0.72);
      ctx.stroke();
    }
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = `${glow}aa`;
    ctx.lineWidth = Math.max(1, entity.radius * 0.012);
    ctx.beginPath();
    ctx.arc(0, 0, entity.radius * 0.42, 0, Math.PI * 2);
    ctx.stroke();
  } else if (family === "auroraGiant" || family === "stormGiant") {
    ctx.strokeStyle = family === "auroraGiant" ? "rgba(117,246,208,0.58)" : "rgba(255,122,112,0.56)";
    ctx.lineWidth = Math.max(2, entity.radius * 0.035);
    for (let i = -3; i <= 3; i += 1) {
      ctx.beginPath();
      ctx.ellipse(
        Math.sin(entity.phase + i) * entity.radius * 0.08,
        i * entity.radius * 0.14,
        entity.radius * (0.72 + Math.abs(i) * 0.04),
        entity.radius * 0.05,
        visual.bandTilt + Math.sin(i) * 0.18,
        0,
        Math.PI * 2,
      );
      ctx.stroke();
    }
    if (family === "stormGiant") {
      ctx.fillStyle = "rgba(255, 207, 90, 0.42)";
      ctx.beginPath();
      ctx.ellipse(entity.radius * 0.32, entity.radius * 0.12, entity.radius * 0.22, entity.radius * 0.1, -0.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

function iColor(phase, glow) {
  const alpha = 0.44 + Math.sin(phase) * 0.22;
  if (glow.startsWith("#")) {
    return `${glow}${Math.round(clamp(alpha, 0.2, 0.82) * 255).toString(16).padStart(2, "0")}`;
  }
  return `rgba(255, 207, 90, ${clamp(alpha, 0.2, 0.82)})`;
}

function drawPlanet(entity, bandColor = "rgba(255,255,255,0.18)") {
  if (!entity.visual && entity.kind === "planet") {
    drawObjectShadow(entity.radius, 0.18);
  }

  if (!entity.visual && entity.kind === "planet" && drawSpriteImage("planet", entity.radius * 2.45, entity.radius * 2.45)) {
    drawAtmosphericRim(entity, "rgba(132, 215, 255, 0.95)", 0.46);
    ctx.strokeStyle = bandColor;
    ctx.globalAlpha *= 0.5;
    ctx.lineWidth = Math.max(1.5, entity.radius * 0.035);
    ctx.beginPath();
    ctx.arc(0, 0, entity.radius * 1.08, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha /= 0.5;
    return;
  }

  const visual = entity.visual;
  const palette = visual?.palette || {
    base: entity.color,
    land: "#69d38d",
    cloud: "#edf4ff",
    ocean: "#2d6d86",
  };
  drawObjectShadow(entity.radius, entity.kind === "moon" ? 0.2 : 0.24);
  const shade = ctx.createRadialGradient(
    -entity.radius * 0.35,
    -entity.radius * 0.45,
    entity.radius * 0.1,
    0,
    0,
    entity.radius,
  );
  shade.addColorStop(0, "rgba(255,255,255,0.35)");
  shade.addColorStop(0.25, palette.cloud);
  shade.addColorStop(0.43, palette.base || entity.color);
  shade.addColorStop(0.72, palette.ocean || entity.color);
  shade.addColorStop(1, "rgba(0,0,0,0.3)");
  ctx.fillStyle = shade;
  ctx.beginPath();
  ctx.arc(0, 0, entity.radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, entity.radius, 0, Math.PI * 2);
  ctx.clip();

  if (visual && entity.kind === "planet") {
    ctx.fillStyle = palette.land;
    ctx.globalAlpha = 0.42;
    for (const spot of visual.spots) {
      ctx.beginPath();
      ctx.ellipse(
        spot.x * entity.radius,
        spot.y * entity.radius,
        spot.rx * entity.radius * 1.35,
        spot.ry * entity.radius * 1.15,
        spot.a,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
  }

  drawSciFiPlanetFeatures(entity, palette);

  if (entity.kind === "moon") {
    drawRockDetails(entity, "rgba(48, 46, 44, 0.38)");
  }

  ctx.globalAlpha = entity.kind === "gasGiant" || entity.kind === "ringedPlanet" ? 0.42 : 0.24;
  ctx.strokeStyle = entity.kind === "gasGiant" ? `${palette.cloud}cc` : "rgba(255,255,255,0.45)";
  ctx.lineWidth = Math.max(1, entity.radius * (entity.kind === "gasGiant" ? 0.045 : 0.025));
  const bandCount = entity.kind === "gasGiant" ? 6 : 4;
  for (let i = -bandCount; i <= bandCount; i += 1) {
    ctx.beginPath();
    ctx.ellipse(
      entity.radius * 0.08,
      i * entity.radius * (entity.kind === "gasGiant" ? 0.105 : 0.18) + Math.sin(entity.phase + i + (visual?.cloudPhase || 0)) * entity.radius * 0.035,
      entity.radius * (entity.kind === "gasGiant" ? 1.04 : 0.92),
      entity.radius * (entity.kind === "gasGiant" ? 0.038 : 0.052),
      (visual?.bandTilt || 0) + Math.sin(entity.phase) * 0.08,
      0,
      Math.PI * 2,
    );
    ctx.stroke();
  }

  if (visual && entity.kind === "planet") {
    ctx.globalAlpha = 0.18;
    ctx.strokeStyle = palette.cloud;
    ctx.lineWidth = Math.max(1, entity.radius * 0.018);
    for (let i = -2; i <= 2; i += 1) {
      ctx.beginPath();
      ctx.ellipse(
        -entity.radius * 0.05,
        i * entity.radius * 0.24 + Math.sin(visual.cloudPhase + i) * entity.radius * 0.05,
        entity.radius * 0.78,
        entity.radius * 0.045,
        (visual.bandTilt || 0) * 0.6,
        0,
        Math.PI * 2,
      );
      ctx.stroke();
    }
  }

  const night = ctx.createLinearGradient(-entity.radius, -entity.radius, entity.radius, entity.radius);
  night.addColorStop(0, "rgba(0,0,0,0)");
  night.addColorStop(0.62, "rgba(0,0,0,0.08)");
  night.addColorStop(1, "rgba(0,0,0,0.46)");
  ctx.fillStyle = night;
  ctx.fillRect(-entity.radius, -entity.radius, entity.radius * 2, entity.radius * 2);
  ctx.restore();

  if (entity.kind !== "moon") {
    ctx.strokeStyle = bandColor;
    ctx.lineWidth = Math.max(2, entity.radius * 0.05);
    for (let i = -1; i <= 1; i += 1) {
      ctx.beginPath();
      ctx.ellipse(0, i * entity.radius * 0.28, entity.radius * 0.76, entity.radius * 0.13, visual?.bandTilt || 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  drawAtmosphericRim(entity, entity.kind === "moon" ? "rgba(237,244,255,0.55)" : palette.cloud, entity.kind === "moon" ? 0.22 : 0.38);
}

function drawGasGiant(entity) {
  if (!entity.visual && drawSpriteImage("gasGiant", entity.radius * 2.4, entity.radius * 2.44)) return;

  drawPlanet(entity, "rgba(255,255,255,0.25)");
  ctx.strokeStyle = "rgba(92, 35, 24, 0.28)";
  ctx.lineWidth = Math.max(3, entity.radius * 0.07);
  for (let i = -2; i <= 2; i += 1) {
    ctx.beginPath();
    ctx.ellipse(0, i * entity.radius * 0.18, entity.radius * 0.82, entity.radius * 0.06, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawStarBody(entity) {
  const color = entity.color || "#ffcf5a";
  ctx.save();
  const stellarPull = entity.tidalTarget && blackHoleCanConsumeEntity(entity.tidalTarget, entity)
    ? clamp(entity.tidalStress || 0, 0, 1)
    : 0;
  if (stellarPull > 0.02) {
    const localPullAngle = finiteNumber(entity.tidalAngle, 0) - finiteNumber(entity.phase, 0);
    ctx.rotate(localPullAngle);
    ctx.translate(entity.radius * stellarPull * 0.12, 0);
    ctx.scale(1 + stellarPull * 0.58, 1 - stellarPull * 0.28);
    ctx.rotate(-localPullAngle);
  }
  const luminosity = clamp(finiteNumber(entity.stellarLuminosity, 1), 0.2, 1);
  const criticalPulse = entity.stellarDeathPending ? 0.62 + Math.sin(performance.now() * 0.018) * 0.28 : 1;
  ctx.globalAlpha *= luminosity * criticalPulse;
  ctx.globalCompositeOperation = "lighter";

  const corona = ctx.createRadialGradient(0, 0, entity.radius * 0.2, 0, 0, entity.radius * 1.9);
  corona.addColorStop(0, "rgba(255,255,255,0.95)");
  corona.addColorStop(0.24, `${color}dd`);
  corona.addColorStop(0.54, `${color}55`);
  corona.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = corona;
  ctx.beginPath();
  ctx.arc(0, 0, entity.radius * 1.9, 0, Math.PI * 2);
  ctx.fill();

  const core = ctx.createRadialGradient(
    -entity.radius * 0.32,
    -entity.radius * 0.36,
    entity.radius * 0.08,
    0,
    0,
    entity.radius,
  );
  core.addColorStop(0, "#ffffff");
  core.addColorStop(0.18, "#fff1a3");
  core.addColorStop(0.48, color);
  core.addColorStop(0.78, "#ff7a40");
  core.addColorStop(1, "rgba(92, 26, 16, 0.9)");
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(0, 0, entity.radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, entity.radius * 0.98, 0, Math.PI * 2);
  ctx.clip();
  ctx.lineCap = "round";
  for (let i = 0; i < 9; i += 1) {
    const bandY = (i - 4) * entity.radius * 0.18;
    const wave = Math.sin(entity.phase * 1.5 + i * 0.7) * entity.radius * 0.08;
    ctx.strokeStyle = i % 2 ? "rgba(255, 241, 163, 0.38)" : "rgba(255, 122, 64, 0.34)";
    ctx.lineWidth = Math.max(1.4, entity.radius * 0.035);
    ctx.beginPath();
    ctx.moveTo(-entity.radius * 0.92, bandY);
    ctx.bezierCurveTo(
      -entity.radius * 0.32,
      bandY + wave,
      entity.radius * 0.24,
      bandY - wave,
      entity.radius * 0.92,
      bandY + wave * 0.42,
    );
    ctx.stroke();
  }

  for (let i = 0; i < 12; i += 1) {
    const angle = i * 2.399 + entity.phase * 0.15;
    const distanceFromCenter = entity.radius * (0.18 + ((i * 23) % 48) / 100);
    const spotRadius = entity.radius * (0.04 + ((i * 13) % 14) / 200);
    ctx.fillStyle = i % 3 === 0 ? "rgba(255,255,255,0.35)" : "rgba(255, 95, 54, 0.28)";
    ctx.beginPath();
    ctx.arc(Math.cos(angle) * distanceFromCenter, Math.sin(angle) * distanceFromCenter, spotRadius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.strokeStyle = "rgba(255, 241, 163, 0.42)";
  ctx.lineWidth = Math.max(1.4, entity.radius * 0.025);
  ctx.beginPath();
  ctx.arc(0, 0, entity.radius * 1.02, 0, Math.PI * 2);
  ctx.stroke();
  if (finiteNumber(entity.stellarImpactCount, 0) > 0) {
    ctx.strokeStyle = entity.stellarDeathPending ? "rgba(255,255,255,0.96)" : "rgba(110,35,28,0.72)";
    ctx.shadowColor = entity.stellarDeathPending ? "#ff4452" : "#ff7a40";
    ctx.shadowBlur = entity.stellarDeathPending ? 18 : 7;
    ctx.lineWidth = Math.max(1.5, entity.radius * 0.035);
    for (let crack = 0; crack < Math.min(6, entity.stellarImpactCount * 2); crack += 1) {
      const angle = crack * 2.18 + entity.phase * 0.12;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * entity.radius * 0.2, Math.sin(angle) * entity.radius * 0.2);
      ctx.lineTo(Math.cos(angle + 0.18) * entity.radius * 0.56, Math.sin(angle + 0.18) * entity.radius * 0.56);
      ctx.lineTo(Math.cos(angle - 0.1) * entity.radius * 0.9, Math.sin(angle - 0.1) * entity.radius * 0.9);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawSpaceStation(entity) {
  if (drawSpriteImage("spaceStation", entity.radius * 3.2, entity.radius * 3.03)) {
    drawMetalGlints(entity, "rgba(117, 246, 208, 0.8)");
    return;
  }

  ctx.strokeStyle = "rgba(237,244,255,0.72)";
  ctx.lineWidth = Math.max(2, entity.radius * 0.08);
  ctx.beginPath();
  ctx.moveTo(-entity.radius * 1.1, 0);
  ctx.lineTo(entity.radius * 1.1, 0);
  ctx.moveTo(0, -entity.radius * 1.1);
  ctx.lineTo(0, entity.radius * 1.1);
  ctx.stroke();
  ctx.fillStyle = entity.color;
  ctx.fillRect(-entity.radius * 0.36, -entity.radius * 0.36, entity.radius * 0.72, entity.radius * 0.72);
  ctx.fillStyle = "#75f6d0";
  ctx.fillRect(-entity.radius * 1.1, -entity.radius * 0.16, entity.radius * 0.42, entity.radius * 0.32);
  ctx.fillRect(entity.radius * 0.68, -entity.radius * 0.16, entity.radius * 0.42, entity.radius * 0.32);
}

function drawDustMote(entity) {
  const sparkle = 0.65 + Math.sin(entity.phase * 2.8) * 0.28;
  ctx.globalAlpha *= sparkle;
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, entity.radius * 2.4);
  glow.addColorStop(0, "#ffffff");
  glow.addColorStop(0.38, entity.color);
  glow.addColorStop(1, `${entity.color}00`);
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, entity.radius * 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#edf4ff";
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(1.2, entity.radius * 0.52), 0, Math.PI * 2);
  ctx.fill();
}

function drawNebulaCloud(entity) {
  ctx.globalAlpha *= 0.78;
  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 4; i += 1) {
    const angle = entity.phase + i * 1.7;
    const ox = Math.cos(angle) * entity.radius * 0.24;
    const oy = Math.sin(angle * 0.8) * entity.radius * 0.18;
    const cloud = ctx.createRadialGradient(ox, oy, entity.radius * 0.08, ox, oy, entity.radius * (0.82 + i * 0.16));
    cloud.addColorStop(0, `${entity.color}aa`);
    cloud.addColorStop(0.48, i % 2 ? "rgba(199, 146, 255, 0.35)" : "rgba(117, 246, 208, 0.3)");
    cloud.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = cloud;
    ctx.beginPath();
    ctx.ellipse(ox, oy, entity.radius * (1.05 + i * 0.16), entity.radius * (0.48 + i * 0.08), angle * 0.28, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.lineCap = "round";
  for (let i = 0; i < 7; i += 1) {
    const angle = entity.phase * 0.35 + i * 0.88;
    ctx.strokeStyle = i % 2 ? "rgba(237,244,255,0.2)" : `${entity.color}66`;
    ctx.lineWidth = Math.max(1, entity.radius * 0.018);
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * entity.radius * 0.22, Math.sin(angle) * entity.radius * 0.16);
    ctx.bezierCurveTo(
      Math.cos(angle + 0.4) * entity.radius * 0.62,
      Math.sin(angle + 0.8) * entity.radius * 0.34,
      Math.cos(angle + 1.1) * entity.radius * 0.9,
      Math.sin(angle + 0.9) * entity.radius * 0.54,
      Math.cos(angle + 1.5) * entity.radius * 1.18,
      Math.sin(angle + 1.2) * entity.radius * 0.64,
    );
    ctx.stroke();
  }
  ctx.globalCompositeOperation = "source-over";
}

function drawSupernovaRemnant(entity) {
  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 5; i += 1) {
    ctx.strokeStyle = i % 2 ? "rgba(255, 207, 90, 0.56)" : `${entity.color}aa`;
    ctx.lineWidth = Math.max(2, entity.radius * (0.035 + i * 0.008));
    ctx.beginPath();
    ctx.arc(0, 0, entity.radius * (0.5 + i * 0.22 + Math.sin(entity.phase + i) * 0.025), 0, Math.PI * 2);
    ctx.stroke();
  }
  for (let i = 0; i < 12; i += 1) {
    const angle = i * 0.92 + entity.phase * 0.15;
    const shellRadius = entity.radius * (0.62 + ((i * 17) % 38) / 100);
    ctx.fillStyle = i % 2 ? "rgba(255, 207, 90, 0.42)" : `${entity.color}88`;
    ctx.beginPath();
    ctx.arc(Math.cos(angle) * shellRadius, Math.sin(angle) * shellRadius, Math.max(1.5, entity.radius * 0.035), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = `${entity.color}3f`;
  drawIrregularBody(entity, 0.34);
  ctx.globalCompositeOperation = "source-over";
}

function drawSatellite(entity) {
  const alien = entity.kind === "alienSatellite";
  const spriteKey = alien ? "alienSatellite" : "satellite";
  const widthScale = alien ? 3.15 : 3.65;
  const heightScale = alien ? 3.15 : 2.82;
  if (drawSpriteImage(spriteKey, entity.radius * widthScale, entity.radius * heightScale)) {
    drawMetalGlints(entity, alien ? "rgba(199, 146, 255, 0.82)" : "rgba(132, 215, 255, 0.72)");
    return;
  }

  ctx.strokeStyle = alien ? "rgba(199, 146, 255, 0.84)" : "rgba(237,244,255,0.76)";
  ctx.lineWidth = Math.max(1.5, entity.radius * 0.12);
  ctx.beginPath();
  ctx.moveTo(-entity.radius * (alien ? 1.25 : 1.45), 0);
  ctx.lineTo(entity.radius * (alien ? 1.25 : 1.45), 0);
  ctx.stroke();
  if (alien) {
    ctx.fillStyle = "#c792ff";
    ctx.beginPath();
    ctx.moveTo(0, -entity.radius * 0.62);
    ctx.lineTo(entity.radius * 0.62, 0);
    ctx.lineTo(0, entity.radius * 0.62);
    ctx.lineTo(-entity.radius * 0.62, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(117, 246, 208, 0.82)";
    ctx.beginPath();
    ctx.arc(0, 0, entity.radius * 0.95, 0, Math.PI * 2);
    ctx.stroke();
    return;
  }

  ctx.fillStyle = "#ced9e8";
  ctx.fillRect(-entity.radius * 0.32, -entity.radius * 0.32, entity.radius * 0.64, entity.radius * 0.64);
  ctx.fillStyle = "#77a7ff";
  ctx.fillRect(-entity.radius * 1.55, -entity.radius * 0.28, entity.radius * 0.72, entity.radius * 0.56);
  ctx.fillRect(entity.radius * 0.83, -entity.radius * 0.28, entity.radius * 0.72, entity.radius * 0.56);
}

function drawTidalStressOverlay(entity) {
  const stress = clamp(entity.tidalStress || 0, 0, 1);
  if (stress <= 0.035) return;
  if (isStarLikeEntity(entity) && entity.tidalTarget && blackHoleCanConsumeEntity(entity.tidalTarget, entity)) return;
  if (!entity.tidalTarget || entity.radius > entity.tidalTarget.radius) return;
  if (!entity.tidalCracks) {
    entity.tidalCracks = Array.from({ length: 7 }, (_, index) => ({
      offset: (index - 3) * randomBetween(0.13, 0.22),
      startX: randomBetween(-0.56, 0.08),
      midX: randomBetween(0.05, 0.48),
      endX: randomBetween(0.48, 0.92),
      midJitter: randomBetween(-0.2, 0.2),
      endJitter: randomBetween(-0.3, 0.3),
      wave: randomBetween(0, Math.PI * 2),
    }));
  }

  const pullAngle = (entity.tidalAngle ?? 0) - entity.phase;
  ctx.save();
  ctx.rotate(pullAngle);
  ctx.globalCompositeOperation = "lighter";

  const wake = ctx.createLinearGradient(-entity.radius * 0.2, 0, entity.radius * (2.3 + stress * 2.2), 0);
  wake.addColorStop(0, `rgba(255, 207, 90, ${0.16 * stress})`);
  wake.addColorStop(0.28, `rgba(255, 122, 112, ${0.22 * stress})`);
  wake.addColorStop(1, "rgba(117, 246, 208, 0)");
  ctx.fillStyle = wake;
  ctx.beginPath();
  ctx.moveTo(entity.radius * 0.35, -entity.radius * (0.22 + stress * 0.22));
  ctx.lineTo(entity.radius * (2.6 + stress * 2.6), -entity.radius * (0.48 + stress * 0.42));
  ctx.lineTo(entity.radius * (2.2 + stress * 2.1), entity.radius * (0.4 + stress * 0.34));
  ctx.lineTo(entity.radius * 0.35, entity.radius * (0.18 + stress * 0.22));
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = `rgba(255, 122, 112, ${0.25 + stress * 0.62})`;
  ctx.lineWidth = Math.max(1.2, entity.radius * 0.035 * (0.6 + stress));
  ctx.lineCap = "round";
  const crackCount = stress > 0.62 ? 7 : stress > 0.34 ? 5 : 3;
  for (let i = 0; i < crackCount; i += 1) {
    const crack = entity.tidalCracks[i];
    const startX = entity.radius * crack.startX;
    const startY = entity.radius * crack.offset + Math.sin(entity.phase + crack.wave) * entity.radius * 0.035;
    const midX = entity.radius * crack.midX;
    const midY = startY + crack.midJitter * entity.radius;
    const endX = entity.radius * crack.endX;
    const endY = startY + crack.endJitter * entity.radius;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.quadraticCurveTo(midX, midY, endX, endY);
    ctx.stroke();
  }

  if (
    ["planet", "ringedPlanet", "gasGiant", "moon", "spaceStation", "satellite", "alienSatellite", "comet", "star", "binaryStar", "neutronStar", "galacticCore"].includes(entity.kind) &&
    stress > 0.28
  ) {
    const reveal = clamp(entity.coreReveal || stress * 0.32, 0, 1);
    const coreX = entity.radius * (0.28 - reveal * 0.18);
    const coreRadiusX = entity.radius * (0.16 + reveal * 0.72) * stress;
    const coreRadiusY = entity.radius * (0.1 + reveal * 0.46) * stress;
    const coreGlow = ctx.createRadialGradient(coreX, 0, 0, coreX, 0, entity.radius * (0.42 + reveal * 0.62));
    coreGlow.addColorStop(0, `rgba(255, 241, 163, ${0.45 + 0.45 * reveal})`);
    coreGlow.addColorStop(0.34, `rgba(255, 122, 112, ${0.34 + 0.5 * reveal})`);
    coreGlow.addColorStop(1, "rgba(255, 122, 112, 0)");
    ctx.fillStyle = coreGlow;
    ctx.beginPath();
    ctx.ellipse(coreX, 0, coreRadiusX, coreRadiusY, 0, 0, Math.PI * 2);
    ctx.fill();
    if (reveal > 0.62) {
      ctx.fillStyle = `rgba(255, 241, 163, ${0.28 + reveal * 0.38})`;
      ctx.beginPath();
      ctx.ellipse(coreX - entity.radius * 0.08, 0, coreRadiusX * 0.38, coreRadiusY * 0.46, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
  ctx.globalCompositeOperation = "source-over";
}

function drawStarLightSiphon(entity, cam) {
  const target = starLightSiphonTarget(entity);
  if (!target) return;

  const sx = entity.x - cam.x;
  const sy = entity.y - cam.y;
  const hx = target.hole.x - cam.x;
  const hy = target.hole.y - cam.y;
  const dx = hx - sx;
  const dy = hy - sy;
  const dist = Math.max(1, Math.hypot(dx, dy));
  const nx = dx / dist;
  const ny = dy / dist;
  const tangentX = -ny;
  const tangentY = nx;
  const stress = clamp(Math.max(entity.tidalStress || 0, target.pressure), 0.08, 1);
  const startDistance = entity.radius * 0.62;
  const endDistance = Math.max(target.hole.radius * 0.72, Math.min(dist - 2, target.hole.radius + entity.radius * 0.25));
  const streamLength = Math.max(entity.radius * 1.2, dist - startDistance - endDistance);
  const phase = entity.lightSiphonPhase || performance.now() * 0.004;
  const strandCount = stress > 0.62 ? 5 : stress > 0.34 ? 4 : 3;

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round";

  for (let i = 0; i < strandCount; i += 1) {
    const lane = i - (strandCount - 1) / 2;
    const wobble = Math.sin(phase * (1.05 + i * 0.13) + i * 1.7);
    const surfaceOffset = lane * entity.radius * 0.18 + wobble * entity.radius * 0.08;
    const spiral = (target.hole.spin || 0.65) * (0.32 + i * 0.08);
    const startX = sx + nx * startDistance + tangentX * surfaceOffset;
    const startY = sy + ny * startDistance + tangentY * surfaceOffset;
    const endX = hx - nx * endDistance + tangentX * Math.sin(phase + i) * target.hole.radius * 0.22;
    const endY = hy - ny * endDistance + tangentY * Math.sin(phase + i) * target.hole.radius * 0.22;
    const c1X = sx + nx * (startDistance + streamLength * 0.32) + tangentX * (surfaceOffset + entity.radius * spiral * (0.8 + stress));
    const c1Y = sy + ny * (startDistance + streamLength * 0.32) + tangentY * (surfaceOffset + entity.radius * spiral * (0.8 + stress));
    const c2X = sx + nx * (startDistance + streamLength * 0.72) - tangentX * target.hole.radius * spiral * (0.7 + stress);
    const c2Y = sy + ny * (startDistance + streamLength * 0.72) - tangentY * target.hole.radius * spiral * (0.7 + stress);

    const gradient = ctx.createLinearGradient(startX, startY, endX, endY);
    gradient.addColorStop(0, `rgba(255, 255, 255, ${0.15 + stress * 0.35})`);
    gradient.addColorStop(0.18, `rgba(255, 241, 163, ${0.28 + stress * 0.5})`);
    gradient.addColorStop(0.58, `rgba(255, 134, 56, ${0.22 + stress * 0.42})`);
    gradient.addColorStop(1, `rgba(117, 246, 208, ${0.1 + stress * 0.28})`);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = Math.max(1.4, entity.radius * (0.035 + stress * 0.025) * (1 - Math.abs(lane) * 0.12));
    ctx.globalAlpha = 0.72 + stress * 0.28;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.bezierCurveTo(c1X, c1Y, c2X, c2Y, endX, endY);
    ctx.stroke();

    if (i === Math.floor(strandCount / 2)) {
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.14 + stress * 0.34})`;
      ctx.lineWidth = Math.max(1, entity.radius * 0.018);
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.bezierCurveTo(c1X, c1Y, c2X, c2Y, endX, endY);
      ctx.stroke();
    }
  }

  const hotSpotX = sx + nx * entity.radius * 0.76;
  const hotSpotY = sy + ny * entity.radius * 0.76;
  const glow = ctx.createRadialGradient(hotSpotX, hotSpotY, 0, hotSpotX, hotSpotY, entity.radius * (0.22 + stress * 0.28));
  glow.addColorStop(0, `rgba(255, 255, 255, ${0.28 + stress * 0.45})`);
  glow.addColorStop(0.4, `rgba(255, 207, 90, ${0.2 + stress * 0.38})`);
  glow.addColorStop(1, "rgba(255, 122, 64, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(hotSpotX, hotSpotY, entity.radius * (0.24 + stress * 0.18), 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
}

function drawEntity(entity, cam) {
  const x = entity.x - cam.x;
  const y = entity.y - cam.y;
  const margin = Math.max(140, entity.radius * 2.1);
  if (!inCameraView(x, y, cam, margin)) return;

  if (isStarLikeEntity(entity)) drawStarLightSiphon(entity, cam);

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(entity.phase);

  const canEat = playerCanConsumeEntity(entity);
  ctx.globalAlpha = canEat ? 1 : 0.78;

  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, entity.radius * 1.7);
  glow.addColorStop(0, entity.color);
  glow.addColorStop(0.45, `${entity.color}77`);
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, entity.radius * 1.7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = entity.color;

  if (entity.kind === "comet") {
    const velocityAngle = Math.atan2(entity.vy || 0, entity.vx || 1);
    ctx.save();
    ctx.rotate(velocityAngle - entity.phase);
    const tail = ctx.createLinearGradient(-entity.radius * 6.2, 0, entity.radius * 0.8, 0);
    tail.addColorStop(0, "rgba(132, 215, 255, 0)");
    tail.addColorStop(0.48, "rgba(132, 215, 255, 0.18)");
    tail.addColorStop(1, `${entity.color}9a`);
    ctx.fillStyle = tail;
    ctx.beginPath();
    ctx.moveTo(entity.radius * 0.35, -entity.radius * 0.42);
    ctx.quadraticCurveTo(-entity.radius * 3.1, -entity.radius * 1.15, -entity.radius * 6.2, 0);
    ctx.quadraticCurveTo(-entity.radius * 3.2, entity.radius * 1.05, entity.radius * 0.35, entity.radius * 0.42);
    ctx.closePath();
    ctx.fill();
    if (!drawSpriteImage("comet", entity.radius * 5.6, entity.radius * 3.55)) {
      ctx.fillStyle = entity.color;
      ctx.beginPath();
      ctx.arc(0, 0, entity.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  } else if (entity.kind === "dust") {
    drawDustMote(entity);
  } else if (entity.kind === "moon") {
    drawPlanet(entity, "rgba(55,55,55,0.18)");
    ctx.fillStyle = "rgba(50, 53, 58, 0.24)";
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.arc(
        Math.cos(i * 2.1) * entity.radius * 0.35,
        Math.sin(i * 1.7) * entity.radius * 0.28,
        entity.radius * (0.08 + i * 0.025),
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
  } else if (entity.kind === "planet") {
    drawPlanet(entity);
    if (!entity.visual) {
      ctx.fillStyle = "rgba(10, 80, 80, 0.22)";
      ctx.beginPath();
      ctx.ellipse(-entity.radius * 0.18, -entity.radius * 0.1, entity.radius * 0.32, entity.radius * 0.16, 0.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(entity.radius * 0.28, entity.radius * 0.22, entity.radius * 0.26, entity.radius * 0.12, -0.4, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (entity.kind === "ringedPlanet") {
    drawPlanetRing(entity, false);
    drawGasGiant(entity);
    drawPlanetRing(entity, true);
  } else if (entity.kind === "gasGiant") {
    drawGasGiant(entity);
  } else if (isSatelliteEntity(entity)) {
    drawSatellite(entity);
  } else if (entity.kind === "spaceStation") {
    drawSpaceStation(entity);
  } else if (entity.kind === "nebula") {
    drawNebulaCloud(entity);
  } else if (entity.kind === "whiteDwarf") {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const dwarfGlow = ctx.createRadialGradient(0, 0, entity.radius * 0.08, 0, 0, entity.radius * 2.5);
    dwarfGlow.addColorStop(0, "rgba(255,255,255,1)");
    dwarfGlow.addColorStop(0.22, `${entity.color}dd`);
    dwarfGlow.addColorStop(1, "rgba(166,216,255,0)");
    ctx.fillStyle = dwarfGlow;
    ctx.beginPath();
    ctx.arc(0, 0, entity.radius * 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#edf4ff";
    ctx.shadowColor = entity.color;
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.arc(0, 0, entity.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (entity.kind === "star") {
    drawStarBody(entity);
  } else if (entity.kind === "binaryStar") {
    ctx.save();
    ctx.translate(-entity.radius * 0.38, Math.sin(entity.phase) * entity.radius * 0.08);
    drawStarBody({ ...entity, radius: entity.radius * 0.72, color: "#fff1a3" });
    ctx.restore();
    ctx.save();
    ctx.translate(entity.radius * 0.44, -Math.sin(entity.phase) * entity.radius * 0.08);
    drawStarBody({ ...entity, radius: entity.radius * 0.62, color: "#ff9f5f" });
    ctx.restore();
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = "rgba(255, 241, 163, 0.26)";
    ctx.lineWidth = Math.max(1.4, entity.radius * 0.025);
    ctx.beginPath();
    ctx.ellipse(0, 0, entity.radius * 1.12, entity.radius * 0.32, -0.18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  } else if (entity.kind === "supernovaRemnant") {
    drawSupernovaRemnant(entity);
  } else if (entity.kind === "neutronStar") {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const jet = ctx.createLinearGradient(-entity.radius * 3.2, 0, entity.radius * 3.2, 0);
    jet.addColorStop(0, "rgba(166,216,255,0)");
    jet.addColorStop(0.42, `${entity.color}aa`);
    jet.addColorStop(0.5, "rgba(255,255,255,0.92)");
    jet.addColorStop(0.58, `${entity.color}aa`);
    jet.addColorStop(1, "rgba(166,216,255,0)");
    ctx.strokeStyle = jet;
    ctx.lineWidth = Math.max(4, entity.radius * 0.14);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-entity.radius * 3.2, 0);
    ctx.lineTo(entity.radius * 3.2, 0);
    ctx.stroke();
    ctx.restore();
    drawStarBody(entity);
  } else if (entity.kind === "galacticCore") {
    ctx.strokeStyle = "rgba(255, 241, 163, 0.78)";
    ctx.lineWidth = Math.max(5, entity.radius * 0.08);
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.ellipse(0, 0, entity.radius * (1.1 + i * 0.38), entity.radius * (0.26 + i * 0.07), i * 0.75, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const coreGlow = ctx.createRadialGradient(0, 0, entity.radius * 0.2, 0, 0, entity.radius * 2.2);
    coreGlow.addColorStop(0, "rgba(255,255,255,0.92)");
    coreGlow.addColorStop(0.32, "rgba(255,207,90,0.45)");
    coreGlow.addColorStop(1, "rgba(199,146,255,0)");
    ctx.fillStyle = coreGlow;
    ctx.beginPath();
    ctx.arc(0, 0, entity.radius * 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    drawStarBody({ ...entity, radius: entity.radius * 0.78 });
  } else if (["asteroid", "debris", "trojanAsteroid", "centaur", "iceBody"].includes(entity.kind)) {
    if (!drawSpriteImage("asteroid", entity.radius * 2.45, entity.radius * 2.35)) {
      drawIrregularBody(entity, entity.kind === "debris" ? 0.24 : 0.14);
    }
    drawRockDetails(entity, entity.kind === "iceBody" ? "rgba(132, 215, 255, 0.28)" : "rgba(54, 45, 38, 0.32)");
  } else {
    drawIrregularBody(entity, entity.kind === "debris" ? 0.24 : 0.14);
    drawRockDetails(entity);
  }

  drawTidalStressOverlay(entity);

  if (Number.isFinite(entity.missileIntegrity) && entity.missileIntegrity < entity.missileIntegrityMax) {
    const damageRatio = 1 - entity.missileIntegrity / entity.missileIntegrityMax;
    ctx.save();
    ctx.rotate(-entity.phase * 0.65);
    ctx.strokeStyle = `rgba(255, 122, 112, ${0.45 + damageRatio * 0.5})`;
    ctx.shadowColor = "#ff4452";
    ctx.shadowBlur = 8 + damageRatio * 14;
    ctx.lineWidth = Math.max(1.5, entity.radius * 0.035);
    for (let crack = 0; crack < 3; crack += 1) {
      const angle = crack * 2.1 + 0.45;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * entity.radius * 0.18, Math.sin(angle) * entity.radius * 0.18);
      ctx.lineTo(Math.cos(angle + 0.2) * entity.radius * 0.52, Math.sin(angle + 0.2) * entity.radius * 0.52);
      ctx.lineTo(Math.cos(angle - 0.14) * entity.radius * 0.88, Math.sin(angle - 0.14) * entity.radius * 0.88);
      ctx.stroke();
    }
    ctx.restore();
  }

  if (!canEat) {
    ctx.strokeStyle = "rgba(255, 122, 112, 0.8)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, entity.radius + 7, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
  ctx.globalAlpha = 1;

  if (entity.solarLabel) {
    ctx.save();
    ctx.font = "800 12px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(237, 244, 255, 0.9)";
    ctx.shadowColor = "rgba(0, 0, 0, 0.75)";
    ctx.shadowBlur = 8;
    ctx.fillText(entity.solarLabel, x, y + entity.radius + 18);
    ctx.restore();
  }
}

function createShaderBlurredSprite(sourceCanvas, blurPixels) {
  const outputCanvas = document.createElement("canvas");
  outputCanvas.width = sourceCanvas.width;
  outputCanvas.height = sourceCanvas.height;
  const glCanvas = document.createElement("canvas");
  glCanvas.width = sourceCanvas.width;
  glCanvas.height = sourceCanvas.height;
  const gl = glCanvas.getContext("webgl", { alpha: true, premultipliedAlpha: true });

  if (!gl) {
    const fallbackCtx = outputCanvas.getContext("2d");
    fallbackCtx.filter = `blur(${blurPixels}px)`;
    fallbackCtx.globalAlpha = 0.78;
    fallbackCtx.drawImage(sourceCanvas, 0, 0);
    return outputCanvas;
  }

  const vertexSource = `
    attribute vec2 a_position;
    varying vec2 v_uv;
    void main() {
      v_uv = (a_position + 1.0) * 0.5;
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `;
  const fragmentSource = `
    precision mediump float;
    uniform sampler2D u_image;
    uniform vec2 u_texel;
    uniform float u_radius;
    varying vec2 v_uv;

    void main() {
      vec2 centered = v_uv - vec2(0.5);
      vec2 tangent = normalize(vec2(-centered.y, centered.x) + vec2(0.0001));
      vec2 radial = normalize(centered + vec2(0.0001));
      vec2 swirlStep = tangent * u_texel * u_radius;
      vec2 softStep = radial * u_texel * u_radius * 0.55;

      vec4 color = texture2D(u_image, v_uv) * 0.2;
      color += texture2D(u_image, v_uv + swirlStep * 0.55) * 0.16;
      color += texture2D(u_image, v_uv - swirlStep * 0.55) * 0.16;
      color += texture2D(u_image, v_uv + swirlStep * 1.15) * 0.11;
      color += texture2D(u_image, v_uv - swirlStep * 1.15) * 0.11;
      color += texture2D(u_image, v_uv + softStep) * 0.09;
      color += texture2D(u_image, v_uv - softStep) * 0.09;
      color += texture2D(u_image, v_uv + swirlStep * 1.75 + softStep * 0.55) * 0.04;
      color += texture2D(u_image, v_uv - swirlStep * 1.75 - softStep * 0.55) * 0.04;

      float dist = length(centered) * 2.0;
      float edgeMask = smoothstep(0.46, 0.78, dist) * (1.0 - smoothstep(1.35, 1.65, dist));
      gl_FragColor = color * edgeMask;
    }
  `;

  function makeShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  const vertexShader = makeShader(gl.VERTEX_SHADER, vertexSource);
  const fragmentShader = makeShader(gl.FRAGMENT_SHADER, fragmentSource);
  if (!vertexShader || !fragmentShader) {
    const fallbackCtx = outputCanvas.getContext("2d");
    fallbackCtx.filter = `blur(${blurPixels}px)`;
    fallbackCtx.globalAlpha = 0.78;
    fallbackCtx.drawImage(sourceCanvas, 0, 0);
    return outputCanvas;
  }

  const program = gl.createProgram();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const fallbackCtx = outputCanvas.getContext("2d");
    fallbackCtx.filter = `blur(${blurPixels}px)`;
    fallbackCtx.globalAlpha = 0.78;
    fallbackCtx.drawImage(sourceCanvas, 0, 0);
    return outputCanvas;
  }

  const positionBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sourceCanvas);

  gl.viewport(0, 0, glCanvas.width, glCanvas.height);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.useProgram(program);

  const positionLocation = gl.getAttribLocation(program, "a_position");
  gl.enableVertexAttribArray(positionLocation);
  gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
  gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);
  gl.uniform1i(gl.getUniformLocation(program, "u_image"), 0);
  gl.uniform2f(gl.getUniformLocation(program, "u_texel"), 1 / glCanvas.width, 1 / glCanvas.height);
  gl.uniform1f(gl.getUniformLocation(program, "u_radius"), blurPixels);
  gl.drawArrays(gl.TRIANGLES, 0, 6);

  const outputCtx = outputCanvas.getContext("2d");
  outputCtx.globalAlpha = 0.82;
  outputCtx.drawImage(glCanvas, 0, 0);
  return outputCanvas;
}

function getBlackHoleWhirlpoolSprite(color, options = {}) {
  const detail = options.detail || "medium";
  const spinSign = options.spinSign || 1;
  const rival = Boolean(options.rival);
  const hybridImage = spriteImages.blackHoleHybrid;
  const useHybridSprite = hybridImage.complete && hybridImage.naturalWidth > 0;
  const sourceMode = useHybridSprite ? `hybrid-${blackHoleHybridAssetVersion}` : "procedural";
  const key = `${sourceMode}|${color}|${detail}|${spinSign > 0 ? "cw" : "ccw"}|${rival ? "rival" : "player"}`;
  if (blackHoleWhirlpoolSprites.has(key)) return blackHoleWhirlpoolSprites.get(key);

  const size = detail === "colossal" ? 860 : detail === "huge" ? 660 : detail === "high" ? 500 : detail === "medium" ? 340 : 240;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const spriteCtx = canvas.getContext("2d");
  const r = size / 7.2;
  const hot = rival ? "rgba(255, 125, 110," : "rgba(255, 214, 116,";
  const violet = "rgba(199, 146, 255,";
  const cyan = "rgba(117, 246, 208,";
  const cool = spinSign >= 0 ? cyan : violet;

  spriteCtx.save();
  spriteCtx.translate(size / 2, size / 2);

  if (useHybridSprite) {
    spriteCtx.save();
    spriteCtx.drawImage(hybridImage, -size / 2, -size / 2, size, size);
    spriteCtx.globalCompositeOperation = "source-atop";
    spriteCtx.globalAlpha = rival ? 0.14 : 0.08;
    spriteCtx.fillStyle = rival ? "#ff665c" : color;
    spriteCtx.fillRect(-size / 2, -size / 2, size, size);
    spriteCtx.restore();
  } else {
  const gravityShadow = spriteCtx.createRadialGradient(-r * 0.18, r * 0.18, r * 0.55, 0, 0, r * 3.25);
  gravityShadow.addColorStop(0, "rgba(0,0,0,0.96)");
  gravityShadow.addColorStop(0.28, "rgba(0,0,0,0.78)");
  gravityShadow.addColorStop(0.5, "rgba(0,0,0,0.32)");
  gravityShadow.addColorStop(1, "rgba(0,0,0,0)");
  spriteCtx.fillStyle = gravityShadow;
  spriteCtx.beginPath();
  spriteCtx.arc(0, 0, r * 3.25, 0, Math.PI * 2);
  spriteCtx.fill();

  const lens = spriteCtx.createRadialGradient(0, 0, r * 0.35, 0, 0, r * 3.55);
  lens.addColorStop(0, "rgba(255,255,255,0.08)");
  lens.addColorStop(0.18, `${color}32`);
  lens.addColorStop(0.38, `${violet}0.12)`);
  lens.addColorStop(0.62, `${hot}0.08)`);
  lens.addColorStop(1, "rgba(0,0,0,0)");
  spriteCtx.fillStyle = lens;
  spriteCtx.beginPath();
  spriteCtx.arc(0, 0, r * 3.55, 0, Math.PI * 2);
  spriteCtx.fill();

  spriteCtx.globalCompositeOperation = "lighter";
  spriteCtx.lineCap = "round";
  for (let layer = 0; layer < 3; layer += 1) {
    for (let arm = 0; arm < 6; arm += 1) {
      const base = (arm / 6) * Math.PI * 2 + layer * 0.22;
      const alpha = 0.13 + layer * 0.08;
      spriteCtx.strokeStyle =
        arm % 6 === 0
          ? `rgba(255, 250, 234, ${alpha + 0.16})`
          : arm % 3 === 0
            ? `${hot}${alpha + 0.1})`
            : arm % 2 === 0
              ? `${violet}${alpha + 0.04})`
              : `${cool}${alpha + 0.03})`;
      spriteCtx.lineWidth = Math.max(2, r * (0.19 - layer * 0.045));
      spriteCtx.shadowColor = arm % 2 === 0 ? "rgba(199,146,255,0.42)" : "rgba(255,214,116,0.36)";
      spriteCtx.shadowBlur = r * (0.14 - layer * 0.025);
      spriteCtx.beginPath();
      for (let step = 0; step <= 36; step += 1) {
        const t = step / 36;
        const curl = spinSign * (0.55 + t * (4.05 + layer * 0.28));
        const angle = base + curl + Math.sin(t * Math.PI * 2 + arm) * 0.055;
        const radius = r * (0.76 + t * (2.48 + layer * 0.42));
        const px = Math.cos(angle) * radius * (1 + t * 0.08);
        const py = Math.sin(angle) * radius * (0.9 + t * 0.05);
        if (step === 0) spriteCtx.moveTo(px, py);
        else spriteCtx.lineTo(px, py);
      }
      spriteCtx.stroke();
    }
  }

  spriteCtx.shadowBlur = 0;
  for (let i = 0; i < 18; i += 1) {
    const base = (i / 18) * Math.PI * 2;
    spriteCtx.strokeStyle =
      i % 4 === 0
        ? "rgba(255, 250, 234, 0.58)"
        : i % 3 === 0
          ? `${hot}0.43)`
          : `${cool}0.35)`;
    spriteCtx.lineWidth = Math.max(1, r * (0.03 + (i % 3) * 0.006));
    spriteCtx.beginPath();
    for (let step = 0; step <= 20; step += 1) {
      const t = step / 20;
      const angle = base + spinSign * (0.24 + t * 2.4);
      const radius = r * (0.95 + t * (1.42 + (i % 4) * 0.1));
      const px = Math.cos(angle) * radius;
      const py = Math.sin(angle) * radius * 0.9;
      if (step === 0) spriteCtx.moveTo(px, py);
      else spriteCtx.lineTo(px, py);
    }
    spriteCtx.stroke();
  }

  for (let i = 0; i < 34; i += 1) {
    const t = ((i * 37) % 100) / 100;
    const arm = i % 6;
    const angle = (arm / 6) * Math.PI * 2 + spinSign * (0.75 + t * 3.7);
    const radius = r * (1.05 + t * 2.42);
    const px = Math.cos(angle) * radius * (1 + t * 0.08);
    const py = Math.sin(angle) * radius * (0.9 + t * 0.04);
    const alpha = 0.18 + ((i * 17) % 9) * 0.035;
    spriteCtx.fillStyle = i % 3 === 0 ? `rgba(255, 250, 234, ${alpha})` : i % 2 === 0 ? `${violet}${alpha * 0.72})` : `${cool}${alpha * 0.68})`;
    spriteCtx.beginPath();
    spriteCtx.arc(px, py, Math.max(0.6, r * (0.01 + (i % 3) * 0.004)), 0, Math.PI * 2);
    spriteCtx.fill();
  }

  spriteCtx.globalCompositeOperation = "source-over";
  const innerShadow = spriteCtx.createRadialGradient(r * 0.24, -r * 0.3, r * 0.08, 0, 0, r * 1.34);
  innerShadow.addColorStop(0, "rgba(255,255,245,0.08)");
  innerShadow.addColorStop(0.44, "rgba(0,0,0,0)");
  innerShadow.addColorStop(0.72, "rgba(0,0,0,0.42)");
  innerShadow.addColorStop(1, "rgba(0,0,0,0.86)");
  spriteCtx.fillStyle = innerShadow;
  spriteCtx.beginPath();
  spriteCtx.arc(0, 0, r * 1.34, 0, Math.PI * 2);
  spriteCtx.fill();

  spriteCtx.globalCompositeOperation = "lighter";
  spriteCtx.shadowBlur = r * 0.18;
  spriteCtx.shadowColor = "rgba(255,250,234,0.6)";
  spriteCtx.strokeStyle = "rgba(255,250,234,0.52)";
  spriteCtx.lineWidth = Math.max(1.2, r * 0.035);
  spriteCtx.beginPath();
  spriteCtx.arc(0, 0, r * 1.08, Math.PI * 0.05, Math.PI * 1.05);
  spriteCtx.stroke();
  spriteCtx.shadowBlur = 0;
  }

  spriteCtx.restore();

  const finalSprite = document.createElement("canvas");
  finalSprite.width = size;
  finalSprite.height = size;
  const finalCtx = finalSprite.getContext("2d");
  const gaussianBlur = detail === "colossal" ? 4.4 : detail === "huge" ? 3.5 : detail === "high" ? 2.7 : detail === "medium" ? 2 : 1.6;
  const motionBlur = detail === "colossal" ? 18 : detail === "huge" ? 14.5 : detail === "high" ? 11 : detail === "medium" ? 8.8 : 7;
  const bloomBlur = detail === "colossal" ? 15 : detail === "huge" ? 11.5 : detail === "high" ? 8.5 : detail === "medium" ? 6.5 : 5;
  const edgeMotionSprite = createShaderBlurredSprite(canvas, motionBlur);

  finalCtx.save();
  finalCtx.filter = `blur(${bloomBlur}px) saturate(1.35) brightness(1.2)`;
  finalCtx.globalCompositeOperation = "lighter";
  finalCtx.globalAlpha = 0.58;
  finalCtx.drawImage(canvas, 0, 0);
  finalCtx.restore();

  finalCtx.save();
  finalCtx.filter = `blur(${gaussianBlur}px)`;
  finalCtx.globalAlpha = 0.78;
  finalCtx.drawImage(canvas, 0, 0);
  finalCtx.restore();

  finalCtx.save();
  finalCtx.globalCompositeOperation = "lighter";
  finalCtx.globalAlpha = 0.6;
  finalCtx.drawImage(edgeMotionSprite, 0, 0);
  finalCtx.restore();

  finalCtx.save();
  finalCtx.globalCompositeOperation = "lighter";
  finalCtx.globalAlpha = detail === "colossal" ? 0.14 : detail === "huge" ? 0.22 : detail === "high" ? 0.28 : 0.34;
  finalCtx.drawImage(canvas, 0, 0);
  finalCtx.restore();

  blackHoleWhirlpoolSprites.set(key, finalSprite);
  return finalSprite;
}

function drawEventHorizonRim(r, rotation, color, spinSign, rival = false) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round";

  const outerGlow = ctx.createRadialGradient(0, 0, r * 0.78, 0, 0, r * 2.15);
  outerGlow.addColorStop(0, "rgba(255,255,255,0)");
  outerGlow.addColorStop(0.38, rival ? "rgba(255, 88, 72, 0.34)" : "rgba(255, 179, 64, 0.38)");
  outerGlow.addColorStop(0.58, `${color}58`);
  outerGlow.addColorStop(0.76, "rgba(255, 252, 226, 0.16)");
  outerGlow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = outerGlow;
  ctx.beginPath();
  ctx.arc(0, 0, r * 2.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.rotate(rotation * 0.45 + spinSign * 0.28);
  const hotRim = rival ? "rgba(255, 86, 74," : "rgba(255, 150, 42,";
  const warmGradient = ctx.createLinearGradient(-r * 1.12, -r * 0.1, r * 1.12, r * 0.1);
  warmGradient.addColorStop(0, `${hotRim}0.18)`);
  warmGradient.addColorStop(0.2, `${hotRim}0.76)`);
  warmGradient.addColorStop(0.46, "rgba(255, 222, 104, 1)");
  warmGradient.addColorStop(0.58, "rgba(255, 252, 226, 0.98)");
  warmGradient.addColorStop(0.82, `${color}d4`);
  warmGradient.addColorStop(1, "rgba(117, 246, 208, 0.08)");
  ctx.shadowColor = rival ? "rgba(255, 92, 74, 0.85)" : "rgba(255, 166, 56, 0.88)";
  ctx.shadowBlur = Math.max(10, r * 0.34);
  ctx.strokeStyle = warmGradient;
  ctx.lineWidth = Math.max(3, r * 0.12);
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.03, Math.PI * 0.82, Math.PI * 2.26, spinSign < 0);
  ctx.stroke();

  ctx.shadowColor = "rgba(128, 190, 255, 0.62)";
  ctx.shadowBlur = Math.max(7, r * 0.2);
  ctx.strokeStyle = "rgba(138, 198, 255, 0.78)";
  ctx.lineWidth = Math.max(1.4, r * 0.045);
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.055, Math.PI * 0.02, Math.PI * 0.76, spinSign < 0);
  ctx.stroke();

  ctx.shadowBlur = 0;
  ctx.strokeStyle = "rgba(255, 252, 226, 0.92)";
  ctx.lineWidth = Math.max(1, r * 0.026);
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.005, Math.PI * 1.08, Math.PI * 1.78, spinSign < 0);
  ctx.stroke();
  ctx.restore();
  ctx.restore();
}

function drawBlackHoleSpinTracers(r, rotation, color, spinSign, rival = false) {
  const tracerCount = rival ? 4 : 3;
  const radius = r * (rival ? 1.42 : 1.34);
  const tracerSize = Math.max(2.2, r * (rival ? 0.105 : 0.075));

  ctx.save();
  ctx.rotate(rotation * (rival ? 1.35 : 1) + spinSign * 0.28);
  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < tracerCount; i += 1) {
    const angle = (i / tracerCount) * Math.PI * 2 + spinSign * i * 0.28;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius * 0.82;
    const tracer = ctx.createRadialGradient(x, y, 0, x, y, tracerSize * 2.5);
    tracer.addColorStop(0, "rgba(255,255,255,0.95)");
    tracer.addColorStop(0.35, rival ? `${color}dd` : "rgba(117,246,208,0.82)");
    tracer.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = tracer;
    ctx.beginPath();
    ctx.arc(x, y, tracerSize * (i === 0 ? 1.18 : 0.86), 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = rival ? `${color}aa` : "rgba(117,246,208,0.72)";
  ctx.lineWidth = Math.max(1.2, r * (rival ? 0.032 : 0.024));
  ctx.lineCap = "round";
  ctx.globalAlpha *= rival ? 0.72 : 0.46;
  for (let i = 0; i < 2; i += 1) {
    const start = spinSign * (rotation * 0.26 + i * Math.PI);
    ctx.beginPath();
    ctx.ellipse(0, 0, radius * (1 + i * 0.11), radius * (0.25 + i * 0.035), spinSign * 0.18, start, start + spinSign * Math.PI * 0.56, spinSign < 0);
    ctx.stroke();
  }
  ctx.restore();
}

function rivalThreatColor(level) {
  if (level === "favorable") return "#75f6a0";
  if (level === "uncertain") return "#ffcf5a";
  return "#ff5f58";
}

function drawRivalCombatTelegraph(body, r, now) {
  const intent = body.combatIntent;
  if (!intent) return;
  const progress = clamp(1 - finiteNumber(intent.timer, 0) / Math.max(0.01, finiteNumber(intent.duration, 1)), 0, 1);
  const pulse = 0.72 + Math.sin(now * 0.024) * 0.28;
  const target = intent.target || player;
  const targetX = intent.type === "dash" ? finiteNumber(intent.aimX, target.x) : target.x;
  const targetY = intent.type === "dash" ? finiteNumber(intent.aimY, target.y) : target.y;
  const angle = Math.atan2(targetY - body.y, targetX - body.x);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = intent.type === "repulsion" ? `rgba(255,207,90,${pulse})` : `rgba(255,122,112,${pulse})`;
  ctx.fillStyle = ctx.strokeStyle;
  ctx.lineWidth = Math.max(2, r * 0.07);

  if (intent.type === "dash") {
    ctx.rotate(angle);
    for (let index = 0; index < 3; index += 1) {
      const offset = r * (1.65 + index * 0.48 + progress * 0.22);
      ctx.beginPath();
      ctx.moveTo(offset + r * 0.3, 0);
      ctx.lineTo(offset - r * 0.18, -r * 0.32);
      ctx.moveTo(offset + r * 0.3, 0);
      ctx.lineTo(offset - r * 0.18, r * 0.32);
      ctx.stroke();
    }
  } else if (intent.type === "pulse") {
    ctx.beginPath();
    ctx.arc(0, 0, r * (2.7 - progress * 1.15), 0, Math.PI * 2);
    ctx.stroke();
  } else if (intent.type === "repulsion") {
    const arcRadius = r * (1.35 + progress * 0.4);
    for (let index = 0; index < 5; index += 1) {
      const start = index / 5 * Math.PI * 2 + now * 0.004;
      ctx.beginPath();
      ctx.arc(0, 0, arcRadius + (index % 2) * 5, start, start + 0.46);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawPlayerClashCounterWarning(r, now) {
  const counterable = rivals.some((rival) => {
    if (!blackHoleDashThreatens(rival, player)) return false;
    return distance(player, rival) <= player.radius + rival.radius + 520;
  });
  if (!counterable) return;
  const pulse = 0.55 + Math.sin(now * 0.032) * 0.35;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = `rgba(255,207,90,${pulse})`;
  ctx.shadowColor = "#ffcf5a";
  ctx.shadowBlur = 18;
  ctx.lineWidth = Math.max(3, r * 0.08);
  ctx.beginPath();
  ctx.arc(0, 0, r + 18 + pulse * 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawBlackHole(body, cam, options = {}) {
  sanitizeBlackHoleBody(body, options.player ? 12 : 10);
  const layer = options.layer || "all";
  const color = options.color || "#75f6d0";
  const x = body.x - cam.x;
  const y = body.y - cam.y;
  const viewMargin = Math.max(160, body.radius * 4.4);
  if (!options.player && !inCameraView(x, y, cam, viewMargin)) return;
  const now = performance.now();
  const pulse = 1 + Math.sin(now * 0.0036 + (body.phase || 0)) * 0.02;
  const r = body.radius * pulse;
  const screenR = r * cam.zoom;
  const colossalDetail = screenR >= 220;
  const hugeDetail = screenR >= 130;
  const highDetail = screenR >= 56;
  const mediumDetail = screenR >= 24;
  const tinySolarPlayer = options.player && selectedMap === "solar" && body.radius < 2;
  const visibleCoreR = tinySolarPlayer ? Math.max(r, 1.15) : r;
  const spin = finiteNumber(body.spin, 0);
  const visualSpin = visualSpinFor(body) * (options.rival ? 2.15 : 1);
  const spinSign = Math.sign(visualSpin) || 1;
  const rotation = (body.phase || 0) + now * 0.00125 * visualSpin;

  ctx.save();
  ctx.translate(x, y);

  if (layer !== "core" && !tinySolarPlayer) {
    const spriteDetail = colossalDetail ? "colossal" : hugeDetail ? "huge" : highDetail ? "high" : mediumDetail ? "medium" : "low";
    const spriteSize = r * 7.2;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.72)";
    ctx.shadowBlur = Math.max(8, r * 0.58);
    ctx.shadowOffsetX = -r * 0.08;
    ctx.shadowOffsetY = r * 0.1;
    ctx.rotate(rotation);
    if (blackHoleHybridReady()) {
      const hybridScale = spriteSize * 0.92;
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(spriteImages.blackHoleHybrid, -hybridScale / 2, -hybridScale / 2, hybridScale, hybridScale);

      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = options.rival ? 0.26 : 0.18;
      ctx.fillStyle = options.rival ? "#ff665c" : color;
      ctx.beginPath();
      ctx.arc(0, 0, r * 3.05, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const whirlpoolSprite = getBlackHoleWhirlpoolSprite(color, {
        detail: spriteDetail,
        spinSign,
        rival: options.rival,
      });
      ctx.drawImage(whirlpoolSprite, -spriteSize / 2, -spriteSize / 2, spriteSize, spriteSize);
    }
    ctx.restore();
  } else if (layer !== "core") {
    const tinyHalo = ctx.createRadialGradient(0, 0, r * 0.48, 0, 0, r * 2.65);
    tinyHalo.addColorStop(0, "rgba(255,255,255,0.12)");
    tinyHalo.addColorStop(0.22, `${color}40`);
    tinyHalo.addColorStop(1, `${color}00`);
    ctx.fillStyle = tinyHalo;
    ctx.beginPath();
    ctx.arc(0, 0, r * 2.65, 0, Math.PI * 2);
    ctx.fill();
  }

  if (layer === "disk") {
    ctx.restore();
    return;
  }

  ctx.fillStyle = "#000000";
  ctx.shadowColor = options.flash ? "#ff7a70" : color;
  ctx.shadowBlur = tinySolarPlayer ? 8 : options.flash ? 36 : 18;
  ctx.beginPath();
  ctx.arc(0, 0, visibleCoreR, 0, Math.PI * 2);
  ctx.fill();

  if (!tinySolarPlayer) {
    const coreShade = ctx.createRadialGradient(0, 0, r * 0.12, 0, 0, r * 1.08);
    coreShade.addColorStop(0, "rgba(0,0,0,1)");
    coreShade.addColorStop(0.58, "rgba(0,0,0,1)");
    coreShade.addColorStop(1, "rgba(0,0,0,0.92)");
    ctx.shadowBlur = 0;
    ctx.fillStyle = coreShade;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.98, 0, Math.PI * 2);
    ctx.fill();

    drawEventHorizonRim(r, rotation, color, spinSign, options.rival);
    drawBlackHoleSpinTracers(r, rotation, color, spinSign, options.rival);
  }

  if (tinySolarPlayer) {
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "rgba(117, 246, 208, 0.72)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-12, 0);
    ctx.lineTo(-7, 0);
    ctx.moveTo(7, 0);
    ctx.lineTo(12, 0);
    ctx.moveTo(0, -12);
    ctx.lineTo(0, -7);
    ctx.moveTo(0, 7);
    ctx.lineTo(0, 12);
    ctx.stroke();
  } else {
    ctx.shadowBlur = 0;
    ctx.save();
    ctx.rotate(rotation + spinSign * 0.82);
    ctx.strokeStyle = spin >= 0 ? "rgba(117, 246, 208, 0.95)" : "rgba(255, 122, 112, 0.95)";
    ctx.lineWidth = Math.max(1.8, r * 0.052);
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.34, -0.28, 0.28, spin < 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(r * 1.42, 0);
    ctx.lineTo(r * 1.3, spin >= 0 ? -4.5 : 4.5);
    ctx.lineTo(r * 1.3, spin >= 0 ? 4.5 : -4.5);
    ctx.closePath();
    ctx.fillStyle = ctx.strokeStyle;
    ctx.fill();
    ctx.restore();
  }

  if (options.rival) {
    if (body.singularityFractured) {
      const fracturePulse = 0.72 + Math.sin(now * 0.009 + body.phase) * 0.18;
      ctx.save();
      ctx.rotate(-rotation * 0.22);
      ctx.strokeStyle = `rgba(237,244,255,${fracturePulse})`;
      ctx.shadowColor = body.color || "#ff7a70";
      ctx.shadowBlur = 13;
      ctx.lineWidth = Math.max(2, r * 0.055);
      ctx.setLineDash([r * 0.48, r * 0.2, r * 0.12, r * 0.34]);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.72, r * 1.34, 0.24, 0.18, Math.PI * 1.64);
      ctx.stroke();
      ctx.rotate(Math.PI);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.58, r * 1.24, -0.2, 0.22, Math.PI * 1.5);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    ctx.strokeStyle = "rgba(255, 122, 112, 0.72)";
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 7]);
    ctx.beginPath();
    ctx.arc(0, 0, r + 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    const threat = body.combatThreat || updateRivalThreatForecast(body);
    const threatColor = rivalThreatColor(threat.level);
    const flashVisible = threat.level !== "imminent" || Math.sin(now * 0.026) > -0.1;
    if (flashVisible) {
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `900 ${clamp(r * 0.62, 12, 24)}px system-ui, sans-serif`;
      ctx.fillStyle = threatColor;
      ctx.shadowColor = "rgba(0,0,0,0.95)";
      ctx.shadowBlur = 7;
      ctx.fillText(`${Math.max(0, Math.round(body.mass))}`, 0, 1);
      ctx.restore();
    }

    drawRivalCombatTelegraph(body, r, now);

    const playerDistance = distance(player, body);
    const showSpinBadge = body.clashShield || playerDistance < Math.max(720, player.radius + body.radius + 520);
    if (showSpinBadge) {
      const relation = spinRelationship(player, body);
      const spinLabel = `${spinDirectionLabel(body.spin)} ${spinStrengthPercent(body.spin)}%`;
      const relationLabel = spinRelationshipLabel(player, body);
      const badgeY = -r - 38;
      const badgeWidth = Math.max(96, spinLabel.length * 8 + 36);
      const badgeColor =
        relation === "aligned" ? "rgba(117, 246, 208, 0.92)" : relation === "opposed" ? "rgba(255, 122, 112, 0.94)" : "rgba(255, 207, 90, 0.9)";

      ctx.save();
      ctx.shadowBlur = 12;
      ctx.shadowColor = badgeColor;
      ctx.fillStyle = "rgba(6, 8, 18, 0.78)";
      ctx.strokeStyle = badgeColor;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-badgeWidth / 2, badgeY - 17, badgeWidth, 34, 8);
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "800 11px system-ui, sans-serif";
      ctx.fillStyle = spin >= 0 ? "#75f6d0" : "#ff7a70";
      ctx.fillText(spinLabel, 0, badgeY - 5);
      ctx.font = "700 9px system-ui, sans-serif";
      ctx.fillStyle = relation === "aligned" ? "#75f6d0" : relation === "opposed" ? "#ff7a70" : "#ffcf5a";
      ctx.fillText(relationLabel, 0, badgeY + 8);
      ctx.restore();
    }
  }

  if (body.clashShield) {
    ctx.strokeStyle = "rgba(255, 207, 90, 0.92)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, r + 22, 0, Math.PI * 2);
    ctx.stroke();

    ctx.setLineDash([10, 7]);
    ctx.strokeStyle = "rgba(255, 241, 163, 0.58)";
    ctx.beginPath();
    ctx.arc(0, 0, r + 34, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  if (blackHoleIsStunned(body)) {
    const stunPulse = 0.58 + Math.sin(now * 0.018) * 0.25;
    ctx.save();
    ctx.strokeStyle = `rgba(255,207,90,${stunPulse})`;
    ctx.shadowColor = "#ffcf5a";
    ctx.shadowBlur = 16;
    ctx.lineWidth = 3;
    ctx.setLineDash([5, 7]);
    ctx.beginPath();
    ctx.arc(0, 0, r + 25, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.textAlign = "center";
    ctx.font = "900 11px system-ui, sans-serif";
    ctx.fillStyle = "#ffcf5a";
    ctx.fillText("STUNNED", 0, -r - 34);
    ctx.restore();
  }

  if (options.player) drawPlayerClashCounterWarning(r, now);

  ctx.restore();
}

function drawBlackHoleDeath(cam) {
  if (!deathAnimation) return;
  const progress = clamp(deathAnimation.elapsed / deathAnimation.duration, 0, 1);
  const x = player.x - cam.x;
  const y = player.y - cam.y;
  const coreAlpha = Math.pow(1 - progress, 1.7);
  ctx.save();
  ctx.translate(x, y);
  ctx.globalCompositeOperation = "lighter";
  for (const speck of deathAnimation.specks) {
    ctx.globalAlpha = speck.alpha * Math.pow(1 - progress, 0.7);
    ctx.fillStyle = speck.color;
    ctx.beginPath();
    ctx.arc(speck.x, speck.y, speck.radius * (1 - progress * 0.45), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = coreAlpha;
  ctx.shadowColor = "#75f6d0";
  ctx.shadowBlur = 30 * coreAlpha;
  ctx.fillStyle = "#000000";
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(0.2, player.radius), 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = `rgba(117, 246, 208, ${coreAlpha})`;
  ctx.lineWidth = Math.max(1, player.radius * 0.08);
  ctx.stroke();
  ctx.restore();
}

function drawWhiteHole(hole, cam) {
  const x = hole.x - cam.x;
  const y = hole.y - cam.y;
  if (!inCameraView(x, y, cam, 180)) return;

  const r = hole.radius * (1 + Math.sin(hole.phase * 2) * 0.04);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-hole.phase * 0.6);

  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 3.2);
  glow.addColorStop(0, "#ffffff");
  glow.addColorStop(0.25, `${hole.color}dd`);
  glow.addColorStop(0.62, `${hole.color}44`);
  glow.addColorStop(1, `${hole.color}00`);
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, r * 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = hole.storm ? "rgba(255, 207, 90, 0.86)" : "rgba(237, 244, 255, 0.86)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.ellipse(0, 0, r * (1.2 + i * 0.38), r * (0.34 + i * 0.08), i * 0.8, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.58, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawHunterCraft(cam) {
  if (!hunterCraft) return;

  const x = hunterCraft.x - cam.x;
  const y = hunterCraft.y - cam.y;
  const angle = Math.atan2(player.y - hunterCraft.y, player.x - hunterCraft.x);

  if (!inCameraView(x, y, cam, 120)) return;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const alien = hunterCraft.kind === "alien";
  const reload = 1 - clamp(hunterCraft.missileCooldown / (alien ? 1.35 : 1.9), 0, 1);
  ctx.strokeStyle = `${hunterCraft.accent}${alien ? "cc" : "aa"}`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, hunterCraft.radius + 9 + reload * 8, 0, Math.PI * 2);
  ctx.stroke();

  const hunterSprite = alien ? "hunterAlien" : "hunterStarship";
  if (drawSpriteImage(hunterSprite, hunterCraft.radius * 3.75, hunterCraft.radius * 3.12)) {
    ctx.shadowColor = hunterCraft.accent;
    ctx.shadowBlur = 12 + reload * 8;
    ctx.fillStyle = hunterCraft.accent;
    ctx.beginPath();
    ctx.arc(hunterCraft.radius * 0.45, 0, 3.4 + reload * 4.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (alien) {
    ctx.fillStyle = "#c792ff";
    ctx.beginPath();
    ctx.ellipse(0, 0, hunterCraft.radius * 1.05, hunterCraft.radius * 0.56, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#75f6d0";
    ctx.beginPath();
    ctx.moveTo(-hunterCraft.radius * 0.8, 0);
    ctx.quadraticCurveTo(0, -hunterCraft.radius * 0.95, hunterCraft.radius * 0.86, 0);
    ctx.stroke();
    ctx.fillStyle = "#75f6d0";
    ctx.beginPath();
    ctx.arc(hunterCraft.radius * 0.42, 0, 4 + reload * 4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = "#edf4ff";
    ctx.beginPath();
    ctx.moveTo(hunterCraft.radius, 0);
    ctx.lineTo(-hunterCraft.radius * 0.72, -hunterCraft.radius * 0.54);
    ctx.lineTo(-hunterCraft.radius * 0.48, 0);
    ctx.lineTo(-hunterCraft.radius * 0.72, hunterCraft.radius * 0.54);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ff4452";
    ctx.beginPath();
    ctx.arc(hunterCraft.radius * 0.42, 0, 4 + reload * 4, 0, Math.PI * 2);
    ctx.fill();
  }
  const healthRatio = clamp(finiteNumber(hunterCraft.health, hunterCraft.maxHealth || 100) / Math.max(1, hunterCraft.maxHealth || 100), 0, 1);
  const burnLevel = clamp(hunterCraft.burnLevel || 0, 0, 1);
  const flash = clamp(hunterCraft.damageFlash || 0, 0, 0.22) / 0.22;
  if (burnLevel > 0.02 || flash > 0.02 || healthRatio < 0.72) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = clamp(burnLevel * 0.72 + flash * 0.45 + (1 - healthRatio) * 0.18, 0, 0.9);
    ctx.strokeStyle = burnLevel > 0.05 ? "#ffcf5a" : hunterCraft.accent;
    ctx.lineWidth = Math.max(2, hunterCraft.radius * 0.08);
    ctx.beginPath();
    ctx.arc(0, 0, hunterCraft.radius * (1.05 + burnLevel * 0.36), -Math.PI * 0.82, Math.PI * 0.76);
    ctx.stroke();

    if (healthRatio < 0.75) {
      ctx.globalAlpha = clamp((1 - healthRatio) * 0.7, 0.08, 0.6);
      ctx.fillStyle = "rgba(0,0,0,0.72)";
      ctx.beginPath();
      ctx.ellipse(-hunterCraft.radius * 0.18, hunterCraft.radius * 0.1, hunterCraft.radius * 0.42, hunterCraft.radius * 0.22, -0.25, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
}

function drawHunterWreckAnimations(cam) {
  for (const animation of hunterWreckAnimations) {
    const progress = 1 - animation.life / animation.maxLife;
    const fade = Math.sin(progress * Math.PI);
    const x = animation.x - cam.x;
    const y = animation.y - cam.y;

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = clamp(fade * 0.72, 0, 0.72);
    ctx.strokeStyle = animation.reason === "burnup" ? "#ffcf5a" : animation.color;
    ctx.lineWidth = Math.max(2, animation.radius * 0.08 * (1 - progress * 0.4));
    ctx.beginPath();
    ctx.arc(x, y, animation.radius * (0.8 + progress * 2.7), 0, Math.PI * 2);
    ctx.stroke();

    for (const piece of animation.pieces) {
      const travel = piece.speed * progress * 0.88;
      const px = x + Math.cos(piece.angle) * travel + animation.vx * progress * 0.25;
      const py = y + Math.sin(piece.angle) * travel + animation.vy * progress * 0.25;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(piece.angle + piece.spin * progress);
      ctx.globalAlpha = clamp((1 - progress) * (piece.color === "#ffcf5a" ? 0.9 : 0.72), 0, 0.9);
      ctx.fillStyle = piece.color;
      ctx.beginPath();
      ctx.rect(-piece.radius, -piece.radius * 0.42, piece.radius * 2.2, piece.radius * 0.84);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
}

function drawHunterMissiles(cam) {
  for (const missile of hunterMissiles) {
    const x = missile.x - cam.x;
    const y = missile.y - cam.y;
    if (!inCameraView(x, y, cam, 80)) continue;

    const angle = Math.atan2(missile.vy, missile.vx);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.shadowColor = missile.color;
    ctx.shadowBlur = 14;
    if (!drawSpriteImage("missile", missile.radius * 4.7, missile.radius * 2.4)) {
      ctx.fillStyle = missile.color;
      ctx.beginPath();
      ctx.moveTo(missile.radius * 1.4, 0);
      ctx.lineTo(-missile.radius, -missile.radius * 0.62);
      ctx.lineTo(-missile.radius * 0.56, 0);
      ctx.lineTo(-missile.radius, missile.radius * 0.62);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
    }
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = missile.alien ? "rgba(117, 246, 208, 0.78)" : "rgba(255, 207, 90, 0.78)";
    ctx.beginPath();
    ctx.moveTo(-missile.radius * 1.35, 0);
    ctx.lineTo(-missile.radius * 2.8, -missile.radius * 0.42);
    ctx.lineTo(-missile.radius * 2.8, missile.radius * 0.42);
    ctx.closePath();
    ctx.fill();
    if (missile.disrupted) {
      const fuseRatio = clamp(missile.fuseTime / disruptedMissileFuseDuration, 0, 1);
      const pulseRate = 3 + (1 - fuseRatio) * 17;
      const lit = Math.sin((missile.age || 0) * pulseRate * Math.PI * 2) > -0.15;
      ctx.globalAlpha = lit ? 1 : 0.22;
      ctx.shadowColor = fuseRatio < 0.3 ? "#ffffff" : "#ff4452";
      ctx.shadowBlur = lit ? 12 : 2;
      ctx.fillStyle = fuseRatio < 0.3 ? "#ffffff" : "#ff4452";
      ctx.beginPath();
      ctx.arc(missile.radius * 0.15, -missile.radius * 0.42, Math.max(2, missile.radius * 0.22), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    if (missile.disrupted) {
      ctx.save();
      ctx.fillStyle = missile.fuseTime <= 2.5 ? "#ff7a70" : "#ffcf5a";
      ctx.textAlign = "center";
      ctx.font = "900 13px system-ui, sans-serif";
      ctx.fillText(`${Math.max(0, missile.fuseTime).toFixed(1)}s`, x, y - missile.radius - 15);
      ctx.restore();
    }
  }
}

function drawCraftedProjectiles(cam) {
  for (const projectile of craftedProjectiles) {
    if (projectile.spent) continue;
    const x = projectile.x - cam.x;
    const y = projectile.y - cam.y;
    if (!inCameraView(x, y, cam, 80)) continue;
    const speed = Math.hypot(projectile.vx, projectile.vy);
    const angle = projectile.orbitOwner
      ? projectile.orbitAngle + (Math.sign(projectile.orbitOwner.spin) || 1) * Math.PI / 2
      : Math.atan2(projectile.vy, projectile.vx);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const projectileSprite = spriteImages.craftedProjectile;
    if (projectileSprite.complete && projectileSprite.naturalWidth > 0) {
      const renderRadius = projectile.radius * (projectile.orbitOwner ? 1.45 : 1.15);
      ctx.globalCompositeOperation = "screen";
      ctx.shadowColor = projectile.color;
      ctx.shadowBlur = projectile.orbitOwner ? 20 : 12;
      const sourceX = projectileSprite.naturalWidth * 0.29;
      const sourceY = projectileSprite.naturalHeight * 0.04;
      const sourceWidth = projectileSprite.naturalWidth * 0.71;
      const sourceHeight = projectileSprite.naturalHeight * 0.92;
      ctx.drawImage(
        projectileSprite,
        sourceX, sourceY, sourceWidth, sourceHeight,
        -renderRadius * 2.5, -renderRadius * 1.65,
        renderRadius * 5, renderRadius * 3.3,
      );
      ctx.restore();
      continue;
    }
    ctx.shadowColor = projectile.color;
    ctx.shadowBlur = 16;
    ctx.fillStyle = projectile.color;
    ctx.beginPath();
    ctx.moveTo(projectile.radius * 1.55, 0);
    ctx.lineTo(-projectile.radius * 0.8, -projectile.radius * 0.72);
    ctx.lineTo(-projectile.radius * 0.48, 0);
    ctx.lineTo(-projectile.radius * 0.8, projectile.radius * 0.72);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 0.5 + Math.sin(performance.now() * 0.008 + projectile.ordnanceOrder) * 0.18;
    ctx.fillStyle = "#edf4ff";
    ctx.beginPath();
    ctx.arc(0, 0, projectile.radius * 0.35, 0, Math.PI * 2);
    ctx.fill();
    if (!projectile.orbitOwner && speed > 20) {
      ctx.globalAlpha = 0.45;
      ctx.fillStyle = projectile.color;
      ctx.fillRect(-projectile.radius * 3.2, -projectile.radius * 0.22, projectile.radius * 2.4, projectile.radius * 0.44);
    }
    ctx.restore();
  }
}

function drawProjectileImpactEffects(cam) {
  for (const effect of projectileImpactEffects) {
    const progress = 1 - effect.life / effect.maxLife;
    const x = effect.x - cam.x;
    const y = effect.y - cam.y;
    const flareLife = clamp(1 - progress * 1.7, 0, 1);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = flareLife;
    ctx.fillStyle = effect.color;
    ctx.shadowColor = effect.color;
    ctx.shadowBlur = 24;
    ctx.beginPath();
    ctx.arc(x, y, Math.max(9, effect.radius * (0.22 + progress * 0.32)), 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = clamp(1 - progress, 0, 1);
    ctx.shadowColor = "#000000";
    ctx.shadowBlur = 5;
    ctx.fillStyle = effect.color;
    ctx.font = "900 18px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`−${Math.max(1, Math.round(effect.damage))}`, x, y - effect.radius - 16 - progress * 34);
    ctx.restore();
  }
}

function drawWormholes(cam) {
  for (const wormhole of wormholes) {
    const x = wormhole.x - cam.x;
    const y = wormhole.y - cam.y;
    if (!inCameraView(x, y, cam, wormhole.radius * 3)) continue;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(wormhole.phase);
    ctx.globalCompositeOperation = "lighter";
    const glow = ctx.createRadialGradient(0, 0, wormhole.radius * 0.2, 0, 0, wormhole.radius * 2.1);
    glow.addColorStop(0, wormhole.campaignLightHole ? "rgba(255,255,255,1)" : "rgba(237,244,255,0.85)");
    glow.addColorStop(0.36, `${wormhole.color}88`);
    glow.addColorStop(1, `${wormhole.color}00`);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, wormhole.radius * 2.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `${wormhole.color}dd`;
    ctx.lineWidth = Math.max(2, wormhole.radius * 0.06);
    for (let i = 0; i < 4; i += 1) {
      ctx.beginPath();
      ctx.ellipse(0, 0, wormhole.radius * (0.82 + i * 0.24), wormhole.radius * (0.22 + i * 0.08), i * 0.82, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    if (wormhole.campaignLightHole) {
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillStyle = "rgba(244,251,255,0.96)";
      ctx.shadowColor = wormhole.color;
      ctx.shadowBlur = 12;
      ctx.font = "900 13px system-ui, sans-serif";
      ctx.fillText(wormhole.label, x, y - wormhole.radius * 1.65);
      ctx.fillStyle = "rgba(237,244,255,0.7)";
      ctx.font = "800 10px system-ui, sans-serif";
      ctx.fillText(`JUMP TO ${wormhole.destinationLabel}`, x, y - wormhole.radius * 1.65 + 16);
      ctx.restore();
    }
  }
}

function drawDarkMatterCurrents(cam) {
  for (const current of darkMatterCurrents) {
    const x = current.x - cam.x;
    const y = current.y - cam.y;
    if (!inCameraView(x, y, cam, current.length * 0.58)) continue;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(current.angle);
    ctx.globalCompositeOperation = "lighter";
    const stream = ctx.createLinearGradient(-current.length / 2, 0, current.length / 2, 0);
    stream.addColorStop(0, "rgba(199,146,255,0)");
    stream.addColorStop(0.5, `${current.color}66`);
    stream.addColorStop(1, "rgba(117,246,208,0)");
    ctx.strokeStyle = stream;
    ctx.lineCap = "round";
    for (let i = -1; i <= 1; i += 1) {
      ctx.lineWidth = current.width * (0.18 - Math.abs(i) * 0.035);
      ctx.beginPath();
      ctx.moveTo(-current.length * 0.5, Math.sin(current.phase + i) * current.width * 0.12 + i * current.width * 0.22);
      ctx.bezierCurveTo(
        -current.length * 0.18,
        Math.sin(current.phase * 1.7 + i) * current.width * 0.5,
        current.length * 0.18,
        Math.cos(current.phase * 1.5 + i) * current.width * 0.5,
        current.length * 0.5,
        Math.cos(current.phase + i) * current.width * 0.12 + i * current.width * 0.22,
      );
      ctx.stroke();
    }
    ctx.restore();
  }
}

function drawAccretionDisks(cam) {
  for (const disk of accretionDisks) {
    const x = disk.x - cam.x;
    const y = disk.y - cam.y;
    if (!inCameraView(x, y, cam, disk.radius * 1.25)) continue;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(disk.phase);
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 4; i += 1) {
      ctx.strokeStyle = i % 2 ? "rgba(255,207,90,0.52)" : `${disk.color}aa`;
      ctx.lineWidth = Math.max(3, (disk.radius - disk.innerRadius) * 0.08);
      ctx.beginPath();
      ctx.ellipse(0, 0, disk.innerRadius + i * (disk.radius - disk.innerRadius) * 0.25, (disk.innerRadius + i * (disk.radius - disk.innerRadius) * 0.25) * 0.38, i * 0.42, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }
}

function drawGammaBursts(cam) {
  for (const burst of gammaBursts) {
    const x = burst.x - cam.x;
    const y = burst.y - cam.y;
    if (!inCameraView(x, y, cam, burst.length)) continue;

    const active = burst.warmup <= 0;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(burst.angle);
    ctx.globalCompositeOperation = "lighter";
    const beam = ctx.createLinearGradient(0, 0, burst.length, 0);
    beam.addColorStop(0, active ? `${burst.color}ee` : "rgba(255,255,255,0.2)");
    beam.addColorStop(0.5, active ? `${burst.color}88` : `${burst.color}44`);
    beam.addColorStop(1, `${burst.color}00`);
    ctx.strokeStyle = beam;
    ctx.lineWidth = active ? burst.width * 2.2 : burst.width * 0.9;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(burst.length, 0);
    ctx.stroke();
    ctx.restore();
  }
}

function drawVacuumBubbles(cam) {
  for (const bubble of vacuumBubbles) {
    const x = bubble.x - cam.x;
    const y = bubble.y - cam.y;
    if (!inCameraView(x, y, cam, bubble.radius)) continue;

    ctx.save();
    ctx.translate(x, y);
    const edge = ctx.createRadialGradient(0, 0, bubble.radius * 0.76, 0, 0, bubble.radius);
    edge.addColorStop(0, "rgba(0,0,0,0)");
    edge.addColorStop(0.72, `${bubble.color}22`);
    edge.addColorStop(1, `${bubble.color}aa`);
    ctx.fillStyle = edge;
    ctx.beginPath();
    ctx.arc(0, 0, bubble.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `${bubble.color}bb`;
    ctx.lineWidth = 2;
    ctx.setLineDash([10, 8]);
    ctx.lineDashOffset = -bubble.life * 18;
    ctx.beginPath();
    ctx.arc(0, 0, bubble.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

function drawQuasarsAndMagnetars(cam) {
  for (const quasar of quasars) {
    const x = quasar.x - cam.x;
    const y = quasar.y - cam.y;
    if (!inCameraView(x, y, cam, quasar.radius * 8)) continue;

    ctx.save();
    ctx.translate(x, y);
    drawStarBody(quasar);
    ctx.globalCompositeOperation = "lighter";
    for (const beamAngle of [quasar.angle, quasar.angle + Math.PI]) {
      ctx.save();
      ctx.rotate(beamAngle);
      const jet = ctx.createLinearGradient(0, 0, quasar.radius * 7, 0);
      jet.addColorStop(0, `${quasar.color}cc`);
      jet.addColorStop(1, `${quasar.color}00`);
      ctx.strokeStyle = jet;
      ctx.lineWidth = Math.max(8, quasar.radius * 0.18);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(quasar.radius * 0.8, 0);
      ctx.lineTo(quasar.radius * 7, 0);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  for (const magnetar of magnetars) {
    const x = magnetar.x - cam.x;
    const y = magnetar.y - cam.y;
    if (!inCameraView(x, y, cam, magnetar.radius * 4)) continue;

    ctx.save();
    ctx.translate(x, y);
    drawStarBody(magnetar);
    ctx.globalCompositeOperation = "lighter";
    ctx.rotate(magnetar.phase);
    ctx.strokeStyle = "rgba(119,167,255,0.72)";
    ctx.lineWidth = Math.max(2, magnetar.radius * 0.055);
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.ellipse(0, 0, magnetar.radius * (1.5 + i * 0.35), magnetar.radius * (0.28 + i * 0.08), i * 0.9, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }
}

function drawDefenseBeams(cam) {
  for (const beam of defenseBeams) {
    const x = beam.x - cam.x;
    const y = beam.y - cam.y;
    const disabled = earthDefenseOffline;

    if (beam.beamLife > 0 && beam.beamEnd) {
      ctx.save();
      ctx.globalAlpha = clamp(beam.beamLife / 0.38, 0, 1);
      ctx.strokeStyle = disabled ? "rgba(117, 246, 208, 0.45)" : "rgba(255, 68, 82, 0.9)";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(beam.beamEnd.x - cam.x, beam.beamEnd.y - cam.y);
      ctx.stroke();
      ctx.restore();
    }

    if (!inCameraView(x, y, cam, 160)) continue;

    const charge = clamp(beam.charge / defenseBeamChargeTime, 0, 1);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(beam.phase);
    ctx.strokeStyle = disabled ? "rgba(117, 246, 208, 0.38)" : `rgba(255, 68, 82, ${0.42 + charge * 0.45})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, beam.radius + 9 + charge * 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = disabled ? "rgba(117, 246, 208, 0.35)" : "#ff4452";
    ctx.fillRect(-beam.radius * 0.6, -beam.radius * 0.6, beam.radius * 1.2, beam.radius * 1.2);
    ctx.strokeStyle = "rgba(237, 244, 255, 0.7)";
    ctx.beginPath();
    ctx.moveTo(-beam.radius * 1.15, 0);
    ctx.lineTo(beam.radius * 1.15, 0);
    ctx.moveTo(0, -beam.radius * 1.15);
    ctx.lineTo(0, beam.radius * 1.15);
    ctx.stroke();
    ctx.restore();
  }
}

function nearestActiveDefenseBeam() {
  if (earthDefenseOffline) return null;
  let nearest = null;
  let nearestDist = Infinity;
  for (const beam of defenseBeams) {
    const dist = distance(player, beam);
    const currentThreat = nearest ? nearest.charge / defenseBeamChargeTime + (nearestDist < nearest.range ? 0.35 : 0) : -1;
    const nextThreat = beam.charge / defenseBeamChargeTime + (dist < beam.range ? 0.35 : 0);
    if (nextThreat > currentThreat || (Math.abs(nextThreat - currentThreat) < 0.001 && dist < nearestDist)) {
      nearest = beam;
      nearestDist = dist;
    }
  }
  return nearest ? { beam: nearest, dist: nearestDist } : null;
}

function drawDefenseDirectionArrow(beam, danger, charge) {
  const angle = Math.atan2(beam.y - player.y, beam.x - player.x);
  const pad = 44;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const scaleX = Math.abs(cos) > 0.001 ? (width / 2 - pad) / Math.abs(cos) : Infinity;
  const scaleY = Math.abs(sin) > 0.001 ? (height / 2 - pad) / Math.abs(sin) : Infinity;
  const scale = Math.min(scaleX, scaleY);
  const x = width / 2 + cos * scale;
  const y = height / 2 + sin * scale;
  const blink = danger ? (Math.sin(performance.now() * 0.018) > 0 ? 1 : 0.34) : 0.86;
  const color = danger ? "#ff2638" : "#ffcf5a";

  ctx.save();
  ctx.globalAlpha = blink;
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.shadowColor = danger ? "rgba(255, 38, 56, 0.9)" : "rgba(255, 207, 90, 0.72)";
  ctx.shadowBlur = danger ? 18 : 10;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(24, 0);
  ctx.lineTo(-14, -15);
  ctx.lineTo(-7, 0);
  ctx.lineTo(-14, 15);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  if (!danger) return;

  ctx.save();
  ctx.globalAlpha = blink;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "1000 30px system-ui, sans-serif";
  ctx.fillStyle = "#ff2638";
  ctx.shadowColor = "rgba(0, 0, 0, 0.9)";
  ctx.shadowBlur = 12;
  ctx.fillText("!", x, y - 34);
  ctx.font = "900 11px system-ui, sans-serif";
  ctx.fillText(`${Math.round(charge * 100)}%`, x, y + 34);
  ctx.restore();
}

function drawDefenseBeamWarning(cam) {
  const nearest = nearestActiveDefenseBeam();
  if (!nearest || nearest.dist > 2400) return;

  const { beam, dist } = nearest;
  const screen = worldToScreen(beam, cam);
  const screenX = screen.x;
  const screenY = screen.y;
  const danger = dist < beam.range;
  const charge = clamp(beam.charge / defenseBeamChargeTime, 0, 1);
  const firingTowardPlayer = danger && beam.charge > 0;

  if (screenX > -120 && screenX < width + 120 && screenY > -120 && screenY < height + 120) {
    ctx.save();
    ctx.strokeStyle = firingTowardPlayer ? "rgba(255, 38, 56, 0.82)" : danger ? "rgba(255, 68, 82, 0.72)" : "rgba(255, 207, 90, 0.52)";
    ctx.lineWidth = danger ? 3 : 2;
    ctx.setLineDash([12, 10]);
    ctx.beginPath();
    ctx.arc(screenX, screenY, beam.range * cam.zoom, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  drawDefenseDirectionArrow(beam, firingTowardPlayer, charge);

  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "900 13px system-ui, sans-serif";
  ctx.fillStyle = firingTowardPlayer ? "#ff2638" : danger ? "#ff4452" : "#ffcf5a";
  ctx.shadowColor = "rgba(0, 0, 0, 0.86)";
  ctx.shadowBlur = 10;
  const label = firingTowardPlayer
    ? `! DEFENSE BEAM FIRING ${Math.round(charge * 100)}%`
    : danger
    ? `DEFENSE BEAM LOCK ${Math.round(charge * 100)}%`
    : `DEFENSE BEAM NEAR ${Math.round(dist)}m`;
  ctx.fillText(label, width / 2, height - 116);
  ctx.restore();
}

function nearestHunterMissile() {
  let nearest = null;
  let nearestDist = Infinity;
  for (const missile of hunterMissiles) {
    if (missile.consumed || missile.capturedBy || missile.state === "stalled") continue;
    if (missile.state === "relaunched" && missile.launchedBy === player) continue;
    const dist = distance(player, missile);
    if (dist < nearestDist) {
      nearest = missile;
      nearestDist = dist;
    }
  }
  return nearest ? { missile: nearest, dist: nearestDist } : null;
}

function drawMissileEdgeFlash(angle, intensity) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const blink = Math.sin(performance.now() * 0.026) > 0 ? 1 : 0.24;
  const alpha = clamp(intensity * blink, 0, 0.88);
  if (alpha <= 0.02) return;

  ctx.save();
  ctx.globalAlpha = alpha;
  const thickness = 18 + intensity * 34;
  const cornerSize = 76 + intensity * 54;
  const horizontal = Math.abs(cos) >= 0.26;
  const vertical = Math.abs(sin) >= 0.26;
  const gradientColor = "rgba(255, 38, 56, 0.92)";
  const clearColor = "rgba(255, 38, 56, 0)";

  if (horizontal && cos < 0) {
    const gradient = ctx.createLinearGradient(0, 0, thickness, 0);
    gradient.addColorStop(0, gradientColor);
    gradient.addColorStop(1, clearColor);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, thickness, height);
  }

  if (horizontal && cos > 0) {
    const gradient = ctx.createLinearGradient(width, 0, width - thickness, 0);
    gradient.addColorStop(0, gradientColor);
    gradient.addColorStop(1, clearColor);
    ctx.fillStyle = gradient;
    ctx.fillRect(width - thickness, 0, thickness, height);
  }

  if (vertical && sin < 0) {
    const gradient = ctx.createLinearGradient(0, 0, 0, thickness);
    gradient.addColorStop(0, gradientColor);
    gradient.addColorStop(1, clearColor);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, thickness);
  }

  if (vertical && sin > 0) {
    const gradient = ctx.createLinearGradient(0, height, 0, height - thickness);
    gradient.addColorStop(0, gradientColor);
    gradient.addColorStop(1, clearColor);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, height - thickness, width, thickness);
  }

  if (horizontal && vertical) {
    const x = cos < 0 ? 0 : width;
    const y = sin < 0 ? 0 : height;
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, cornerSize);
    gradient.addColorStop(0, "rgba(255, 38, 56, 0.98)");
    gradient.addColorStop(1, clearColor);
    ctx.fillStyle = gradient;
    ctx.fillRect(cos < 0 ? 0 : width - cornerSize, sin < 0 ? 0 : height - cornerSize, cornerSize, cornerSize);
  }

  ctx.restore();
}

function drawMissileWarning(cam) {
  const nearest = nearestHunterMissile();
  if (!nearest || nearest.dist > 1800) return;

  const { missile, dist } = nearest;
  const screen = worldToScreen(missile, cam);
  const angle = Math.atan2(missile.y - player.y, missile.x - player.x);
  const pad = 54;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const scaleX = Math.abs(cos) > 0.001 ? (width / 2 - pad) / Math.abs(cos) : Infinity;
  const scaleY = Math.abs(sin) > 0.001 ? (height / 2 - pad) / Math.abs(sin) : Infinity;
  const edgeScale = Math.min(scaleX, scaleY);
  const arrowX = width / 2 + cos * edgeScale;
  const arrowY = height / 2 + sin * edgeScale;
  const urgent = dist < 720;
  const blink = urgent ? (Math.sin(performance.now() * 0.024) > 0 ? 1 : 0.28) : 0.86;
  const color = missile.alien ? "#c792ff" : "#ff4452";
  drawMissileEdgeFlash(angle, clamp(1 - dist / 1800, 0.18, 0.95));

  if (screen.x > -80 && screen.x < width + 80 && screen.y > -80 && screen.y < height + 80) {
    ctx.save();
    ctx.globalAlpha = blink;
    ctx.strokeStyle = urgent ? "rgba(255, 38, 56, 0.78)" : `${color}aa`;
    ctx.lineWidth = urgent ? 3 : 2;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.arc(screen.x, screen.y, 34, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  ctx.save();
  ctx.globalAlpha = blink;
  ctx.translate(arrowX, arrowY);
  ctx.rotate(angle);
  ctx.shadowColor = urgent ? "rgba(255, 38, 56, 0.92)" : `${color}aa`;
  ctx.shadowBlur = urgent ? 18 : 10;
  ctx.fillStyle = urgent ? "#ff2638" : color;
  ctx.beginPath();
  ctx.moveTo(26, 0);
  ctx.lineTo(-16, -14);
  ctx.lineTo(-8, 0);
  ctx.lineTo(-16, 14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = blink;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = urgent ? "1000 31px system-ui, sans-serif" : "900 24px system-ui, sans-serif";
  ctx.fillStyle = urgent ? "#ff2638" : color;
  ctx.shadowColor = "rgba(0, 0, 0, 0.9)";
  ctx.shadowBlur = 12;
  ctx.fillText("!", arrowX, arrowY - 34);
  ctx.font = "900 13px system-ui, sans-serif";
  ctx.fillText(`DESTABILIZER MISSILE ${Math.round(dist)}m`, width / 2, height - 86);
  ctx.restore();
}

function drawMissileCaptureTiming(cam) {
  const missile = hunterMissiles
    .filter((entry) =>
      !entry.consumed &&
      !entry.capturedBy &&
      entry.state !== "stalled" &&
      !(entry.state === "relaunched" && entry.launchedBy === player)
    )
    .sort((first, second) => distance(player, first) - distance(player, second))[0];
  if (!missile) return;
  const profile = missileCaptureProfile(missile, player);
  if (profile.dist > 760) return;

  const playerScreen = worldToScreen(player, cam);
  const pulse = 0.7 + Math.sin(performance.now() * 0.028) * 0.26;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = profile.active ? `rgba(255, 207, 90, ${pulse})` : "rgba(255, 207, 90, 0.2)";
  ctx.lineWidth = profile.active ? 5 : 2;
  ctx.setLineDash(profile.active ? [] : [7, 7]);
  ctx.beginPath();
  ctx.arc(playerScreen.x, playerScreen.y, profile.innerRadius * cam.zoom, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(playerScreen.x, playerScreen.y, profile.outerRadius * cam.zoom, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  if (profile.active) {
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = pulse;
    ctx.fillStyle = "#ffcf5a";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "1000 18px system-ui, sans-serif";
    ctx.shadowColor = "rgba(0, 0, 0, 0.92)";
    ctx.shadowBlur = 12;
    ctx.fillText("REPEL NOW · CAPTURE WINDOW", playerScreen.x, playerScreen.y - profile.outerRadius * cam.zoom - 24);
  }
  ctx.restore();
}

function drawQuantumAnchor(anchor, cam) {
  const x = anchor.x - cam.x;
  const y = anchor.y - cam.y;
  if (!inCameraView(x, y, cam, 80)) return;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(anchor.phase);
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, anchor.radius * (1.6 + Math.sin(anchor.pulse) * 0.25), 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  for (let i = 0; i < 4; i += 1) {
    const angle = (i / 4) * Math.PI * 2;
    const px = Math.cos(angle) * anchor.radius;
    const py = Math.sin(angle) * anchor.radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawParticles(cam) {
  for (const particle of particles) {
    const alpha = clamp(particle.life / particle.maxLife, 0, 1);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = particle.color;
    ctx.beginPath();
    ctx.arc(particle.x - cam.x, particle.y - cam.y, particle.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawBreakupFragments(cam) {
  for (const fragment of breakupFragments) {
    const alpha = clamp(fragment.life / fragment.maxLife, 0, 1);
    const x = fragment.x - cam.x;
    const y = fragment.y - cam.y;
    const radius = Math.max(1.5, fragment.radius);
    const stretch = fragment.core ? 1.15 : 1 + clamp(Math.hypot(fragment.vx, fragment.vy) / 520, 0, 0.65);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(fragment.angle);
    ctx.scale(stretch, 1 / Math.sqrt(stretch));

    if (fragment.core) {
      ctx.globalCompositeOperation = "lighter";
      const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 3.2);
      glow.addColorStop(0, fragment.spinMassEffect === "neutral" ? "rgba(255, 241, 163, 0.96)" : `${fragment.color}f5`);
      glow.addColorStop(0.34, `${fragment.color}cc`);
      glow.addColorStop(1, fragment.spinMassEffect === "decrease" ? "rgba(255, 98, 95, 0)" : "rgba(117, 246, 160, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = fragment.spinMassEffect === "neutral" ? "#fff1a3" : fragment.color;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.8, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = fragment.color;
      ctx.strokeStyle = "rgba(237, 244, 255, 0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < fragment.sides; i += 1) {
        const angle = (i / fragment.sides) * Math.PI * 2;
        const jag = radius * (fragment.shape?.[i] || 1);
        const px = Math.cos(angle) * jag;
        const py = Math.sin(angle) * jag;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
}

function drawSwallowAnimations(cam) {
  for (const animation of swallowAnimations) {
    const progress = 1 - animation.life / animation.maxLife;
    const eased = easeOutCubic(progress);
    const fade = Math.sin(progress * Math.PI);
    const sx = animation.x - cam.x;
    const sy = animation.y - cam.y;
    const tx = animation.targetX - cam.x;
    const ty = animation.targetY - cam.y;
    const dx = tx - sx;
    const dy = ty - sy;
    const dist = Math.max(1, Math.hypot(dx, dy));
    const nx = dx / dist;
    const ny = dy / dist;
    const px = -ny;
    const py = nx;

    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    const ringRadius = animation.sourceRadius * (1.15 - eased * 0.95);
    ctx.globalAlpha = clamp((1 - progress) * 0.85, 0, 0.85);
    ctx.strokeStyle = `${animation.color}cc`;
    ctx.lineWidth = Math.max(1.5, animation.sourceRadius * 0.08 * (1 - progress));
    ctx.beginPath();
    if (animation.stellar) {
      ctx.ellipse(
        sx + dx * eased * 0.24,
        sy + dy * eased * 0.24,
        Math.max(2, ringRadius * (1 + eased * 2.8)),
        Math.max(1.5, ringRadius * (1 - eased * 0.72)),
        Math.atan2(dy, dx),
        0,
        Math.PI * 2,
      );
    } else {
      ctx.arc(sx + dx * eased * 0.18, sy + dy * eased * 0.18, Math.max(2, ringRadius), 0, Math.PI * 2);
    }
    ctx.stroke();

    for (const strand of animation.strands) {
      const localProgress = clamp((progress - strand.delay) / (1 - strand.delay), 0, 1);
      if (localProgress <= 0) continue;

      const strandEase = easeOutCubic(localProgress);
      const strandAngle = animation.stellar ? Math.atan2(dy, dx) + (strand.angle - Math.atan2(dy, dx)) * (1 - strandEase) : strand.angle + animation.spin * progress;
      const startX = sx + Math.cos(strandAngle) * strand.distance * (1 - strandEase * 0.72);
      const startY = sy + Math.sin(strandAngle) * strand.distance * (1 - strandEase * 0.72);
      const endX = tx - nx * animation.targetRadius * 0.42;
      const endY = ty - ny * animation.targetRadius * 0.42;
      const ctrlX = sx + dx * (0.45 + strandEase * 0.18) + px * strand.bend * dist * 0.22;
      const ctrlY = sy + dy * (0.45 + strandEase * 0.18) + py * strand.bend * dist * 0.22;

      ctx.globalAlpha = clamp(fade * (0.45 + localProgress * 0.45), 0, 0.88);
      ctx.strokeStyle = strand.sparkle > 0.58 ? "rgba(237,244,255,0.82)" : `${animation.color}cc`;
      ctx.lineWidth = strand.width * (1 - localProgress * 0.38);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
      ctx.stroke();

      const sparkleT = clamp(strandEase * 1.08, 0, 1);
      const oneMinus = 1 - sparkleT;
      if (!animation.stellar) {
        const dotX = oneMinus * oneMinus * startX + 2 * oneMinus * sparkleT * ctrlX + sparkleT * sparkleT * endX;
        const dotY = oneMinus * oneMinus * startY + 2 * oneMinus * sparkleT * ctrlY + sparkleT * sparkleT * endY;
        ctx.globalAlpha = clamp(fade * 0.9, 0, 0.9);
        ctx.fillStyle = strand.sparkle > 0.58 ? "#edf4ff" : animation.color;
        ctx.beginPath();
        ctx.arc(dotX, dotY, Math.max(1.2, strand.width * 1.2), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const flashRadius = animation.targetRadius * (1.05 + progress * 0.85);
    ctx.globalAlpha = clamp((1 - progress) * 0.52, 0, 0.52);
    ctx.strokeStyle = `${animation.color}aa`;
    ctx.lineWidth = Math.max(2, animation.targetRadius * 0.06 * (1 - progress));
    ctx.beginPath();
    ctx.arc(tx, ty, flashRadius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
}

function drawBlackHoleCollisionAnimations(cam) {
  for (const animation of blackHoleCollisionAnimations) {
    const progress = 1 - animation.life / animation.maxLife;
    const eased = easeOutCubic(progress);
    const fade = Math.sin(progress * Math.PI);
    const sx = animation.x - cam.x;
    const sy = animation.y - cam.y;
    const tx = animation.targetX - cam.x;
    const ty = animation.targetY - cam.y;
    const dx = tx - sx;
    const dy = ty - sy;
    const dist = Math.max(1, Math.hypot(dx, dy));
    const nx = dx / dist;
    const ny = dy / dist;
    const px = -ny;
    const py = nx;
    const spinSign = animation.spinSign || 1;
    const shockBase = Math.max(animation.sourceRadius, animation.targetRadius) * (1.15 + animation.chaos * 0.5);

    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    const shockSprite = getSprite("blackHoleMergerShock");
    if (shockSprite) {
      const spriteSize = shockBase * (5.2 + animation.chaos * 1.2) * (0.72 + fade * 0.42);
      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(animation.impactAngle + spinSign * progress * 1.4);
      ctx.globalAlpha = clamp(fade * 0.58, 0, 0.58);
      ctx.drawImage(shockSprite, -spriteSize / 2, -spriteSize / 2, spriteSize, spriteSize);
      ctx.restore();
    }

    for (const ring of animation.rings) {
      const local = clamp((progress - ring.delay) / (1 - ring.delay), 0, 1);
      if (local <= 0) continue;

      const radius = shockBase * ring.scale + local * (animation.targetRadius * 3.6 + animation.sourceRadius * 2.2);
      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(animation.impactAngle + ring.tilt + spinSign * local * 0.9);
      ctx.globalAlpha = clamp((1 - local) * fade * (0.34 + animation.chaos * 0.22), 0, 0.7);
      ctx.strokeStyle = ring.scale > 1.5 ? `${animation.color}aa` : "rgba(237,244,255,0.82)";
      ctx.lineWidth = Math.max(2, animation.targetRadius * 0.045 * (1 - local * 0.55));
      ctx.beginPath();
      ctx.ellipse(0, 0, radius, radius * (0.32 + ring.scale * 0.06), 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    const vortexGlow = ctx.createRadialGradient(tx, ty, animation.targetRadius * 0.45, tx, ty, animation.targetRadius * (3.4 + animation.chaos));
    vortexGlow.addColorStop(0, `rgba(255,255,255,${0.22 * fade})`);
    vortexGlow.addColorStop(0.22, `${animation.winnerColor}66`);
    vortexGlow.addColorStop(0.52, `${animation.color}33`);
    vortexGlow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalAlpha = clamp(fade * 0.72, 0, 0.72);
    ctx.fillStyle = vortexGlow;
    ctx.beginPath();
    ctx.arc(tx, ty, animation.targetRadius * (3.4 + animation.chaos), 0, Math.PI * 2);
    ctx.fill();

    for (const stream of animation.streams) {
      const local = clamp((progress - stream.delay) / (1 - stream.delay), 0, 1);
      if (local <= 0) continue;

      const streamEase = easeOutCubic(local);
      const orbit = stream.distance * (1 - streamEase * 0.82);
      const swirl = spinSign * (streamEase * Math.PI * (1.15 + animation.chaos * 0.9));
      const startX = sx + Math.cos(stream.angle + swirl) * orbit;
      const startY = sy + Math.sin(stream.angle + swirl) * orbit;
      const endX = tx - nx * animation.targetRadius * (0.22 + local * 0.16);
      const endY = ty - ny * animation.targetRadius * (0.22 + local * 0.16);
      const ctrl1X = sx + dx * (0.24 + streamEase * 0.18) + px * stream.bend * dist * 0.24;
      const ctrl1Y = sy + dy * (0.24 + streamEase * 0.18) + py * stream.bend * dist * 0.24;
      const ctrl2X = sx + dx * (0.72 + streamEase * 0.1) - px * spinSign * dist * (0.12 + animation.chaos * 0.1);
      const ctrl2Y = sy + dy * (0.72 + streamEase * 0.1) - py * spinSign * dist * (0.12 + animation.chaos * 0.1);

      ctx.globalAlpha = clamp(fade * (0.44 + stream.heat * 0.46), 0, 0.92);
      ctx.strokeStyle =
        stream.heat > 0.72
          ? "rgba(255, 241, 163, 0.92)"
          : stream.heat > 0.38
            ? `${animation.color}dd`
            : `${animation.winnerColor}cc`;
      ctx.lineWidth = Math.max(1, stream.width * (1 - local * 0.44));
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.bezierCurveTo(ctrl1X, ctrl1Y, ctrl2X, ctrl2Y, endX, endY);
      ctx.stroke();

      const sparkT = clamp(streamEase * 1.08, 0, 1);
      const oneMinus = 1 - sparkT;
      const sparkX =
        oneMinus * oneMinus * oneMinus * startX +
        3 * oneMinus * oneMinus * sparkT * ctrl1X +
        3 * oneMinus * sparkT * sparkT * ctrl2X +
        sparkT * sparkT * sparkT * endX;
      const sparkY =
        oneMinus * oneMinus * oneMinus * startY +
        3 * oneMinus * oneMinus * sparkT * ctrl1Y +
        3 * oneMinus * sparkT * sparkT * ctrl2Y +
        sparkT * sparkT * sparkT * endY;
      ctx.globalAlpha = clamp(fade * 0.95, 0, 0.95);
      ctx.fillStyle = stream.heat > 0.62 ? "#fff1a3" : animation.color;
      ctx.beginPath();
      ctx.arc(sparkX, sparkY, Math.max(1.4, stream.width * 1.08), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = clamp((1 - progress) * 0.72, 0, 0.72);
    ctx.strokeStyle = "rgba(255, 241, 163, 0.88)";
    ctx.lineWidth = Math.max(2, animation.targetRadius * 0.055 * (1 - progress * 0.48));
    ctx.beginPath();
    ctx.arc(tx, ty, animation.targetRadius * (1.1 + progress * 1.1), 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
}

function drawPlayerSolidContact(contact, cam) {
  if (!contact || contact.life <= 0 || contact.heat <= 0) return;
  const now = performance.now() * 0.001;
  const heat = clamp(contact.heat, 0, 1);
  const px = player.x - cam.x;
  const py = player.y - cam.y;
  const cx = contact.x - cam.x;
  const cy = contact.y - cam.y;
  const contactAngle = Math.atan2(-contact.ny, -contact.nx);
  const spinSign = Math.sign(player.spin) || 1;

  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  const glowRadius = player.radius * (0.75 + heat * 0.85) + 12;
  const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowRadius);
  glow.addColorStop(0, `rgba(255,255,238,${0.92 * heat})`);
  glow.addColorStop(0.16, `rgba(255,220,110,${0.88 * heat})`);
  glow.addColorStop(0.48, `rgba(255,90,32,${0.48 * heat})`);
  glow.addColorStop(1, "rgba(255,45,10,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, glowRadius, 0, Math.PI * 2);
  ctx.fill();

  ctx.lineCap = "round";
  for (let index = 0; index < 5; index += 1) {
    const flicker = 0.78 + Math.sin(now * (13 + index * 1.7) + contact.phase + index) * 0.22;
    const arcRadius = player.radius * (2.35 + index * 0.1);
    const span = 0.2 + heat * 0.22 + index * 0.035;
    ctx.strokeStyle = index < 2
      ? `rgba(255,255,225,${heat * flicker})`
      : index < 4
        ? `rgba(255,174,60,${heat * 0.82 * flicker})`
        : `rgba(255,66,24,${heat * 0.65 * flicker})`;
    ctx.lineWidth = Math.max(2, player.radius * (0.045 + heat * 0.025) - index * 0.25);
    ctx.shadowColor = index < 2 ? "#fff2ad" : "#ff5a24";
    ctx.shadowBlur = 8 + heat * 18;
    ctx.beginPath();
    ctx.arc(px, py, arcRadius, contactAngle - span, contactAngle + span, spinSign < 0);
    ctx.stroke();
  }

  const objectAngle = Math.atan2(contact.ny, contact.nx);
  const objectSpan = clamp(player.radius * 1.5 / Math.max(20, contact.entity.radius), 0.08, 0.48);
  ctx.strokeStyle = `rgba(255,226,134,${0.5 + heat * 0.45})`;
  ctx.lineWidth = Math.max(3, player.radius * 0.08);
  ctx.shadowColor = "#ff7a32";
  ctx.shadowBlur = 16 + heat * 20;
  ctx.beginPath();
  ctx.arc(contact.entity.x - cam.x, contact.entity.y - cam.y, contact.entity.radius + 2, objectAngle - objectSpan, objectAngle + objectSpan);
  ctx.stroke();

  ctx.shadowBlur = 10;
  for (let index = 0; index < 16; index += 1) {
    const seed = now * (2.8 + heat * 2.2) + contact.phase + index * 1.73;
    const travel = ((seed % 1) + 1) % 1;
    const direction = index % 2 === 0 ? 1 : -1;
    const tangentDistance = (10 + player.radius * 1.9) * travel * direction * spinSign;
    const normalDistance = Math.sin(seed * 5.1) * player.radius * 0.28 + travel * player.radius * 0.42;
    const sx = cx + contact.tx * tangentDistance + contact.nx * normalDistance;
    const sy = cy + contact.ty * tangentDistance + contact.ny * normalDistance;
    const length = 4 + heat * 13 * (1 - travel);
    ctx.strokeStyle = index % 3 === 0 ? "rgba(255,255,228,0.94)" : "rgba(255,124,42,0.78)";
    ctx.lineWidth = index % 3 === 0 ? 2.2 : 1.3;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx - contact.tx * length * direction * spinSign, sy - contact.ty * length * direction * spinSign);
    ctx.stroke();
  }
  ctx.restore();
}

function drawPlayerSolidContacts(cam) {
  for (const contact of playerSolidContacts) drawPlayerSolidContact(contact, cam);
}

function drawSingularitySplitAnimations(cam) {
  for (const animation of singularitySplitAnimations) {
    const progress = 1 - animation.life / animation.maxLife;
    const fade = Math.sin(progress * Math.PI);
    const x = animation.x - cam.x;
    const y = animation.y - cam.y;
    const radius = animation.radius;
    const separation = radius * (0.25 + progress * 1.45);

    ctx.save();
    ctx.translate(x, y);
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = clamp(fade, 0, 0.9);
    ctx.strokeStyle = animation.repeatStrike ? "#edf4ff" : animation.color;
    ctx.shadowColor = animation.color;
    ctx.shadowBlur = 22;
    ctx.lineWidth = Math.max(2, radius * 0.07);

    if (animation.repeatStrike) {
      ctx.beginPath();
      ctx.arc(0, 0, radius * (1.1 + progress * 2.4), 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.ellipse(-separation, 0, radius * (1.12 - progress * 0.3), radius * (0.7 + progress * 0.18), 0, 0, Math.PI * 2);
      ctx.ellipse(separation, 0, radius * (1.12 - progress * 0.3), radius * (0.7 + progress * 0.18), 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.globalAlpha = clamp((1 - progress) * 0.75, 0, 0.75);
      ctx.beginPath();
      ctx.moveTo(-separation, -radius * 0.36);
      ctx.bezierCurveTo(0, -radius * 0.08, 0, radius * 0.08, separation, radius * 0.36);
      ctx.moveTo(-separation, radius * 0.36);
      ctx.bezierCurveTo(0, radius * 0.08, 0, -radius * 0.08, separation, -radius * 0.36);
      ctx.stroke();
    }

    ctx.restore();
  }
}

function drawPulse(cam) {
  if (abilities.pulse.active <= 0) return;

  const progress = 1 - abilities.pulse.active / 0.38;
  ctx.save();
  ctx.globalAlpha = 1 - progress;
  ctx.strokeStyle = "rgba(117, 246, 208, 0.8)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(player.x - cam.x, player.y - cam.y, player.radius * 2 + progress * 520, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawRepulsionBurst(cam) {
  if (abilities.repulsion.active <= 0) return;

  const progress = 1 - abilities.repulsion.active / 0.46;
  const x = player.x - cam.x;
  const y = player.y - cam.y;
  const burstRange = player.radius * 8.2 + 360;

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = clamp(1 - progress, 0, 0.85);
  ctx.strokeStyle = "rgba(255, 207, 90, 0.86)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, y, player.radius * 2.1 + progress * burstRange, 0, Math.PI * 2);
  ctx.stroke();

  ctx.globalAlpha = clamp((1 - progress) * 0.52, 0, 0.52);
  ctx.strokeStyle = "rgba(117, 246, 208, 0.78)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 12; i += 1) {
    const angle = (i / 12) * Math.PI * 2 + progress * 0.8 * (Math.sign(player.spin) || 1);
    const inner = player.radius * 2.2 + progress * 70;
    const outer = player.radius * 2.2 + progress * burstRange * 0.86;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(angle) * inner, y + Math.sin(angle) * inner);
    ctx.lineTo(x + Math.cos(angle) * outer, y + Math.sin(angle) * outer);
    ctx.stroke();
  }
  ctx.restore();
}

function drawDangerIndicators(cam) {
  const threats = [
    ...entities.filter((entity) => entity.mass > player.mass * 1.25),
    ...rivals.filter((rival) => rival.mass > player.mass * 1.05),
    ...whiteHoles,
    ...quantumAnchors,
    ...(hunterCraft ? [hunterCraft] : []),
    ...hunterMissiles,
    ...(finalTarget ? [finalTarget] : []),
  ];

  ctx.save();
  for (const threat of threats) {
    const screen = worldToScreen(threat, cam);
    const screenX = screen.x;
    const screenY = screen.y;
    const onScreen = screenX > 0 && screenX < width && screenY > 0 && screenY < height;
    const dist = distance(player, threat);
    if (onScreen || dist > 1050) continue;

    const angle = Math.atan2(screenY - height / 2, screenX - width / 2);
    const x = width / 2 + Math.cos(angle) * (width / 2 - 28);
    const y = height / 2 + Math.sin(angle) * (height / 2 - 28);
    const alpha = clamp(1 - dist / 1050, 0.25, 0.9);

    ctx.globalAlpha = alpha;
    ctx.fillStyle = "#ff7a70";
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(angle) * 16, y + Math.sin(angle) * 16);
    ctx.lineTo(x + Math.cos(angle + 2.45) * 11, y + Math.sin(angle + 2.45) * 11);
    ctx.lineTo(x + Math.cos(angle - 2.45) * 11, y + Math.sin(angle - 2.45) * 11);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}

function drawDangerVignette() {
  const instabilityGlow = overgrowthInstability > 55 ? (overgrowthInstability - 55) / 100 : 0;
  const alpha = Math.max(dangerPulse, instabilityGlow);
  if (alpha <= 0) return;

  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 0.52);
  ctx.strokeStyle = "#ff7a70";
  ctx.lineWidth = 12;
  ctx.strokeRect(6, 6, width - 12, height - 12);
  ctx.restore();
}

function drawWorldEdge(cam) {
  ctx.strokeStyle = "rgba(237,244,255,0.16)";
  ctx.lineWidth = 2;
  ctx.strokeRect(-cam.x, -cam.y, world.width, world.height);
}

function drawCampaignNavigation(cam) {
  if (!campaign.active || campaignNavigationRoutes.length === 0) return;
  const time = performance.now() * 0.001;
  ctx.save();

  for (const ring of campaignSystemRings) {
    ctx.globalAlpha = 0.24;
    ctx.strokeStyle = ring.color;
    ctx.lineWidth = 2;
    ctx.setLineDash([10, 16]);
    ctx.beginPath();
    ctx.arc(campaignSystemCenter.x - cam.x, campaignSystemCenter.y - cam.y, ring.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 0.72;
    ctx.fillStyle = ring.color;
    ctx.textAlign = "center";
    ctx.font = "800 11px system-ui, sans-serif";
    ctx.fillText(ring.label.toUpperCase(), campaignSystemCenter.x - cam.x, campaignSystemCenter.y - cam.y - ring.radius - 8);
  }

  for (const route of campaignNavigationRoutes) {
    ctx.beginPath();
    route.points.forEach((point, index) => {
      const x = point.x - cam.x;
      const y = point.y - cam.y;
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.globalAlpha = 0.1;
    ctx.strokeStyle = route.color;
    ctx.lineWidth = route.width * 1.4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();

    const selected = campaign.navigationRoute === route.id;
    ctx.globalAlpha = selected ? 0.95 : 0.58;
    ctx.lineWidth = selected ? 5 : 3;
    ctx.shadowColor = selected ? route.color : "transparent";
    ctx.shadowBlur = selected ? 14 : 0;
    ctx.setLineDash([18, 14]);
    ctx.lineDashOffset = -time * route.cruiseSpeed * 0.14;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.setLineDash([]);

    for (let index = 0; index < route.points.length - 1; index += 1) {
      const from = route.points[index];
      const to = route.points[index + 1];
      const x = (from.x + to.x) * 0.5 - cam.x;
      const y = (from.y + to.y) * 0.5 - cam.y;
      const angle = Math.atan2(to.y - from.y, to.x - from.x);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = route.color;
      ctx.beginPath();
      ctx.moveTo(13, 0);
      ctx.lineTo(-8, -7);
      ctx.lineTo(-4, 0);
      ctx.lineTo(-8, 7);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    const labelPoint = route.points[1];
    ctx.globalAlpha = 0.96;
    ctx.textAlign = "center";
    ctx.fillStyle = route.color;
    ctx.font = "900 16px system-ui, sans-serif";
    ctx.fillText(route.id.toUpperCase(), labelPoint.x - cam.x, labelPoint.y - cam.y - 30);
    ctx.fillStyle = "rgba(237,244,255,0.72)";
    ctx.font = "800 11px system-ui, sans-serif";
    ctx.fillText(route.note, labelPoint.x - cam.x, labelPoint.y - cam.y - 12);
  }

  for (const landmark of campaignNavigationLandmarks) {
    if (!landmark.body) continue;
    const x = landmark.body.x - cam.x;
    const y = landmark.body.y - cam.y;
    ctx.globalAlpha = 0.82;
    ctx.strokeStyle = landmark.color || "#ffcf5a";
    ctx.lineWidth = 2;
    ctx.setLineDash([9, 10]);
    ctx.beginPath();
    ctx.arc(x, y, landmark.range, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    if (landmark.kind === "pulse") {
      const pulseProgress = 1 - clamp(landmark.pulseTimer / 4.2, 0, 1);
      ctx.globalAlpha = 0.16 + finiteNumber(landmark.pulseFlash, 0) * 0.72;
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(x, y, landmark.range * pulseProgress, 0, Math.PI * 2);
      ctx.stroke();
    }
    if (landmark.kind === "orbital") {
      ctx.globalAlpha = 0.34;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(landmark.anchorX - cam.x, landmark.anchorY - cam.y, landmark.orbitRadius, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = landmark.color || "#ffcf5a";
    ctx.textAlign = "center";
    ctx.font = "900 13px system-ui, sans-serif";
    const fieldLabel = landmark.kind === "pulse"
      ? "GRAVITY-PULSE ENVELOPE"
      : landmark.kind === "orbital"
        ? "MOVING GRAVITY WELL"
        : landmark.kind === "gravity"
          ? "TIDAL CAPTURE ENVELOPE"
        : landmark.kind === "scenery"
          ? "INERT ORBITAL LANDMARK"
          : "GRAVITY-ASSIST ENVELOPE";
    ctx.fillText(fieldLabel, x, y + landmark.range + 24);
  }
  ctx.restore();
}

function drawCampaignMarkers(cam) {
  if (!campaign.active) return;
  const time = performance.now() * 0.001;
  if (campaign.centerContestActive && !campaign.centerClaimed) {
    const x = campaignSystemCenter.x - cam.x;
    const y = campaignSystemCenter.y - cam.y;
    const progress = clamp(campaign.centerControl / Math.max(0.01, campaign.centerControlRequired), 0, 1);
    const controlRadius = campaignCenterControlRadius();
    const controlColor = campaign.centerContested ? "#ff7a70" : "#75f6d0";
    ctx.save();
    ctx.globalAlpha = 0.34;
    ctx.strokeStyle = controlColor;
    ctx.lineWidth = 3;
    ctx.setLineDash([14, 12]);
    ctx.lineDashOffset = -time * 22;
    ctx.beginPath();
    ctx.arc(x, y, controlRadius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 0.96;
    ctx.strokeStyle = controlColor;
    ctx.shadowColor = controlColor;
    ctx.shadowBlur = 15;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(x, y, controlRadius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = controlColor;
    ctx.textAlign = "center";
    ctx.font = "900 18px system-ui, sans-serif";
    ctx.fillText(
      campaign.centerContested ? `CENTER CONTESTED · ${Math.round(progress * 100)}%` : `CENTER CONTROL · ${Math.round(progress * 100)}%`,
      x,
      y - controlRadius - 26,
    );
    ctx.restore();
  }
  for (const [beltIndex, spec] of campaignBeltSpecs.entries()) {
    const x = campaignSystemCenter.x - cam.x;
    const y = campaignSystemCenter.y - cam.y;
    const breached = Boolean(campaign.beltBreaches[beltIndex]);
    ctx.save();
    ctx.globalAlpha = breached ? 0.7 : 0.92;
    ctx.fillStyle = breached ? "#75f6d0" : "#ffcf5a";
    ctx.textAlign = "center";
    ctx.font = "900 15px system-ui, sans-serif";
    ctx.fillText(
      breached ? "ASTEROID BELT · ROUTE OPEN" : `ASTEROID BELT · EDIBLE AT ${spec.requiredMass} MASS`,
      x,
      y - spec.radius - 20,
    );
    ctx.restore();
  }
  if (campaign.exit && (campaignCivilizationEncountersEnabled || campaign.portalRevealed)) {
    const x = campaign.exit.x - cam.x;
    const y = campaign.exit.y - cam.y;
    const active = campaign.objectiveIndex >= activeCampaignObjectives().length - 1;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(time * 0.28);
    ctx.globalAlpha = active ? 0.92 : 0.35;
    ctx.strokeStyle = active ? "#75f6d0" : "#9ba9bd";
    ctx.lineWidth = 5;
    ctx.setLineDash([22, 14]);
    ctx.beginPath();
    ctx.arc(0, 0, campaign.exit.radius + Math.sin(time * 2.2) * 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.rotate(-time * 0.28);
    ctx.textAlign = "center";
    ctx.fillStyle = active ? "#75f6d0" : "#9ba9bd";
    ctx.font = "900 18px system-ui, sans-serif";
    ctx.fillText(active ? "INWARD TRAJECTORY · STABLE" : "INWARD TRAJECTORY · CALCULATING", 0, -campaign.exit.radius - 24);
    ctx.restore();
  }

  if (campaign.collapsibleStar && entities.includes(campaign.collapsibleStar)) {
    const star = campaign.collapsibleStar;
    const x = star.x - cam.x;
    const y = star.y - cam.y;
    ctx.save();
    ctx.strokeStyle = "rgba(255, 207, 90, 0.92)";
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.arc(x, y, star.radius + 28 + Math.sin(time * 3) * 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#ffcf5a";
    ctx.textAlign = "center";
    ctx.font = "900 14px system-ui, sans-serif";
    const showStability = (campaignCivilizationEncountersEnabled || star.campaignApexCollapse) && Number.isFinite(star.stellarStability);
    const stabilityText = showStability
      ? ` · ${star.stellarStability}/${star.stellarStabilityMax} STABILITY`
      : "";
    const landmarkLabel = activeCampaignSector().landmark.toUpperCase();
    ctx.fillText(
      showStability
        ? star.stellarDeathPending ? "COLLAPSE IMMINENT" : `WAYFARER CROWN${stabilityText}`
        : landmarkLabel,
      x,
      y - star.radius - 42,
    );
    ctx.restore();
  }

  drawPlayerOrdnanceAimGuide(cam);
}

function drawPlayerOrdnanceAimGuide(cam) {
  const held = orbitingOrdnanceFor(player);
  if (held.length <= 0) return;
  const aim = ordnanceAimVector(player);
  const selection = selectPlayerOrdnanceForReleaseLine();
  const aligned = ordnanceAlignmentValid(selection);
  const x = player.x - cam.x;
  const y = player.y - cam.y;
  const guideLength = Math.max(300, Math.min(620, Math.hypot(pointer.x - x, pointer.y - y)));

  ctx.save();
  ctx.globalAlpha = aligned ? 0.96 : 0.72;
  ctx.strokeStyle = aligned ? "#75f6d0" : "#ffcf5a";
  ctx.shadowColor = aligned ? "#75f6d0" : "transparent";
  ctx.shadowBlur = aligned ? 12 : 0;
  ctx.lineWidth = aligned ? 3 : 2;
  ctx.setLineDash(aligned ? [] : [8, 8]);
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + aim.x * guideLength, y + aim.y * guideLength);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.shadowBlur = 0;
  ctx.fillStyle = aligned ? "#75f6d0" : "#ffcf5a";
  ctx.font = "900 12px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(aligned ? "CLICK / SPACE · EJECT" : "WAIT FOR ALIGNMENT", x + aim.x * 150, y + aim.y * 150 - 14);
  ctx.restore();
}

function campaignGuidanceTarget() {
  if (!campaign.active || campaign.completed) return null;

  if (!campaignCivilizationEncountersEnabled) {
    if (campaign.objectiveIndex === campaignExplorationObjectives.length - 2) {
      return { body: campaignSystemCenter, label: "SECTOR CENTER", color: "#ffcf5a" };
    }
    if (campaign.objectiveIndex < campaignExplorationObjectives.length - 1) return null;
    return campaign.exit
      ? { body: campaign.exit, label: "INWARD TRAJECTORY", color: "#75f6d0" }
      : null;
  }

  if (campaign.objectiveIndex === 0) {
    return null;
  }

  if (campaign.objectiveIndex === 1) {
    const satellites = entities.filter(isSatelliteEntity);
    const nearest = satellites.sort((first, second) => distance(player, first) - distance(player, second))[0];
    return nearest ? { body: nearest, label: "HELIOPAUSE RELAY", color: "#ffcf5a" } : null;
  }

  if (campaign.objectiveIndex === 2) {
    const missile = hunterMissiles
      .filter((entry) => !entry.capturedBy && !entry.launchedBy)
      .sort((first, second) => distance(player, first) - distance(player, second))[0];
    if (missile) return { body: missile, label: "DESTABILIZER MISSILE", color: "#ff7a70", urgent: true };
    if (hunterCraft) return { body: hunterCraft, label: "HUNTER CRAFT", color: "#ff7a70" };
    return { body: { x: world.width * 0.55, y: world.height * 0.55 }, label: "TRIGGER DEFENSE RESPONSE", color: "#ffcf5a" };
  }

  if (campaign.objectiveIndex === 3) {
    let nearest = null;
    let nearestDistance = Infinity;
    const minRadius = campaignNavigableMinRadius(player);
    for (const entity of entities) {
      if (distance(entity, campaignSystemCenter) < minRadius || !playerCanConsumeEntity(entity) || isSatelliteEntity(entity)) continue;
      const dist = distance(player, entity);
      if (dist >= nearestDistance) continue;
      nearest = entity;
      nearestDistance = dist;
    }
    return nearest ? { body: nearest, label: "GROW TO OPEN INNER SYSTEM", color: "#75f6d0" } : null;
  }

  if (campaign.objectiveIndex === 4) {
    if (campaign.collapsibleStar && entities.includes(campaign.collapsibleStar)) {
      return { body: campaign.collapsibleStar, label: "OPTIONAL COLLAPSE TARGET", color: "#ffcf5a" };
    }
    return { body: campaign.exit, label: "STELLAR TARGET", color: "#ffcf5a" };
  }

  if (campaign.objectiveIndex >= 5 && campaign.exit) {
    return { body: campaign.exit, label: "INNER-SYSTEM GATE", color: "#75f6d0" };
  }
  return null;
}

function drawCampaignGuidance(cam) {
  const guidance = campaignGuidanceTarget();
  if (!guidance?.body) return;

  const screen = worldToScreen(guidance.body, cam);
  const marginX = 92;
  const marginTop = 178;
  const marginBottom = 88;
  const onScreen =
    screen.x >= marginX &&
    screen.x <= width - marginX &&
    screen.y >= marginTop &&
    screen.y <= height - marginBottom;
  const distanceLabel = `${Math.max(0, Math.round(distance(player, guidance.body)))}m`;
  const pulse = 0.72 + Math.sin(performance.now() * 0.006) * 0.18;

  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "900 12px system-ui, sans-serif";
  ctx.shadowColor = "rgba(0, 0, 0, 0.94)";
  ctx.shadowBlur = 10;

  if (onScreen) {
    const targetRadius = Math.max(22, finiteNumber(guidance.body.radius, 16) * cam.zoom + 18);
    ctx.globalAlpha = pulse;
    ctx.strokeStyle = guidance.color;
    ctx.lineWidth = guidance.urgent ? 4 : 3;
    ctx.setLineDash([8, 7]);
    ctx.beginPath();
    ctx.arc(screen.x, screen.y, targetRadius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    ctx.fillStyle = guidance.color;
    ctx.fillText(`${guidance.label} · ${distanceLabel}`, screen.x, screen.y - targetRadius - 16);
    ctx.restore();
    return;
  }

  const dx = screen.x - width / 2;
  const dy = screen.y - height / 2;
  const angle = Math.atan2(dy, dx);
  const usableHalfWidth = width / 2 - marginX;
  const usableHalfHeight = height / 2 - Math.max(marginTop, marginBottom);
  const scale = Math.min(
    Math.abs(dx) > 0.001 ? usableHalfWidth / Math.abs(dx) : Infinity,
    Math.abs(dy) > 0.001 ? usableHalfHeight / Math.abs(dy) : Infinity,
  );
  const x = width / 2 + dx * scale;
  const y = height / 2 + dy * scale;

  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha = pulse;
  ctx.fillStyle = guidance.color;
  ctx.beginPath();
  ctx.moveTo(20, 0);
  ctx.lineTo(-10, -13);
  ctx.lineTo(-5, 0);
  ctx.lineTo(-10, 13);
  ctx.closePath();
  ctx.fill();
  ctx.rotate(-angle);
  ctx.globalAlpha = 1;
  ctx.fillStyle = guidance.color;
  const labelY = dy >= 0 ? -27 : 27;
  ctx.fillText(guidance.label, 0, labelY);
  ctx.fillStyle = "#edf4ff";
  ctx.font = "800 11px system-ui, sans-serif";
  ctx.fillText(distanceLabel, 0, labelY + (dy >= 0 ? 14 : -14));
  ctx.restore();
}

function drawSystemMap(cam) {
  if (!campaign.active || mapViewportEl.hidden) return;

  const mapWidth = mapCanvas.width;
  const mapHeight = mapCanvas.height;
  const padding = 8;
  const scale = Math.min((mapWidth - padding * 2) / world.width, (mapHeight - padding * 2) / world.height);
  const drawnWidth = world.width * scale;
  const drawnHeight = world.height * scale;
  const offsetX = (mapWidth - drawnWidth) / 2;
  const offsetY = (mapHeight - drawnHeight) / 2;
  const mapPoint = (body) => ({
    x: offsetX + body.x * scale,
    y: offsetY + body.y * scale,
  });

  mapCtx.clearRect(0, 0, mapWidth, mapHeight);
  const sky = mapCtx.createRadialGradient(mapWidth * 0.5, mapHeight * 0.5, 4, mapWidth * 0.5, mapHeight * 0.5, mapWidth * 0.72);
  sky.addColorStop(0, "#111a2d");
  sky.addColorStop(0.58, "#080d1c");
  sky.addColorStop(1, "#030711");
  mapCtx.fillStyle = sky;
  mapCtx.fillRect(0, 0, mapWidth, mapHeight);

  mapCtx.strokeStyle = "rgba(237, 244, 255, 0.2)";
  mapCtx.lineWidth = 1;
  mapCtx.strokeRect(offsetX, offsetY, drawnWidth, drawnHeight);

  for (const route of campaignNavigationRoutes) {
    mapCtx.globalAlpha = campaign.navigationRoute === route.id ? 0.95 : 0.42;
    mapCtx.strokeStyle = route.color;
    mapCtx.lineWidth = campaign.navigationRoute === route.id ? 2.2 : 1.2;
    mapCtx.beginPath();
    route.points.forEach((point, index) => {
      const mapped = mapPoint(point);
      if (index === 0) mapCtx.moveTo(mapped.x, mapped.y);
      else mapCtx.lineTo(mapped.x, mapped.y);
    });
    mapCtx.stroke();
  }
  mapCtx.globalAlpha = 1;

  const center = mapPoint(campaignSystemCenter);
  mapCtx.fillStyle = "rgba(255, 241, 163, 0.9)";
  mapCtx.shadowColor = "#ffcf5a";
  mapCtx.shadowBlur = 8;
  mapCtx.beginPath();
  mapCtx.arc(center.x, center.y, 3.5, 0, Math.PI * 2);
  mapCtx.fill();
  mapCtx.shadowBlur = 0;

  for (const entity of entities) {
    if (entity.radius < 24 && !isSatelliteEntity(entity)) continue;
    const point = mapPoint(entity);
    const isObjectiveStar = entity === campaign.collapsibleStar;
    mapCtx.fillStyle = isObjectiveStar ? "#ffcf5a" : isSatelliteEntity(entity) ? "#edf4ff" : entity.color || "#9ba9bd";
    mapCtx.globalAlpha = isObjectiveStar ? 1 : 0.58;
    mapCtx.beginPath();
    mapCtx.arc(point.x, point.y, isObjectiveStar ? 3.2 : clamp(entity.radius * scale * 0.55, 1.2, 3), 0, Math.PI * 2);
    mapCtx.fill();
  }

  for (const missile of hunterMissiles) {
    if (!missile.disrupted || missile.consumed || missile.launchedBy) continue;
    if (missile.capturedBy === player) {
      const swallowRadius = player.radius + missile.radius + 7;
      missile.orbitRadius = Math.max(swallowRadius, missile.orbitRadius - 96);
      if (missile.orbitRadius <= swallowRadius + 1) swallowDisruptedMissile(missile, player);
      continue;
    }
    if (missile.state !== "stalled") continue;
    const dist = Math.max(1, distance(player, missile));
    if (dist > pulseRange) continue;
    const force = (1 - dist / pulseRange) * 620;
    missile.vx += ((player.x - missile.x) / dist) * force;
    missile.vy += ((player.y - missile.y) / dist) * force;
  }
  mapCtx.globalAlpha = 1;

  for (const rival of rivals) {
    const point = mapPoint(rival);
    mapCtx.fillStyle = rival.color;
    mapCtx.beginPath();
    mapCtx.arc(point.x, point.y, rival.campaignPrimary ? 3.8 : 3, 0, Math.PI * 2);
    mapCtx.fill();
    mapCtx.strokeStyle = "rgba(0, 0, 0, 0.82)";
    mapCtx.lineWidth = 1;
    mapCtx.stroke();
  }

  const guidance = campaignGuidanceTarget();
  if (guidance?.body) {
    const point = mapPoint(guidance.body);
    mapCtx.strokeStyle = guidance.color;
    mapCtx.lineWidth = 1.5;
    mapCtx.beginPath();
    mapCtx.arc(point.x, point.y, 6 + Math.sin(performance.now() * 0.006) * 1.5, 0, Math.PI * 2);
    mapCtx.stroke();
  }

  if (campaign.exit && (campaignCivilizationEncountersEnabled || campaign.portalRevealed)) {
    const point = mapPoint(campaign.exit);
    mapCtx.strokeStyle = "#75f6d0";
    mapCtx.lineWidth = 1.5;
    mapCtx.strokeRect(point.x - 3, point.y - 3, 6, 6);
  }

  for (const wormhole of wormholes) {
    if (!wormhole.campaignLightHole) continue;
    const point = mapPoint(wormhole);
    mapCtx.strokeStyle = wormhole.color;
    mapCtx.lineWidth = 1.4;
    mapCtx.beginPath();
    mapCtx.arc(point.x, point.y, 4.5, 0, Math.PI * 2);
    mapCtx.stroke();
  }

  const viewWidth = width / cam.zoom;
  const viewHeight = height / cam.zoom;
  mapCtx.strokeStyle = "rgba(237, 244, 255, 0.52)";
  mapCtx.lineWidth = 1;
  mapCtx.strokeRect(
    offsetX + cam.x * scale,
    offsetY + cam.y * scale,
    viewWidth * scale,
    viewHeight * scale,
  );

  const playerPoint = mapPoint(player);
  mapCtx.fillStyle = "#75f6d0";
  mapCtx.shadowColor = "#75f6d0";
  mapCtx.shadowBlur = 8;
  mapCtx.beginPath();
  mapCtx.arc(playerPoint.x, playerPoint.y, 4.2, 0, Math.PI * 2);
  mapCtx.fill();
  mapCtx.shadowBlur = 0;
}

function draw() {
  const cam = camera();
  drawBackground(cam);
  beginWorldDraw(cam);
  drawWorldEdge(cam);
  drawCampaignNavigation(cam);
  drawDarkMatterCurrents(cam);
  drawAccretionDisks(cam);
  drawVacuumBubbles(cam);
  drawWormholes(cam);
  rivals.sort((a, b) => a.radius - b.radius);
  const remotePlayers = remoteMultiplayerPlayers().sort((a, b) => a.radius - b.radius);
  for (const rival of rivals) drawBlackHole(rival, cam, { color: rival.color, rival: true, layer: "disk" });
  for (const remote of remotePlayers) drawBlackHole(remote, cam, { color: remote.color, rival: true, layer: "disk" });
  if (!deathAnimation) drawBlackHole(player, cam, {
    color: "#75f6d0",
    player: true,
    flash: player.invulnerable > 0,
    layer: "disk",
  });
  entities.sort((a, b) => a.radius - b.radius);
  for (const entity of entities) drawEntity(entity, cam);
  drawPlayerSolidContacts(cam);
  drawCampaignMarkers(cam);
  if (finalTarget) drawEntity(finalTarget, cam);
  for (const hole of whiteHoles) drawWhiteHole(hole, cam);
  drawQuasarsAndMagnetars(cam);
  for (const anchor of quantumAnchors) drawQuantumAnchor(anchor, cam);
  drawGammaBursts(cam);
  drawDefenseBeams(cam);
  drawHunterCraft(cam);
  drawHunterWreckAnimations(cam);
  drawSwallowAnimations(cam);
  drawBlackHoleCollisionAnimations(cam);
  drawSingularitySplitAnimations(cam);
  for (const rival of rivals) drawBlackHole(rival, cam, { color: rival.color, rival: true, layer: "core" });
  drawHunterMissiles(cam);
  drawCraftedProjectiles(cam);
  drawProjectileImpactEffects(cam);
  drawBreakupFragments(cam);
  drawParticles(cam);
  drawPulse(cam);
  drawRepulsionBurst(cam);
  for (const remote of remotePlayers) drawBlackHole(remote, cam, { color: remote.color, rival: true, layer: "core" });
  if (deathAnimation) drawBlackHoleDeath(cam);
  else drawBlackHole(player, cam, {
    color: "#75f6d0",
    player: true,
    flash: player.invulnerable > 0,
    layer: "core",
  });
  drawRemoteMultiplayerLabels(cam);
  endWorldDraw();
  drawExperimentAtmosphere();
  drawCampaignSectorIntro();
  drawDangerIndicators(cam);
  drawDefenseBeamWarning(cam);
  drawMissileWarning(cam);
  drawMissileCaptureTiming(cam);
  drawDangerVignette();
  drawCampaignGuidance(cam);
  drawSystemMap(cam);
}

function drawExperimentAtmosphere() {
  const profile = activeCampaignExperimentProfile();
  if (!profile || !running) return;
  const time = performance.now() * 0.001;
  const pulse = 0.45 + Math.sin(time * 2.4) * 0.16;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = profile.color;
  ctx.globalAlpha = pulse;
  ctx.lineWidth = 3;
  ctx.strokeRect(8, 8, width - 16, height - 16);

  if (campaignExperimentActive("feast")) {
    ctx.globalAlpha = 0.14;
    for (let index = 0; index < 14; index += 1) {
      const y = ((index * 83 + time * 170) % (height + 120)) - 60;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(90 + index * 11, y - 35);
      ctx.stroke();
    }
  } else if (campaignExperimentActive("rally")) {
    ctx.globalAlpha = 0.2;
    for (let index = 0; index < 3; index += 1) {
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, 80 + index * 34 + Math.sin(time * 3 + index) * 8, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (campaignExperimentActive("gauntlet")) {
    const gradient = ctx.createRadialGradient(width / 2, height / 2, height * 0.2, width / 2, height / 2, height * 0.75);
    gradient.addColorStop(0, "rgba(255,80,50,0)");
    gradient.addColorStop(1, `rgba(255,70,40,${0.1 + pulse * 0.12})`);
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  } else if (campaignExperimentActive("siege")) {
    ctx.globalAlpha = 0.18 + pulse * 0.15;
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, 130 + Math.sin(time * 4) * 18, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

function drawCampaignSectorIntro() {
  if (!campaign.active || campaign.sectorIntroTimer <= 0 || tutorialActive) return;
  const sector = activeCampaignSector();
  const profile = campaignNavigationProfile(currentCampaignSectorIndex);
  const experimentProfile = activeCampaignExperimentProfile();
  const elapsed = 5.2 - campaign.sectorIntroTimer;
  const alpha = clamp(Math.min(elapsed / 0.55, campaign.sectorIntroTimer / 1.1), 0, 1);
  const panelWidth = Math.min(560, width - 36);
  const panelHeight = 128;
  const x = (width - panelWidth) / 2;
  const y = Math.max(28, height * 0.12);
  ctx.save();
  ctx.globalAlpha = alpha;
  const panel = ctx.createLinearGradient(x, y, x + panelWidth, y + panelHeight);
  panel.addColorStop(0, "rgba(3, 7, 17, 0.2)");
  panel.addColorStop(0.2, "rgba(3, 7, 17, 0.9)");
  panel.addColorStop(0.8, "rgba(3, 7, 17, 0.9)");
  panel.addColorStop(1, "rgba(3, 7, 17, 0.2)");
  ctx.fillStyle = panel;
  ctx.fillRect(x, y, panelWidth, panelHeight);
  ctx.strokeStyle = sector.palette[1];
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 36, y);
  ctx.lineTo(x + panelWidth - 36, y);
  ctx.moveTo(x + 36, y + panelHeight);
  ctx.lineTo(x + panelWidth - 36, y + panelHeight);
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.fillStyle = sector.palette[1];
  ctx.font = "900 12px system-ui, sans-serif";
  ctx.fillText(experimentProfile ? "GAMEPLAY EXPERIMENT" : `SECTOR ${currentCampaignSectorIndex + 1} OF ${campaignSectorDefinitions.length} · ${sector.anchor.toUpperCase()}`, width / 2, y + 28);
  ctx.fillStyle = "#edf4ff";
  ctx.font = "900 30px system-ui, sans-serif";
  ctx.fillText(experimentProfile ? experimentProfile.title.toUpperCase() : sector.name.toUpperCase(), width / 2, y + 64);
  ctx.fillStyle = "rgba(237, 244, 255, 0.72)";
  ctx.font = "800 13px system-ui, sans-serif";
  ctx.fillText(experimentProfile ? `${rivals.length} RIVALS · ${experimentProfile.goal}` : `${profile.anomaly} · ${rivals.length} rival black holes detected`, width / 2, y + 94);
  ctx.fillStyle = "rgba(255, 207, 90, 0.82)";
  ctx.font = "800 11px system-ui, sans-serif";
  ctx.fillText(experimentProfile ? "DISPOSABLE TUNING BUILD · COMPARE THE FEEL" : "FEED · CHOOSE A CURRENT · CLAIM THE CENTER", width / 2, y + 116);
  ctx.restore();
}

function frame(time) {
  const dt = Math.min(0.033, (time - lastTime) / 1000 || 0);
  lastTime = time;

  if (running && !paused) update(dt);
  updateBlackHoleDeath(dt);
  draw();
  requestAnimationFrame(frame);
}

function begin() {
  playStartSound();
  if (selectedMap === "campaign" && campaignFinaleComplete) {
    campaignFinaleComplete = false;
    openCampaignLevelMenu();
    return;
  }
  if (running && paused) {
    paused = false;
    overlay.hidden = true;
    pauseButton.textContent = "||";
    updateAmbientAudio();
    return;
  }

  if (selectedMap === "campaign" || selectedMap === "combat") {
    deactivateTutorialMode();
    if (selectedMap === "campaign" && campaignContinuePending) {
      currentCampaignSectorIndex = Math.min(currentCampaignSectorIndex + 1, campaignSectorDefinitions.length - 1);
      campaignContinuePending = false;
    }
    disconnectMultiplayer(selectedMap);
    resetGame();
    running = true;
    paused = false;
    endState = null;
    deathAnimation = null;
    overlay.hidden = true;
    pauseButton.textContent = "||";
    updateAmbientAudio();
    return;
  }

  startTutorial();
}

function togglePause() {
  if (!running || endState) return;
  paused = !paused;
  pauseButton.textContent = paused ? ">" : "||";
  overlayKicker.textContent = "Paused";
  overlayTitle.textContent = "Gravity waits";
  overlaySubtitle.textContent = campaign.active
    ? `${activeCampaignSector().name} · Mass ${Math.floor(player.mass)} · ${campaignChallengeText()}`
    : "Your position is frozen until you resume.";
  startButton.textContent = "Resume";
  overlay.hidden = !paused;
  updateAmbientAudio();
}

window.addEventListener("resize", resize);
window.addEventListener("keydown", (event) => {
  const key = normalizeInputKey(event.key);
  keys.add(key);
  if (handleTutorialKey(key)) {
    event.preventDefault();
    return;
  }
  if (key === "escape") {
    event.preventDefault();
    togglePause();
  }
  if (key === " ") {
    event.preventDefault();
    ejectOrbitingOrdnance(player);
  }
  if (key === "e") triggerPulse();
  if (key === "shift") triggerDash();
  if (key === "q") triggerRepulsionBurst();
  if (key === "x") triggerSpinToggle();
});
window.addEventListener("keyup", (event) => keys.delete(normalizeInputKey(event.key)));

function tryTriggerSpinGesture(event) {
  if (event.button !== 0) return false;
  if (event.pointerType && event.pointerType !== "mouse") return false;
  if (!running || paused || endState) return false;
  if (!tutorialActive) return false;

  const step = activeTutorialSteps()[tutorialStepIndex];
  if (!tutorialPaused || !step?.requiresSpinGesture) return false;

  const now = performance.now();
  const dx = event.clientX - spinGesture.x;
  const dy = event.clientY - spinGesture.y;
  const isDoubleTap =
    now - spinGesture.lastTapAt <= spinGestureWindowMs &&
    Math.hypot(dx, dy) <= spinGestureMaxDistance;

  if (!isDoubleTap) {
    spinGesture.lastTapAt = now;
    spinGesture.x = event.clientX;
    spinGesture.y = event.clientY;
    return false;
  }

  spinGesture.lastTapAt = -Infinity;
  return handleTutorialSpinGesture();
}

function canvasPointerPosition(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: clamp(event.clientX - rect.left, 0, rect.width),
    y: clamp(event.clientY - rect.top, 0, rect.height),
  };
}

canvas.addEventListener("pointerdown", (event) => {
  if (event.pointerType && event.pointerType !== "mouse") return;
  const point = canvasPointerPosition(event);
  pointer.x = point.x;
  pointer.y = point.y;
  if (event.button === 2) {
    event.preventDefault();
    triggerRepulsionBurst();
    return;
  }
  if (tryTriggerSpinGesture(event)) {
    event.preventDefault();
    return;
  }
  if (event.button !== 0) return;
  event.preventDefault();
  ejectOrbitingOrdnance(player);
});
canvas.addEventListener("contextmenu", (event) => event.preventDefault());
canvas.addEventListener("pointermove", (event) => {
  if (event.pointerType && event.pointerType !== "mouse") return;
  const point = canvasPointerPosition(event);
  pointer.x = point.x;
  pointer.y = point.y;
});

startButton.addEventListener("click", begin);
randomMapButton.addEventListener("click", () => selectMap("random"));
solarMapButton.addEventListener("click", () => selectMap("solar"));
campaignMapButton.addEventListener("click", openCampaignLevelMenu);
combatTestMapButton.addEventListener("click", () => selectMap("combat"));
experimentsMapButton.addEventListener("click", openExperimentMenu);
experimentBackButton.addEventListener("click", () => {
  closeExperimentMenu();
  campaignExperimentMode = null;
  updateMapButtons();
  overlayKicker.textContent = "It's Not that Deep";
  overlayTitle.textContent = "It's Not that Deep";
});
campaignLevelBackButton.addEventListener("click", () => {
  closeCampaignLevelMenu();
  updateMapButtons();
  overlayKicker.textContent = "It's Not that Deep";
  overlayTitle.textContent = "It's Not that Deep";
});
campaignContinueButton.addEventListener("click", () => {
  campaignExperimentMode = null;
  let checkpoint = null;
  try {
    checkpoint = JSON.parse(localStorage.getItem(campaignSaveKey) || "null")?.checkpoint || null;
  } catch (_error) {
    checkpoint = null;
  }
  if (!Number.isInteger(checkpoint?.sectorIndex) || !Number.isFinite(checkpoint?.mass)) return;
  currentCampaignSectorIndex = clamp(checkpoint.sectorIndex, 0, campaignSectorDefinitions.length - 1);
  campaignCarryMass = Math.max(campaignSectorDefinitions[currentCampaignSectorIndex].baseMass, checkpoint.mass);
  campaignContinuePending = false;
  campaignAdaptations = {
    momentum: clamp(Math.floor(finiteNumber(checkpoint.adaptations?.momentum, 0)), 0, 3),
    appetite: clamp(Math.floor(finiteNumber(checkpoint.adaptations?.appetite, 0)), 0, 3),
    control: clamp(Math.floor(finiteNumber(checkpoint.adaptations?.control, 0)), 0, 3),
  };
  closeCampaignLevelMenu();
  selectMap("campaign");
  begin();
});
window.addEventListener("resize", drawCampaignGalaxy);
campaignTutorialButton.addEventListener("click", () => {
  campaignExperimentMode = null;
  currentCampaignSectorIndex = 0;
  campaignCarryMass = null;
  campaignContinuePending = false;
  campaignAdaptations = { momentum: 0, appetite: 0, control: 0 };
  closeCampaignLevelMenu();
  selectMap("campaign");
  startTutorial("campaign");
});
multiplayerEnabledInput?.addEventListener("change", () => {
  saveMultiplayerPrefs();
  if (multiplayerIsEnabled() && running && !tutorialActive && !endState) connectMultiplayer();
  else disconnectMultiplayer("disabled");
});
multiplayerNameInput?.addEventListener("change", saveMultiplayerPrefs);
multiplayerRoomInput?.addEventListener("change", () => {
  saveMultiplayerPrefs();
  if (multiplayer.socket) {
    disconnectMultiplayer("room changed");
    if (running && !tutorialActive && !endState && multiplayerIsEnabled()) connectMultiplayer();
  }
});
audioButton.addEventListener("click", toggleAudio);
menuAudioButton.addEventListener("click", toggleAudio);
pauseButton.addEventListener("click", togglePause);
restartButton.addEventListener("click", () => {
  resetGame();
  begin();
});
tutorialSkipButton.addEventListener("click", skipTutorial);
tutorialContinueButton.addEventListener("click", () => {
  if (!tutorialActive || !tutorialPaused) return;
  const step = activeTutorialSteps()[tutorialStepIndex];
  handleTutorialKey(step.key || " ");
});
bindAbilityButton(pulseButton, "e", triggerPulse);
bindAbilityButton(dashButton, "shift", triggerDash);
bindAbilityButton(repulsionButton, "q", triggerRepulsionBurst);
bindAbilityButton(flipSpinButton, "x", triggerSpinToggle);
bindAbilityButton(launchMissileButton, " ", () => ejectOrbitingOrdnance(player));
increaseSpinButton.addEventListener("click", () => activatePlayerBufferedSpin("increase"));
craftProjectileButton.addEventListener("click", craftPlayerProjectile);

resize();
loadMultiplayerPrefs();
updateAudioButton();
resetGame();
const launchMode = new URLSearchParams(window.location.search).get("launch");
if (launchMode === "origin-planetary") {
  selectMap("solar");
  deactivateTutorialMode();
  resetGame();
  running = true;
  paused = false;
  endState = null;
  deathAnimation = null;
  overlay.hidden = true;
  pauseButton.textContent = "||";
  history.replaceState(null, "", window.location.pathname);
  updateAmbientAudio();
  if (sessionStorage.getItem("originPlanetaryHandoff")) {
    sessionStorage.removeItem("originPlanetaryHandoff");
    const handoff = document.createElement("div");
    handoff.style.cssText = "position:fixed;z-index:9999;inset:0;pointer-events:none;background:radial-gradient(circle at 76% 70%,rgba(55,121,181,.85),rgba(5,11,25,.98) 30%,#01030a 74%);opacity:1;transform:scale(.72);transition:opacity 1.1s ease,transform 1.1s cubic-bezier(.15,.8,.22,1)";
    handoff.innerHTML = '<div style="position:absolute;left:50%;top:50%;translate:-50% -50%;color:#fff;font:800 clamp(22px,4vw,52px) system-ui;letter-spacing:.28em;text-shadow:0 0 28px #78cbff">INNER ORBIT</div>';
    document.body.appendChild(handoff);
    requestAnimationFrame(() => requestAnimationFrame(() => { handoff.style.opacity = "0"; handoff.style.transform = "scale(.42)"; }));
    setTimeout(() => handoff.remove(), 1200);
  }
}
draw();
requestAnimationFrame(frame);
