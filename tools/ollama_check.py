import requests
import json

def verify_ollama(model_name="codellama:13b"):
    url = "http://localhost:11434/api/generate"
    payload = {
        "model": model_name,
        "prompt": "Hello",
        "stream": False
    }
    
    try:
        print(f"Connecting to Ollama with model {model_name}... (timeout: 60s)")
        response = requests.post(url, json=payload, timeout=60)
        if response.status_code == 200:
            print(f"Ollama connection successful with model: {model_name}")
            return True
        else:
            print(f"Ollama returned status code: {response.status_code}")
            return False
    except Exception as e:
        print(f"Failed to connect to Ollama: {str(e)}")
        return False

if __name__ == "__main__":
    verify_ollama()
