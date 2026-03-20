import pandas as pd
import numpy as np

class PremiumCalculator:
    def __init__(self):
        # In a real scenario, this would load a trained ML model
        # from a .pkl or .onnx file (e.g., Random Forest or XGBoost)
        self.base_premium = 30.0

    def calculate_premium(self, location_risk_score, weather_forecast_score, vehicle_type):
        """
        Calculate dynamic premium based on risk factors.
        """
        modifier = 1.0
        
        # Adjust for location risk (0.0 to 1.0)
        modifier += location_risk_score * 0.2
        
        # Adjust for weather forecast (0.0 to 1.0, where 1.0 means high disruption probability)
        modifier += weather_forecast_score * 0.5
        
        # Vehicle modifiers
        if vehicle_type == 'two_wheeler':
            modifier += 0.1
            
        final_premium = self.base_premium * modifier
        return round(final_premium, 2)

if __name__ == '__main__':
    calculator = PremiumCalculator()
    # Simulated prediction for a risky week
    premium = calculator.calculate_premium(0.8, 0.9, 'two_wheeler')
    print(f"Calculated Premium for the week: ₹{premium}")