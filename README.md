Model Extraction Attack for Video Classification

This project implements efficient model extraction attacks on video classification models in both black-box and grey-box settings. It includes the core research notebooks for the attacks and an interactive web application to simulate and visualize the results. This work was developed as part of a Bosch research challenge [cite: README.md].

The primary goal is to demonstrate strategies that extract video-based models with 99% fewer queries compared to previous methods while achieving superior extraction accuracy [cite: README.md].

📋 Key Features

Dual Attack Settings: Implements both Black-Box (query-only) and Grey-Box (limited knowledge) attack methodologies [cite: README.md].

Target Models: The attacks are designed to target two primary victim models:

Video Swin-T on the Kinetics-400 dataset [cite: README.md, UI/App.tsx, k400_black_box.ipynb, k400_grey_box.ipynb].

MoViNet-A2-Base on the Kinetics-600 dataset [cite: README.md, UI/App.tsx, k600_black_box.ipynb, k600_grey_box.ipynb].

Interactive Web UI: A React + Python-based web application allows users to upload a video, select a victim model, and see a side-by-side comparison of the original model's predictions versus the extracted student models' predictions [cite: UI/App.tsx, UI/backend/app.py, UI/metadata.json].

Advanced Attack Techniques:

Black-Box: Utilizes modern text-to-video models for synthetic data generation, combined with Active Learning (using epistemic and aleatoric uncertainty) and Adversarial Refinement to achieve query efficiency [cite: README.md, k400_black_box.ipynb, k600_black_box.ipynb].

Grey-Box: Employs a semi-supervised approach by training a surrogate model (EfficientNet-B0 + GRU) on a small labeled dataset and distilling knowledge from the victim using a combined Cross Entropy and KL Divergence loss [cite: README.md, k400_grey_box.ipynb].

🔧 Technical Approach

Grey-Box Attack

Dataset Preparation: A combined dataset (e.g., Kinetics 5% + UCF101) is used. The victim model is queried to get soft labels for this dataset [cite: k400_grey_box.ipynb, k600_grey_box.ipynb].

Surrogate Model Training: A surrogate LRCN (Long-term Recurrent Convolutional Network) model is trained.

Spatial Features: Extracted using EfficientNet-B0 [cite: k400_grey_box.ipynb].

Temporal Features: Extracted using a 2-layer GRU [cite: k400_grey_box.ipynb].

Loss Function: A combined distillation loss is used to train the surrogate:
Loss = α * (Cross Entropy) + (1 - α) * (KL Divergence) [cite: README.md, k400_grey_box.ipynb].

Black-Box Attack

Dataset Generation (Query-Free):

A 100% synthetic video dataset is generated using the ModelScope 1.7B text-to-video model [cite: README.md, k400_black_box.ipynb].

This is augmented (temporal, photometric, geometric, noise) to create the final dataset (e.g., 4000 videos for Swin-T, 6000 for MoViNet) [cite: README.md, k400_black_box.ipynb, k600_black_box.ipynb].

Phase 1: Initial Seeding:

A small portion (e.g., 10%) of the synthetic dataset is queried to get labels from the victim model [cite: README.md, k400_black_box.ipynb].

Three student models are trained on these labels:

(2+1)D CNN (r2plus1d_18) [cite: k400_black_box.ipynb, Models/black_box_p1/r2plus1d_18_best.pth]

Mixed Conv CNN (mc3_18) [cite: k400_black_box.ipynb, Models/black_box_p1/mc3_18_best.pth]

3D CNN (r3d_18) [cite: k400_black_box.ipynb, Models/black_box_p1/r3d_18_best.pth]

Phase 2: Active Learning:

The unqueried data pool (remaining 90%) is iteratively sampled [cite: README.md, k400_black_box.ipynb].

A candidate batch is selected, and uncertainty scores are calculated for each sample:

Epistemic Uncertainty (E): Measures the disagreement among the student models.

Aleatoric Uncertainty (A): Measures the victim's own uncertainty (e.g., entropy of predictions on augmented copies).

