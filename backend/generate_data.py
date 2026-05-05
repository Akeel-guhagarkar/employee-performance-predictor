import pandas as pd
import numpy as np
import os

def generate_synthetic_data(num_employees=800):
    np.random.seed(42)
    
    departments = ['Engineering', 'Sales', 'HR', 'Marketing', 'Product', 'Finance', 'Operations']
    job_levels = ['Junior', 'Senior', 'Lead', 'Director']
    genders = ['Male', 'Female', 'Non-binary']
    
    data = {
        'Employee_ID': [f'EMP{1000+i}' for i in range(num_employees)],
        'Name': [
            f"{np.random.choice(['Alex', 'Jordan', 'Taylor', 'Casey', 'Riley', 'Morgan', 'Quinn', 'Skyler'])} {np.random.choice(['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis'])}" 
            for i in range(num_employees)
        ],
        'Department': np.random.choice(departments, num_employees),
        'Job_Level': np.random.choice(job_levels, num_employees, p=[0.4, 0.35, 0.15, 0.1]),
        'Gender': np.random.choice(genders, num_employees, p=[0.48, 0.48, 0.04]),
        'Age': np.random.randint(22, 60, num_employees),
        'Tenure_Years': np.random.uniform(0.5, 15, num_employees).round(1),
        'Projects_Completed': np.random.randint(2, 30, num_employees),
        'Average_Monthly_Hours': np.random.randint(140, 280, num_employees),
        'Satisfaction_Level': np.random.uniform(0.1, 1.0, num_employees).round(2),
        'Last_Evaluation': np.random.uniform(0.3, 1.0, num_employees).round(2),
        'Salary_Level': np.random.choice(['Low', 'Medium', 'High'], num_employees, p=[0.4, 0.45, 0.15]),
        'Promotion_Last_5Years': np.random.choice([0, 1], num_employees, p=[0.88, 0.12]),
        'Work_Accidents': np.random.choice([0, 1], num_employees, p=[0.92, 0.08]),
    }
    
    df = pd.DataFrame(data)
    
    # Advanced logic for Performance Score
    # Highly influenced by Evaluation, Satisfaction, and Projects
    # Some bias injected for testing Fairness Dashboard (e.g., subtle gender/level differences)
    
    # Base performance
    norm_projects = df['Projects_Completed'] / 30
    norm_hours = (df['Average_Monthly_Hours'] - 140) / 140
    
    perf_score = (
        0.35 * df['Last_Evaluation'] +
        0.25 * df['Satisfaction_Level'] +
        0.20 * norm_projects +
        0.10 * norm_hours +
        0.10 * (df['Promotion_Last_5Years'] * 0.5 + 0.5)
    )
    
    # Inject subtle bias for Fairness Dashboard demonstration
    # Let's say Director level has slightly higher evaluation on average due to role complexity
    df.loc[df['Job_Level'] == 'Director', 'Last_Evaluation'] += 0.05
    
    # Final score with noise
    df['Performance_Score'] = (perf_score * 100 + np.random.normal(0, 5, num_employees)).clip(0, 100).round(2)
    
    # Categorization
    df['Performance_Category'] = pd.cut(
        df['Performance_Score'], 
        bins=[0, 50, 80, 100], 
        labels=['Low', 'Medium', 'High']
    )
    
    # Risk Factor
    # At risk if low satisfaction + high hours OR very low performance
    df['At_Risk'] = (
        ((df['Satisfaction_Level'] < 0.35) & (df['Average_Monthly_Hours'] > 240)) | 
        (df['Performance_Score'] < 45) |
        ((df['Tenure_Years'] > 3) & (df['Promotion_Last_5Years'] == 0) & (df['Satisfaction_Level'] < 0.4))
    )
    df['At_Risk'] = df['At_Risk'].astype(int)
    
    # Create History for line graphs (simulated)
    # This will be used in the Line Graph -> Performance trends over time
    # For simplicity, we just save this main data. The frontend can simulate history or we can add history columns.
    
    os.makedirs('data', exist_ok=True)
    df.to_csv('data/employee_data.csv', index=False)
    print(f"Generated {num_employees} employee records in data/employee_data.csv")

if __name__ == "__main__":
    generate_synthetic_data()
