/**
 * Pure calculation and validation functions for all Health Checker features.
 */

import { ACTIVITY_LEVELS, CLIMATE_LEVELS, HEALTH_QUESTIONS } from '../constants/healthData';

/* ----------------------------- Unit Helpers ----------------------------- */

export function cmToFtIn(cm) {
  const totalInches = cm / 2.54;
  let feet = Math.floor(totalInches / 12);
  let inches = Math.round(totalInches - feet * 12);
  if (inches === 12) {
    feet += 1;
    inches = 0;
  }
  return { feet, inches };
}

export function ftInToCm(feet, inches) {
  return (Number(feet) * 12 + Number(inches)) * 2.54;
}

export function kgToLbs(kg) {
  return kg * 2.20462262;
}

export function lbsToKg(lbs) {
  return lbs / 2.20462262;
}

/* ----------------------------- BMI Helpers ----------------------------- */

export function getBmiCategory(bmi) {
  if (bmi < 18.5) {
    return {
      category: 'Underweight',
      tone: 'blue',
      explanation:
        'Your BMI is below the typical healthy adult range (18.5–24.9). This may be completely normal for some builds, or it may reflect low nutritional reserves. Consider discussing balanced weight goals with a healthcare provider.',
      advice: [
        'Focus on nutrient-dense foods including healthy fats, proteins, and complex carbs.',
        'Consider light strength training to build healthy muscle mass.',
        'Speak with a doctor or dietitian if you experienced unexpected weight loss.',
      ],
    };
  }
  if (bmi < 25) {
    return {
      category: 'Normal weight',
      tone: 'green',
      explanation:
        'Your BMI falls within the generally healthy adult range (18.5–24.9). Maintaining regular physical activity, balanced nutrition, and quality sleep helps keep long-term health on track.',
      advice: [
        'Keep up regular moderate exercise (about 150 minutes per week).',
        'Continue eating a variety of whole foods, vegetables, and lean proteins.',
        'Remember BMI is only one indicator — waist size, fitness, and labs also matter.',
      ],
    };
  }
  if (bmi < 30) {
    return {
      category: 'Overweight',
      tone: 'amber',
      explanation:
        'Your BMI is above the typical healthy adult range. Over time, carrying extra weight can slightly increase cardiovascular and metabolic risk, though muscular individuals can also fall here.',
      advice: [
        'Add consistent daily movement such as brisk walking after meals.',
        'Watch portion sizes and reduce sugary drinks and ultra-processed snacks.',
        'Check your blood pressure and routine labs with a healthcare professional.',
      ],
    };
  }
  if (bmi < 35) {
    return {
      category: 'Obesity (Class I)',
      tone: 'orange',
      explanation:
        'Your BMI falls into the Class I Obesity range (30.0–34.9), which is generally associated with higher risk for high blood pressure, type 2 diabetes, and joint strain.',
      advice: [
        'Start with sustainable, gradual habits rather than extreme crash diets.',
        'Aim for gentle daily movement and adequate sleep (7–9 hours).',
        'Partner with a qualified healthcare professional for a tailored plan.',
      ],
    };
  }
  if (bmi < 40) {
    return {
      category: 'Obesity (Class II)',
      tone: 'red',
      explanation:
        'Your BMI falls into the Class II Obesity range (35.0–39.9). Evidence shows supportive medical, nutritional, and lifestyle guidance can significantly reduce long-term health risks.',
      advice: [
        'Schedule a preventive visit with a physician to check blood pressure and metabolic markers.',
        'Choose low-impact activities (walking, swimming, cycling) that protect joints.',
        'Focus on small, consistent nutrition and hydration upgrades each week.',
      ],
    };
  }
  return {
    category: 'Obesity (Class III)',
    tone: 'red',
    explanation:
      'Your BMI falls into the Class III Obesity range (40.0 and above). Working with a licensed healthcare team is strongly recommended to find safe, effective, and supportive options.',
    advice: [
      'Consult a healthcare professional for a comprehensive, personalized evaluation.',
      'Monitor key metrics like blood pressure and resting heart rate regularly.',
      'Take gradual steps that feel manageable and compassionate to your body.',
    ],
  };
}

