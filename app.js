const ACTIVITY_LEVELS = {
  sedentary: { factor: 1.2, label: "久坐" },
  light: { factor: 1.375, label: "轻运动" },
  moderate: { factor: 1.55, label: "中等运动" },
  active: { factor: 1.725, label: "高频训练" },
  athlete: { factor: 1.9, label: "高强度" }
};

const MEAL_TYPES = [
  { key: "breakfast", label: "早餐", share: 0.28 },
  { key: "lunch", label: "午餐", share: 0.38 },
  { key: "dinner", label: "晚餐", share: 0.34 }
];

const FAVORITES_KEY = "qingran.favoriteMeals.v1";
const VISIBLE_MEALS_PER_TYPE = 3;

const MEALS = {
  breakfast: [
    {
      name: "希腊酸奶燕麦碗",
      kcal: 430,
      protein: 33,
      items: [
        { name: "无糖希腊酸奶", qty: 200, unit: "g" },
        { name: "燕麦片", qty: 40, unit: "g" },
        { name: "蓝莓", qty: 80, unit: "g" },
        { name: "杏仁", qty: 10, unit: "g" }
      ]
    },
    {
      name: "鸡蛋牛油果吐司",
      kcal: 460,
      protein: 26,
      items: [
        { name: "鸡蛋", qty: 100, unit: "g" },
        { name: "全麦吐司", qty: 70, unit: "g" },
        { name: "牛油果", qty: 45, unit: "g" },
        { name: "番茄", qty: 120, unit: "g" }
      ]
    },
    {
      name: "豆浆鸡胸卷饼",
      kcal: 450,
      protein: 35,
      items: [
        { name: "全麦卷饼皮", qty: 70, unit: "g" },
        { name: "鸡胸肉", qty: 90, unit: "g" },
        { name: "黄瓜", qty: 80, unit: "g" },
        { name: "无糖豆浆", qty: 250, unit: "ml" }
      ]
    },
    {
      name: "豆腐蔬菜蒸蛋",
      kcal: 410,
      protein: 28,
      items: [
        { name: "鸡蛋液", qty: 80, unit: "g" },
        { name: "嫩豆腐", qty: 120, unit: "g" },
        { name: "菠菜", qty: 100, unit: "g" },
        { name: "蒸红薯", qty: 120, unit: "g" }
      ]
    },
    {
      name: "香蕉牛奶燕麦杯",
      kcal: 440,
      protein: 29,
      items: [
        { name: "低脂牛奶", qty: 250, unit: "ml" },
        { name: "燕麦片", qty: 35, unit: "g" },
        { name: "香蕉", qty: 90, unit: "g" },
        { name: "煮鸡蛋", qty: 50, unit: "g" },
        { name: "奇亚籽", qty: 8, unit: "g" }
      ]
    },
    {
      name: "金枪鱼玉米三明治",
      kcal: 470,
      protein: 34,
      items: [
        { name: "水浸金枪鱼", qty: 90, unit: "g" },
        { name: "全麦吐司", qty: 70, unit: "g" },
        { name: "玉米粒", qty: 60, unit: "g" },
        { name: "生菜", qty: 50, unit: "g" },
        { name: "酸奶酱", qty: 30, unit: "g" }
      ]
    }
  ],
  lunch: [
    {
      name: "照烧鸡腿饭",
      kcal: 620,
      protein: 44,
      items: [
        { name: "去皮鸡腿肉", qty: 150, unit: "g" },
        { name: "熟米饭", qty: 100, unit: "g" },
        { name: "西兰花", qty: 160, unit: "g" },
        { name: "照烧汁", qty: 18, unit: "g" },
        { name: "白芝麻", qty: 5, unit: "g" }
      ]
    },
    {
      name: "三文鱼糙米便当",
      kcal: 650,
      protein: 42,
      items: [
        { name: "三文鱼", qty: 130, unit: "g" },
        { name: "熟糙米饭", qty: 140, unit: "g" },
        { name: "芦笋", qty: 150, unit: "g" },
        { name: "毛豆仁", qty: 80, unit: "g" }
      ]
    },
    {
      name: "番茄牛肉藜麦碗",
      kcal: 610,
      protein: 45,
      items: [
        { name: "瘦牛肉", qty: 130, unit: "g" },
        { name: "熟藜麦", qty: 130, unit: "g" },
        { name: "番茄", qty: 150, unit: "g" },
        { name: "生菜", qty: 120, unit: "g" },
        { name: "橄榄油", qty: 6, unit: "g" }
      ]
    },
    {
      name: "虾仁荞麦冷面",
      kcal: 580,
      protein: 43,
      items: [
        { name: "虾仁", qty: 150, unit: "g" },
        { name: "熟荞麦面", qty: 150, unit: "g" },
        { name: "黄瓜", qty: 100, unit: "g" },
        { name: "鸡蛋", qty: 50, unit: "g" },
        { name: "芝麻酱汁", qty: 12, unit: "g" }
      ]
    },
    {
      name: "黑椒牛肉土豆碗",
      kcal: 630,
      protein: 46,
      items: [
        { name: "瘦牛肉", qty: 140, unit: "g" },
        { name: "烤土豆", qty: 180, unit: "g" },
        { name: "四季豆", qty: 150, unit: "g" },
        { name: "蘑菇", qty: 100, unit: "g" },
        { name: "橄榄油", qty: 7, unit: "g" }
      ]
    },
    {
      name: "鸡胸咖喱蔬菜饭",
      kcal: 600,
      protein: 45,
      items: [
        { name: "鸡胸肉", qty: 150, unit: "g" },
        { name: "熟米饭", qty: 110, unit: "g" },
        { name: "咖喱酱汁", qty: 60, unit: "g" },
        { name: "胡萝卜", qty: 80, unit: "g" },
        { name: "菜花", qty: 150, unit: "g" }
      ]
    }
  ],
  dinner: [
    {
      name: "鳕鱼红薯晚餐",
      kcal: 520,
      protein: 42,
      items: [
        { name: "鳕鱼", qty: 170, unit: "g" },
        { name: "烤红薯", qty: 180, unit: "g" },
        { name: "混合蔬菜", qty: 220, unit: "g" },
        { name: "橄榄油", qty: 8, unit: "g" }
      ]
    },
    {
      name: "鸡胸蘑菇意面",
      kcal: 560,
      protein: 48,
      items: [
        { name: "鸡胸肉", qty: 150, unit: "g" },
        { name: "熟全麦意面", qty: 130, unit: "g" },
        { name: "蘑菇", qty: 130, unit: "g" },
        { name: "番茄酱汁", qty: 120, unit: "g" }
      ]
    },
    {
      name: "番茄豆腐牛肉汤",
      kcal: 500,
      protein: 42,
      items: [
        { name: "瘦牛肉", qty: 110, unit: "g" },
        { name: "北豆腐", qty: 150, unit: "g" },
        { name: "番茄", qty: 220, unit: "g" },
        { name: "绿叶菜", qty: 180, unit: "g" },
        { name: "熟米饭", qty: 80, unit: "g" }
      ]
    },
    {
      name: "火鸡肉彩椒卷",
      kcal: 540,
      protein: 45,
      items: [
        { name: "火鸡胸肉末", qty: 140, unit: "g" },
        { name: "全麦卷饼皮", qty: 65, unit: "g" },
        { name: "彩椒", qty: 150, unit: "g" },
        { name: "酸奶酱", qty: 50, unit: "g" },
        { name: "沙拉菜", qty: 120, unit: "g" }
      ]
    },
    {
      name: "虾仁豆腐蔬菜锅",
      kcal: 510,
      protein: 44,
      items: [
        { name: "虾仁", qty: 140, unit: "g" },
        { name: "北豆腐", qty: 160, unit: "g" },
        { name: "娃娃菜", qty: 180, unit: "g" },
        { name: "粉丝", qty: 35, unit: "g" },
        { name: "香油", qty: 5, unit: "g" }
      ]
    },
    {
      name: "里脊杂粮饭",
      kcal: 550,
      protein: 43,
      items: [
        { name: "猪里脊", qty: 140, unit: "g" },
        { name: "熟杂粮饭", qty: 110, unit: "g" },
        { name: "小青菜", qty: 200, unit: "g" },
        { name: "香菇", qty: 100, unit: "g" },
        { name: "橄榄油", qty: 7, unit: "g" }
      ]
    }
  ]
};

