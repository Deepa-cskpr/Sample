/**
 * Centralized reference data, guidelines, tips, and assessment questionnaire
 * for the Health Checker application.
 *
 * Note: All values are general educational references — not medical diagnoses.
 */

export const GENDER_OPTIONS = [
  { value: 'female', label: 'Female' },
  { value: 'male', label: 'Male' },
  { value: 'non-binary', label: 'Non-binary / Other' },
  { value: 'prefer-not', label: 'Prefer not to say' },
];

export const ACTIVITY_LEVELS = [
  {
    id: 'sedentary',
    label: 'Sedentary',
    description: 'Mostly sitting, desk work, little or no planned exercise',
    bonusMl: 0,
  },
  {
    id: 'light',
    label: 'Lightly Active',
    description: 'Light walking or gentle exercise 1–3 days/week',
    bonusMl: 300,
  },
  {
    id: 'moderate',
    label: 'Moderately Active',
    description: 'Moderate exercise 3–5 days/week (30–45 min)',
    bonusMl: 550,
  },
  {
    id: 'active',
    label: 'Very Active',
    description: 'Hard exercise or sports 6–7 days/week',
    bonusMl: 850,
  },
  {
    id: 'intense',
    label: 'Intense / Athlete',
    description: 'High-volume training or physically demanding job daily',
    bonusMl: 1200,
  },
];

export const CLIMATE_LEVELS = [
  {
    id: 'temperate',
    label: 'Temperate / Cool',
    description: 'Comfortable indoor or mild weather (< 22°C / 72°F)',
    bonusMl: 0,
  },
  {
    id: 'warm',
    label: 'Warm / Humid',
    description: 'Summer weather or mild sweating (22–30°C / 72–86°F)',
    bonusMl: 350,
  },
  {
    id: 'hot',
    label: 'Hot / Dry',
    description: 'High heat, dry climate, or heavy sweating (> 30°C / 86°F)',
    bonusMl: 650,
  },
];

export const BMI_CATEGORIES_TABLE = [
  {
    range: 'Below 18.5',
    category: 'Underweight',
    tone: 'blue',
    note: 'May indicate insufficient body mass or nutritional intake.',
  },
  {
    range: '18.5 – 24.9',
    category: 'Normal weight',
    tone: 'green',
    note: 'Generally associated with lower weight-related health risks.',
  },
  {
    range: '25.0 – 29.9',
    category: 'Overweight',
    tone: 'amber',
    note: 'Slightly elevated body mass; lifestyle habits can make a big impact.',
  },
  {
    range: '30.0 – 34.9',
    category: 'Obesity (Class I)',
    tone: 'orange',
    note: 'Higher weight-related health risk; medical guidance may help.',
  },
  {
    range: '35.0 – 39.9',
    category: 'Obesity (Class II)',
    tone: 'red',
    note: 'Substantially elevated risk; personalized medical support is advised.',
  },
  {
    range: '40.0 and above',
    category: 'Obesity (Class III)',
    tone: 'red',
    note: 'Highest BMI category; speak with a qualified healthcare professional.',
  },
];

export const BLOOD_PRESSURE_REFERENCE = [
  { category: 'Low (Hypotension)', systolic: '< 90', diastolic: 'or < 60', tone: 'blue' },
  { category: 'Normal', systolic: '< 120', diastolic: 'and < 80', tone: 'green' },
  { category: 'Elevated', systolic: '120 – 129', diastolic: 'and < 80', tone: 'amber' },
  { category: 'High BP (Stage 1)', systolic: '130 – 139', diastolic: 'or 80 – 89', tone: 'orange' },
  { category: 'High BP (Stage 2)', systolic: '140 – 179', diastolic: 'or 90 – 119', tone: 'red' },
  { category: 'Hypertensive Crisis', systolic: '180+', diastolic: 'and/or 120+', tone: 'red' },
];

