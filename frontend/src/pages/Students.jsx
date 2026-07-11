import { useEffect, useState } from "react";
import studentApi from "../api/studentApi";

function Students() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await studentApi.get("/students");

      setStudents(response.data);
    } catch (error) {
      console.error("Failed to fetch students:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 p-10 text-white">
      <h1 className="mb-8 text-3xl font-bold">
        Students
      </h1>

      <div className="overflow-hidden rounded-lg border border-gray-800">
        <table className="w-full">
          <thead className="bg-gray-900">
            <tr>
              <th className="p-4 text-left">ID</th>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Department</th>
              <th className="p-4 text-left">CGPA</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr
                key={student.id}
                className="border-t border-gray-800"
              >
                <td className="p-4">{student.id}</td>

                <td className="p-4">{student.name}</td>

                <td className="p-4">{student.email}</td>

                <td className="p-4">
                  {student.department}
                </td>

                <td className="p-4">{student.cgpa}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Students;