export function calculateBmi(heightCm, weightKg) {
  const h = Number(heightCm);
  const w = Number(weightKg);

  if (!Number.isFinite(h) || h < 50 || h > 250) {
    return { error: 'Height must be between 50 cm and 250 cm.' };
  }
  if (!Number.isFinite(w) || w < 10 || w > 350) {
    return { error: 'Weight must be between 10 kg and 350 kg.' };
  }

  const heightM = h / 100;
  const bmiRaw = w / (heightM * heightM);
  const bmi = Math.round(bmiRaw * 10) / 10;
  const meta = getBmiCategory(bmi);

  const minHealthyKg = Math.round(18.5 * heightM * heightM * 10) / 10;
  const maxHealthyKg = Math.round(24.9 * heightM * heightM * 10) / 10;

  // Percentage along visual scale [14, 42]
  const scalePercent = Math.min(100, Math.max(0, ((bmi - 14) / (42 - 14)) * 100));

  return {
    bmi,
    heightCm: Math.round(h * 10) / 10,
    weightKg: Math.round(w * 10) / 10,
    minHealthyKg,
    maxHealthyKg,
    scalePercent,
    ...meta,
  };
}

/* ----------------------------- Profile Validation ----------------------------- */

export function validateProfileFields({ name, age, gender, heightCm, weightKg }) {
  const errors = {};

  const trimmedName = String(name || '').trim();
  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters long.';
  } else if (trimmedName.length > 60) {
    errors.name = 'Name must be 60 characters or fewer.';
  }

  const ageNum = Number(age);
  if (age === '' || age === null || age === undefined) {
    errors.age = 'Please enter your age.';
  } else if (!Number.isInteger(ageNum) || ageNum < 1 || ageNum > 120) {
    errors.age = 'Please enter a valid whole age between 1 and 120.';
  }

  if (!gender) {
    errors.gender = 'Please select a gender option.';
  }

  const hNum = Number(heightCm);
  if (!Number.isFinite(hNum) || hNum < 50 || hNum > 250) {
    errors.height = 'Enter a valid height (50 – 250 cm / 1 ft 8 in – 8 ft 2 in).';
  }

  const wNum = Number(weightKg);
  if (!Number.isFinite(wNum) || wNum < 10 || wNum > 350) {
    errors.weight = 'Enter a valid weight (10 – 350 kg / 22 – 772 lbs).';
  }

  return errors;
}

/* ----------------------------- Blood Pressure ----------------------------- */

