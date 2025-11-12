# Model Extraction Attack for Video Classification

A comprehensive implementation of model extraction attacks targeting video classification models using knowledge distillation and adversarial techniques.

## 📋 Overview

This repository contains an end-to-end implementation of model extraction attacks on video classification models. Model extraction (also known as model stealing) aims to create a surrogate model that replicates the functionality of a victim model by querying it and using the outputs to train a clone model.

### Key Features

- **Black-box Attack Implementation**: Extract model knowledge using only API access
- **Knowledge Distillation**: Train surrogate models using victim model predictions
- **Video Generation**: Synthetic video generation for query optimization
- **Multiple Architectures**: Support for various video classification models (ViViT, MoViNet, Swin Transformer)
- **Data-free Extraction**: Techniques for extracting models without access to training data

## 🚀 Installation

### Prerequisites

- Python 3.8+
- PyTorch 1.10+
- CUDA (for GPU acceleration)

### Setup
```bash
# Clone the repository
git clone https://github.com/Barghav777/Model-extraction-attack-for-video-classification.git
cd Model-extraction-attack-for-video-classification

# Install dependencies
pip install -r requirements.txt

# Or install from source
pip install -e .
```

## 📁 Project Structure
```
.
├── models/                 # Model architectures
│   ├── teacher.py         # Victim model implementations
│   └── student.py         # Surrogate model implementations
├── attacks/               # Attack implementations
│   ├── blackbox.py       # Black-box extraction
│   └── greybox.py        # Grey-box extraction
├── generators/            # Video generation modules
│   └── generator.py      # Synthetic video generator
├── train/                 # Training scripts
│   └── train_loop.py     # Main training loop
├── utils/                 # Utility functions
├── config/                # Configuration files
├── data/                  # Data loading and preprocessing
└── main.py               # Main execution script
```

## 🎯 Usage

### Basic Usage
```python
from attacks import ModelExtraction
from models import VictimModel, SurrogateModel

# Load victim model (teacher)
victim = VictimModel.load('path/to/victim/model')

# Initialize surrogate model (student)
surrogate = SurrogateModel(num_classes=400)

# Perform model extraction
extractor = ModelExtraction(
    victim=victim,
    surrogate=surrogate,
    query_budget=10000
)

# Train the surrogate model
extractor.extract()
```

### Training from Command Line
```bash
# Black-box attack
python main.py --mode blackbox \
               --victim swin_transformer \
               --surrogate resnet3d \
               --dataset kinetics400 \
               --queries 10000

# Grey-box attack with synthetic data
python main.py --mode greybox \
               --victim movinet \
               --surrogate mobilenet3d \
               --use-generator \
               --epochs 50
```

## 🔧 Configuration

Edit `config/config.yaml` to customize:
```yaml
victim:
  model: 'swin_transformer'
  checkpoint: 'path/to/checkpoint.pth'

surrogate:
  model: 'resnet3d'
  pretrained: true

attack:
  query_budget: 10000
  batch_size: 32
  loss_function: 'kl_divergence'

data:
  dataset: 'kinetics400'
  num_classes: 400
  video_length: 16
```

## 📊 Supported Models

### Victim Models (Teacher)
- Video Swin Transformer
- ViViT (Video Vision Transformer)
- MoViNet (Mobile Video Networks)
- SlowFast Networks
- I3D (Inflated 3D ConvNet)

### Surrogate Models (Student)
- ResNet3D
- MobileNet3D
- R(2+1)D
- Custom lightweight architectures

## 📈 Results

Performance on Kinetics-400 dataset:

| Attack Type | Queries | Accuracy | Fidelity |
|------------|---------|----------|----------|
| Black-box  | 10K     | 68.5%    | 92.3%    |
| Black-box  | 50K     | 72.1%    | 95.7%    |
| Grey-box   | 10K     | 71.3%    | 94.1%    |

*Accuracy: Performance on true labels | Fidelity: Agreement with victim model*

## 🔬 Methods

### Knowledge Distillation
The surrogate model learns by minimizing the difference between its output logits and the victim model's predictions:
```
L = α * L_KD(y_student, y_teacher) + (1-α) * L_CE(y_student, y_true)
```

### Query Optimization
- Active learning strategies for efficient querying
- Uncertainty-based sample selection
- Diversity sampling to maximize coverage

### Synthetic Data Generation
- GAN-based video synthesis
- Frame stacking with affine transformations
- Temporal coherence enforcement

## 📚 Datasets

Supported datasets:
- **Kinetics-400/600**: Large-scale video classification
- **UCF-101**: Action recognition
- **HMDB-51**: Human motion database
- **Something-Something V2**: Temporal reasoning

Download instructions and preprocessing scripts are provided in `data/README.md`.

## ⚙️ Advanced Features

### Custom Loss Functions
```python
from torch import nn

class CustomKDLoss(nn.Module):
    def __init__(self, temperature=3.0, alpha=0.7):
        super().__init__()
        self.temperature = temperature
        self.alpha = alpha
    
    def forward(self, student_logits, teacher_logits, labels):
        # Your custom loss implementation
        pass
```

### Query Budget Management
```python
extractor = ModelExtraction(
    victim=victim,
    surrogate=surrogate,
    query_budget=10000,
    query_strategy='entropy'  # Options: 'random', 'entropy', 'margin'
)
```

## 🛡️ Defense Mechanisms

This repository also includes implementations of defense strategies:
- Prediction poisoning
- Output perturbation
- API rate limiting simulation
- Watermarking techniques

## 📖 Citation

If you use this code in your research, please cite:
```bibtex
@misc{model-extraction-video,
  author = {Barghav777},
  title = {Model Extraction Attack for Video Classification},
  year = {2024},
  publisher = {GitHub},
  url = {https://github.com/Barghav777/Model-extraction-attack-for-video-classification}
}
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## ⚠️ Ethical Considerations

**Important**: This code is provided for research and educational purposes only. Model extraction attacks may violate terms of service of ML APIs and could be illegal in some jurisdictions. Users are responsible for ensuring their use complies with applicable laws and ethical guidelines.

## 👥 Team

- Barghav
- Himanshu
- Purushartha Gupta
- Aman Nagar
- Nitin Kumar Yadav

## 🙏 Acknowledgments

- Based on research in model extraction and knowledge distillation
- Video models from timm and torchvision
- Inspired by works on data-free model extraction
- Special thanks to the open-source ML community

## 📚 References

1. [ViViT: A Video Vision Transformer](https://arxiv.org/abs/2103.15691)
2. [MoViNets: Mobile Video Networks](https://arxiv.org/abs/2103.11511)
3. [Swin Transformer](https://arxiv.org/abs/2103.14030)
4. [Data-Free Model Extraction](https://arxiv.org/abs/2011.14779)
5. [Stealing Machine Learning Models via Prediction APIs](https://arxiv.org/abs/1609.02943)