const els = {
  profileForm: document.querySelector("#profileForm"),
  weightInput: document.querySelector("#weightInput"),
  ageInput: document.querySelector("#ageInput"),
  heightInput: document.querySelector("#heightInput"),
  activityInput: document.querySelector("#activityInput"),
  methodLabel: document.querySelector("#methodLabel"),
  tdeeValue: document.querySelector("#tdeeValue"),
  bmrValue: document.querySelector("#bmrValue"),
  targetValue: document.querySelector("#targetValue"),
  deficitValue: document.querySelector("#deficitValue"),
  goalReadout: document.querySelector("#goalReadout"),
  goalRange: document.querySelector("#goalRange"),
  goalInput: document.querySelector("#goalInput"),
  forecastBody: document.querySelector("#forecastBody"),
  healthNote: document.querySelector("#healthNote"),
  mealSplit: document.querySelector("#mealSplit"),
  mealRecommendations: document.querySelector("#mealRecommendations"),
  chartPath: document.querySelector("#chartPath"),
  chartPoints: document.querySelector("#chartPoints"),
  resetButton: document.querySelector("#resetButton"),
  presetButtons: Array.from(document.querySelectorAll("[data-preset]"))
};

const state = {
  targetTouched: false,
  targetCalories: 1600,
  lastTdee: 0,
  favoriteMealIds: loadFavorites(),
  mealOffsets: {
    breakfast: 0,
    lunch: 0,
    dinner: 0
  }
};

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function roundTo(value, step) {
  return Math.round(value / step) * step;
}

