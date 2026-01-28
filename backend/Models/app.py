import os
import random
import json
import pickle
import numpy as np
import nltk
from nltk.stem import WordNetLemmatizer
import tensorflow as tf
from flask import Flask, request, jsonify
from flask_cors import CORS

# Initialize the Flask app and enable Cross-Origin Resource Sharing
app = Flask(__name__)
CORS(app)

# Download necessary NLTK resources for tokenizing and lemmatizing
nltk.download('punkt', quiet=True)
nltk.download('punkt_tab', quiet=True)  # Required by newer NLTK for word_tokenize
nltk.download('wordnet', quiet=True)

# Initialize the lemmatizer
lemmatizer = WordNetLemmatizer()

# Load files from the directory where this script lives (works regardless of cwd)
_MODEL_DIR = os.path.dirname(os.path.abspath(__file__))
with open(os.path.join(_MODEL_DIR, 'intents.json'), 'r') as file:
    intents = json.load(file)
with open(os.path.join(_MODEL_DIR, 'words.pkl'), 'rb') as f:
    words = pickle.load(f)
with open(os.path.join(_MODEL_DIR, 'classes.pkl'), 'rb') as f:
    classes = pickle.load(f)
model = tf.keras.models.load_model(os.path.join(_MODEL_DIR, 'chatbot_model.keras'))

def clean_up_sentence(sentence):
    # Tokenize the sentence and lemmatize each word
    sentence_words = nltk.word_tokenize(sentence)
    sentence_words = [lemmatizer.lemmatize(word.lower()) for word in sentence_words]
    return sentence_words

def bag_of_words(sentence, words):
    # Convert a sentence into a bag-of-words array
    sentence_words = clean_up_sentence(sentence)
    bag = [0] * len(words)
    for s in sentence_words:
        for i, word in enumerate(words):
            if word == s:
                bag[i] = 1
    return np.array(bag)

def predict_class(sentence):
    # Predict the class of a given sentence using the trained model
    bow = bag_of_words(sentence, words)
    res = model.predict(np.array([bow]))[0]
    ERROR_THRESHOLD = 0.25
    results = [(i, r) for i, r in enumerate(res) if r > ERROR_THRESHOLD]
    results.sort(key=lambda x: x[1], reverse=True)
    if not results:
        return [{'intent': 'unknown', 'probability': '1.0'}]  # Default to unknown if no intents are matched
    return [{'intent': classes[r[0]], 'probability': str(r[1])} for r in results]

def get_response(intents_list, intents_json):
    # Generate a response based on identified intents
    if not intents_list or intents_list[0]['intent'] == 'unknown':
        return "Please clarify your request so I can assist you better."
    tag = intents_list[0]['intent']
    for i in intents_json['intents']:
        if i['tag'] == tag:
            return random.choice(i['responses'])
    return "I don't understand or am ignoring this message."

@app.route('/chat', methods=['POST'])
def chat():
    # Endpoint to handle chat requests
    message = request.json['message']
    ints = predict_class(message)
    res = get_response(ints, intents)
    return jsonify({"response": res})

if __name__ == '__main__':
    app.run(debug=True)
