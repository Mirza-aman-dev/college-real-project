from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import google.generativeai as genai

app = Flask(__name__)
CORS(app)

api_key = os.environ.get("GEMINI_API_KEY")
if not api_key:
    raise RuntimeError("GEMINI_API_KEY environment variable is not set")
genai.configure(api_key=api_key)

generation_config = {
    "temperature": 0.7,
    "top_p": 0.95,
    "top_k": 40,
    "max_output_tokens": 1024,
    "response_mime_type": "text/plain",
}

system_instruction = """
You are an AI assistant named 'Aptiva AI' created by Mirza Aman and team.
you can answer anything to user's question based on anything.
"""

model = genai.GenerativeModel(
    model_name="gemini-2.0-flash",
    generation_config=generation_config,
    system_instruction=system_instruction,
)

chat_session = model.start_chat(history=[])

import fitz

@app.route("/upload", methods=["POST"])
def upload_pdf():
    try:
        # Extract data from request
        pdf_file = request.files.get("pdfFile")
        dept_name = request.form.get("deptName")
        semester = request.form.get("semester")
        subject = request.form.get("subject")

        # Validate inputs
        if not (pdf_file and dept_name and semester and subject):
            return jsonify({"error": "Missing required parameters"}), 400

        # Create directory structure
        folder_path = os.path.join(os.getcwd(), dept_name, f"{semester}sem", subject)
        os.makedirs(folder_path, exist_ok=True)

        # Generate filename and save
        pdf_filename = f"class{semester}{subject}.pdf"
        pdf_file.save(os.path.join(folder_path, pdf_filename))

        return jsonify({
            "message": "PDF uploaded successfully.",
            "path": f"/{dept_name}/{semester}sem/{subject}/{pdf_filename}"
        })

    except Exception as e:
        return jsonify({"error": f"Error uploading file: {str(e)}"}), 500


def get_text_from_file(filename):
    """Extract text from a PDF file."""
    try:
        file_path = os.path.join(os.getcwd(), filename)

        if not os.path.exists(file_path):
            return f"Error: The file '{filename}' does not exist."

        text = ""
        with fitz.open(file_path) as doc:
            for page in doc:
                text += page.get_text("text") + "\n"

        return text[:8000]

    except Exception as e:
        return f"Error reading file: {str(e)}"

@app.route("/ask", methods=["POST"])
def ask():
    data = request.json
    dept_value = data.get("deptValue")
    semester_value = data.get("semesterValue")
    subject_value = data.get("subjectValue")
    question = data.get("question")  # Added for AI-based Q&A

    if not (dept_value and semester_value and subject_value and question):
        return jsonify({"error": "Missing required parameters"}), 400

    # Construct file path
    text_filename = f"{dept_value}/{semester_value}sem/{subject_value}/class{semester_value}{subject_value}.pdf"

    # Extract content from the PDF
    document_content = get_text_from_file(text_filename)

    if "Error" in document_content:
        return jsonify({"error": document_content})

    # Create prompt for Gemini AI
    prompt = f"""
    **Document Content:**  
    {document_content}

    **User's Question:**  
    {question}
    """

    try:
        # Generate response using Gemini AI
        response = chat_session.send_message(prompt)

        # Extract text response
        answer = response.text.strip() if response and response.text else "No response from AI."

        return jsonify({
            "answer": answer,
            "path": f"/{text_filename}",
            "message": "PDF fetched successfully and response generated."
        })
    except Exception as e:
        return jsonify({"error": f"Error generating response: {str(e)}"}), 500


if __name__ == "__main__":
    app.run(debug=True)