function readNumber(input, fallback) {
  const parsed = Number.parseFloat(input.value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function getSelectedSex() {
  return document.querySelector('input[name="sex"]:checked')?.value || "unknown";
}

function getProfile() {
  const weight = clamp(readNumber(els.weightInput, 70), 35, 250);
  const age = clamp(readNumber(els.ageInput, 28), 18, 85);
  const heightRaw = Number.parseFloat(els.heightInput.value);
  const height = Number.isFinite(heightRaw) ? clamp(heightRaw, 120, 230) : 0;
  const sex = getSelectedSex();
  const activity = ACTIVITY_LEVELS[els.activityInput.value] || ACTIVITY_LEVELS.moderate;

  return { weight, age, height, sex, activity };
}

function estimateBmr(profile) {
  const canUseMifflin = profile.height > 0 && profile.sex !== "unknown";

  if (canUseMifflin) {
    const sexOffset = profile.sex === "male" ? 5 : -161;
    return {
      value: 10 * profile.weight + 6.25 * profile.height - 5 * profile.age + sexOffset,
      method: "Mifflin-St Jeor"
    };
  }

  const ageAdjustment = 1 - clamp((profile.age - 30) * 0.003, 0, 0.18);
  return {
    value: profile.weight * 22 * ageAdjustment,
    method: "快速估算"
  };
}

function getCalorieFloor(profile) {
  if (profile.sex === "male") return 1500;
  return 1200;
}

function getSuggestedTarget(tdee, profile) {
  const floor = getCalorieFloor(profile);
  const moderateDeficit = tdee > 1900 ? 500 : Math.max(250, tdee * 0.18);
  return clamp(roundTo(tdee - moderateDeficit, 25), floor, Math.max(floor, roundTo(tdee - 100, 25)));
}

function setGoalBounds(tdee) {
  const max = Math.max(1800, roundTo(tdee + 500, 25));
  els.goalRange.min = "1000";
  els.goalRange.max = String(max);
  els.goalInput.min = "1000";
  els.goalInput.max = String(max);
}

function ensureGoal(tdee, profile) {
  setGoalBounds(tdee);

  if (!state.targetTouched || !Number.isFinite(state.targetCalories)) {
    state.targetCalories = getSuggestedTarget(tdee, profile);
  }

  const max = Number.parseFloat(els.goalRange.max);
  state.targetCalories = clamp(roundTo(state.targetCalories, 25), 1000, max);
  els.goalRange.value = String(state.targetCalories);
  els.goalInput.value = String(state.targetCalories);
}

function formatKcal(value) {
  return `${Math.round(value)}`;
}

function formatSignedKcal(value) {
  const rounded = Math.round(value);
  if (rounded > 0) return `${rounded}`;
  if (rounded < 0) return `+${Math.abs(rounded)}`;
  return "0";
}

function formatWeight(value) {
  return `${value.toFixed(1)}kg`;
}

function getWeightChange(tdee, intake, days) {
  return ((tdee - intake) * days) / 7700;
}

function describeWeightChange(kg) {
  if (Math.abs(kg) < 0.05) {
    return { text: "基本持平", className: "" };
  }

  if (kg > 0) {
    return { text: `减 ${kg.toFixed(1)}kg`, className: "delta-loss" };
  }

  return { text: `增 ${Math.abs(kg).toFixed(1)}kg`, className: "delta-gain" };
}

function renderForecast(profile, tdee, target) {
  const candidates = [
    roundTo(tdee, 25),
    roundTo(tdee - 300, 25),
    roundTo(tdee - 500, 25),
    roundTo(tdee - 750, 25),
    target
  ]
    .filter((value) => Number.isFinite(value) && value >= 1000)
    .map((value) => clamp(value, 1000, Number.parseFloat(els.goalRange.max)));

  const scenarios = Array.from(new Set(candidates)).sort((a, b) => b - a);

  els.forecastBody.innerHTML = scenarios
    .map((intake) => {
      const deficit = tdee - intake;
      const change60 = getWeightChange(tdee, intake, 60);
      const change180 = getWeightChange(tdee, intake, 180);
      const desc60 = describeWeightChange(change60);
      const desc180 = describeWeightChange(change180);
      const after60 = profile.weight - change60;
      const after180 = profile.weight - change180;
      const current = Math.abs(intake - target) < 13 ? " class=\"current-row\"" : "";

      return `
        <tr${current}>
          <td>${formatKcal(intake)} kcal</td>
          <td>${formatSignedKcal(deficit)} kcal</td>
          <td><span class="${desc60.className}">${desc60.text}</span><small>约 ${formatWeight(after60)}</small></td>
          <td><span class="${desc180.className}">${desc180.text}</span><small>约 ${formatWeight(after180)}</small></td>
        </tr>
      `;
    })
    .join("");
}

function renderChart(profile, tdee, target) {
  const days = [0, 60, 180];
  const labels = ["今天", "60天", "半年"];
  const weights = days.map((day) => profile.weight - getWeightChange(tdee, target, day));
  const minWeight = Math.min(...weights);
  const maxWeight = Math.max(...weights);
  const spread = Math.max(1.8, maxWeight - minWeight);
  const min = minWeight - spread * 0.35;
  const max = maxWeight + spread * 0.35;
  const xMin = 56;
  const xMax = 590;
  const yMin = 42;
  const yMax = 210;

  const points = weights.map((weight, index) => {
    const x = xMin + (days[index] / 180) * (xMax - xMin);
    const y = yMax - ((weight - min) / (max - min)) * (yMax - yMin);
    return { x, y, weight, label: labels[index] };
  });

  els.chartPath.setAttribute(
    "d",
    points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" ")
  );

  els.chartPoints.innerHTML = points
    .map((point) => {
      const labelY = point.y > 76 ? point.y - 25 : point.y + 42;
      return `
        <g>
          <circle class="chart-point" cx="${point.x.toFixed(1)}" cy="${point.y.toFixed(1)}" r="8"></circle>
          <text class="chart-value" x="${point.x.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle">${formatWeight(point.weight)}</text>
          <text class="chart-label" x="${point.x.toFixed(1)}" y="238" text-anchor="middle">${point.label}</text>
        </g>
      `;
    })
    .join("");
}

function formatAmount(item, factor) {
  let qty = item.qty * factor;
  if (item.unit === "ml") {
    qty = roundTo(qty, 10);
  } else {
    qty = roundTo(qty, 5);
  }
  return `${Math.max(qty, item.unit === "ml" ? 10 : 5)}${item.unit}`;
}

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(state.favoriteMealIds)));
  } catch {
    // 收藏失败不影响餐单浏览。
  }
}

