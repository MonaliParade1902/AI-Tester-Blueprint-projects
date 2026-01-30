# 🚀 Selenium to Playwright Local LLM Converter

A state-of-the-art tool for migrating legacy Selenium Java test suites to modern Playwright TypeScript using local Large Language Models (LLMs). This project is built using the **B.L.A.S.T. Protocol** and the **A.N.T. 3-Layer Architecture**.

## 📊 System Architecture

```mermaid
graph TD
    User([User]) -->|Pastes Java Code| UI[React/Vite Frontend]
    UI -->|API Request| BE[FastAPI Backend]
    
    subgraph Local LLM Layer
        BE -->|Prompt + Code| Ollama[Ollama Engine]
        Ollama -.->|Inference| Model[CodeLlama:13b]
        Model -.->|Response| Ollama
        Ollama -->|TS Code| BE
    end
    
    BE -->|Calculates Metrics| Metrics[Metrics Engine]
    BE -->|Cleaned TS Code + Metrics| UI
    UI -->|Displays Result| User
    
    UI -->|Action: Copy/Download| Output[Final Playwright Script]
```

## 🌟 Key Features

- **Privacy First**: Uses **Local LLMs** (via Ollama). Your proprietary test code never leaves your local network.
- **Intelligent Translation**: Powered by `codellama:13b`, it understands the logic of Selenium Java and maps it to idiomatic Playwright.
- **Validation & Metrics**: Automatically checks for remaining "Java-isms" and provides stats on lines of code and modern locator usage.
- **Premium UI**: A sleek, high-performance interface with dual-code editors and glassmorphism design.
- **Zero Local Footprint**: By default, it processes code in-memory. Files are only saved if you explicitly download them.

## 🛠 Tech Stack

- **Frontend**: React, TypeScript, Vite, Lucide Icons, Vanilla CSS (Glassmorphism).
- **Backend**: Python 3.11, FastAPI, Uvicorn, Pydantic.
- **AI/LLM**: Ollama, CodeLlama-13b.
- **Testing Goal**: Selenium Java ⮕ Playwright TypeScript.

## 🚀 Getting Started

### Prerequisites

1.  **Ollama**: [Download & Install Ollama](https://ollama.com/)
2.  **Model**: Run `ollama pull codellama:13b` in your terminal.
3.  **Python & Node**: Ensure Python 3.10+ and Node.js 18+ are installed.

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/MonaliParade1902/AI-Tester-Blueprint-projects.git
    cd Project3-SeleniumToPlaywrightLocalLLM
    ```

2.  **Setup Backend**:
    ```bash
    pip install -r requirements.txt
    ```

3.  **Setup Frontend**:
    ```bash
    cd frontend
    npm install
    cd ..
    ```

### Running the App

The easiest way to start both services is using the provided batch file:
```bash
./run_app.bat
```

- **Frontend**: `http://localhost:5173`
- **Backend**: `http://localhost:8000`

## 📂 Project Structure

- `frontend/`: React + Vite application.
- `backend/main.py`: FastAPI server logic & LLM prompting.
- `architecture/`: Technical SOPs and mapping documentation.
- `tools/`: Utility scripts for connectivity checks.
- `B.L.A.S.T.md`: Project management constitution.

## 📜 Methodology: The B.L.A.S.T. Protocol
This project was developed using a deterministic build process:
- **B**lueprint: Logic mapping & discovery.
- **L**ink: Verifying LLM connectivity.
- **A**rchitect: Building the 3-layer system.
- **S**tylize: Refining UI and output metrics.
- **T**rigger: Final launch and git deployment.

---
Built with ❤️ by MonaliParade1902
