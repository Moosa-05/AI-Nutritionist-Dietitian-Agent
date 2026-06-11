from fastapi import APIRouter
from app.schemas import BMIRequest, BMICalculation, NutritionInsight, UserProfilePayload

router = APIRouter()

@router.post('/bmi', response_model=BMICalculation)
def calculate_bmi(payload: BMIRequest):
    height_m = payload.heightCm / 100
    bmi = payload.weightKg / (height_m * height_m)
    if bmi < 18.5:
        category = 'Underweight'
        recommendation = 'Focus on nutrient-dense high-protein meals and moderate exercise.'
    elif bmi < 25:
        category = 'Normal weight'
        recommendation = 'Maintain balanced nutrition with whole foods and hydration.'
    elif bmi < 30:
        category = 'Overweight'
        recommendation = 'Aim for portion control, lean protein, and regular physical activity.'
    else:
        category = 'Obese'
        recommendation = 'Work with your dietitian to reduce refined carbs and support weight loss safely.'

    return {'bmi': round(bmi, 1), 'category': category, 'recommendation': recommendation}

@router.post('/insights', response_model=NutritionInsight)
def nutrition_insights(profile: UserProfilePayload):
    calories = 1800
    if profile.activityLevel == 'High':
        calories = 2300
    elif profile.activityLevel == 'Low':
        calories = 1600

    return {
        'calories': calories,
        'protein': 80,
        'carbohydrates': 210,
        'fat': 60,
        'waterIntake': '2.2 L per day',
    }