function getMealId(mealType, meal) {
  return `${mealType.key}:${meal.name}`;
}

function findMealById(mealId) {
  for (const mealType of MEAL_TYPES) {
    const meal = MEALS[mealType.key].find((item) => getMealId(mealType, item) === mealId);
    if (meal) return { mealType, meal };
  }

  return null;
}

function getMealSplit(target) {
  return MEAL_TYPES.map((mealType) => ({
    ...mealType,
    kcal: Math.round(target * mealType.share)
  }));
}

function getVisibleMeals(mealType) {
  const meals = MEALS[mealType.key];
  const offset = state.mealOffsets[mealType.key] % meals.length;

  return Array.from({ length: Math.min(VISIBLE_MEALS_PER_TYPE, meals.length) }, (_, index) => {
    return meals[(offset + index) % meals.length];
  });
}

function renderFavoriteIcon(isFavorite) {
  return `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="m12 3.8 2.5 5.1 5.6.8-4 3.9.9 5.5-5-2.7-5 2.7.9-5.5-4-3.9 5.6-.8L12 3.8Z"></path>
    </svg>
    <span class="sr-only">${isFavorite ? "取消收藏" : "收藏"}</span>
  `;
}

function renderRefreshIcon() {
  return `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M20 6v5h-5"></path>
      <path d="M4 18v-5h5"></path>
      <path d="M19 11a7 7 0 0 0-12.1-4.8L4 9"></path>
      <path d="M5 13a7 7 0 0 0 12.1 4.8L20 15"></path>
    </svg>
  `;
}

