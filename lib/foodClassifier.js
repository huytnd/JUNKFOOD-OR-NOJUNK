const junkFoods = new Set([
  "burger",
  "candy",
  "cheeseburger",
  "chips",
  "chocolate bar",
  "cookie",
  "cupcake",
  "doughnut",
  "donut",
  "fries",
  "fried chicken",
  "hot dog",
  "ice cream",
  "instant noodles",
  "milkshake",
  "nachos",
  "pizza",
  "ramen packet",
  "soda",
  "soft drink"
]);

const notJunkFoods = new Set([
  "apple",
  "banana",
  "beans",
  "broccoli",
  "brown rice",
  "carrot",
  "chicken breast",
  "egg",
  "fish",
  "grapes",
  "oatmeal",
  "orange",
  "salad",
  "spinach",
  "strawberries",
  "sweet potato",
  "tofu",
  "vegetable soup",
  "watermelon",
  "yogurt"
]);

const junkKeywords = ["fried", "candy", "soda", "sugary", "burger", "pizza", "chips"];
const healthyKeywords = ["fruit", "vegetable", "salad", "grilled", "beans", "oat", "rice"];

export const exampleFoods = [
  "Pizza",
  "Apple",
  "French fries",
  "Salad",
  "Ice cream",
  "Brown rice"
];

export function classifyFood(foodName) {
  if (!foodName) {
    return {
      isJunk: false,
      badge: "Type a food name",
      reason: "Enter a food to see the result."
    };
  }

  const normalized = foodName.toLowerCase().trim();

  if (junkFoods.has(normalized)) {
    return {
      isJunk: true,
      badge: "Junk food",
      reason:
        "This food is commonly high in sugar, salt, unhealthy fats, or heavy processing."
    };
  }

  if (notJunkFoods.has(normalized)) {
    return {
      isJunk: false,
      badge: "Not junk food",
      reason:
        "This food is usually closer to whole or nourishing ingredients and is not commonly treated as junk food."
    };
  }

  if (junkKeywords.some((keyword) => normalized.includes(keyword))) {
    return {
      isJunk: true,
      badge: "Likely junk food",
      reason:
        "The name includes words that often describe heavily processed or deep-fried foods."
    };
  }

  if (healthyKeywords.some((keyword) => normalized.includes(keyword))) {
    return {
      isJunk: false,
      badge: "Likely not junk food",
      reason:
        "The name includes words that usually point to fresher or less processed foods."
    };
  }

  return {
    isJunk: false,
    badge: "Needs a closer look",
    reason:
      "This item is not in the sample list, so the app makes a simple best guess. You can expand the food lists in lib/foodClassifier.js anytime."
  };
}
