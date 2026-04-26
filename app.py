from flask import Flask, render_template, request, jsonify
from deep_translator import GoogleTranslator

app = Flask(__name__)

# Supported Languages (you can expand this)
LANGUAGES = {
    "auto": "Auto Detect",
    "en": "English",
    "ur": "Urdu",
    "fr": "French",
    "de": "German",
    "es": "Spanish",
    "ar": "Arabic",
    "hi": "Hindi",
    "zh-CN": "Chinese"
}

@app.route('/')
def index():
    return render_template('index.html', languages=LANGUAGES)

@app.route('/translate', methods=['POST'])
def translate():
    data = request.get_json()

    text = data.get('text')
    source = data.get('source')
    target = data.get('target')

    if not text:
        return jsonify({"error": "No text provided"}), 400

    try:
        # Auto detect handled by deep-translator
        if source == "auto":
            translated = GoogleTranslator(target=target).translate(text)
        else:
            translated = GoogleTranslator(source=source, target=target).translate(text)

        return jsonify({"translated_text": translated})

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == '__main__':
    app.run(debug=True)