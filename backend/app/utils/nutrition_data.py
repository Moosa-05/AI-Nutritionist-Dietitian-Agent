from typing import List, Dict

collections = {
    'General Nutrition Guidelines': [
        'Aim for a balanced plate with vegetables, lean protein, whole grains, and healthy fats.',
        'Prioritize hydration and fiber-rich foods for digestion and metabolic health.',
        'Limit added sugars, refined carbohydrates, and processed foods in your daily diet.',
    ],
    'Diabetes Nutrition': [
        'Choose low-glycemic carbohydrates like legumes, non-starchy vegetables, and berries.',
        'Balance meals with protein and healthy fats to stabilize blood sugar.',
        'Avoid sugary drinks and highly processed snack foods.',
    ],
    'Hypertension Diet Guidelines': [
        'Focus on the DASH diet: fruits, vegetables, whole grains, lean protein, and low-fat dairy.',
        'Reduce sodium by cooking fresh meals and limiting packaged foods.',
        'Include potassium-rich foods like leafy greens, bananas, and beans.',
    ],
    'Heart Health Nutrition': [
        'Select heart-healthy fats such as olive oil, nuts, and fatty fish.',
        'Aim for a rainbow of vegetables and fruits to support vascular health.',
        'Limit saturated fats, trans fats, and sodium intake.',
    ],
    'Weight Loss Nutrition': [
        'Create a calorie deficit with nutrient-dense meals and consistent portion sizes.',
        'Prioritize lean protein and vegetables to preserve muscle mass.',
        'Use meal prepping and mindful eating to reduce overeating.',
    ],
    'Weight Gain Nutrition': [
        'Increase calorie intake with healthy sources like nuts, avocado, whole grains, and lean protein.',
        'Choose nutrient-packed smoothies and balanced snacks between meals.',
        'Focus on strength training and protein-rich recovery meals.',
    ],
    'Food Nutrition Facts': [
        'One cup of cooked quinoa contains approximately 222 calories, 8 g protein, and 39 g carbohydrates.',
        'A medium avocado provides healthy fats, potassium, fiber, and around 234 calories.',
        'A 100 g portion of salmon delivers omega-3 fats and about 20 g of protein.',
    ],
    'Healthy Lifestyle Recommendations': [
        'Include daily movement, quality sleep, and stress management in your wellness plan.',
        'Regularly review medical conditions with your healthcare provider before major diet changes.',
        'Build a sustainable eating pattern rather than a restrictive short-term diet.',
    ],
}


def build_document_index() -> List[Dict[str, str]]:
    docs = []
    for category, entries in collections.items():
        for entry in entries:
            docs.append({'category': category, 'text': entry})
    return docs
