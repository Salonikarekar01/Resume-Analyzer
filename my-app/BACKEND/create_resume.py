# 📁 create_resume.py
import sys
import os
import json
import requests
from io import BytesIO
from reportlab.lib.pagesizes import LETTER
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

API_KEY = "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"  # replace with valid key

headers = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json"
}
def generate_prompt(data):
    return f"""
You are a professional resume writer.

Strictly use the following details to generate a professional, ATS-friendly resume in plain text.
⚠️ Do NOT invent names, summaries, degrees, universities, or any extra data not mentioned below.
Only use the fields exactly as they are.

--- USER DATA ---
Name: {data['name']}
Phone: {data['phone']}
Email: {data['email']}
GitHub: {data['git']}
LinkedIn: {data['linkdin']}
Frontend Skills: {data['tech1']}
Backend Skills: {data['tech2']}
Tools/Technologies: {data['tech3']}
Projects:
- {data['p1']}
- {data['p2']}
- {data['p3']}
Certifications: {data['c']}
Qualification: {data['q']}

--- FINAL RESUME FORMAT ---

{data["name"]}
{data["phone"]} | {data["email"]} | GitHub: {data["git"]} | LinkedIn: {data["linkdin"]}


Summary:
Write a generic 2-line summary based ONLY on the above technical skills. No fake roles or companies.

Technical Skills:
- Frontend: [list exactly as above]
- Backend: [list exactly as above]
- Tools/Technologies: [list exactly as above]

Projects:
- [Project 1]
- [Project 2]
- [Project 3]

Certifications:
- [Certification]

Education:
- [Qualification]

"""



def call_llm(prompt):
    payload = {
        "model": "meta-llama/llama-3-8b-instruct",
        "messages": [{"role": "user", "content": prompt}],
        "max_tokens": 1400
    }
    resp = requests.post("https://openrouter.ai/api/v1/chat/completions", headers=headers, json=payload)
    resp.raise_for_status()
    return resp.json()["choices"][0]["message"]["content"]

def save_pdf(text, filename):
    buffer = BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=LETTER, rightMargin=40, leftMargin=40, topMargin=60, bottomMargin=40)

    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle(name='ResumeTitleCustom', fontSize=14, leading=18, fontName='Helvetica-Bold'))
    styles.add(ParagraphStyle(name='ResumeBodyCustom', fontSize=11, leading=14))

    flowables = []
    for line in text.split("\n"):
        line = line.strip()
        if not line:
            flowables.append(Spacer(1, 10))
        elif line.endswith(":"):
            flowables.append(Paragraph(line, styles['ResumeTitleCustom']))
        else:
            flowables.append(Paragraph(line, styles['ResumeBodyCustom']))

    doc.build(flowables)
    with open(filename, "wb") as f:
        f.write(buffer.getvalue())
    return filename

def main():
    json_path = sys.argv[1]
    with open(json_path, "r", encoding="utf-8") as f:
        data = json.load(f)

    prompt = generate_prompt(data)
    resume = call_llm(prompt)
    pdf_path = "tailored_resume.pdf"
    save_pdf(resume, pdf_path)

    print(json.dumps({ "text": resume, "pdf": pdf_path }))
    sys.stdout.flush()

if __name__ == "__main__":
    main()
