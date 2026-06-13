import React, { useEffect, useState } from 'react';
import AttendanceNavbar from './components/AttendanceNavbar';
import AttendanceFooter from './components/AttendanceFooter';
import DashboardOverview from './pages/DashboardOverview';
import RollCall from './pages/RollCall';
import StudentRecords from './pages/StudentRecords';
import Directory from './pages/Directory';

const academyDetails = {
  name: "Manzil Academy Higher Secondary",
  tagline: "Where Ambitions Meet Excellence, and Leaders Are Born",
  description: "Welcome to the premium gateway of Manzil Academy. Established in 2012, we combine standard traditional academic discipline with modern engineering technology to cultivate the next wave of innovators, thinkers, and nation builders. Explore our specialized portals to manage institutional records seamlessly.",
  established: "2012",
  affiliation: "CBSE National Board",
  campus: "Main Academic Block, Sector-4"
};

const indianFacultyList = [
  { id: "FAC-9081", name: "Dr. Alok Rai", department: "Science & Physics", designation: "Senior Lead Instructor", email: "alok.rai@manzilacademy.edu", status: "Present", checkInTime: "08:15 AM", joiningDate: "2018-06-01" },
  { id: "FAC-9082", name: "Prof. Meera Sharma", department: "Mathematics", designation: "Head of Department", email: "meera.s@manzilacademy.edu", status: "Present", checkInTime: "08:30 AM", joiningDate: "2019-07-15" },
  { id: "FAC-9083", name: "Dr. Rajesh Iyer", department: "Chemistry", designation: "Senior Lecturer", email: "rajesh.iyer@manzilacademy.edu", status: "Late", checkInTime: "09:05 AM", joiningDate: "2020-08-22" },
  { id: "FAC-9084", name: "Mrs. Anjali Deshmukh", department: "English Literature", designation: "Lead Coordinator", email: "anjali.d@manzilacademy.edu", status: "Present", checkInTime: "08:20 AM", joiningDate: "2017-04-10" },
  { id: "FAC-9085", name: "Mr. Vikram Malhotra", department: "Computer Applications", designation: "Technical Instructor", email: "vikram.m@manzilacademy.edu", status: "Absent", checkInTime: "—", joiningDate: "2022-11-05" },
  { id: "FAC-9086", name: "Dr. Sunita Rao", department: "Social Sciences", designation: "Assistant Professor", email: "sunita.rao@manzilacademy.edu", status: "Present", checkInTime: "08:40 AM", joiningDate: "2021-01-18" }
];

const indianStudentNames = [
  "Aarav Mehta", "Aditya Joshi", "Ananya Verma", "Arjun Nair", "Bhavya Patel",
  "Chaitanya Rao", "Devendra Singh", "Diya Kulkarni", "Esha Choudhury", "Gaurav Mishra",
  "Harsh Vardhan", "Isha Kapur", "Jai Malhotra", "Kavya Reddy", "Madhav Banerjee",
  "Meera Pillai", "Nikhil Saxena", "Pooja Hegde", "Pranav Shah", "Rohan Das",
  "Riya Sen", "Siddharth Gupta", "Sneha Iyer", "Tushar Sharma", "Utkarsh Mishra",
  "Vaishnavi Rao", "Vivek Agrawal", "Yash Singhal", "Zoya Khan", "Abhinav Shukla",
  "Amit Trivedi", "Deepika Padukone", "Hrithik Roshan", "Karan Johar", "Manoj Bajpayee",
  "Nitin Gadkari", "Pankaj Tripathi", "Rahul Gandhi", "Sanjay Dutt", "Vijay Mallya"
];

const indianCities = ["Mumbai", "Delhi", "Bengaluru", "Hyderabad", "Ahmedabad", "Chennai", "Kolkata", "Pune", "Jaipur", "Lucknow"];

const generateHistoricalTimeline = (startDateStr, currentStatus) => {
  const timeline = [];
  const start = new Date(startDateStr);
  const end = new Date("2026-06-12"); 
  
  let daysGenerated = 0;
  let currentIter = new Date(end);

  while (currentIter >= start && daysGenerated < 12) {
    const dayOfWeek = currentIter.getDay();
    if (dayOfWeek !== 0) { 
      const dateString = currentIter.toISOString().split('T')[0];
      let status = "Present";
      
      if (daysGenerated === 0) {
        status = currentStatus;
      } else {
        const rand = (currentIter.getDate() + daysGenerated) % 9;
        status = rand === 0 ? "Absent" : rand === 1 ? "Late" : "Present";
      }

      timeline.push({ date: dateString, status: status });
      daysGenerated++;
    }
    currentIter.setDate(currentIter.getDate() - 1);
  }
  return timeline.reverse();
};

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [students, setStudents] = useState([]);
  const [faculty, setFaculty] = useState(indianFacultyList);
  const [loading, setLoading] = useState(true);
  const [selectedGrade, setSelectedGrade] = useState("Class 10");

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.tailwindcss.com';
    document.head.appendChild(script);

    const grades = ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10"];
    
    const structuredStudents = indianStudentNames.map((name, index) => {
      const assignedGrade = grades[index % grades.length];
      const classPrefix = assignedGrade.replace("Class ", "0");
      const rollNumber = Math.floor(index / grades.length) + 1;
      const initials = name.split(' ').map(n => n[0]).join('');
      const city = indianCities[index % indianCities.length];
      
      const yearOffset = 11 - parseInt(classPrefix, 10); 
      const joiningYear = 2026 - yearOffset;
      const joiningDate = `${joiningYear}-04-05`; 

      const baseStatus = index % 8 === 0 ? "Absent" : index % 13 === 0 ? "Late" : "Present";
      const timelineHistory = generateHistoricalTimeline(joiningDate, baseStatus);

      return {
        id: index + 1,
        name: name,
        email: `${name.toLowerCase().replace(' ', '.')}@manzilacademy.in`,
        phone: `+91 98330 ${Math.floor(10000 + Math.random() * 90000)}`,
        city: city,
        roll: `MNZ-${classPrefix}-${rollNumber < 10 ? '0' + rollNumber : rollNumber}`,
        grade: assignedGrade,
        status: baseStatus,
        joiningDate: joiningDate,
        attendanceTimeline: timelineHistory,
        rate: Math.round((timelineHistory.filter(t => t.status !== "Absent").length / timelineHistory.length) * 100),
        avatar: initials.toUpperCase()
      };
    });

    setStudents(structuredStudents);
    setLoading(false);
  }, []);

  const navigateTo = (path) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
  };

  useEffect(() => {
    const handlePopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center font-sans">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs text-slate-400 font-mono uppercase tracking-widest">Initializing Dynamic Academy Routing...</p>
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPath) {
      case '/roll-call':
        return (
          <RollCall 
            students={students} 
            setStudents={setStudents} 
            selectedGrade={selectedGrade} 
            setSelectedGrade={setSelectedGrade}
          />
        );
      case '/records':
        return (
          <StudentRecords 
            students={students} 
            selectedGrade={selectedGrade} 
            academyDetails={academyDetails} 
          />
        );
      case '/directory':
        return (
          <Directory 
            faculty={faculty} 
            students={students} 
          />
        );
      case '/':
      default:
        return (
          <DashboardOverview 
            academy={academyDetails}
            navigateTo={navigateTo}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans antialiased justify-between">
      <div>
        <AttendanceNavbar navigateTo={navigateTo} currentPath={currentPath} />
        <main className="p-6 md:p-10 max-w-7xl mx-auto w-full">
          {renderPage()}
        </main>
      </div>
      <AttendanceFooter navigateTo={navigateTo} />
    </div>
  );
}