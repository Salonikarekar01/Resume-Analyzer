# main.py
import sys
import fitz  # PyMuPDF
import requests
import json
import os

API_KEY = os.getenv("OPENROUTER_API_KEY", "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")
headers = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json"
}

def extract_text_from_pdf(file_path):
    with fitz.open(file_path) as doc:
        return "".join([page.get_text() for page in doc]).strip()

def query_openrouter(model, user_prompt):
    url = "https://openrouter.ai/api/v1/chat/completions"
    payload = {
        "model": model,
        "messages": [{"role": "user", "content": user_prompt}],
        "max_tokens": 700
    }
    response = requests.post(url, headers=headers, data=json.dumps(payload))
    if response.status_code == 200:
        return response.json()["choices"][0]["message"]["content"]
    else:
        return f"Error ({model}): {response.status_code} - {response.text}"

def main():
    if len(sys.argv) != 3:
        print("Usage: python main.py <file_path or -> <prompt>")
        sys.exit(1)

    file_input = sys.argv[1]
    prompt = sys.argv[2]

    try:
        resume_text = extract_text_from_pdf(file_input) if file_input != "-" else sys.stdin.read().strip()

        models = {
            "Mistral 7B": "mistralai/mistral-7b-instruct",
            "LLaMA 3 8B": "meta-llama/llama-3-8b-instruct"
        }

        results = {}
        for label, model_id in models.items():
            full_prompt = f"""You are an expert resume reviewer for software engineering roles.

Your task is to critically analyze the following resume and identify only the areas that need improvement.

Respond with **clear bullet points only** and do NOT rewrite or revise the resume.

Your suggestions should include:

1. Missing technical skills or outdated technologies.
2. Formatting or structural issues.
3. Weak or vague phrases that can be improved.
4. Grammar or clarity issues.
5. Anything that can make the resume more job-ready or impactful.

Do NOT rewrite the resume.
Do NOT summarize it.
Just give actionable improvement points as bullet points.

---

User Prompt:
{prompt}

Resume:
{resume_text}
"""
            results[label] = query_openrouter(model_id, full_prompt)

        output = {
            "resume": resume_text,
            "Mistral 7B": results["Mistral 7B"],
            "LLaMA 3 8B": results["LLaMA 3 8B"]
        }

        print(json.dumps(output, indent=2))
        sys.stdout.flush()

    except Exception as e:
        print(f"Error: {str(e)}", file=sys.stderr)
        sys.exit(1)

if __name__ == "__main__":
    main()
# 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