const STORAGE_KEY = "sara_20_heart_unlocked_v2";

const STARS = [
  {
    id: 1,
    title: "Opener",
    lines: [
      "Welcome, Sara, to your anniversary show,",
      "twenty years of stories that we've come to know.",
      "Tap each star inside the heart to trace the way",
      "we built a life together up to this big day."
    ]
  },
  {
    id: 2,
    title: "Meeting",
    lines: [
      "You hated me online for weeks, I recall,",
      "a rocky start that didn't look promising at all.",
      "Funny how a screen can spark a stubborn flame",
      "and turn a rough beginning into something we'd reclaim."
    ]
  },
  {
    id: 3,
    title: "Blockbuster, Car Music & The Escape",
    lines: [
      "Blockbuster movies, pizza in bed, and music turned up in the car,",
      "leading up to big life-changing choices that brought us this far.",
      "We took the hard, perilous way—your own escape out the door—",
      "choosing a path together that brought us ever after and more."
    ]
  },
  {
    id: 4,
    title: "Coffee & Three Days Later",
    lines: [
      "Coffee with your dad, a moment to brace,",
      "trying to look calm across the table in that place.",
      "Three days later came the real test of the start—",
      "proving I was serious with more than just my heart."
    ]
  },
  {
    id: 5,
    title: "Paris Midnight Walk & Two Buses",
    lines: [
      "Midnight by the Eiffel, broke and cheap, we skipped the cab,",
      "limping miles to a tiny summer flat in a student-housing lab.",
      "Two buses pulled up while we sat, stunned that they still ran—",
      "sunk cost kept us rooted as we laughed at our grand plan."
    ]
  },
  {
    id: 6,
    title: "Seine Bridge-Kiss Moment",
    lines: [
      "Going under a bridge on the Seine chasing bliss,",
      "I leaned in with high hopes for a romantic kiss—",
      "something went sideways, and years later it still goes",
      "as an evergreen story that keeps on its toes."
    ]
  },
  {
    id: 7,
    title: "Museums, Monuments & Getting Lost",
    lines: [
      "Through museums, monuments, and old sites we go,",
      "past gilded frames along a quiet hall.",
      "We drift off on our own for a while, then we meet—",
      "getting lost and found together along every street."
    ]
  },
  {
    id: 8,
    title: "Games, Puzzles & Late-Night Sparks",
    lines: [
      "Games, puzzles, the herb, and the halalcohol keep our minds sharp... or not,",
      "with chess, Scrabble, and Sequence right there on the spot.",
      "Add some pontificating and dancing as the evening rolls along—",
      "sharing spirited nights together, twenty years going strong."
    ]
  },
  {
    id: 9,
    title: "Three-Province Drives & Podcasts",
    lines: [
      "Driving across three provinces, back and forth through the year,",
      "big ideas, political commentary, and educational podcasts keep the highway clear.",
      "Scientists, writers, deep dives, plus music and real talk on the way—",
      "turning long, marathon road trips into favorite parts of the day."
    ]
  },
  {
    id: 10,
    title: "Hotel Stopovers & Post-Pub TV",
    lines: [
      "Sometimes we split the trip at a hotel in a town along the way,",
      "strolling out for dinner or a pub to cap a long day.",
      "Back in the room with the TV on and nothing else to wear—",
      "any hotel, any town, pure fun waiting there."
    ]
  },
  {
    id: 11,
    title: "Sara's Virtues — Mind, Wit & Spotlight",
    lines: [
      "Sharp mind, quick wit, a spark that lights the room,",
      "cutting straight through noise and chasing away gloom.",
      "Twenty years in, the spotlight rightly lands on you—",
      "celebrating Sara, and everything you bring to what we do."
    ]
  },
  {
    id: 12,
    title: "Narrator & The Machine",
    lines: [
      "Multiple LLMs helped wire the code and draft the poem along the way,",
      "through dozens of rough revisions leading up to this day.",
      "If I had to do it again, I'd write it all by hand—",
      "and next year at twenty-one, every line is on my own command."
    ]
  },
  {
    id: 13,
    title: "Sara's Warmth & Steadiness",
    lines: [
      "Steady warmth, open heart, a grounded kind of grace,",
      "you bring real light and calm into every shared space.",
      "Even when days get heavy or schedules start to strain,",
      "your kindness and good sense keep everything humane."
    ]
  },
  {
    id: 14,
    title: "Everyday Rhythm & Honest Sparks",
    lines: [
      "We're not a movie cliché where every line is sweet—",
      "real life brings little tangles right beneath our feet.",
      "Yet through every twist and turn, we know just how we stand,",
      "building twenty solid years side by side, hand in hand."
    ]
  },
  {
    id: 15,
    title: "Narrator Check-In",
    lines: [
      "Quick check from the narrator before we hit the end:",
      "if something sounds too polished, that's the model trying to bend.",
      "Every real memory and every genuine spark in this view",
      "comes straight from twenty years of me admiring you."
    ]
  },
  {
    id: 16,
    title: "Looking Forward Together",
    lines: [
      "Through quiet mornings, loud laughs, and miles still left to go,",
      "there's still so much to discover and so much more to know.",
      "No matter where the calendar or road may take our name,",
      "having you beside me is what makes the journey game."
    ]
  },
  {
    id: 17,
    title: "Hallmark vs. Original",
    lines: [
      "And let's be honest—Hallmark cards are \"the machine\" too,",
      "pre-printed lines off a rack that everyone else will do.",
      "This one's custom-made and real, even with a little help in play—",
      "far more original for your twentieth anniversary day."
    ]
  },
  {
    id: 18,
    title: "Twenty Years of Sara",
    lines: [
      "Through shifting seasons, busy years, and every change in pace,",
      "there's still a quiet magic in the way you hold your space.",
      "Sharp, funny, generous, and unmistakably you—",
      "the best part of these twenty years is simply getting through."
    ]
  },
  {
    id: 19,
    title: "Rome on December 11",
    lines: [
      "We started out in Paris, young and stumbling through the dark,",
      "now twenty years later in Rome we leave our mark.",
      "On December 11th, classic streets where history starts to glow,",
      "a little \"rome-antic\" payoff for the best journey we know."
    ]
  },
  {
    id: 20,
    title: "Finale — Toast to Year 20",
    lines: [
      "Twenty stars lit up inside a single beating heart,",
      "from first online friction to this brand-new start.",
      "Happy twentieth anniversary, Sara, my love and beauty—",
      "here's to you from your Beast, my partner, wife, and duty."
    ]
  }
];