function renderMealCard(mealType, meal, mealCalories, options = {}) {
  const mealId = getMealId(mealType, meal);
  const isFavorite = state.favoriteMealIds.has(mealId);
  const factor = mealCalories / meal.kcal;
  const protein = Math.round(meal.protein * factor);
  const items = meal.items
    .map((item) => `<li><span>${item.name}</span><b>${formatAmount(item, factor)}</b></li>`)
    .join("");
  const cardClass = options.favoriteView ? "meal-card favorite-meal-card" : "meal-card";
  const favoriteLabel = `${isFavorite ? "取消收藏" : "收藏"}${meal.name}`;

  return `
    <article class="${cardClass}">
      <div class="meal-card-head">
        <h4>${meal.name}</h4>
        <button
          class="meal-icon-button favorite-button${isFavorite ? " is-favorite" : ""}"
          type="button"
          data-action="favorite"
          data-meal-id="${encodeURIComponent(mealId)}"
          aria-label="${favoriteLabel}"
          title="${favoriteLabel}"
        >
          ${renderFavoriteIcon(isFavorite)}
        </button>
      </div>
      <div class="meal-meta">
        <span>${mealType.label}</span>
        <span>约 ${mealCalories} kcal</span>
        <span>蛋白 ${protein}g</span>
      </div>
      <ul class="ingredient-list">${items}</ul>
    </article>
  `;
}

function renderFavoriteMeals(splitByKey) {
  const favorites = Array.from(state.favoriteMealIds)
    .map(findMealById)
    .filter(Boolean);

  if (!favorites.length) return "";

  return `
    <section class="favorites-panel" aria-label="已收藏餐食">
      <div class="meal-block-header">
        <div class="meal-block-title">
          <h3>已收藏</h3>
          <span>${favorites.length} 个喜欢的选择</span>
        </div>
      </div>
      <div class="favorite-grid">
        ${favorites
          .map(({ mealType, meal }) => renderMealCard(mealType, meal, splitByKey[mealType.key].kcal, { favoriteView: true }))
          .join("")}
      </div>
    </section>
  `;
}

function renderMeals(target) {
  const split = getMealSplit(target);
  const splitByKey = Object.fromEntries(split.map((mealType) => [mealType.key, mealType]));

  els.mealSplit.textContent = split.map((meal) => `${meal.label} ${meal.kcal} kcal`).join(" | ");

  const favoriteSection = renderFavoriteMeals(splitByKey);
  const mealSections = split
    .map((mealType) => {
      const visibleMeals = getVisibleMeals(mealType);
      const cards = visibleMeals
        .map((meal) => renderMealCard(mealType, meal, mealType.kcal))
        .join("");

      return `
        <section class="meal-block" aria-label="${mealType.label}推荐">
          <div class="meal-block-header">
            <div class="meal-block-title">
              <h3>${mealType.label}</h3>
              <span>${mealType.kcal} kcal 左右，本组 ${visibleMeals.length} / ${MEALS[mealType.key].length} 个选择</span>
            </div>
            <button class="meal-refresh-button" type="button" data-action="refresh" data-meal-type="${mealType.key}" title="换一组">
              ${renderRefreshIcon()}
              <span>换一组</span>
            </button>
          </div>
          <div class="meal-grid">${cards}</div>
        </section>
      `;
    })
    .join("");

  els.mealRecommendations.innerHTML = `${favoriteSection}${mealSections}`;
}

