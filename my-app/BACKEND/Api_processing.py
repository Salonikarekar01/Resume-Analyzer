# import sys
# import io
# import requests

# sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

# def call_openrouter_model(model_id, resume_text, jd_prompt, api_key):
#     url = "https://openrouter.ai/api/v1/chat/completions"
#     headers = {
#         "Authorization": f"Bearer {api_key}",
#         "Content-Type": "application/json"
#     }
#     data = {
#         "model": model_id,
#         "messages": [
#             {"role": "system", "content": "You are a resume analyzer and career assistant."},
#             {"role": "user", "content": f"""Here is the resume:\n{resume_text}\n\nHere is the job description:\n{jd_prompt}\n\nGive resume improvement suggestions in bullet points."""}
#         ],
#         "max_tokens": 800
#     }

#     response = requests.post(url, headers=headers, json=data)
#     return response.json()["choices"][0]["message"]["content"]

# if __name__ == "__main__":
#     # Example input
#     resume_text = sys.argv[1]
#     jd_prompt = sys.argv[2]
#     api_key = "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"  # 🔐 Replace with your key

#     print("\n=== MIXTRAL 8x7B RESPONSE ===")
#     print(call_openrouter_model("mistralai/mixtral-8x7b", resume_text, jd_prompt, api_key))

#     print("\n=== LLAMA 3–70B RESPONSE ===")
#     print(call_openrouter_model("meta-llama/llama-3-70b-instruct", resume_text, jd_prompt, api_key))

#     print("\n=== GEMMA 7B RESPONSE ===")
#     print(call_openrouter_model("google/gemma-7b-it", resume_text, jd_prompt, api_key))