function getHeartPoint(index, total) {
  const t = (index / total) * Math.PI * 2;
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y = -(
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t)
  );
  const leftPct = 50 + (x / 18) * 38;
  const topPct = 48 + (y / 17) * 38;
  return { leftPct, topPct };
}

let unlockedCount = Number(localStorage.getItem(STORAGE_KEY) || "0");
let activeIndex = Math.max(0, Math.min(STARS.length - 1, unlockedCount > 0 ? unlockedCount - 1 : 0));
let previewMode = false;

const heartField = document.getElementById("heart-field");
const heartPanel = document.querySelector(".heart-panel");
const progressBadge = document.getElementById("progress-badge");
const previewToggle = document.getElementById("preview-toggle");
const resetBtn = document.getElementById("reset-btn");
const hintText = document.getElementById("hint-text");
const stanzaNum = document.getElementById("stanza-num");
const stanzaStatus = document.getElementById("stanza-status");
const stanzaTitle = document.getElementById("stanza-title");
const stanzaLines = document.getElementById("stanza-lines");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

function mountDaylilyEmeraldMotif() {
  if (!heartPanel || !heartField || document.querySelector(".motif-strip")) return;
  const strip = document.createElement("div");
  strip.className = "motif-strip";
  strip.innerHTML = `
    <svg class="motif-emblem" viewBox="0 0 68 44" aria-hidden="true">
      <polygon points="14,7 23,19 14,35 5,19" fill="#3ca37c" stroke="#9be5c7" stroke-width="1.5" />
      <path d="M45 24 C39 14, 38 7, 45 4 C52 7, 51 14, 45 24 Z" fill="#f2a33c" />
      <path d="M45 24 C34 19, 29 13, 33 8 C39 9, 43 15, 45 24 Z" fill="#e56b58" />
      <path d="M45 24 C56 19, 61 13, 57 8 C51 9, 47 15, 45 24 Z" fill="#e56b58" />
      <path d="M45 24 C36 27, 32 33, 37 37 C42 35, 44 30, 45 24 Z" fill="#f6bd59" />
      <path d="M45 24 C54 27, 58 33, 53 37 C48 35, 46 30, 45 24 Z" fill="#f6bd59" />
      <circle cx="45" cy="23" r="2.6" fill="#fff1bd" />
    </svg>
    <span>Daylilies &amp; Emeralds</span>
  `;
  heartPanel.insertBefore(strip, heartField);
}

