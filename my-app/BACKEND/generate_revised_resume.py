# 📁 generate_revised_resume.py

import sys
import os
import requests
import json
from reportlab.lib.pagesizes import LETTER
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from io import BytesIO

API_KEY = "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"

headers = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json"
}

def ask_llm_for_revised_resume(original_resume, feedback, model):
    prompt = f"""
You are a professional resume editor.

Based on the raw resume and the feedback below, generate a clean, structured, professional resume. Do not include any feedback or instructions, just return the finalized resume content ready for a recruiter.

Format sections like:
- Contact Info (Name, Phone, Email, LinkedIn, GitHub, Twitter) as a single line
- Summary
- Technical Skills (with bullet points)
- Projects (with bullet points and short summaries)
- Certifications (with bullets)
- Education (in clean format)

Avoid symbols like "**", "*" or markdown. Maintain proper structure and spacing. Keep formatting clean and ATS-friendly.

--- RESUME ---
{original_resume}

--- FEEDBACK ---
{feedback}

--- FINAL FORMATTED RESUME ONLY BELOW ---
"""
    payload = {
        "model": model,
        "messages": [{"role": "user", "content": prompt}],
        "max_tokens": 1500
    }
    resp = requests.post("https://openrouter.ai/api/v1/chat/completions", headers=headers, data=json.dumps(payload))
    if resp.status_code == 200:
        return resp.json()["choices"][0]["message"]["content"]
    else:
        raise Exception(f"OpenRouter error {resp.status_code}: {resp.text}")

def calculate_ats_score(resume_text):
    keywords = ["Python", "JavaScript", "React", "Node", "MongoDB", "SQL", "AWS", "API", "Git", "Linux"]
    sections = ["Experience", "Education", "Projects", "Skills", "Certifications"]
    score = 0
    text = resume_text.lower()

    keyword_hits = sum(1 for word in keywords if word.lower() in text)
    section_hits = sum(1 for section in sections if section.lower() in text)

    score += keyword_hits * 5
    score += section_hits * 4

    if "•" in resume_text or "-" in resume_text:
        score += 5
    if resume_text.count("\n") > 15:
        score += 5

    return min(score, 100)

def save_text_as_pdf(text, filename="revised_resume.pdf"):
    buffer = BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=LETTER, rightMargin=40, leftMargin=40, topMargin=60, bottomMargin=40)

    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle(name='ResumeHeader', fontSize=16, leading=22, spaceAfter=10, spaceBefore=10, fontName='Helvetica-Bold'))
    styles.add(ParagraphStyle(name='ResumeSubHeader', fontSize=13, leading=18, spaceAfter=6, fontName='Helvetica-Bold'))
    styles.add(ParagraphStyle(name='ResumeBody', fontSize=11, leading=14, spaceAfter=5))
    styles.add(ParagraphStyle(name='ResumeBullet', fontSize=11, leading=14, leftIndent=15, bulletIndent=5))

    flowables = []

    for line in text.split('\n'):
        clean = line.strip()
        if not clean:
            flowables.append(Spacer(1, 6))
            continue
        elif clean.lower() in ["education", "skills", "experience", "projects", "certifications", "summary", "technical skills"]:
            flowables.append(Paragraph(clean, styles['ResumeHeader']))
        elif clean.endswith(":"):
            flowables.append(Paragraph(clean, styles['ResumeSubHeader']))
        elif clean.startswith("•") or clean.startswith("-"):
            flowables.append(Paragraph(clean, styles['ResumeBullet']))
        else:
            flowables.append(Paragraph(clean, styles['ResumeBody']))

    doc.build(flowables)

    with open(filename, "wb") as f:
        f.write(buffer.getvalue())

    return filename

def main():
    if len(sys.argv) != 4:
        print("Usage: python generate_revised_resume.py <resume.txt> <mistral_feedback.txt> <llama_feedback.txt>")
        sys.exit(1)

    resume_path = sys.argv[1]
    mistral_feedback_path = sys.argv[2]
    llama_feedback_path = sys.argv[3]

    with open(resume_path, "r", encoding="utf-8") as f:
        resume_text = f.read()
    with open(mistral_feedback_path, "r", encoding="utf-8") as f:
        mistral_feedback = f.read()
    with open(llama_feedback_path, "r", encoding="utf-8") as f:
        llama_feedback = f.read()

    try:
        mistral_resume = ask_llm_for_revised_resume(resume_text, mistral_feedback, "mistralai/mistral-7b-instruct")
        llama_resume = ask_llm_for_revised_resume(resume_text, llama_feedback, "meta-llama/llama-3-8b-instruct")

        ats_original = calculate_ats_score(resume_text)
        ats_mistral = calculate_ats_score(mistral_resume)
        ats_llama = calculate_ats_score(llama_resume)

        file_original = save_text_as_pdf(resume_text, "original_resume.pdf")
        file_mistral = save_text_as_pdf(mistral_resume, "mistral_resume.pdf")
        file_llama = save_text_as_pdf(llama_resume, "llama_resume.pdf")

        output = {
            "original": {"ats": ats_original, "pdf": file_original, "text": resume_text},
            "mistral": {"ats": ats_mistral, "pdf": file_mistral, "text": mistral_resume},
            "llama": {"ats": ats_llama, "pdf": file_llama, "text": llama_resume}
        }

        print(json.dumps(output))
        sys.stdout.flush()

    except Exception as e:
        print(f"ERROR: {str(e)}", file=sys.stderr)
        sys.exit(1)

if __name__ == "__main__":
    main()