export const HEALTH_QUESTIONS = [
  {
    id: 'sleep',
    domain: 'Sleep',
    question: 'How many hours of restful sleep do you usually get per night?',
    options: [
      { value: 4, label: '7 – 9 hours consistently' },
      { value: 3, label: '6 – 7 hours most nights' },
      { value: 2, label: '5 – 6 hours or frequently interrupted' },
      { value: 1, label: 'Less than 5 hours regularly' },
    ],
    tip: 'Aim for 7–9 hours of sleep on a steady schedule and dim screens 45 minutes before bed.',
  },
  {
    id: 'hydration',
    domain: 'Hydration',
    question: 'How much plain water do you typically drink each day?',
    options: [
      { value: 4, label: '8+ glasses (2L or more)' },
      { value: 3, label: '6 – 7 glasses (1.5L – 1.9L)' },
      { value: 2, label: '4 – 5 glasses (1L – 1.4L)' },
      { value: 1, label: 'Fewer than 4 glasses' },
    ],
    tip: 'Keep a reusable water bottle within reach and sip regularly rather than waiting until you feel thirsty.',
  },
  {
    id: 'activity',
    domain: 'Physical Activity',
    question: 'How often do you engage in moderate exercise (brisk walk, cycling, workout)?',
    options: [
      { value: 4, label: '5+ days per week (150+ min total)' },
      { value: 3, label: '3 – 4 days per week' },
      { value: 2, label: '1 – 2 days per week' },
      { value: 1, label: 'Rarely or never' },
    ],
    tip: 'Start with a 15–20 minute daily brisk walk and gradually build toward 150 minutes per week.',
  },
  {
    id: 'nutrition',
    domain: 'Nutrition',
    question: 'How balanced is your daily diet with fruits, vegetables, and whole foods?',
    options: [
      { value: 4, label: 'Most meals include vegetables, fruit, and whole foods' },
      { value: 3, label: 'About half my meals are well balanced' },
      { value: 2, label: 'Occasionally eat produce; rely often on processed food' },
      { value: 1, label: 'Mostly fast food, sugary snacks, or skipped meals' },
    ],
    tip: 'Fill half your plate with colorful vegetables or fruit and include lean protein and whole grains.',
  },
  {
    id: 'stress',
    domain: 'Stress Management',
    question: 'How manageable does your daily stress level feel?',
    options: [
      { value: 4, label: 'Low and well managed with healthy habits' },
      { value: 3, label: 'Moderate, usually manageable' },
      { value: 2, label: 'Often high and affecting mood or focus' },
      { value: 1, label: 'Overwhelming most days' },
    ],
    tip: 'Try 5 minutes of slow box breathing, a short outdoor walk, or talking through stressors with someone you trust.',
  },
  {
    id: 'breaks',
    domain: 'Screen & Posture',
    question: 'How regularly do you stand up, stretch, and rest your eyes during desk/screen time?',
    options: [
      { value: 4, label: 'Every 30 – 60 minutes throughout the day' },
      { value: 3, label: 'A few times each day' },
      { value: 2, label: 'Rarely, mostly long uninterrupted sessions' },
      { value: 1, label: 'Almost never take movement or eye breaks' },
    ],
    tip: 'Follow the 20-20-20 eye rule and stand up to stretch your shoulders and back once every hour.',
  },
  {
    id: 'tobacco',
    domain: 'Lifestyle Habits',
    question: 'Do you smoke, vape nicotine, or use tobacco products?',
    options: [
      { value: 4, label: 'No, never use tobacco or nicotine' },
      { value: 3, label: 'Former user (quit over 6 months ago)' },
      { value: 2, label: 'Occasionally / socially' },
      { value: 1, label: 'Regularly / daily' },
    ],
    tip: 'Avoiding tobacco and nicotine is one of the highest-impact steps for heart and lung wellness.',
  },
  {
    id: 'checkups',
    domain: 'Preventive Care',
    question: 'How consistent are you with routine health checkups and monitoring?',
    options: [
      { value: 4, label: 'Annual checkup and track key metrics regularly' },
      { value: 3, label: 'Checkup every 1 – 2 years' },
      { value: 2, label: 'Only visit a clinic when something feels wrong' },
      { value: 1, label: 'Have not had a checkup in over 3 years' },
    ],
    tip: 'Scheduling routine preventive checkups helps catch changes in blood pressure, glucose, or lipids early.',
  },
];

export const TIP_CATEGORIES = [
  { id: 'all', label: 'All Tips' },
  { id: 'hydration', label: 'Hydration' },
  { id: 'sleep', label: 'Sleep' },
  { id: 'activity', label: 'Physical Activity' },
  { id: 'nutrition', label: 'Balanced Nutrition' },
];

