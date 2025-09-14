# 🔗 Crypto Fund Flow Visualizer

![React](https://img.shields.io/badge/React-18.2.0-blue?style=for-the-badge&logo=react)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.0-38B2AC?style=for-the-badge&logo=tailwind-css)
![AI Powered](https://img.shields.io/badge/AI%20Powered-Fireworks%20AI-purple?style=for-the-badge)
![Multi-Blockchain](https://img.shields.io/badge/Multi--Blockchain-Support-orange)



Live :  https://crypto-fund-flow.vercel.app

**AI-Powered Blockchain Analytics Tool for Cryptocurrency Transaction Analysis**

[Demo](#-demo) - [Features](#-features) - [Installation](#-installation) - [Usage](#-usage) - [API Setup](#-api-setup) - [Contributing](#-contributing)

---

## 📖 Table of Contents
- [Overview](#-overview)
- [Demo](#-demo)
- [Features](#-features)
- [Technologies Used](#-technologies-used)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [API Setup](#-api-setup)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [Components](#-components)
- [Configuration](#️-configuration)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [License](#-license)
- [Support](#-support)

---

## 🌟 Overview
The **Crypto Fund Flow Visualizer** is a comprehensive React-based web application that provides real-time blockchain transaction analysis and visualization. It combines powerful APIs with AI-driven insights to help users understand cryptocurrency fund flows, detect suspicious activities, and assess risk profiles of wallet addresses across multiple blockchain networks.

### Key Capabilities
- **Real-time Blockchain Data**: Fetches live transaction data from the Etherscan API.
- **Interactive Visualizations**: SVG-based transaction flow diagrams with clickable nodes.
- **AI-Powered Analysis**: Intelligent summaries using Fireworks AI.
- **Multi-Blockchain Support**: Ethereum, Polygon, BSC, and Sepolia testnet.
- **Risk Assessment**: Automated risk scoring based on transaction patterns.
- **Exchange Detection**: Identifies interactions with known cryptocurrency exchanges.

---

## 🎬 Demo
### Live Application Features
- **🔍 Wallet Analysis**: Enter any Ethereum-compatible wallet address.
- **📊 Transaction Visualization**: Interactive flow charts showing fund movements.
- **🤖 AI Insights**: Smart analysis of transaction patterns and risk factors.
- **📱 Responsive Design**: Works seamlessly on desktop and mobile devices.
- **🎯 Risk Scoring**: Automated assessment of wallet risk levels.
- **📋 One-Click Copy**: Easy address copying functionality.

---

## ✨ Features
### 🔐 Security & Privacy
- **Client-side Processing**: All analysis happens in your browser.
- **API Key Management**: Secure local storage of API credentials.
- **No Data Retention**: No transaction data is stored on servers.

### 🌐 Multi-Blockchain Support
- **Ethereum Mainnet**: Full transaction analysis.
- **Polygon Network**: MATIC token transactions.
- **Binance Smart Chain**: BNB ecosystem analysis.
- **Sepolia Testnet**: Development and testing support.

### 📊 Advanced Analytics
- **Transaction Pattern Recognition**: Identifies unusual spending behaviors.
- **Exchange Interaction Tracking**: Monitors CEX/DEX interactions.
- **Risk Assessment Algorithms**: Multi-factor risk scoring.
- **Historical Analysis**: Timeline-based transaction tracking.

### 🎨 User Experience
- **Glass Morphism UI**: Modern, elegant interface design.
- **Dark Theme**: Easy on the eyes for extended use.
- **Responsive Layout**: Optimized for all screen sizes.
- **Interactive Elements**: Hover effects and smooth animations.

---

## 🛠 Technologies Used
- **Frontend Framework**: React 18.2+
- **Styling**: Tailwind CSS, Custom CSS
- **Typography**: Inter Font
- **Data Visualization**: SVG
- **APIs**: Etherscan V2 API, Fireworks AI API
- **State Management**: React Hooks (useState, useEffect, useRef), Local Storage

---

## 📋 Prerequisites
- **Node.js**: version 14.0 or higher
- **npm** or **yarn**
- **Git** (optional)
- **Modern Web Browser** (Chrome, Firefox, Safari, Edge)
- **API Keys**:
  - **Etherscan V2 API Key** (Required) - [Get Free Key](https://etherscan.io/apis)
  - **Fireworks AI API Key** (Optional) - [Get Free Key](https://fireworks.ai/)

---

## 🚀 Installation

### Method 1: Clone Repository
```bash
# Clone the repository
git clone https://github.com/your-username/crypto-fund-flow-visualizer.git

# Navigate to project directory
cd crypto-fund-flow-visualizer

# Install dependencies
npm install

# Start development server
npm start
```

---

## 🔑 API Setup

1.  **Etherscan V2 API Key (Required)**
    - Visit [Etherscan.io](https://etherscan.io/apis).
    - Create a free account or sign in.
    - Navigate to the "API Keys" section.
    - Generate a new **V2 Multichain API Key**.
    - Copy the API key and enter it in the app's "API Configuration" section.
    > **Important**: You must use V2 keys for multi-blockchain support.

2.  **Fireworks AI API Key (Optional)**
    - Visit [Fireworks.ai](https://fireworks.ai/).
    - Sign up for a free account.
    - Navigate to the API section and generate a new key.
    - Copy the API key and enter it in the app's "API Configuration" section.
    > **Note**: AI summaries require this key. Basic analysis works without it.

---

## 💻 Usage

1.  **Launch Application:**
    ```bash
    npm start
    ```
    Navigate to `http://localhost:3000`.

2.  **Configure API Keys:**
    - Enter your Etherscan V2 API key (required).
    - Optionally, add your Fireworks AI key for AI summaries.

3.  **Analyze a Wallet:**
    - Enter a valid Ethereum wallet address.
    - Select the blockchain network.
    - Choose a transaction limit (10-100).
    - Click "Analyze Real Data".

---

## 📁 Project Structure

```text
crypto-fund-flow-visualizer/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── APIConfiguration.jsx
│   │   ├── InputForm.jsx
│   │   ├── VisualizationCard.jsx
│   │   └── AnalyticsCard.jsx
│   ├── utils/
│   │   ├── api.js
│   │   ├── constants.js
│   │   └── helpers.js
│   ├── App.jsx
│   └── index.js
├── package.json
└── README.md
```

-----

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the root directory:

```text
# Optional: Set default API endpoints
REACT_APP_ETHERSCAN_BASE_URL=https://api.etherscan.io/v2/api
REACT_APP_FIREWORKS_BASE_URL=https://api.fireworks.ai/inference/v1

# Optional: Set app metadata
REACT_APP_NAME=Crypto Fund Flow Visualizer
REACT_APP_VERSION=1.0.0
```

### Customization

You can customize networks, known exchange addresses, and risk scoring logic by editing the files in `src/utils/`.

-----

## 🐛 Troubleshooting

  - **Invalid API Key**: Ensure you are using an Etherscan V2 key and it's entered correctly.
  - **Network Error**: Check your internet connection and any firewall/proxy settings.
  - **Rate Limiting**: You may have hit the API rate limit. Wait a moment before trying again.

-----

## 🤝 Contributing

We welcome contributions! Please fork the repository, create a new feature branch, and submit a pull request.

1.  Fork the repository.
2.  Create a new branch: `git checkout -b feature/your-feature-name`
3.  Make your changes and commit them: `git commit -m "feat: add your feature description"`
4.  Push to your branch: `git push origin feature/your-feature-name`
5.  Create a pull request.

-----

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for details.

```text
MIT License

Copyright (c) 2025 Crypto Fund Flow Visualizer

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

-----

## 🙏 Acknowledgments

  - **Etherscan** - For their comprehensive blockchain data API.
  - **Fireworks AI** - For AI-powered transaction analysis.
  - **React Team** - For the amazing React framework.
  - **Tailwind CSS** - For the utility-first CSS framework.

-----

## 📞 Support

  - **Email**: `kuswanthkumar0@gmail.com`
  - **Twitter**: `kuswanth_`
  - **Discord**: `god0zilla`



-----

⭐ Star this repo if it helped you! ⭐  
Made with ❤️ by Godzilla 
<a href="#-crypto-fund-flow-visualizer">🔝 Back to Top</a>

