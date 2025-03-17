import React, { useState } from "react";
import axios from "axios";
import { IoSend } from "react-icons/io5";
import { useNavigate, useParams } from "react-router-dom";
import { CiHome } from "react-icons/ci";

function ChatScreen() {

    const route = useNavigate();

  const { deptValue, semesterValue, subjectValue,} = useParams();

  const [question, setQuestion] = useState("");
  const [chatHistory, setChatHistory] = useState([]);

  const sendMessage = async () => {
    if (!question.trim()) return;
  
    const userMessage = { sender: "You", text: question };
    setChatHistory([...chatHistory, userMessage]);
  
    try {
      const response = await axios.post("http://127.0.0.1:5000/ask", {
        deptValue,
        semesterValue, // ✅ Added semesterValue here
        subjectValue,
        question,
      });
  
      const aiMessage = {
        sender: "Aptiva AI",
        text: response.data.answer || "Sorry, I couldn't fetch an answer.",
      };
  
      setChatHistory([...chatHistory, userMessage, aiMessage]);
      setQuestion("");
    } catch (error) {
      setChatHistory([
        ...chatHistory,
        userMessage,
        { sender: "Aptiva AI", text: "Error fetching response. Try again!" },
      ]);
    }
  };
  

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <div className="bg-black text-white text-xl font-bold p-4">
        <CiHome className="text-xxl cursor-pointer" onClick={()=>{route('/')}} />
      </div>

      <div className="flex-1 p-4 overflow-y-auto">
        {chatHistory.map((msg, index) => (
          <div
            key={index}
            className={`p-3 rounded-lg max-w-md ${
              msg.sender === "You" ? "bg-blue-500 text-white self-end" : "bg-gray-300 text-black self-start"
            } mb-2`}
          >
            <strong>{msg.sender}:</strong> {msg.text}
          </div>
        ))}
      </div>

      <div className="p-4 bg-white flex items-center border-t">
        <input
          type="text"
          className="flex-1 p-3 border rounded-lg outline-none"
          placeholder="Type your question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        <button
          className="ml-3 bg-black text-white p-3 rounded-lg hover:bg-gray-800"
          onClick={sendMessage}
        >
          <IoSend className="text-xl" />
        </button>
      </div>
    </div>
  );
}

export default ChatScreen;
