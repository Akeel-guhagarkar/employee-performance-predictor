import pandas as pd
import numpy as np
import xgboost as xgb
from sklearn.model_selection import train_test_split, GridSearchCV, StratifiedKFold
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.metrics import classification_report, accuracy_score
import joblib
import shap
import os

class PerformancePredictor:
    def __init__(self):
        self.model = None
        self.preprocessor = None
        self.explainer = None
        self.feature_names = None
        
    def prepare_pipeline(self):
        numeric_features = ['Age', 'Tenure_Years', 'Projects_Completed', 'Average_Monthly_Hours', 
                            'Satisfaction_Level', 'Last_Evaluation']
        categorical_features = ['Department', 'Salary_Level', 'Gender', 'Job_Level']
        
        numeric_transformer = Pipeline(steps=[
            ('scaler', StandardScaler())
        ])
        
        categorical_transformer = Pipeline(steps=[
            ('onehot', OneHotEncoder(handle_unknown='ignore'))
        ])
        
        self.preprocessor = ColumnTransformer(
            transformers=[
                ('num', numeric_transformer, numeric_features),
                ('cat', categorical_transformer, categorical_features)
            ])
        
        return self.preprocessor

    def train(self, data_path):
        if not os.path.exists(data_path):
            print(f"Data file {data_path} not found. Generate it first.")
            return
            
        df = pd.read_csv(data_path)
        
        # Features and Target
        X = df.drop(['Employee_ID', 'Name', 'Performance_Score', 'Performance_Category', 'At_Risk'], axis=1)
        y = df['Performance_Category'].map({'Low': 0, 'Medium': 1, 'High': 2})
        
        # Split
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
        
        preprocessor = self.prepare_pipeline()
        
        # Hyperparameter Tuning
        param_grid = {
            'classifier__n_estimators': [100, 200],
            'classifier__max_depth': [3, 5, 7],
            'classifier__learning_rate': [0.01, 0.1]
        }
        
        base_pipeline = Pipeline(steps=[
            ('preprocessor', preprocessor),
            ('classifier', xgb.XGBClassifier(
                random_state=42,
                use_label_encoder=False,
                eval_metric='mlogloss'
            ))
        ])
        
        print("Tuning hyperparameters...")
        cv = StratifiedKFold(n_splits=3, shuffle=True, random_state=42)
        grid_search = GridSearchCV(base_pipeline, param_grid, cv=cv, scoring='accuracy', n_jobs=-1)
        grid_search.fit(X_train, y_train)
        
        self.model = grid_search.best_estimator_
        print(f"Best parameters: {grid_search.best_params_}")
        
        # Evaluation
        y_pred = self.model.predict(X_test)
        print(f"Model Accuracy: {accuracy_score(y_test, y_pred):.4f}")
        print(classification_report(y_test, y_pred))
        
        # Save model
        os.makedirs('models', exist_ok=True)
        joblib.dump(self.model, 'models/performance_model.joblib')
        
        # Prepare SHAP
        # Transform X_train to get feature names after one-hot encoding
        X_train_transformed = self.model.named_steps['preprocessor'].transform(X_train)
        
        # Get feature names
        cat_features = self.model.named_steps['preprocessor'].named_transformers_['cat'].get_feature_names_out(['Department', 'Salary_Level', 'Gender', 'Job_Level'])
        self.feature_names = ['Age', 'Tenure_Years', 'Projects_Completed', 'Average_Monthly_Hours', 'Satisfaction_Level', 'Last_Evaluation'] + list(cat_features)
        
        # Use TreeExplainer for XGBoost component
        print("Initializing SHAP explainer...")
        self.explainer = shap.TreeExplainer(self.model.named_steps['classifier'])
        joblib.dump(self.explainer, 'models/shap_explainer.joblib')
        joblib.dump(self.feature_names, 'models/feature_names.joblib')
        
        return self.model

if __name__ == "__main__":
    predictor = PerformancePredictor()
    predictor.train('data/employee_data.csv')
