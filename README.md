# 🌌 AI-Powered Employee Performance Intelligence System

An ultra-modern, high-performance SaaS application designed for CEO-level HR analytics and predictive workforce intelligence.

## 🚀 Key Features

- **Intelligence Hub (Dashboard)**: Real-time KPIs with animated counters and glassmorphism design.
- **Advanced Data Visualization**: Interactive 3D Pie Charts, Departmental Efficiency Bar Graphs, and Predictive Trajectory Lines using Recharts.
- **Explainable AI (XAI)**: Deep employee analysis using **SHAP (SHapley Additive exPlanations)** to reveal "Why" the AI predicted a specific performance level.
- **Risk Intelligence**: Automated detection of "At Risk" employees based on burnout patterns (high hours + low satisfaction).
- **Fairness & Bias Dashboard**: Algorithmic auditing for demographic parity across gender and departments.
- **Smart Recommendations**: Context-aware AI-generated action plans for every employee.

## 🛠️ Tech Stack

### Frontend
- **React 19** + **Vite**
- **Tailwind CSS 4.0** (Modern Styling)
- **Framer Motion** (Premium Animations)
- **Recharts** (Interactive Visualizations)
- **Lucide React** (Iconography)

### Backend
- **FastAPI** (High-performance API)
- **XGBoost** (Predictive ML Model)
- **SHAP** (Model Explainability)
- **Scikit-learn** (ML Pipeline & Preprocessing)
- **Pandas/NumPy** (Data Engineering)

## 📂 Project Structure

```text
├── backend/
│   ├── main.py            # FastAPI Application & Endpoints
│   ├── ml_pipeline.py     # XGBoost Training & SHAP Integration
│   ├── generate_data.py   # Synthetic Data Generator
│   └── requirements.txt   # Python Dependencies
├── frontend/
│   ├── src/
│   │   ├── components/    # Glassmorphism Components (GlassCard, KPICard, etc.)
│   │   ├── pages/         # Dashboard, Analytics, Fairness Pages
│   │   ├── App.jsx        # Layout & Navigation
│   │   └── index.css      # Design System & Global Styles
│   └── package.json
├── data/
│   └── employee_data.csv  # Generated Dataset
└── models/
    ├── performance_model.joblib # Saved XGBoost Pipeline
    └── shap_explainer.joblib    # Saved SHAP Explainer
```

## 🚦 Getting Started

1. **Backend**:
   ```bash
   cd backend
   pip install -r requirements.txt
   python generate_data.py
   python ml_pipeline.py
   python main.py
   ```

2. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. Open `http://localhost:5173` to experience the intelligence hub.

---
Built with ❤️ by Antigravity