Composite Score: 0.5 * E + 0.5 * A

The top-k highest-scoring samples are queried from the victim model and added to the training set to retrain the students [cite: README.md, k400_black_box.ipynb].

Phase 3: Adversarial Refinement:

Adversarial examples are generated from confident samples (using GEO-TRAP) to find decision boundaries.

These new samples are queried and used for final fine-tuning [cite: README.md].

📂 Project Structure

.
├── Models/                     # Trained student model weights (.pth)
│   ├── black_box_p1/           # Black-box models for Kinetics-400
│   ├── black_box_p2/           # Black-box models for Kinetics-600
│   ├── grey_box_p1/            # Grey-box model for Kinetics-400
│   └── grey_box_p2/            # Grey-box model for Kinetics-600
│
├── UI/                         # Source for the interactive web application
│   ├── backend/                # Python (Flask) backend
│   │   ├── app.py              # Main backend server logic
│   │   ├── main.py             # Model inference logic
│   │   ├── *.pth               # Model weights used by the UI
│   │   ├── *.txt               # Class label files
│   │   └── requirements.txt    # Backend Python dependencies
│   │
│   ├── components/             # React components (Header, VideoUploader, etc.)
│   ├── services/               # Frontend API service
│   ├── App.tsx                 # Main React application component
│   ├── index.html              # Entry point for the web app
│   ├── package.json            # Frontend (NPM) dependencies
│   └── vite.config.ts          # Vite configuration
│
├── k400_black_box.ipynb        # Jupyter notebook for K400 Black-Box attack
├── k400_grey_box.ipynb         # Jupyter notebook for K400 Grey-Box attack
├── k600_black_box.ipynb        # Jupyter notebook for K600 Black-Box attack
├── k600_grey_box.ipynb         # Jupyter notebook for K600 Grey-Box attack
└── README.md                   # Project overview (this file)


🚀 Installation and Usage

You can interact with this project in two ways: by running the research notebooks or by launching the interactive UI.

1. Running the Research Notebooks

The core attack logic is contained in the Jupyter Notebooks (.ipynb files).

Prerequisites:

Python 3.x

Jupyter Notebook or Jupyter Lab

PyTorch, TorchVision

av, decord, pytorchvideo, ignite

Installation:
The notebooks contain pip install commands for their specific dependencies. It is recommended to run them in a virtual environment.

# Example dependencies from notebooks:
pip install torch torchvision --index-url [https://download.pytorch.org/whl/cu121](https://download.pytorch.org/whl/cu121)
pip install numpy==1.23.5
pip install pytorch-ignite==0.4.13
pip install av decord pytorchvideo
pip install git+[https://github.com/Atze00/MoViNet-pytorch.git](https://github.com/Atze00/MoViNet-pytorch.git)


Usage:
Open and run the cells in the desired notebook (e.g., k400_black_box.ipynb) in a Jupyter environment.

2. Running the Interactive UI

The UI directory contains a standalone React + Python application.

Prerequisites:

Node.js and npm

Python 3.x and pip

1. Install Backend Dependencies:

# Navigate to the backend directory
cd UI/backend

# Install Python packages
pip install -r requirements.txt


2. Install Frontend Dependencies:

# Navigate to the UI (frontend) directory
cd UI

# Install Node.js packages
npm install


3. Run the Application:
The UI README.md suggests running the frontend dev server [cite: UI/README.md]. The backend (app.py) would need to be run separately (e.g., flask --app app run).

# From the UI/ directory
npm run dev


This will start the React frontend. Access the application in your browser, typically at http://localhost:3000.

👥 Team

Purushartha Gupta

Himanshu

D Barghav

Nitin Kumar Yadav

Aman Nagar

[cite: README.md]

⚠️ Ethical Considerations

Important: This code is provided for research and educational purposes only. Model extraction attacks may violate the terms of service of machine learning APIs and could be illegal in some jurisdictions. The users of this code are responsible for ensuring their use complies with all applicable laws and ethical guidelines [cite: README.md].
