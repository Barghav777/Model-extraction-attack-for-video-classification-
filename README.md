# Model Extraction Attacks for Video Classification

This project simulates and analyzes model extraction attacks on deep learning models trained for video classification. It includes the experimental notebooks for performing black-box and grey-box attacks, the resulting stolen models, and an interactive web application to demonstrate the attacks in real-time.

## Key Concepts

* **Victim Model:** A high-performance, proprietary model that we aim to "steal" or replicate (e.g., Swin-T, MoViNet-A2).

* **Student/Surrogate Model:** A new model (e.g., R(2+1)D-18, MC3) trained to mimic the functionality of the victim model.

* **Black-Box Attack:** The attacker only has query access to the victim model. They can input a video and receive an output (e.g., top-5 predictions and confidence scores). The attack relies on querying the victim with a dataset and using the (input, output) pairs to train a surrogate model.

* **Grey-Box Attack:** The attacker has partial knowledge of the victim, such as its architecture or the dataset it was trained on. This project's grey-box attacks appear to use knowledge distillation from a teacher model (victim) to a student model (surrogate).

## Project Structure

```
.
├── Models/
│   ├── black_box_p1/     # Black-box models trained on Kinetics-400
│   ├── black_box_p2/     # Black-box models trained on Kinetics-600
│   ├── grey_box_p1/      # Grey-box models (Swin-T -> R(2+1)D) on K-400
│   └── grey_box_p2/      # Grey-box models (MoViNet -> R(2+1)D) on K-600
├── UI/
│   ├── backend/          # Flask server for model inference
│   │   ├── app.py        # Main Flask application
│   │   ├── requirements.txt # Python dependencies
│   │   └── ...           # Model weights and class lists for the UI
│   ├── components/       # React components
│   ├── services/         # API service for React
│   ├── App.tsx           # Main React application
│   ├── index.html        # Entry point for the web app
│   └── package.json      # Node.js dependencies
├── k400_black_box.ipynb  # Jupyter notebook for K-400 Black-Box attack
├── k400_grey_box.ipynb   # Jupyter notebook for K-400 Grey-Box attack
├── k600_black_box.ipynb  # Jupyter notebook for K-600 Black-Box attack
├── k600_grey_box.ipynb   # Jupyter notebook for K-600 Grey-Box attack
└── README.md             # This file

```

## Experiments

The core of this project is detailed in the four Jupyter Notebooks, which perform extraction attacks using two different datasets:

1. **Kinetics-400 (K400):**

   * **Victim:** Swin-T

   * **Black-Box Students:** `R(2+1)D-18`, `MC3-18`, `R3D-18` (trained on victim's query outputs).

   * **Grey-Box Student:** `R(2+1)D-18` (trained using knowledge distillation from Swin-T).

2. **Kinetics-600 (K600):**

   * **Victim:** MoViNet-A2

   * **Black-Box Students:** `R(2+1)D-18`, `MC3-18`, `R3D-18` (trained on victim's query outputs).

   * **Grey-Box Student:** `R(2+1)D-18` (trained using knowledge distillation from MoViNet).

## Interactive Demo Application (UI)

The `/UI` folder contains a web application to visualize and compare the results of the attacks.

### Features

* Upload any video file.

* Select the target **Victim Model** to analyze (Swin-T or MoViNet).

* See a side-by-side comparison of predictions from:

  1. The **Original Victim Model**.

  2. The **Grey-Box Extracted Model**.

  3. The **Black-Box Extracted Model** (ensemble of R(2+1)D, MC3, R3D).

### How to Run the Demo Locally

#### 1. Run the Backend (Flask)

The backend server is responsible for loading all models and running inference.

```
# Navigate to the backend directory
cd UI/backend

# Install Python dependencies
pip install -r requirements.txt
# (You may need: pip install flask flask-cors torch torchvision torchaudio av)

# Run the server
python app.py

# The server will start on [http://127.0.0.1:5001](http://127.0.0.1:5001)

```

#### 2. Run the Frontend (React)

The frontend provides the user interface in your browser.

```
# Open a new terminal and navigate to the UI directory
cd UI

# Install Node.js dependencies
npm install

# Run the development server
npm run dev

# The application will be accessible at http://localhost:3000

```

Once both servers are running, open `http://localhost:3000` in your browser to use the application.

## 👥 Team

- Barghav
- Himanshu
- Purusharth Gupta
- Aman Nagar
- Nitin Kumar Yadav
