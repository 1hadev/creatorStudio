from flask import Flask, jsonify
from flask_cors import CORS
import os 
import json 

app = Flask(__name__)
CORS(app, origins=["http://localhost:3456"])


@app.get("/api/health")
def health():
    return jsonify({"status": "ok"})


# ASSESEMENT TASKS  -- Done From June 30 11:12 PM - 11:50 AM

# Path for my data file inside /backend/data
DIR_BASE = os.path.dirname(os.path.abspath(__file__))

#Function to get my data file inside /backend/data
def fullDataLoader(chapter_id):
    DIR_FULL_PATH = os.path.join(DIR_BASE, "data", f"chapter{chapter_id}.json")
    try: 
        with open(DIR_FULL_PATH, "r", encoding="utf-8") as f:
            return json.load(f) 
    except FileNotFoundError:
        return{
            "error": "Data file not found"
        }
    except json.JSONDecodeError:
        return{"error": "Invalid JSON Syntax"}

# Array to store data of chapters with data
existingChapters = ["5"] ; 
def addChapters(chapter_id):
    existingChapters.append(str(chapter_id))


# Serve Full Chapter Data back to the Frontend
@app.get("/api/chapters/<chapter_id>")
def get_chapter(chapter_id):
    if(chapter_id not in existingChapters):
       return {"error": "Chapter Doesn't Exist"}    

    chapter = fullDataLoader(chapter_id)
    if("error" in chapter):
        return jsonify(chapter), 500 
    return jsonify(chapter)

# PleaseNote:
# I only have HKUs' student API_KEY Access Else i could call a litelm request to parse a post request where I could structure the data in JSON template by calling LLM, and adding that chapter data as a file

@app.get("/api/message")
def message():
    return jsonify({"message": "Hello from Flask!"})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=4567, debug=True)
