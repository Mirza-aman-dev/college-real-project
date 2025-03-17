import React, { useState } from 'react';
import axios from 'axios';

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

function Panel() {
  const [department, setDepartment] = useState('');
  const [semester, setSemester] = useState('');
  const [subject, setSubject] = useState('');
  const [pdfFile, setPdfFile] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  const handleFileChange = (e) => {
    setPdfFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!department || !semester || !subject || !pdfFile) {
      alert("Please fill all fields and upload a PDF.");
      return;
    }

    const formData = new FormData();
    formData.append("deptName", department);
    formData.append("semester", semester);
    formData.append("subject", subject);
    formData.append("pdfFile", pdfFile);

    try {
      const response = await axios.post("http://127.0.0.1:5000/upload", formData);
      if (response.data.message) {
        setShowPopup(true);
      }
    } catch (error) {
      alert("Error uploading file.");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-lg rounded-lg p-6 max-w-md w-full">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-4">Upload Study Material</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Department Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Department</label>
            <select
              className="w-full border border-gray-300 rounded-md p-2"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              <option value="">Select Department</option>
              {Object.keys(subjects).map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          {/* Semester Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Semester</label>
            <select
              className="w-full border border-gray-300 rounded-md p-2"
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
            >
              <option value="">Select Semester</option>
              {[1, 2, 3, 4, 5, 6].map((sem) => (
                <option key={sem} value={sem}>
                  {sem}
                </option>
              ))}
            </select>
          </div>

          {/* Subject Selection */}
          {department && semester && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Subject</label>
              <select
                className="w-full border border-gray-300 rounded-md p-2"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                <option value="">Select Subject</option>
                {(subjects[department]?.[semester] || []).map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* PDF Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Upload PDF</label>
            <input
              type="file"
              accept=".pdf"
              className="w-full border border-gray-300 rounded-md p-2"
              onChange={handleFileChange}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
          >
            Submit
          </button>
        </form>

        {/* Success Popup */}
        {showPopup && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white p-6 rounded-md shadow-lg text-center">
              <h3 className="text-green-500 text-lg font-bold">Successfully Added!</h3>
              <p className="text-gray-700 mt-2">
                The PDF has been uploaded successfully.
              </p>
              <button
                className="mt-4 bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600"
                onClick={() => setShowPopup(false)}
              >
                OK
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Panel;
