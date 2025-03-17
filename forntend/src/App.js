import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "./Auth/Firebase/config";
import { onAuthStateChanged, signOut } from "firebase/auth";
import axios from "axios";

const subjects = {
  "Computer Eng": {
    1: ["Applied Science", "Mathematics I", "Computer Fundamentals", "Communication Skills", "Workshop Practice"],
    2: ["Mathematics II", "Digital Electronics", "C Programming", "Data Structures", "Web Technology"],
    3: ["Microprocessor", "DBMS", "Operating Systems", "Java Programming", "Computer Networks"],
    4: ["Python Programming", "Mobile App Development", "Software Engineering", "AI & ML", "IoT Fundamentals"],
    5: ["Cloud Computing", "Cybersecurity", "Big Data Analytics", "Project Work Phase I", "Industrial Training"],
    6: ["Project Work Phase II", "Seminar", "Advanced Web Technology", "AI Ethics", "UI/UX Design"]
  },
  "Computer Hardware Eng": {
    1: ["Basic Electronics", "Physics", "Chemistry", "Mathematics I", "Workshop Practice"],
    2: ["Mathematics II", "Digital Electronics", "Microcontroller Basics", "C Programming", "FOC"],
    3: ["Microprocessors", "Analog Communication", "PCB Design", "Embedded Systems", "Data Structures"],
    4: ["Networking Fundamentals", "IoT Basics", "AI for Hardware", "Cloud Technology", "Industrial Training"],
    5: ["Cybersecurity", "Hardware Troubleshooting", "Digital Signal Processing", "Project Phase I", "Industrial Visit"],
    6: ["Project Phase II", "Seminar", "Advanced Embedded Systems", "Computer Vision", "Raspberry Pi Programming"]
  },
  "Civil Eng": {
    1: ["Applied Science", "Mathematics I", "Basic Engineering Drawing", "Building Materials", "Workshop Practice"],
    2: ["Surveying I", "Construction Technology", "Hydraulics", "Environmental Science", "FOC"],
    3: ["Structural Mechanics", "Concrete Technology", "Geotechnical Engineering", "Surveying II", "Building Drawing"],
    4: ["Transportation Engineering", "Estimating & Costing", "Water Resources Engineering", "CAD in Civil Eng", "Industrial Training"],
    5: ["Advanced Structural Design", "Bridge Engineering", "Soil Mechanics", "Project Phase I", "Industrial Visit"],
    6: ["Project Phase II", "Seminar", "Advanced Surveying", "Earthquake Engineering", "Safety Engineering"]
  }
};

function App() {
  const [user, setUser] = useState(null);
  const [deptValue, setDeptValue] = useState("");
  const [semesterValue, setSemesterValue] = useState("");
  const [subjectValue, setSubjectValue] = useState("");

  const route = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      } else {
        route("/login");
      }
    });

    return () => unsubscribe();
  }, [route]);

  const handleLogout = async () => {
    await signOut(auth);
    route("/login");
  };

  const fetchPDF = async () => {
    // if (!deptValue || !semesterValue || !subjectValue) {
    //   alert("Please fill in all fields.");
    //   return;
    // }

    // try {
    //   const response = await axios.post("http://127.0.0.1:5000/ask", {
    //     deptValue,
    //     semesterValue,
    //     subjectValue
    //   });

    //   if (response.data.error) {
    //     alert(`Error: ${response.data.error}`);
    //   } else {
    //     alert(`PDF Path: ${response.data.path}`);
    //   }
    // } catch (error) {
    //   console.error("Error fetching PDF:", error);
    //   alert("Error fetching PDF. Please try again.");
    // }
    route(`/chat/${deptValue}/${semesterValue}/${subjectValue}`);
  };

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <nav className="bg-black text-white p-4 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-semibold">Education Chat Bot</h1>
        {user && (
          <div className="flex items-center space-x-4">
            <span className="text-lg">Hello, {user.displayName || "User"} 👋</span>
            <button
              onClick={handleLogout}
              className="bg-white text-black px-4 py-2 rounded-lg hover:bg-gray-200 transition"
            >
              Logout
            </button>
          </div>
        )}
      </nav>

      <div className="flex flex-col items-center justify-center mt-16 px-4">
        <h2 className="text-3xl font-bold mb-6 border-b-2 border-black pb-2">
          Select Your Study Material
        </h2>

        {/* Department Selection */}
        <div className="mb-6 w-full max-w-md">
          <label className="block text-lg font-medium mb-1">Select Department</label>
          <select
            value={deptValue}
            onChange={(e) => setDeptValue(e.target.value)}
            className="w-full border border-black text-black p-3 rounded-md"
          >
            <option value="">-- Choose Department --</option>
            {Object.keys(subjects).map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        {/* Semester Selection */}
        <div className="mb-6 w-full max-w-md">
          <label className="block text-lg font-medium mb-1">Select Semester</label>
          <select
            value={semesterValue}
            onChange={(e) => setSemesterValue(e.target.value)}
            className="w-full border border-black text-black p-3 rounded-md"
          >
            <option value="">-- Choose Semester --</option>
            {[1, 2, 3, 4, 5, 6].map((sem) => (
              <option key={sem} value={sem}>
                Semester {sem}
              </option>
            ))}
          </select>
        </div>

        {/* Subject Selection */}
        {deptValue && semesterValue && (
          <div className="mb-6 w-full max-w-md">
            <label className="block text-lg font-medium mb-1">Select Subject</label>
            <select
              value={subjectValue}
              onChange={(e) => setSubjectValue(e.target.value)}
              className="w-full border border-black text-black p-3 rounded-md"
            >
              <option value="">-- Choose Subject --</option>
              {(subjects[deptValue]?.[semesterValue] || []).map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Fetch PDF Button */}
        {deptValue && semesterValue && subjectValue && (
          <button
            onClick={fetchPDF}
            className="mt-8 bg-blue-500 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-blue-600 transition"
          >
            Fetch PDF
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