function updateHealthNote(profile, tdee, target) {
  const deficit = tdee - target;
  const weeklyLoss = (deficit * 7) / 7700;
  const calorieFloor = getCalorieFloor(profile);

  if (target < calorieFloor) {
    els.healthNote.textContent = `当前目标低于常用成人参考下限 ${calorieFloor} kcal，建议把周期拉长或先咨询专业人士。`;
    return;
  }

  if (deficit <= 0) {
    els.healthNote.textContent = "当前摄入不形成热量缺口，更适合维持期或增肌期；减脂需要重新降低目标或增加活动。";
    return;
  }

  if (deficit > 1000 || weeklyLoss > profile.weight * 0.01) {
    els.healthNote.textContent = "当前缺口偏激进，实际体重会受水分、代谢适应和训练变化影响，建议优先保证睡眠、蛋白质和训练恢复。";
    return;
  }

  els.healthNote.textContent = "当前目标属于较温和的减脂区间；实际变化会受水分、盐分、训练和周期波动影响。";
}

function updatePresetButtons(tdee, target) {
  const values = {
    maintain: roundTo(tdee, 25),
    minus300: roundTo(tdee - 300, 25),
    minus500: roundTo(tdee - 500, 25),
    minus750: roundTo(tdee - 750, 25)
  };

  els.presetButtons.forEach((button) => {
    const value = values[button.dataset.preset];
    button.classList.toggle("is-active", Math.abs(value - target) < 13);
  });
}

function updateApp() {
  const profile = getProfile();
  const bmr = estimateBmr(profile);
  const tdee = Math.max(1000, bmr.value * profile.activity.factor);
  state.lastTdee = tdee;

  ensureGoal(tdee, profile);
  const target = state.targetCalories;
  const deficit = tdee - target;

  els.methodLabel.textContent = bmr.method;
  els.tdeeValue.textContent = formatKcal(tdee);
  els.bmrValue.textContent = formatKcal(bmr.value);
  els.targetValue.textContent = formatKcal(target);
  els.deficitValue.textContent = formatSignedKcal(deficit);
  els.goalReadout.textContent = `${formatKcal(target)} kcal`;

  renderForecast(profile, tdee, target);
  renderChart(profile, tdee, target);
  renderMeals(target);
  updateHealthNote(profile, tdee, target);
  updatePresetButtons(tdee, target);
}

function setTarget(value) {
  const max = Number.parseFloat(els.goalRange.max) || 4500;
  state.targetTouched = true;
  state.targetCalories = clamp(roundTo(value, 25), 1000, max);
  updateApp();
}

els.profileForm.addEventListener("input", () => {
  updateApp();
});

els.goalRange.addEventListener("input", () => {
  setTarget(Number.parseFloat(els.goalRange.value));
});

els.goalInput.addEventListener("input", () => {
  setTarget(Number.parseFloat(els.goalInput.value));
});

els.mealRecommendations.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button || !els.mealRecommendations.contains(button)) return;

  if (button.dataset.action === "favorite") {
    const mealId = decodeURIComponent(button.dataset.mealId || "");
    if (!mealId) return;

    if (state.favoriteMealIds.has(mealId)) {
      state.favoriteMealIds.delete(mealId);
    } else {
      state.favoriteMealIds.add(mealId);
    }

    saveFavorites();
    renderMeals(state.targetCalories);
    return;
  }

  if (button.dataset.action === "refresh") {
    const mealType = button.dataset.mealType;
    const meals = MEALS[mealType];
    if (!meals) return;

    state.mealOffsets[mealType] = (state.mealOffsets[mealType] + VISIBLE_MEALS_PER_TYPE) % meals.length;
    renderMeals(state.targetCalories);
  }
});

els.presetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const tdee = state.lastTdee || 2000;
    const presets = {
      maintain: tdee,
      minus300: tdee - 300,
      minus500: tdee - 500,
      minus750: tdee - 750
    };
    setTarget(presets[button.dataset.preset]);
  });
});

els.resetButton.addEventListener("click", () => {
  els.weightInput.value = "70";
  els.ageInput.value = "28";
  els.heightInput.value = "";
  els.activityInput.value = "moderate";
  document.querySelector('input[name="sex"][value="unknown"]').checked = true;
  state.targetTouched = false;
  state.targetCalories = 1600;
  state.mealOffsets = {
    breakfast: 0,
    lunch: 0,
    dinner: 0
  };
  updateApp();
});

updateApp();