export const HEALTH_TIPS = [
  {
    id: 'hyd-1',
    category: 'hydration',
    title: 'Start Your Morning with Water',
    summary:
      'After 7–8 hours of sleep your body is mildly dehydrated. Drinking a full glass of water shortly after waking supports alertness and digestion.',
    action: 'Keep a 300 mL glass of water ready before coffee or breakfast.',
    target: '1 glass on waking',
  },
  {
    id: 'hyd-2',
    category: 'hydration',
    title: 'Use Urine Color as a Simple Guide',
    summary:
      'Pale straw-yellow urine generally indicates good hydration, while darker amber shades signal that it is time to drink more water.',
    action: 'Adjust your water intake upward on hot days or after exercise.',
    target: 'Pale yellow',
  },
  {
    id: 'hyd-3',
    category: 'hydration',
    title: 'Pair Drinks with Daily Habits',
    summary:
      'Linking hydration to existing routines makes consistency effortless without having to rely on memory alone.',
    action: 'Have one glass before each meal and one after every bathroom break.',
    target: '8+ glasses / day',
  },
  {
    id: 'slp-1',
    category: 'sleep',
    title: 'Keep a Consistent Sleep Schedule',
    summary:
      'Going to bed and waking up at the same time—even on weekends—anchors your circadian rhythm and improves deep sleep quality.',
    action: 'Set a gentle nightly wind-down reminder 45 minutes before bedtime.',
    target: '7 – 9 hours',
  },
  {
    id: 'slp-2',
    category: 'sleep',
    title: 'Create a Cool, Dark, Quiet Bedroom',
    summary:
      'Your core body temperature drops slightly to initiate sleep. Cooler rooms with minimal light help you fall asleep faster.',
    action: 'Aim for ~18–20°C (65–68°F), dim lights, and silence phone alerts.',
    target: 'Cool & dark room',
  },
  {
    id: 'slp-3',
    category: 'sleep',
    title: 'Limit Late Caffeine and Screens',
    summary:
      'Caffeine can linger in your system for 6–8 hours, while bright close-up screens delay melatonin release at night.',
    action: 'Switch to herbal tea or water after mid-afternoon and read offline before bed.',
    target: 'No caffeine 6–8h prior',
  },
  {
    id: 'act-1',
    category: 'activity',
    title: 'Aim for 150 Minutes of Moderate Movement',
    summary:
      'Regular brisk walking, cycling, or swimming strengthens the heart, supports mood, and helps maintain healthy blood pressure.',
    action: 'Break it into five 30-minute sessions—or three 10-minute walks per day.',
    target: '150 min / week',
  },
  {
    id: 'act-2',
    category: 'activity',
    title: 'Include Two Days of Strength Work',
    summary:
      'Bodyweight exercises, resistance bands, or light weights protect muscle mass, bone density, and joint stability at every age.',
    action: 'Do squats, push-ups, rows, and core planks for 20 minutes twice weekly.',
    target: '2 days / week',
  },
  {
    id: 'act-3',
    category: 'activity',
    title: 'Interrupt Long Sitting Periods',
    summary:
      'Prolonged sitting slows circulation and stiffens neck and back muscles. Brief movement snacks restore focus and energy.',
    action: 'Stand, stretch, or walk for 2–3 minutes every hour of desk work.',
    target: 'Move every 60 min',
  },
  {
    id: 'nut-1',
    category: 'nutrition',
    title: 'Build Balanced Meals with the Plate Method',
    summary:
      'Dividing meals visually keeps portions balanced without tedious calorie counting: veggies for fiber, protein for satiety, grains for energy.',
    action: 'Aim for ½ plate vegetables/fruit, ¼ lean protein, and ¼ whole grains.',
    target: '½ produce / plate',
  },
  {
    id: 'nut-2',
    category: 'nutrition',
    title: 'Cut Back on Excess Sodium & Added Sugars',
    summary:
      'High sodium intake can raise blood pressure over time, while sugary beverages cause rapid energy spikes and crashes.',
    action: 'Flavor food with herbs, garlic, and lemon, and read nutrition labels.',
    target: '< 2,300 mg sodium/day',
  },
  {
    id: 'nut-3',
    category: 'nutrition',
    title: 'Eat the Rainbow for Micronutrients',
    summary:
      'Different natural food colors supply distinct vitamins, minerals, and antioxidants that support immunity and cellular health.',
    action: 'Try to include at least three naturally colorful foods each day.',
    target: '5 servings produce',
  },
];

export const HISTORY_TYPE_META = {
  bmi: {
    label: 'BMI Check',
    shortLabel: 'BMI',
    accent: 'blue',
  },
  bp: {
    label: 'Blood Pressure',
    shortLabel: 'Blood Pressure',
    accent: 'red',
  },
  hr: {
    label: 'Heart Rate',
    shortLabel: 'Heart Rate',
    accent: 'rose',
  },
  water: {
    label: 'Water Intake',
    shortLabel: 'Water Intake',
    accent: 'cyan',
  },
  assessment: {
    label: 'Health Assessment',
    shortLabel: 'Assessment',
    accent: 'green',
  },
};
