# Model Extraction Attack for Video Classification

Implementation of efficient model extraction attacks on video classification models in black-box and grey-box settings, developed as part of Bosch's research challenge.

## 📋 Overview

This project develops efficient strategies to extract video-based models with **99% fewer queries** compared to previous methods while achieving **superior extraction accuracy**.

### Target Models

- **Video Swin-T Model** - Action Classification on Kinetics-400 dataset
- **MoViNet-A2-Base Model** - Video Classification on Kinetics-600 dataset

### Attack Settings

- **Black-Box**: The attacker imitates the model using only input-output queries, with no insight into its data or architecture
- **Grey-Box**: The attacker has limited internal knowledge (like partial data or model hints), enabling semi-supervised imitation for closer alignment

## 🎯 Key Results

Our approach outperforms the 2021 winning method in two critical areas:

### Massive Query Efficiency (Over 99% reduction)
- **Previous methods**: 1M - 4M queries
- **Our method**: 4k - 33k queries
- **Why?** We replaced query-intensive GANs with modern text-to-video models

### Superior Extraction Accuracy
- **Previous (Black-box)**: 0.84% Top-1
- **Our method (Black-box)**: 4.48% Top-1
- **Why?** Leveraged modern (post-2021) text-to-video models for higher-quality synthetic data

**In short: Our method is faster, more cost-effective, and more accurate.**

## 🔧 Technical Approach

### Grey-Box Attack

**Phase 1: Dataset Preparation**
- Combine Kinetics (5% dataset) + UCF101
- Query the victim model for labels
- Create final training dataset

**Phase 2: Training**
- Extract spatial features using EfficientNet-B0
- Extract temporal features using 2-layer GRU
- Train with combined loss: `α * (Cross Entropy) + (1 - α) * KL Divergence`

### Black-Box Attack

**Dataset Generation**
- Use ModelScope 1.7B text-to-video generator
- Generate 2 prompts per class
- Parameters: 16 frames, 25 steps, 8 FPS
- Generate 100% synthetic video dataset:
  - Swin-T: 800 videos
  - MoViNet: 1200 videos

**Data Augmentation**
- Temporal augmentation
- Photometric augmentations
- Geometric augmentation
- Gaussian noise

**Final Dataset After Augmentation**
- Swin-T: 4000 videos
- MoViNet: 6000 videos

**Phase 1: Initial Seeding**
- Query victim on 100% of dataset
- Train three seeded student models:
  - (2+1)D CNN
  - Mixed Conv CNN
  - 3D CNN
- Use 10% of dataset for initial training

**Phase 2: Active Learning** (Uses 80% of query budget)
- Start with unqueried data pool (90% of dataset)
- Select candidate batch (5% of dataset)
- Calculate uncertainty scores:
  - Epistemic Uncertainty (E)
  - Aleatoric Uncertainty (A)
  - Composite Score = 0.5 * E + 0.5 * A
- Choose top-k scores
- Query victim and retrain student models
- Loop until top-k scores exceed threshold

**Phase 3: Adversarial Refinement**
- Select confident samples
- Generate adversarial examples using GEO-TRAP
- Query victim model
- If label flips, store in new dataset
- Train final student models
- Loop until query budget is exhausted

## 🚀 Installation
```bash
# Clone the repository
git clone https://github.com/Barghav777/Model-extraction-attack-for-video-classification.git
cd Model-extraction-attack-for-video-classification

# Install dependencies
pip install -r requirements.txt
```

## 📊 Architecture

### Grey-Box Model Architecture
```
Input Video → Spatial Features (EfficientNet-B0) → Temporal Features (2-layer GRU) → FC Classification Head → Predictions
```

### Black-Box Student Models
- (2+1)D CNN
- Mixed Conv CNN
- 3D CNN

## 📚 References

1. Zhao, K., Li, L., Ding, K., Gong, N. Z., Zhao, Y., & Dong, Y. (2025). A Systematic Survey of Model Extraction Attacks and Defenses: State-of-the-Art and Perspectives.

2. Orekondy, T., Schiele, B., & Fritz, M. (2018). Knockoff Nets: Stealing Functionality of Black-Box Models.

3. Chandrasekaran, V., Chaudhuri, K., Jha, S., & Yan, S. Exploring Connections Between Active Learning and Model Extraction.

4. Pal, S., Gupta, Y., Shukla, A., Kanade, A., Shevade, S., & Ganapathy, V. (2020). ActiveThief: Model Extraction Using Active Learning and Unannotated Public Data.

5. Somnath Sendhil Kumar, Yuvaraj Govindarajulu, Pavan Kulkarni, Manojkumar Parmar. VIDMoDEX: Interpretable and Efficient Black Box Model Extraction for High-Dimensional Spaces.

## 👥 Team

- **Purushartha Gupta**
- **Himanshu**
- **D Barghav**
- **Nitin Kumar Yadav**
- **Aman Nagar**

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚠️ Ethical Considerations

**Important**: This code is provided for research and educational purposes only. Model extraction attacks may violate terms of service of ML APIs and could be illegal in some jurisdictions. Users are responsible for ensuring their use complies with applicable laws and ethical guidelines.

## 📧 Contact

For questions or collaboration opportunities, please open an issue in this repository.
