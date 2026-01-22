from flask import Flask, request, jsonify, render_template
from llama_cpp import Llama

app = Flask(__name__, 
            template_folder='FRONTEND', 
            static_folder='FRONTEND', 
            static_url_path='')

SYSTEM_PROMPT = "You are a helpful and polite AI assistant. You answer in English."


phi_model = Llama(
    model_path="models/Phi-3-mini-4k-instruct-q4.gguf",
    n_ctx=2048,
    n_gpu_layers=0,
    verbose=False
)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    data = request.json
    user_message = data.get("message")
    
    response = phi_model.create_chat_completion(
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": user_message}
        ],
        temperature=0.5,
        max_tokens=512
    )

    reply = response["choices"][0]["message"]["content"]
    return jsonify({"reply": reply})

if __name__ == "__main__":
    app.run(host='127.0.0.1', port=5000)