export function evaluateBloodPressure(systolicInput, diastolicInput) {
  const errors = {};
  const sys = Number(systolicInput);
  const dia = Number(diastolicInput);

  if (systolicInput === '' || !Number.isInteger(sys) || sys < 50 || sys > 260) {
    errors.systolic = 'Enter a whole number between 50 and 260 mmHg.';
  }
  if (diastolicInput === '' || !Number.isInteger(dia) || dia < 30 || dia > 160) {
    errors.diastolic = 'Enter a whole number between 30 and 160 mmHg.';
  }
  if (!errors.systolic && !errors.diastolic && sys <= dia) {
    errors.general = 'Systolic (top number) must be higher than diastolic (bottom number).';
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  let result;
  if (sys > 180 || dia > 120) {
    result = {
      category: 'Hypertensive Crisis',
      tone: 'red',
      urgent: true,
      explanation:
        'A reading above 180/120 mmHg is considered critically high. Rest calmly for 5 minutes and re-measure. If still this high—or accompanied by chest pain, shortness of breath, numbness, or vision changes—seek emergency medical care immediately.',
      advice: [
        'Wait 5 minutes seated quietly and repeat the reading to confirm.',
        'Seek urgent medical care if the reading remains above 180/120 mmHg.',
        'Do not ignore warning symptoms like headache, dizziness, or chest discomfort.',
      ],
    };
  } else if (sys >= 140 || dia >= 90) {
    result = {
      category: 'High Blood Pressure (Stage 2)',
      tone: 'red',
      urgent: false,
      explanation:
        'This reading falls in the Stage 2 Hypertension reference range. Repeated readings in this zone warrant prompt evaluation by a qualified healthcare professional.',
      advice: [
        'Track readings morning and evening for a week and share them with your doctor.',
        'Limit dietary sodium, alcohol, and ultra-processed foods.',
        'Do not stop or change prescribed medications without medical guidance.',
      ],
    };
  } else if (sys >= 130 || dia >= 80) {
    result = {
      category: 'High Blood Pressure (Stage 1)',
      tone: 'orange',
      urgent: false,
      explanation:
        'This reading falls in the Stage 1 Hypertension reference range. A single elevated check does not equal a diagnosis, so tracking trends over several days is helpful.',
      advice: [
        'Measure after resting seated for 5 minutes with feet flat and arm supported.',
        'Aim for regular aerobic exercise and a heart-healthy diet rich in produce.',
        'Discuss repeated Stage 1 readings with your healthcare provider.',
      ],
    };
  } else if (sys >= 120 && dia < 80) {
    result = {
      category: 'Elevated',
      tone: 'amber',
      urgent: false,
      explanation:
        'Your systolic pressure is slightly above optimal while diastolic remains normal. Healthy lifestyle habits now can help keep readings from climbing further.',
      advice: [
        'Reduce excess salt and add potassium-rich foods like leafy greens and bananas.',
        'Manage daily stress with sleep, walking, or breathing exercises.',
        'Recheck periodically to observe your typical baseline.',
      ],
    };
  } else if (sys < 90 || dia < 60) {
    result = {
      category: 'Low Blood Pressure',
      tone: 'blue',
      urgent: false,
      explanation:
        'Readings below 90/60 mmHg are lower than average. For some healthy, active people this is normal—but if accompanied by dizziness, fainting, or fatigue, contact a doctor.',
      advice: [
        'Stay well hydrated and rise slowly when standing up from sitting or lying down.',
        'Seek medical attention if you feel faint, confused, or lightheaded.',
        'Record whether symptoms accompany your low readings.',
      ],
    };
  } else {
    result = {
      category: 'Normal',
      tone: 'green',
      urgent: false,
      explanation:
        'Great news—your reading is within the healthy normal adult reference range (below 120/80 mmHg).',
      advice: [
        'Maintain regular physical activity, balanced nutrition, and quality sleep.',
        'Continue checking blood pressure periodically during routine checkups.',
      ],
    };
  }

  return {
    systolic: sys,
    diastolic: dia,
    reading: `${sys}/${dia} mmHg`,
    ...result,
  };
}

/* ----------------------------- Heart Rate ----------------------------- */

export function evaluateHeartRate(bpmInput, ageInput) {
  const errors = {};
  const bpm = Number(bpmInput);
  const hasAge = ageInput !== '' && ageInput !== null && ageInput !== undefined;
  const age = hasAge ? Number(ageInput) : null;

  if (bpmInput === '' || !Number.isInteger(bpm) || bpm < 30 || bpm > 220) {
    errors.bpm = 'Enter a whole number between 30 and 220 bpm.';
  }

  if (hasAge && (!Number.isInteger(age) || age < 1 || age > 120)) {
    errors.age = 'Age must be a whole number between 1 and 120.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  let category;
  let tone;
  let explanation;
  let advice;

  if (bpm < 50) {
    category = 'Low (Bradycardia range)';
    tone = 'blue';
    explanation =
      'A resting heart rate below 50 bpm can be normal for well-trained endurance athletes. However, if you are not highly conditioned or feel dizzy, short of breath, or fatigued, consult a doctor.';
    advice = [
      'Recheck after sitting calmly for 5 minutes.',
      'Seek medical review if paired with dizziness, fainting, or unusual tiredness.',
    ];
  } else if (bpm < 60) {
    category = 'Athletic / Low-Normal';
    tone = 'green';
    explanation =
      'A resting heart rate between 50 and 59 bpm often reflects strong cardiovascular fitness in healthy adults, though some medications can also lower pulse rate.';
    advice: [
      'Ensure you feel energetic and free of lightheadedness.',
      'Share your baseline with a doctor during routine visits.',
    ];
  } else if (bpm <= 100) {
    const subnote =
      bpm <= 75
        ? 'Readings in the 60–75 bpm portion typically reflect calm, efficient cardiovascular function.'
        : 'Readings toward 76–100 bpm are still normal, though hydration, stress, caffeine, or poor sleep can nudge them upward.';
    category = 'Normal Resting';
    tone = 'green';
    explanation = `Your pulse is within the standard adult resting heart rate range (60–100 bpm). ${subnote}`;
    advice = [
      'Consistent aerobic exercise can gradually lower your resting heart rate over time.',
      'Measure first thing in the morning before caffeine for the most consistent baseline.',
    ];
  } else if (bpm <= 120) {
    category = 'Slightly Elevated';
    tone: 'amber';
    explanation =
      'A resting pulse above 100 bpm is faster than average for adults at rest. Temporary causes include stress, dehydration, caffeine, fever, or recent activity.';
    advice: [
      'Rest quietly, sip water, and take a few slow breaths before rechecking.',
      'If your pulse stays above 100 bpm consistently at rest, consult a healthcare professional.',
    ];
  } else {
    category = 'High (Tachycardia range)';
    tone = 'red';
    explanation =
      'A resting heart rate above 120 bpm is notably elevated. If you were not just exercising—especially if you feel chest pain, breathlessness, or dizziness—seek prompt medical attention.';
    advice: [
      'Confirm you are fully at rest and repeat the measurement after 5 minutes.',
      'Seek urgent medical care if accompanied by chest pain, faintness, or shortness of breath.',
    ];
  }

  let zones = null;
  if (hasAge && age >= 10) {
    const maxHr = Math.max(100, 220 - age);
    zones = {
      maxHr,
      light: `${Math.round(maxHr * 0.5)} – ${Math.round(maxHr * 0.6)} bpm`,
      moderate: `${Math.round(maxHr * 0.6)} – ${Math.round(maxHr * 0.7)} bpm`,
      vigorous: `${Math.round(maxHr * 0.7)} – ${Math.round(maxHr * 0.85)} bpm`,
    };
  }

  return {
    bpm,
    age: hasAge ? age : null,
    category,
    tone,
    explanation,
    advice,
    zones,
  };
}

/* ----------------------------- Water Intake ----------------------------- */

export function calculateWaterIntake({ weightKg, activityId, climateId }) {
  const w = Number(weightKg);
  if (!Number.isFinite(w) || w < 10 || w > 350) {
    return { error: 'Please enter a valid weight between 10 kg and 350 kg.' };
  }

  const activity = ACTIVITY_LEVELS.find((a) => a.id === activityId) || ACTIVITY_LEVELS[0];
  const climate = CLIMATE_LEVELS.find((c) => c.id === climateId) || CLIMATE_LEVELS[0];

  // Baseline ~33 mL per kg of body weight (commonly used wellness guideline)
  const baseMl = Math.round(w * 33);
  const totalMl = Math.round((baseMl + activity.bonusMl + climate.bonusMl) / 50) * 50;
  const liters = Math.round((totalMl / 1000) * 100) / 100;
  const flOz = Math.round(totalMl / 29.5735);
  const glasses = Math.round((totalMl / 250) * 10) / 10;

  return {
    weightKg: Math.round(w * 10) / 10,
    activityLabel: activity.label,
    climateLabel: climate.label,
    baseMl,
    activityBonusMl: activity.bonusMl,
    climateBonusMl: climate.bonusMl,
    totalMl,
    liters,
    flOz,
    glasses,
    category: liters >= 3 ? 'High Hydration Need' : liters >= 2.2 ? 'Moderate Goal' : 'Standard Goal',
    tone: 'blue',
  };
}

/* ----------------------------- Health Assessment ----------------------------- */

export function scoreHealthAssessment(answers) {
  const missingIds = HEALTH_QUESTIONS.filter((q) => !answers[q.id]).map((q) => q.id);
  if (missingIds.length > 0) {
    return {
      error: `Please answer all ${HEALTH_QUESTIONS.length} questions (${missingIds.length} remaining).`,
      missingIds,
    };
  }

  const maxScore = HEALTH_QUESTIONS.length * 4;
  const totalRaw = HEALTH_QUESTIONS.reduce((sum, q) => sum + Number(answers[q.id] || 0), 0);
  const percentage = Math.round((totalRaw / maxScore) * 100);

  let category;
  let tone;
  let summary;

  if (percentage >= 85) {
    category = 'Strong Wellness';
    tone = 'green';
    summary =
      'Excellent habits! Your answers show strong consistency across sleep, movement, nutrition, and preventive care.';
  } else if (percentage >= 68) {
    category = 'Good Foundation';
    tone = 'blue';
    summary =
      'You have a solid wellness foundation with a few practical areas where small daily tweaks can elevate how you feel.';
  } else if (percentage >= 50) {
    category = 'Fair — Room to Grow';
    tone = 'amber';
    summary =
      'Several healthy habits are in place, while a few key areas may be draining your energy. Pick one or two small upgrades to focus on first.';
  } else {
    category = 'Needs Attention';
    tone = 'red';
    summary =
      'Your responses suggest several lifestyle areas could use extra care right now. Start small and consider checking in with a healthcare provider.';
  }

  const domainScores = HEALTH_QUESTIONS.map((q) => ({
    id: q.id,
    domain: q.domain,
    score: Number(answers[q.id]),
    max: 4,
    percent: Math.round((Number(answers[q.id]) / 4) * 100),
    tip: q.tip,
  }));

  const recommendations = domainScores
    .filter((d) => d.score <= 2)
    .sort((a, b) => a.score - b.score)
    .slice(0, 4);

  return {
    totalRaw,
    maxScore,
    percentage,
    category,
    tone,
    summary,
    domainScores,
    recommendations,
  };
}
