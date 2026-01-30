from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests
import os
from datetime import datetime

app = FastAPI()

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"status": "online", "message": "B.L.A.S.T. Converter Backend is running", "version": "1.0.0"}

class ConversionRequest(BaseModel):
    code: str
    model: str = "codellama:13b"

class ConversionResponse(BaseModel):
    converted_code: str
    metrics: dict

@app.post("/convert", response_model=ConversionResponse)
async def convert_code(request: ConversionRequest):
    ollama_url = "http://localhost:11434/api/generate"
    
    system_prompt = (
        "You are an expert test automation engineer. "
        "Convert the following Selenium Java code to Playwright TypeScript. "
        "Use await for all asynchronous operations. "
        "Prioritize page.locator over XPath or CSS selectors. "
        "Maintain all business logic and comments. "
        "Only return the Playwright TypeScript code, no explanations."
    )
    
    payload = {
        "model": request.model,
        "prompt": f"{system_prompt}\n\nSelenium Java Code:\n{request.code}",
        "stream": False
    }
    
    try:
        response = requests.post(ollama_url, json=payload, timeout=120)
        if response.status_code != 200:
            raise HTTPException(status_code=500, detail="Ollama error")
        
        result = response.json()
        converted_code = result.get("response", "").strip()
        
        # Clean up code blocks and extra commentary
        if "```" in converted_code:
            parts = converted_code.split("```")
            for part in parts:
                # Find the largest block that looks like code
                if "import" in part or "test(" in part or "await" in part:
                    converted_code = part.strip()
                    if converted_code.startswith("typescript") or converted_code.startswith("javascript"):
                        converted_code = converted_code.split("\n", 1)[1].strip()
                    break

        # Final Polish: Ensure Playwright imports are present if missing
        if "import { test" not in converted_code and "@playwright/test" not in converted_code:
            converted_code = "import { test, expect } from '@playwright/test';\n\n" + converted_code

        # Calculate Metrics
        metrics = {
            "lines": len(converted_code.split("\n")),
            "await_count": converted_code.count("await"),
            "locators": converted_code.count("page.locator") + converted_code.count("page.getBy"),
            "potential_issues": []
        }
        
        # Check for remaining Java-isms
        java_keywords = ["WebDriver", "findElement", "By.id", "public class", "void main"]
        for kw in java_keywords:
            if kw in converted_code:
                metrics["potential_issues"].append(f"Remaining Java syntax: {kw}")

        return ConversionResponse(
            converted_code=converted_code,
            metrics=metrics
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