mountDaylilyEmeraldMotif();

const starButtons = STARS.map((star, idx) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "star-node";
  btn.setAttribute("aria-label", `Memory ${star.id}: ${star.title}`);
  const { leftPct, topPct } = getHeartPoint(idx, STARS.length);
  btn.style.left = `${leftPct}%`;
  btn.style.top = `${topPct}%`;
  btn.addEventListener("click", () => handleStarClick(idx));
  heartField.appendChild(btn);
  return btn;
});

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, String(unlockedCount));
}

function canAccess(idx) {
  return previewMode || idx < unlockedCount || idx === unlockedCount;
}

function handleStarClick(idx) {
  if (!canAccess(idx)) {
    hintText.textContent = "Unlock the next star in sequence (or turn on Preview Mode for trial reading).";
    return;
  }
  if (!previewMode && idx === unlockedCount) {
    unlockedCount = Math.min(STARS.length, idx + 1);
    saveProgress();
  }
  activeIndex = idx;
  render();
}

function render() {
  const effectiveUnlocked = previewMode ? STARS.length : unlockedCount;
  progressBadge.textContent = `${effectiveUnlocked} / ${STARS.length} Unlocked`;

  starButtons.forEach((btn, idx) => {
    btn.classList.remove("unlocked", "next-up", "active");
    if (previewMode || idx < unlockedCount) {
      btn.classList.add("unlocked");
    } else if (idx === unlockedCount) {
      btn.classList.add("next-up");
    }
    if (idx === activeIndex) {
      btn.classList.add("active");
    }
  });

  const star = STARS[activeIndex];
  const isUnlocked = previewMode || activeIndex < unlockedCount;
  const paddedNum = String(star.id).padStart(2, "0");
  stanzaNum.textContent = `STAR ${paddedNum} OF ${STARS.length}`;

  if (isUnlocked) {
    stanzaStatus.textContent = previewMode ? "Preview" : "Unlocked";
    stanzaTitle.textContent = star.title;
    stanzaLines.textContent = star.lines.join("\n");
  } else {
    stanzaStatus.textContent = "Locked";
    stanzaTitle.textContent = "Locked Memory";
    stanzaLines.textContent =
      activeIndex === unlockedCount
        ? "Tap this star in the heart or select Next Star to reveal it."
        : "Follow the heart in sequence, or enable Preview Mode to browse freely.";
  }

  prevBtn.disabled = activeIndex === 0;
  nextBtn.disabled = activeIndex === STARS.length - 1;

  if (previewMode) {
    hintText.textContent = "Preview Mode active: tap any star in the heart for trial reading.";
  } else if (unlockedCount === STARS.length) {
    hintText.textContent = "All twenty stars in the heart are glowing.";
  } else {
    hintText.textContent = "Tap the glowing emerald star next in line to reveal the next stanza.";
  }
}

previewToggle.addEventListener("click", () => {
  previewMode = !previewMode;
  previewToggle.setAttribute("aria-pressed", String(previewMode));
  previewToggle.textContent = previewMode ? "Preview Mode: On" : "Preview Mode: Off";
  render();
});

resetBtn.addEventListener("click", () => {
  unlockedCount = 0;
  activeIndex = 0;
  saveProgress();
  render();
});

prevBtn.addEventListener("click", () => {
  if (activeIndex > 0) {
    activeIndex -= 1;
    render();
  }
});

nextBtn.addEventListener("click", () => {
  const currentIsUnlocked = previewMode || activeIndex < unlockedCount;

  if (!currentIsUnlocked && activeIndex === unlockedCount) {
    handleStarClick(activeIndex);
    return;
  }

  if (activeIndex < STARS.length - 1) {
    handleStarClick(activeIndex + 1);
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

render();
