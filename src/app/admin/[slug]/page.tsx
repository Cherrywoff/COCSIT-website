"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { 
  Loader2, Check, AlertCircle, Save, Plus, Edit2, Trash2, X, Search,
  Clock, User, Calendar, CheckSquare, Award, FileEdit, FolderOpen, 
  CreditCard, BarChart3, Settings, HelpCircle, ShieldCheck, Mail, 
  Phone, Lock, Building2, GraduationCap, BookOpen, Grid, FileText, Image, Download, Home
} from "lucide-react";

export default function DynamicAdminWorkspace() {
  const params = useParams();
  const router = useRouter();
  const slug = (params?.slug as string) || "";

  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const isStudent = currentUser?.role === "STUDENT";
  const [studentProfile, setStudentProfile] = useState<any>(null);
  
  // Database records state
  const [items, setItems] = useState<any[]>([]);
  const [collegeInfo, setCollegeInfo] = useState<any>({
    id: "cocsit-info",
    name: "",
    tagline: "",
    about: "",
    vision: "",
    mission: "",
    address: "",
    phone: "",
    email: "",
    naacGrade: "",
    established: "",
  });

  // Dropdown reference lists
  const [departments, setDepartments] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [divisions, setDivisions] = useState<any[]>([]);
  const [academicYears, setAcademicYears] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);

  // Modal forms state
  const [modalOpen, setModalOpen] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState(false);

  // Profile password state
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Generic item form state
  const [itemFormData, setItemFormData] = useState<any>({});

  // Student 360 Dashboard Click State (For Staff Viewing Students)
  const [selectedStudent, setSelectedStudent] = useState<any | null>(null);
  const [activeDetailTab, setActiveDetailTab] = useState("Profile");
  
  // Live persistent state for selected student
  const [studentFees, setStudentFees] = useState({ totalAmount: 42000, paidAmount: 32000, balanceAmount: 10000 });
  const [studentMarks, setStudentMarks] = useState({ midTerm: 24, finalTerm: 88 });
  const [studentAttendance, setStudentAttendance] = useState<any[]>([]);
  const [studentAssignments, setStudentAssignments] = useState<any[]>([]);
  const [studentSubmissions, setStudentSubmissions] = useState<any[]>([]);
  const [submissionEdits, setSubmissionEdits] = useState<{[key: string]: { status: string, grade: string }}>({});

  // Assignment Modal states
  const [assignmentFormOpen, setAssignmentFormOpen] = useState(false);
  const [assignTitle, setAssignTitle] = useState("");
  const [assignDesc, setAssignDesc] = useState("");
  const [assignDueDate, setAssignDueDate] = useState("");
  const [assignCourseId, setAssignCourseId] = useState("");
  const [assignDivisionId, setAssignDivisionId] = useState("");

  // Study Material form states
  const [materialFormOpen, setMaterialFormOpen] = useState(false);
  const [materialTitle, setMaterialTitle] = useState("");
  const [materialContent, setMaterialContent] = useState("");
  const [materialCourseId, setMaterialCourseId] = useState("");
  const [materialDivisionId, setMaterialDivisionId] = useState("");

  // Mock states for standard dashboards
  const [attendanceList, setAttendanceList] = useState<any[]>([
    { rollNo: 101, name: "Amit Sharma", present: true },
    { rollNo: 102, name: "Sneha Patil", present: true },
    { rollNo: 103, name: "Rahul Deshmukh", present: false },
    { rollNo: 104, name: "Pooja Shinde", present: true },
    { rollNo: 105, name: "Vikas Joshi", present: true },
  ]);

  const [marksList, setMarksList] = useState<any[]>([
    { rollNo: 101, name: "Amit Sharma", midTerm: 22, finalTerm: 78 },
    { rollNo: 102, name: "Sneha Patil", midTerm: 24, finalTerm: 85 },
    { rollNo: 103, name: "Rahul Deshmukh", midTerm: 18, finalTerm: 62 },
    { rollNo: 104, name: "Pooja Shinde", midTerm: 25, finalTerm: 92 },
    { rollNo: 105, name: "Vikas Joshi", midTerm: 20, finalTerm: 70 },
  ]);

  const handleToggleAttendance = (rollNo: number) => {
    if (isStudent) return; 
    setAttendanceList(prev => 
      prev.map(s => s.rollNo === rollNo ? { ...s, present: !s.present } : s)
    );
  };

  const loadStudentDetails = async (student: any) => {
    try {
      // 1. Fetch Fees
      const { data: feeData } = await supabase
        .from("Fee")
        .select("*")
        .eq("studentId", student.id)
        .maybeSingle();

      if (feeData) {
        setStudentFees({
          totalAmount: feeData.totalAmount,
          paidAmount: feeData.paidAmount,
          balanceAmount: feeData.balanceAmount
        });
      } else {
        setStudentFees({ totalAmount: 42000, paidAmount: 0, balanceAmount: 42000 });
      }

      // 2. Fetch Marks
      const { data: markData } = await supabase
        .from("Mark")
        .select("*")
        .eq("studentId", student.id)
        .maybeSingle();

      if (markData) {
        setStudentMarks({
          midTerm: markData.midTerm,
          finalTerm: markData.finalTerm
        });
      } else {
        setStudentMarks({ midTerm: 0, finalTerm: 0 });
      }

      // 3. Fetch Attendance
      const { data: attData } = await supabase
        .from("Attendance")
        .select("*")
        .eq("studentId", student.id)
        .order("date", { ascending: false });

      if (attData) {
        setStudentAttendance(attData.map(a => ({ id: a.id, date: a.date, status: a.status })));
      } else {
        setStudentAttendance([]);
      }

      // 4. Fetch Assignments matching this student's Course & Division (Batch uploading flow)
      const { data: assData } = await supabase
        .from("Assignment")
        .select("*")
        .eq("courseId", student.courseId)
        .eq("divisionId", student.divisionId)
        .order("dueDate", { ascending: true });

      if (assData) {
        setStudentAssignments(assData);
      } else {
        setStudentAssignments([]);
      }

      // 5. Fetch Submissions for this student
      const { data: subData } = await supabase
        .from("AssignmentSubmission")
        .select("*")
        .eq("studentId", student.id);

      if (subData) {
        setStudentSubmissions(subData);
      } else {
        setStudentSubmissions([]);
      }
    } catch (e) {
      console.error("Error loading student logs:", e);
    }
  };

  const handleSaveStudentFees = async () => {
    try {
      const { data: feeData } = await supabase
        .from("Fee")
        .select("id")
        .eq("studentId", selectedStudent.id)
        .maybeSingle();

      const payload = {
        studentId: selectedStudent.id,
        totalAmount: studentFees.totalAmount,
        paidAmount: studentFees.paidAmount,
        balanceAmount: studentFees.totalAmount - studentFees.paidAmount
      };

      const response = await fetch("/api/admin/data", {
        method: feeData ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${currentUser.id}`,
        },
        body: JSON.stringify({
          table: "Fee",
          id: feeData?.id,
          data: payload
        }),
      });

      if (response.ok) {
        alert("Fees ledger updated successfully in Supabase!");
      } else {
        const res = await response.json();
        alert(`Error: ${res.error}`);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSaveStudentMarks = async () => {
    try {
      const { data: markData } = await supabase
        .from("Mark")
        .select("id")
        .eq("studentId", selectedStudent.id)
        .maybeSingle();

      const payload = {
        studentId: selectedStudent.id,
        midTerm: studentMarks.midTerm,
        finalTerm: studentMarks.finalTerm
      };

      const response = await fetch("/api/admin/data", {
        method: markData ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${currentUser.id}`,
        },
        body: JSON.stringify({
          table: "Mark",
          id: markData?.id,
          data: payload
        }),
      });

      if (response.ok) {
        alert("Marks roster updated successfully in Supabase!");
      } else {
        const res = await response.json();
        alert(`Error: ${res.error}`);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogAttendance = async () => {
    try {
      const payload = {
        studentId: selectedStudent.id,
        date: new Date().toISOString().substring(0, 10),
        status: "Present"
      };

      const response = await fetch("/api/admin/data", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${currentUser.id}`,
        },
        body: JSON.stringify({
          table: "Attendance",
          data: payload
        }),
      });

      if (response.ok) {
        loadStudentDetails(selectedStudent);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleToggleAttendanceLog = async (logId: string, currentStatus: string) => {
    try {
      const response = await fetch("/api/admin/data", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${currentUser.id}`,
        },
        body: JSON.stringify({
          table: "Attendance",
          id: logId,
          data: { status: currentStatus === "Present" ? "Absent" : "Present" }
        }),
      });

      if (response.ok) {
        loadStudentDetails(selectedStudent);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleCreateAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!assignTitle || !assignDesc || !assignCourseId || !assignDivisionId) {
      alert("Please fill in all batch/division fields.");
      return;
    }

    try {
      const payload = {
        title: assignTitle,
        description: assignDesc,
        dueDate: assignDueDate ? new Date(assignDueDate).toISOString() : new Date().toISOString(),
        courseId: assignCourseId,
        divisionId: assignDivisionId,
        isGiven: true,
      };

      const response = await fetch("/api/admin/data", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${currentUser.id}`,
        },
        body: JSON.stringify({
          table: "Assignment",
          data: payload
        }),
      });

      if (response.ok) {
        setAssignTitle("");
        setAssignDesc("");
        setAssignDueDate("");
        setAssignmentFormOpen(false);
        if (selectedStudent) {
          loadStudentDetails(selectedStudent);
        } else {
          fetchItems();
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateStudyMaterial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!materialTitle || !materialContent || !materialCourseId || !materialDivisionId) return;

    try {
      const payload = {
        title: materialTitle,
        fileUrl: materialContent, 
        courseId: materialCourseId,
        divisionId: materialDivisionId
      };

      const response = await fetch("/api/admin/data", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${currentUser.id}`,
        },
        body: JSON.stringify({
          table: "StudyMaterial",
          data: payload
        }),
      });

      if (response.ok) {
        setMaterialTitle("");
        setMaterialContent("");
        setMaterialFormOpen(false);
        fetchItems();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleAssignmentStatus = async (assId: string, currentStatus: boolean) => {
    try {
      const response = await fetch("/api/admin/data", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${currentUser.id}`,
        },
        body: JSON.stringify({
          table: "Assignment",
          id: assId,
          data: { isGiven: !currentStatus }
        }),
      });

      if (response.ok) {
        if (selectedStudent) {
          loadStudentDetails(selectedStudent);
        } else {
          fetchItems();
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveSubmission = async (assignmentId: string, status: string, grade: string) => {
    try {
      const { data: existing } = await supabase
        .from("AssignmentSubmission")
        .select("id")
        .eq("assignmentId", assignmentId)
        .eq("studentId", selectedStudent.id)
        .maybeSingle();

      const payload = {
        assignmentId,
        studentId: selectedStudent.id,
        status,
        grade: status === "Graded" ? (grade || "A") : null
      };

      const response = await fetch("/api/admin/data", {
        method: existing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${currentUser.id}`,
        },
        body: JSON.stringify({
          table: "AssignmentSubmission",
          id: existing?.id,
          data: payload
        }),
      });

      if (response.ok) {
        alert("Assignment submission status updated!");
        loadStudentDetails(selectedStudent);
      } else {
        const res = await response.json();
        alert(`Error: ${res.error}`);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchExtraData = async () => {
    try {
      const { data: deptData } = await supabase.from("Department").select("id, name, code");
      const { data: courseData } = await supabase.from("Course").select("id, name, code");
      const { data: divData } = await supabase.from("Division").select("id, name");
      const { data: yearData } = await supabase.from("AcademicYear").select("id, name");
      const { data: subData } = await supabase.from("Subject").select("id, name, code");

      if (deptData) setDepartments(deptData);
      if (courseData) setCourses(courseData);
      if (divData) setDivisions(divData);
      if (yearData) setAcademicYears(yearData);
      if (subData) setSubjects(subData);
    } catch (e) {
      console.warn("Error fetching reference lists:", e);
    }
  };

  const fetchItems = async () => {
    setLoading(true);
    try {
      const stored = localStorage.getItem("cocsit_admin_user");
      if (!stored) {
        router.push("/login");
        return;
      }
      const parsedUser = JSON.parse(stored);
      setCurrentUser(parsedUser);

      await fetchExtraData();

      if (parsedUser.role === "STUDENT") {
        const { data: stProfile } = await supabase
          .from("Student")
          .select("*, course:Course(*), division:Division(*), academicYear:AcademicYear(*)")
          .eq("email", parsedUser.email)
          .maybeSingle();

        if (stProfile) {
          setStudentProfile(stProfile);
          await loadStudentDetails(stProfile);
        }
        setLoading(false);
        return;
      }

      if (slug === "homepage" || slug === "settings") {
        const { data } = await supabase
          .from("CollegeInfo")
          .select("*")
          .eq("id", "cocsit-info")
          .maybeSingle();

        if (data) {
          setCollegeInfo(data);
        }
      } else {
        const tableName = getTableName(slug);
        if (tableName) {
          let query = supabase.from(tableName).select("*");
          
          if (slug === "faculty") {
            query = supabase.from("Faculty").select("*, department:Department(*)");
          } else if (slug === "students") {
            query = supabase.from("Student").select("*, course:Course(*), division:Division(*), academicYear:AcademicYear(*)");
          } else if (slug === "subjects") {
            query = supabase.from("Subject").select("*, course:Course(*)");
          } else if (slug === "assignments") {
            query = supabase.from("Assignment").select("*, course:Course(*), division:Division(*)");
          } else if (slug === "study-material") {
            query = supabase.from("StudyMaterial").select("*, course:Course(*), division:Division(*)");
          }

          const { data, error } = await query;
          if (data && !error) {
            setItems(data);
          }
        }
      }
    } catch (err) {
      console.error("Error loading workspace data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
    setSelectedStudent(null); 
  }, [slug]);

  const getTableName = (slugName: string) => {
    switch (slugName) {
      case "faculty": return "Faculty";
      case "students": return "Student";
      case "subjects": return "Subject";
      case "divisions": return "Division";
      case "academic-years": return "AcademicYear";
      case "news": return "NewsEvent";
      case "gallery": return "GalleryImage";
      case "downloads": return "Download";
      case "assignments": return "Assignment";
      case "study-material": return "StudyMaterial";
      default: return "";
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || !confirmPassword) {
      setFormError("Please fill in all fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setFormError("Passwords do not match.");
      return;
    }

    setFormLoading(true);
    setFormError(null);
    setFormSuccess(false);

    try {
      const response = await fetch("/api/admin/data", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${currentUser.id}`,
        },
        body: JSON.stringify({
          table: "UserProfile",
          id: currentUser.id,
          data: { password: newPassword }
        }),
      });

      const result = await response.json();
      if (!response.ok) {
        setFormError(result.error || "Failed to update password.");
      } else {
        setFormSuccess(true);
        setNewPassword("");
        setConfirmPassword("");
        setTimeout(() => setFormSuccess(false), 2000);
      }
    } catch (err) {
      setFormError("Database connection error.");
    } finally {
      setFormLoading(false);
    }
  };

  const handleSaveCollegeInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setFormError(null);
    setFormSuccess(false);

    try {
      const response = await fetch("/api/admin/data", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${currentUser.id}`,
        },
        body: JSON.stringify({
          table: "CollegeInfo",
          id: "cocsit-info",
          data: collegeInfo
        }),
      });

      if (response.ok) {
        setFormSuccess(true);
        setTimeout(() => setFormSuccess(false), 2500);
      } else {
        const result = await response.json();
        setFormError(result.error || "Failed to save settings.");
      }
    } catch (err) {
      setFormError("Failed to save changes.");
    } finally {
      setFormLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setFormError(null);
    setFormSuccess(false);
    
    if (slug === "faculty") {
      setItemFormData({ name: "", designation: "Assistant Professor", qualification: "", experience: "", email: "", sortOrder: 0, departmentId: departments[0]?.id || "" });
    } else if (slug === "students") {
      setItemFormData({ name: "", rollNo: 101, email: "", phone: "", semester: "Semester I", courseId: courses[0]?.id || "", divisionId: divisions[0]?.id || "", academicYearId: academicYears[0]?.id || "" });
    } else if (slug === "subjects") {
      setItemFormData({ name: "", code: "", courseId: courses[0]?.id || "" });
    } else if (slug === "divisions" || slug === "academic-years") {
      setItemFormData({ name: "" });
    } else if (slug === "news") {
      setItemFormData({ title: "", content: "", category: "Academic", location: "", date: new Date().toISOString().substring(0, 10) });
    } else if (slug === "gallery") {
      setItemFormData({ url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f", caption: "", category: "Campus" });
    } else if (slug === "downloads") {
      setItemFormData({ title: "", fileUrl: "#", category: "Syllabus" });
    }
    setModalOpen(true);
  };

  const handleItemSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setFormError(null);

    const table = getTableName(slug);
    if (!table) return;

    try {
      const response = await fetch("/api/admin/data", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${currentUser.id}`,
        },
        body: JSON.stringify({
          table,
          data: itemFormData
        }),
      });

      const result = await response.json();
      if (!response.ok) {
        setFormError(result.error || "Failed to save record.");
      } else {
        setModalOpen(false);
        fetchItems(); 
      }
    } catch (err) {
      setFormError("Failed to save entry.");
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteItem = async (id: string) => {
    if (!confirm("Are you sure you want to delete this record?")) return;
    try {
      const response = await fetch(`/api/admin/data?table=${getTableName(slug)}&id=${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${currentUser.id}`,
        },
      });

      if (response.ok) {
        setItems(prev => prev.filter(item => item.id !== id));
      } else {
        const result = await response.json();
        alert(`Deletion failed: ${result.error}`);
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Render workspace content dynamically based on slug
  const renderSlugContent = () => {
    if (isStudent) {
      if (!studentProfile) {
        return (
          <div className="glass-card p-8 text-center rounded-2xl border border-zinc-800">
            <HelpCircle className="w-8 h-8 text-zinc-500 mx-auto mb-2" />
            <p className="text-sm text-zinc-400">Your email ({currentUser?.email}) was not found in the Student Roster database. Please contact the administrator.</p>
          </div>
        );
      }
      return (
        <div className="glass-card p-6 md:p-8 rounded-3xl border border-zinc-800 space-y-6">
          <div className="flex items-center gap-4 border-b border-zinc-900 pb-4">
            <div className="w-14 h-14 rounded-2xl bg-brand-gold/10 border border-brand-gold/25 flex items-center justify-center font-display font-black text-xl text-brand-gold">
              {studentProfile.name[0]}
            </div>
            <div>
              <h3 className="font-display font-black text-xl text-white">{studentProfile.name}</h3>
              <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">
                Roll No: {studentProfile.rollNo} | Course: {studentProfile.course?.code || "N/A"} | Division: {studentProfile.division?.name || "N/A"} | Sem: {studentProfile.semester || "Semester I"}
              </p>
            </div>
          </div>

          <div className="flex gap-2 border-b border-zinc-900 pb-2 overflow-x-auto select-none scrollbar-none">
            {["Attendance", "Marks", "Assignments", "Timetable", "Fees", "Notices", "Profile"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveDetailTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                  activeDetailTab === tab 
                    ? "bg-brand-gold text-brand-obsidian font-bold shadow-md shadow-brand-gold/10" 
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900/60"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="space-y-4 pt-2 text-zinc-300">
            {activeDetailTab === "Profile" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="space-y-3">
                  <div className="flex justify-between border-b border-zinc-900/40 pb-2"><span className="text-zinc-500">Full Name</span><strong className="text-white">{studentProfile.name}</strong></div>
                  <div className="flex justify-between border-b border-zinc-900/40 pb-2"><span className="text-zinc-500">Roll Number</span><strong className="text-white">{studentProfile.rollNo}</strong></div>
                  <div className="flex justify-between border-b border-zinc-900/40 pb-2"><span className="text-zinc-500">Email</span><strong className="text-white">{studentProfile.email}</strong></div>
                  <div className="flex justify-between border-b border-zinc-900/40 pb-2"><span className="text-zinc-500">Phone</span><strong className="text-white">{studentProfile.phone}</strong></div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between border-b border-zinc-900/40 pb-2"><span className="text-zinc-500">Course</span><strong className="text-brand-gold">{studentProfile.course?.name || "N/A"}</strong></div>
                  <div className="flex justify-between border-b border-zinc-900/40 pb-2"><span className="text-zinc-500">Division</span><strong className="text-white">{studentProfile.division?.name || "N/A"}</strong></div>
                  <div className="flex justify-between border-b border-zinc-900/40 pb-2"><span className="text-zinc-500">Academic Year</span><strong className="text-white">{studentProfile.academicYear?.name || "N/A"}</strong></div>
                  <div className="flex justify-between border-b border-zinc-900/40 pb-2"><span className="text-zinc-500">Current Semester</span><strong className="text-white">{studentProfile.semester || "Semester I"}</strong></div>
                </div>
              </div>
            )}

            {activeDetailTab === "Attendance" && (
              <div className="space-y-4">
                <span className="text-xs text-zinc-500">Your Day to Day Attendance Logs</span>
                <div className="overflow-hidden rounded-xl border border-zinc-900 bg-zinc-950/20">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-zinc-900 bg-zinc-950/60 text-zinc-500 font-bold uppercase">
                        <th className="px-4 py-2.5">Date</th>
                        <th className="px-4 py-2.5 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900/60">
                      {studentAttendance.length === 0 ? (
                        <tr><td colSpan={2} className="px-4 py-6 text-center text-zinc-500 italic">No attendance logged yet.</td></tr>
                      ) : (
                        studentAttendance.map((log, idx) => (
                          <tr key={idx} className="text-zinc-300">
                            <td className="px-4 py-2.5 font-mono">{log.date}</td>
                            <td className="px-4 py-2.5 text-center">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${log.status === "Present" ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"}`}>
                                {log.status}
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeDetailTab === "Marks" && (
              <div className="space-y-4 max-w-md">
                <span className="text-xs text-zinc-500">Your Exam Records</span>
                <div className="space-y-3 bg-zinc-950/20 p-4 rounded-xl border border-zinc-900">
                  <div className="flex justify-between items-center border-b border-zinc-900/40 pb-2">
                    <span className="text-xs text-zinc-400">Mid-Term Examination (30)</span>
                    <strong className="text-white font-mono">{studentMarks.midTerm} Marks</strong>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-zinc-400">Final Term Examination (100)</span>
                    <strong className="text-white font-mono">{studentMarks.finalTerm} Marks</strong>
                  </div>
                </div>
              </div>
            )}

            {activeDetailTab === "Assignments" && (
              <div className="space-y-4">
                <span className="text-xs text-zinc-500 font-semibold">Your Batch & Division Assignments</span>
                <div className="space-y-2">
                  {studentAssignments.length === 0 ? (
                    <p className="text-zinc-500 text-xs italic">No assignments posted for your division.</p>
                  ) : (
                    studentAssignments.map((ass) => {
                      const sub = studentSubmissions.find(s => s.assignmentId === ass.id);
                      const subStatus = sub?.status || "Pending";
                      const subGrade = sub?.grade || "";

                      return (
                        <div key={ass.id} className="bg-zinc-950/20 p-4 rounded-xl border border-zinc-900 flex justify-between items-center">
                          <div>
                            <strong className="text-white text-xs block">{ass.title}</strong>
                            <p className="text-zinc-400 text-[10px] mt-0.5">{ass.description}</p>
                            <span className="text-[9px] text-rose-400 font-semibold block mt-1">Due: {new Date(ass.dueDate).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`text-[9px] font-black uppercase px-3 py-1 rounded-full border ${
                              subStatus === "Graded" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                              subStatus === "Submitted" ? "bg-blue-500/10 text-blue-400 border-blue-500/20" :
                              "bg-rose-500/10 text-rose-400 border-rose-500/20"
                            }`}>
                              Submission: {subStatus} {subStatus === "Graded" && `(${subGrade})`}
                            </span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {activeDetailTab === "Timetable" && (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-zinc-900 bg-zinc-950/60 text-zinc-500 font-bold uppercase">
                      <th className="px-4 py-2.5">Day</th>
                      <th className="px-4 py-2.5">09:00 AM - 10:00 AM</th>
                      <th className="px-4 py-2.5">10:00 AM - 11:00 AM</th>
                      <th className="px-4 py-2.5">11:30 AM - 12:30 PM</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-900/60 text-zinc-300">
                    <tr><td className="px-4 py-2.5 font-bold text-white bg-zinc-950/40">Mon</td><td className="font-mono">DBMS</td><td className="font-mono">Java</td><td className="font-mono">OS</td></tr>
                    <tr><td className="px-4 py-2.5 font-bold text-white bg-zinc-950/40">Tue</td><td className="font-mono">Java</td><td className="font-mono">DBMS</td><td className="font-mono">Web Tech</td></tr>
                    <tr><td className="px-4 py-2.5 font-bold text-white bg-zinc-950/40">Wed</td><td className="font-mono">DBMS</td><td className="font-mono">OS</td><td className="font-mono">Java Lab</td></tr>
                  </tbody>
                </table>
              </div>
            )}

            {activeDetailTab === "Fees" && (
              <div className="space-y-4 max-w-md">
                <span className="text-xs text-zinc-500">Your Fees Summary</span>
                <div className="grid grid-cols-3 gap-3 bg-zinc-950/20 p-4 rounded-xl border border-zinc-900 text-center">
                  <div><span className="text-[9px] text-zinc-500 font-bold uppercase block">Total</span><strong className="text-sm text-white font-mono">₹{studentFees.totalAmount}</strong></div>
                  <div><span className="text-[9px] text-zinc-500 font-bold uppercase block">Paid</span><strong className="text-sm text-emerald-400 font-mono">₹{studentFees.paidAmount}</strong></div>
                  <div><span className="text-[9px] text-zinc-500 font-bold uppercase block">Balance</span><strong className="text-sm text-rose-400 font-mono">₹{studentFees.balanceAmount}</strong></div>
                </div>
                {studentFees.balanceAmount > 0 && (
                  <button className="btn-gold px-6 py-2 rounded-xl text-xs font-semibold cursor-pointer">Pay Balance Online</button>
                )}
              </div>
            )}

            {activeDetailTab === "Notices" && (
              <div className="space-y-3">
                <span className="text-xs text-zinc-500">Linked Academic Notices</span>
                <div className="bg-zinc-950/20 p-4 rounded-xl border border-zinc-900 space-y-1">
                  <div className="flex justify-between items-center"><strong className="text-white text-xs">Submission of DBMS Lab Journal</strong><span className="text-[9px] font-bold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded">URGENT</span></div>
                  <p className="text-zinc-500 text-[11px]">All students must submit their DBMS lab files to Mrs. Joshi on or before Friday.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }

    switch (slug) {
      case "profile":
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-6 rounded-2xl border border-zinc-800/60 flex flex-col items-center text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center font-display font-bold text-2xl text-brand-gold">
                {currentUser?.name?.[0]}
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-bold text-lg text-white">{currentUser?.name}</h3>
                <span className="text-[10px] text-brand-gold font-bold uppercase tracking-wider bg-zinc-950 border border-zinc-900 px-3 py-1 rounded-full">
                  {currentUser?.role}
                </span>
              </div>
              <div className="w-full border-t border-zinc-900 pt-4 text-left space-y-3 text-xs text-zinc-400">
                <div className="flex justify-between"><span className="text-zinc-600">Email:</span><span>{currentUser?.email}</span></div>
              </div>
            </div>

            <div className="md:col-span-2 glass-card p-6 md:p-8 rounded-2xl border border-zinc-800/60 space-y-6">
              <div className="space-y-1">
                <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
                  <Lock className="w-5 h-5 text-brand-gold" />
                  Credentials Settings
                </h3>
                <p className="text-zinc-500 text-xs">Update your portal password. Changes write directly to the database.</p>
              </div>

              {formError && (
                <div className="flex items-start gap-2.5 p-3.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl">
                  <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                  <span>{formError}</span>
                </div>
              )}

              {formSuccess && (
                <div className="flex items-start gap-2.5 p-3.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl">
                  <Check className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                  <span>Password updated successfully!</span>
                </div>
              )}

              <form onSubmit={handleUpdatePassword} className="space-y-4 max-w-md">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400">New Password</label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400">Confirm Password</label>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <button type="submit" className="btn-gold px-6 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer">
                  {formLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save Password
                </button>
              </form>
            </div>
          </div>
        );

      case "homepage":
        return (
          <div className="glass-card p-6 md:p-8 rounded-2xl border border-zinc-800/60 space-y-6">
            <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
              <Home className="w-5 h-5 text-brand-gold" /> Homepage Content Editor
            </h3>
            
            {formSuccess && <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl">Changes saved to homepage.</div>}
            
            <form onSubmit={handleSaveCollegeInfo} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400">College Name</label>
                  <input type="text" disabled={isStudent} value={collegeInfo.name} onChange={(e) => setCollegeInfo({ ...collegeInfo, name: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none disabled:opacity-50" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400">College Tagline</label>
                  <input type="text" disabled={isStudent} value={collegeInfo.tagline} onChange={(e) => setCollegeInfo({ ...collegeInfo, tagline: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none disabled:opacity-50" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-400">About College</label>
                <textarea rows={4} disabled={isStudent} value={collegeInfo.about} onChange={(e) => setCollegeInfo({ ...collegeInfo, about: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none disabled:opacity-50" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400">Vision Statement</label>
                  <textarea rows={3} disabled={isStudent} value={collegeInfo.vision} onChange={(e) => setCollegeInfo({ ...collegeInfo, vision: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none disabled:opacity-50" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400">Mission Statement</label>
                  <textarea rows={3} disabled={isStudent} value={collegeInfo.mission} onChange={(e) => setCollegeInfo({ ...collegeInfo, mission: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none disabled:opacity-50" />
                </div>
              </div>
              {!isStudent && (
                <button type="submit" className="btn-gold px-6 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer">
                  {formLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save Homepage Content
                </button>
              )}
            </form>
          </div>
        );

      case "settings":
        return (
          <div className="glass-card p-6 md:p-8 rounded-2xl border border-zinc-800/60 space-y-6">
            <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
              <Settings className="w-5 h-5 text-brand-gold" /> System & Contact Details
            </h3>
            
            {formSuccess && <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl">Changes saved to database settings.</div>}
            
            <form onSubmit={handleSaveCollegeInfo} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400">Established Year</label>
                  <input type="text" disabled={isStudent} value={collegeInfo.established} onChange={(e) => setCollegeInfo({ ...collegeInfo, established: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none disabled:opacity-50" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400">NAAC Grade</label>
                  <input type="text" disabled={isStudent} value={collegeInfo.naacGrade} onChange={(e) => setCollegeInfo({ ...collegeInfo, naacGrade: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none disabled:opacity-50" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400">College Phone</label>
                  <input type="text" disabled={isStudent} value={collegeInfo.phone} onChange={(e) => setCollegeInfo({ ...collegeInfo, phone: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none disabled:opacity-50" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400">College Email</label>
                  <input type="email" disabled={isStudent} value={collegeInfo.email} onChange={(e) => setCollegeInfo({ ...collegeInfo, email: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none disabled:opacity-50" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400">College Address</label>
                  <input type="text" disabled={isStudent} value={collegeInfo.address} onChange={(e) => setCollegeInfo({ ...collegeInfo, address: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none disabled:opacity-50" />
                </div>
              </div>
              {!isStudent && (
                <button type="submit" className="btn-gold px-6 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer">
                  {formLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save Settings
                </button>
              )}
            </form>
          </div>
        );

      case "timetable":
        return (
          <div className="glass-card rounded-2xl border border-zinc-800/60 p-6 space-y-6">
            <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-brand-gold" /> Timetable
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-900 bg-zinc-950/60 text-zinc-500 font-bold uppercase tracking-wider">
                    <th className="px-4 py-3">Day</th>
                    <th className="px-4 py-3">09:00 AM - 10:00 AM</th>
                    <th className="px-4 py-3">10:00 AM - 11:00 AM</th>
                    <th className="px-4 py-3">11:00 AM - 11:30 AM</th>
                    <th className="px-4 py-3">11:30 AM - 12:30 PM</th>
                    <th className="px-4 py-3">12:30 PM - 01:30 PM</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900/60 text-zinc-300">
                  {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((day, idx) => (
                    <tr key={idx} className="hover:bg-zinc-950/20">
                      <td className="px-4 py-3 font-semibold text-white bg-zinc-950/40">{day}</td>
                      <td className="px-4 py-3">BCA-301 (Java)</td>
                      <td className="px-4 py-3">BCA-302 (DBMS)</td>
                      <td className="px-4 py-3 text-zinc-600 font-bold text-center bg-zinc-950/10">BREAK</td>
                      <td className="px-4 py-3">BCA-303 (OS)</td>
                      <td className="px-4 py-3">BCA-304 (Web Tech)</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case "assignments":
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
                <FileEdit className="w-5 h-5 text-brand-gold" /> Batch Assignments
              </h3>
              {!isStudent && (
                <button onClick={() => setAssignmentFormOpen(true)} className="btn-gold px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer">
                  <Plus className="w-4 h-4" /> Create Assignment
                </button>
              )}
            </div>

            {assignmentFormOpen && (
              <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="glass-card max-w-md w-full rounded-3xl border border-zinc-800 p-6 md:p-8 space-y-4 relative">
                  <button onClick={() => setAssignmentFormOpen(false)} className="absolute top-4 right-4 text-zinc-500 hover:text-white cursor-pointer"><X className="w-4.5 h-4.5" /></button>
                  <h3 className="font-display font-black text-xl text-white">Create Batch Assignment</h3>
                  <form onSubmit={handleCreateAssignment} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-zinc-400">Assignment Title</label>
                      <input type="text" required value={assignTitle} onChange={(e) => setAssignTitle(e.target.value)} className="w-full bg-brand-obsidian border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-zinc-400">Description</label>
                      <textarea required value={assignDesc} onChange={(e) => setAssignDesc(e.target.value)} className="w-full bg-brand-obsidian border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none" rows={3} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-zinc-400">Target Course / Batch</label>
                        <select required onChange={(e) => setAssignCourseId(e.target.value)} className="w-full bg-brand-obsidian border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none">
                          <option value="">-- Choose Course --</option>
                          {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-zinc-400">Target Division</label>
                        <select required onChange={(e) => setAssignDivisionId(e.target.value)} className="w-full bg-brand-obsidian border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none">
                          <option value="">-- Choose Division --</option>
                          {divisions.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-zinc-400">Due Date</label>
                      <input type="date" value={assignDueDate} onChange={(e) => setAssignDueDate(e.target.value)} className="w-full bg-brand-obsidian border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none relative z-[999] pointer-events-auto cursor-pointer" />
                    </div>
                    <button type="submit" className="btn-gold w-full py-2.5 rounded-xl text-xs font-semibold cursor-pointer">Publish Batch Assignment</button>
                  </form>
                </div>
              </div>
            )}

            <div className="glass-card rounded-2xl border border-zinc-800/60 overflow-hidden">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-zinc-900 bg-zinc-950/60 text-zinc-500 font-bold uppercase tracking-wider">
                    <th className="px-6 py-3">Title / Description</th>
                    <th className="px-6 py-3">Batch & Division</th>
                    <th className="px-6 py-3">Status Log</th>
                    <th className="px-6 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900/60 text-zinc-300">
                  {items.length === 0 ? (
                    <tr><td colSpan={4} className="px-6 py-8 text-center text-zinc-500 italic">No batch assignments published yet.</td></tr>
                  ) : (
                    items.map((ass) => (
                      <tr key={ass.id} className="hover:bg-zinc-950/20">
                        <td className="px-6 py-4">
                          <strong className="text-white block">{ass.title}</strong>
                          <span className="text-zinc-500 text-[10px] block mt-0.5">{ass.description}</span>
                        </td>
                        <td className="px-6 py-4 font-semibold">
                          Course: {ass.course?.code || "N/A"} | Division: {ass.division?.name || "N/A"}
                        </td>
                        <td className="px-6 py-4">
                          <button
                            disabled={isStudent}
                            onClick={() => handleToggleAssignmentStatus(ass.id, ass.isGiven)}
                            className={`px-3 py-1 rounded-lg font-bold text-[9px] uppercase cursor-pointer ${
                              ass.isGiven ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-zinc-900 text-zinc-500 border border-zinc-800"
                            }`}
                          >
                            {ass.isGiven ? "Active / Assigned" : "Inactive"}
                          </button>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button onClick={() => handleDeleteItem(ass.id)} className="text-zinc-600 hover:text-rose-400 p-1.5 rounded-lg border border-transparent hover:border-zinc-800 cursor-pointer"><Trash2 className="w-4 h-4" /></button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        );

      case "study-material":
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
                <FolderOpen className="w-5 h-5 text-brand-gold" /> Class Study Materials
              </h3>
              {!isStudent && (
                <button onClick={() => setMaterialFormOpen(true)} className="btn-gold px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer">
                  <Plus className="w-4 h-4" /> Upload Material
                </button>
              )}
            </div>

            {materialFormOpen && (
              <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="glass-card max-w-md w-full rounded-3xl border border-zinc-800 p-6 md:p-8 space-y-4 relative">
                  <button onClick={() => setMaterialFormOpen(false)} className="absolute top-4 right-4 text-zinc-500 hover:text-white cursor-pointer"><X className="w-4.5 h-4.5" /></button>
                  <h3 className="font-display font-black text-xl text-white">Upload Class Study Material</h3>
                  <form onSubmit={handleCreateStudyMaterial} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-zinc-400">Material Title</label>
                      <input type="text" required value={materialTitle} onChange={(e) => setMaterialTitle(e.target.value)} className="w-full bg-brand-obsidian border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-zinc-400">Syllabus Text / Resource Details</label>
                      <textarea required value={materialContent} onChange={(e) => setMaterialContent(e.target.value)} className="w-full bg-brand-obsidian border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none" rows={3} placeholder="Paste syllabus text or links here..." />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-zinc-400">Target Course / Batch</label>
                        <select required onChange={(e) => setMaterialCourseId(e.target.value)} className="w-full bg-brand-obsidian border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none">
                          <option value="">-- Choose Course --</option>
                          {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-zinc-400">Target Division</label>
                        <select required onChange={(e) => setMaterialDivisionId(e.target.value)} className="w-full bg-brand-obsidian border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none">
                          <option value="">-- Choose Division --</option>
                          {divisions.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                        </select>
                      </div>
                    </div>
                    <button type="submit" className="btn-gold w-full py-2.5 rounded-xl text-xs font-semibold cursor-pointer">Upload Material</button>
                  </form>
                </div>
              </div>
            )}

            <div className="glass-card rounded-2xl border border-zinc-800/60 overflow-hidden">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-zinc-900 bg-zinc-950/60 text-zinc-500 font-bold uppercase tracking-wider">
                    <th className="px-6 py-3">Resource Title / Content</th>
                    <th className="px-6 py-3">Assigned Batch & Division</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900/60 text-zinc-300">
                  {items.length === 0 ? (
                    <tr><td colSpan={3} className="px-6 py-8 text-center text-zinc-500 italic">No study materials uploaded for this division.</td></tr>
                  ) : (
                    items.map((mat) => (
                      <tr key={mat.id} className="hover:bg-zinc-950/20">
                        <td className="px-6 py-4">
                          <strong className="text-white block">{mat.title}</strong>
                          <p className="text-zinc-500 text-[10px] mt-0.5">{mat.fileUrl}</p>
                        </td>
                        <td className="px-6 py-4 font-semibold text-brand-gold">
                          {mat.course?.code || "N/A"} - Division {mat.division?.name || "N/A"}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button onClick={() => handleDeleteItem(mat.id)} className="text-zinc-600 hover:text-rose-400 p-1.5 rounded-lg border border-transparent hover:border-zinc-800 cursor-pointer"><Trash2 className="w-4 h-4" /></button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-display font-bold text-lg text-white flex items-center gap-2 capitalize">
                {slug.replace("-", " ")} Database Registry
              </h3>
              {!isStudent && (
                <button onClick={handleOpenAdd} className="btn-gold px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer">
                  <Plus className="w-4 h-4" /> Add New
                </button>
              )}
            </div>

            <div className="glass-card rounded-2xl border border-zinc-800/60 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-900 bg-zinc-950/60 text-zinc-500 font-bold uppercase tracking-wider">
                      <th className="px-6 py-3">Details</th>
                      <th className="px-6 py-3">Attributes</th>
                      <th className="px-6 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-900/60 text-sm">
                    {items.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="px-6 py-8 text-center text-zinc-500 italic">
                          No database entries found for this category. Click Add New to create one!
                        </td>
                      </tr>
                    ) : (
                      items.map((item) => (
                        <tr 
                          key={item.id} 
                          className={`text-zinc-300 transition-colors ${slug === "students" ? "cursor-pointer hover:bg-zinc-950/40 hover:border-brand-gold/15" : "hover:bg-zinc-950/20"}`}
                          onClick={() => {
                            if (slug === "students") {
                              setSelectedStudent(item);
                              setActiveDetailTab("Profile");
                              loadStudentDetails(item); 
                            }
                          }}
                        >
                          <td className="px-6 py-4">
                            <span className="font-bold text-white block">{item.name || item.title || item.caption}</span>
                            <span className="text-zinc-500 text-xs font-mono">{item.email || item.code || item.category}</span>
                          </td>
                          <td className="px-6 py-4 text-xs font-semibold text-zinc-400">
                            {slug === "faculty" && `Designation: ${item.designation} (${item.department?.name || "No Dept"})`}
                            {slug === "students" && `Roll No: ${item.rollNo} (${item.course?.code || "No Course"}) | Sem: ${item.semester || "Semester I"}`}
                            {slug === "subjects" && `Course: ${item.course?.name || "No Course"}`}
                            {slug === "news" && `Date: ${new Date(item.date).toLocaleDateString()} | Location: ${item.location}`}
                            {slug === "gallery" && `Caption: ${item.caption} (URL: ${item.url.substring(0, 30)}...)`}
                            {slug === "downloads" && `Category: ${item.category}`}
                            {slug === "divisions" && `Division: ${item.name}`}
                            {slug === "academic-years" && `Academic Year: ${item.name}`}
                          </td>
                          <td className="px-6 py-4 text-right">
                            {!isStudent && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation(); 
                                  handleDeleteItem(item.id);
                                }}
                                className="text-zinc-500 hover:text-rose-400 p-2 rounded-lg bg-zinc-950 border border-zinc-900 cursor-pointer"
                                title="Delete Item"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="space-y-1">
        <h1 className="font-display font-black text-3xl text-white tracking-tight capitalize">
          {slug.replace("-", " ")}
        </h1>
        <p className="text-zinc-500 text-sm">
          Welcome to the {currentUser?.role?.toLowerCase()} control terminal for {slug.replace("-", " ")}.
        </p>
      </div>

      {renderSlugContent()}

      {/* Dynamic Creation Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="glass-card max-w-md w-full rounded-3xl border border-zinc-800 p-6 md:p-8 space-y-6 relative shadow-2xl">
            <button onClick={() => setModalOpen(false)} className="absolute top-4 right-4 p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-500 hover:text-white cursor-pointer">
              <X className="w-4.5 h-4.5" />
            </button>

            <div className="space-y-1">
              <h3 className="font-display font-black text-xl text-white capitalize">Add {slug.replace("-", " ")}</h3>
              <p className="text-zinc-500 text-xs">Fill out the database fields below.</p>
            </div>

            {formError && (
              <div className="flex items-start gap-2.5 p-3.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleItemSubmit} className="space-y-4">
              {(slug === "faculty" || slug === "students" || slug === "subjects" || slug === "divisions" || slug === "academic-years") && (
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400">Full Name / Title</label>
                  <input type="text" required onChange={(e) => setItemFormData({ ...itemFormData, name: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none" />
                </div>
              )}

              {slug === "faculty" && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-zinc-400">Designation</label>
                      <input type="text" required defaultValue="Assistant Professor" onChange={(e) => setItemFormData({ ...itemFormData, designation: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-zinc-400">Experience</label>
                      <input type="text" required placeholder="e.g. 5 Years" onChange={(e) => setItemFormData({ ...itemFormData, experience: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-400">Qualifications</label>
                    <input type="text" required placeholder="e.g. MCA, M.Tech" onChange={(e) => setItemFormData({ ...itemFormData, qualification: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-400">Department</label>
                    <select onChange={(e) => setItemFormData({ ...itemFormData, departmentId: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none">
                      {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                    </select>
                  </div>
                </>
              )}

              {slug === "students" && (
                <>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-zinc-400">Roll No</label>
                      <input type="number" required defaultValue="101" onChange={(e) => setItemFormData({ ...itemFormData, rollNo: parseInt(e.target.value) || 0 })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-zinc-400">Phone</label>
                      <input type="text" required onChange={(e) => setItemFormData({ ...itemFormData, phone: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-zinc-400">Semester</label>
                      <select required onChange={(e) => setItemFormData({ ...itemFormData, semester: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none">
                        <option value="Semester I">Semester I</option>
                        <option value="Semester II">Semester II</option>
                        <option value="Semester III">Semester III</option>
                        <option value="Semester IV">Semester IV</option>
                        <option value="Semester V">Semester V</option>
                        <option value="Semester VI">Semester VI</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-400">Email</label>
                    <input type="email" required onChange={(e) => setItemFormData({ ...itemFormData, email: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-400">Course</label>
                    <select onChange={(e) => setItemFormData({ ...itemFormData, courseId: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none">
                      {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-zinc-400">Division</label>
                      <select onChange={(e) => setItemFormData({ ...itemFormData, divisionId: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none">
                        {divisions.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-zinc-400">Academic Year</label>
                      <select onChange={(e) => setItemFormData({ ...itemFormData, academicYearId: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none">
                        {academicYears.map(y => <option key={y.id} value={y.id}>{y.name}</option>)}
                      </select>
                    </div>
                  </div>
                </>
              )}

              {slug === "subjects" && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-400">Subject Code</label>
                    <input type="text" required placeholder="e.g. BCA-301" onChange={(e) => setItemFormData({ ...itemFormData, code: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-400">Linked Course</label>
                    <select onChange={(e) => setItemFormData({ ...itemFormData, courseId: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none">
                      {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                </>
              )}

              {(slug === "news" || slug === "gallery" || slug === "downloads") && (
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-400">Title / Caption</label>
                  <input type="text" required onChange={(e) => setItemFormData({ 
                    ...itemFormData, 
                    [slug === "gallery" ? "caption" : "title"]: e.target.value 
                  })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none" />
                </div>
              )}

              {slug === "news" && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-400">Location</label>
                    <input type="text" required onChange={(e) => setItemFormData({ ...itemFormData, location: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-zinc-400">Category</label>
                      <select onChange={(e) => setItemFormData({ ...itemFormData, category: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none">
                        <option value="Academic">Academic</option>
                        <option value="Placement">Placement</option>
                        <option value="Sports">Sports</option>
                        <option value="Celebration">Celebration</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-zinc-400">Event Date</label>
                      <input type="date" onChange={(e) => setItemFormData({ ...itemFormData, date: new Date(e.target.value).toISOString() })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-400">Content Description</label>
                    <textarea rows={3} onChange={(e) => setItemFormData({ ...itemFormData, content: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none" />
                  </div>
                </>
              )}

              {slug === "gallery" && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-400">Image URL</label>
                    <input type="text" required defaultValue="https://images.unsplash.com/photo-1541339907198-e08756dedf3f" onChange={(e) => setItemFormData({ ...itemFormData, url: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-400">Category</label>
                    <select onChange={(e) => setItemFormData({ ...itemFormData, category: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none">
                      <option value="Campus">Campus</option>
                      <option value="Labs">Labs</option>
                      <option value="Events">Events</option>
                      <option value="Sports">Sports</option>
                    </select>
                  </div>
                </>
              )}

              {slug === "downloads" && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-400">Document File URL</label>
                    <input type="text" required defaultValue="#" onChange={(e) => setItemFormData({ ...itemFormData, fileUrl: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-400">Document Type</label>
                    <select onChange={(e) => setItemFormData({ ...itemFormData, category: e.target.value })} className="w-full bg-brand-obsidian border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none">
                      <option value="Syllabus">Syllabus</option>
                      <option value="Circular">Circular</option>
                      <option value="Prospectus">Prospectus</option>
                      <option value="Minutes">Minutes</option>
                    </select>
                  </div>
                </>
              )}

              <button type="submit" disabled={formLoading} className="btn-gold w-full py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold disabled:opacity-50 cursor-pointer">
                {formLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />} Save Entry
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Student 360 Degree Modal Dashboard */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="glass-card max-w-3xl w-full rounded-3xl border border-zinc-800 p-6 md:p-8 space-y-6 relative shadow-2xl overflow-y-auto max-h-[90vh]">
            <button onClick={() => setSelectedStudent(null)} className="absolute top-4 right-4 p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-500 hover:text-white cursor-pointer">
              <X className="w-4.5 h-4.5" />
            </button>

            {/* Profile Header */}
            <div className="flex items-center gap-4 border-b border-zinc-900 pb-4">
              <div className="w-14 h-14 rounded-2xl bg-brand-gold/10 border border-brand-gold/25 flex items-center justify-center font-display font-black text-xl text-brand-gold">
                {selectedStudent.name[0]}
              </div>
              <div>
                <h3 className="font-display font-black text-xl text-white">{selectedStudent.name}</h3>
                <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">
                  Roll No: {selectedStudent.rollNo} | Course: {selectedStudent.course?.code || "N/A"} | Division: {selectedStudent.division?.name || "N/A"} | Sem: {selectedStudent.semester || "Semester I"}
                </p>
              </div>
            </div>

            {/* Modal horizontal tabs */}
            <div className="flex gap-2 border-b border-zinc-900 pb-2 overflow-x-auto select-none scrollbar-none">
              {["Profile", "Attendance", "Marks", "Assignments", "Timetable", "Fees", "Notices"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveDetailTab(tab);
                    setAssignmentFormOpen(false); 
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                    activeDetailTab === tab 
                      ? "bg-brand-gold text-brand-obsidian font-bold shadow-md shadow-brand-gold/10" 
                      : "text-zinc-400 hover:text-white hover:bg-zinc-900/60"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Active Tab Screen */}
            <div className="space-y-4 pt-2">
              {activeDetailTab === "Profile" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-zinc-300">
                  <div className="space-y-3">
                    <div className="flex justify-between border-b border-zinc-900/40 pb-2"><span className="text-zinc-500">Full Name</span><strong className="text-white">{selectedStudent.name}</strong></div>
                    <div className="flex justify-between border-b border-zinc-900/40 pb-2"><span className="text-zinc-500">Roll Number</span><strong className="text-white">{selectedStudent.rollNo}</strong></div>
                    <div className="flex justify-between border-b border-zinc-900/40 pb-2"><span className="text-zinc-500">Email Address</span><strong className="text-white">{selectedStudent.email}</strong></div>
                    <div className="flex justify-between border-b border-zinc-900/40 pb-2"><span className="text-zinc-500">Phone Number</span><strong className="text-white">{selectedStudent.phone || "N/A"}</strong></div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between border-b border-zinc-900/40 pb-2"><span className="text-zinc-500">Course Registered</span><strong className="text-brand-gold">{selectedStudent.course?.name || "N/A"}</strong></div>
                    <div className="flex justify-between border-b border-zinc-900/40 pb-2"><span className="text-zinc-500">Division</span><strong className="text-white">{selectedStudent.division?.name || "N/A"}</strong></div>
                    <div className="flex justify-between border-b border-zinc-900/40 pb-2"><span className="text-zinc-500">Academic Year</span><strong className="text-white">{selectedStudent.academicYear?.name || "N/A"}</strong></div>
                    <div className="flex justify-between border-b border-zinc-900/40 pb-2"><span className="text-zinc-500">Current Semester</span><strong className="text-white">{selectedStudent.semester || "Semester I"}</strong></div>
                  </div>
                </div>
              )}

              {activeDetailTab === "Attendance" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-zinc-500">Attendance Log for {selectedStudent.name}</span>
                    {!isStudent && (
                      <button 
                        onClick={handleLogAttendance}
                        className="btn-gold px-3 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer"
                      >
                        Log Attendance Day
                      </button>
                    )}
                  </div>
                  <div className="overflow-hidden rounded-xl border border-zinc-900 bg-zinc-950/20">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-zinc-900 bg-zinc-950/60 text-zinc-500 font-bold uppercase">
                          <th className="px-4 py-2.5">Date</th>
                          <th className="px-4 py-2.5 text-center">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-900/60">
                        {studentAttendance.length === 0 ? (
                          <tr>
                            <td colSpan={2} className="px-4 py-6 text-center text-zinc-500 italic">No attendance logged yet.</td>
                          </tr>
                        ) : (
                          studentAttendance.map((log) => (
                            <tr key={log.id} className="text-zinc-300">
                              <td className="px-4 py-2.5 font-mono">{log.date}</td>
                              <td className="px-4 py-2.5 text-center">
                                {isStudent ? (
                                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${log.status === "Present" ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"}`}>
                                    {log.status}
                                  </span>
                                ) : (
                                  <button
                                    onClick={() => handleToggleAttendanceLog(log.id, log.status)}
                                    className={`px-3 py-1 rounded-lg font-bold text-[10px] uppercase cursor-pointer ${
                                      log.status === "Present" ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
                                    }`}
                                  >
                                    {log.status}
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeDetailTab === "Marks" && (
                <div className="space-y-4 max-w-md">
                  <span className="text-xs text-zinc-500">Roster report card</span>
                  <div className="space-y-3 bg-zinc-950/20 p-4 rounded-xl border border-zinc-900">
                    <div className="flex justify-between items-center border-b border-zinc-900/40 pb-2">
                      <span className="text-xs text-zinc-400">Mid-Term Examination (30)</span>
                      {isStudent ? (
                        <strong className="text-white font-mono">{studentMarks.midTerm} Marks</strong>
                      ) : (
                        <input
                          type="number"
                          value={studentMarks.midTerm}
                          onChange={(e) => setStudentMarks({ ...studentMarks, midTerm: parseInt(e.target.value) || 0 })}
                          className="w-20 bg-brand-obsidian border border-zinc-800 rounded px-2 py-1 text-xs text-white focus:outline-none"
                        />
                      )}
                    </div>
                    <div className="flex justify-between items-center pb-1">
                      <span className="text-xs text-zinc-400">Final Term Examination (100)</span>
                      {isStudent ? (
                        <strong className="text-white font-mono">{studentMarks.finalTerm} Marks</strong>
                      ) : (
                        <input
                          type="number"
                          value={studentMarks.finalTerm}
                          onChange={(e) => setStudentMarks({ ...studentMarks, finalTerm: parseInt(e.target.value) || 0 })}
                          className="w-20 bg-brand-obsidian border border-zinc-800 rounded px-2 py-1 text-xs text-white focus:outline-none"
                        />
                      )}
                    </div>
                  </div>
                  {!isStudent && (
                    <button 
                      onClick={handleSaveStudentMarks}
                      className="btn-gold px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" /> Save Roster Marks
                    </button>
                  )}
                </div>
              )}

              {activeDetailTab === "Assignments" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-zinc-500 font-semibold">Academic Task Assignments</span>
                    {!isStudent && (
                      <button 
                        onClick={() => {
                          setAssignmentFormOpen(!assignmentFormOpen);
                          setAssignCourseId(selectedStudent.courseId); 
                          setAssignDivisionId(selectedStudent.divisionId);
                        }}
                        className="btn-gold px-3 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer font-sans"
                      >
                        {assignmentFormOpen ? "View List" : "Upload Batch Assignment"}
                      </button>
                    )}
                  </div>

                  {assignmentFormOpen ? (
                    <form onSubmit={handleCreateAssignment} className="space-y-3 max-w-md bg-zinc-950/20 p-4 rounded-xl border border-zinc-900 animate-fade-in relative z-20">
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-zinc-400">Assignment Title</label>
                        <input type="text" required value={assignTitle} onChange={(e) => setAssignTitle(e.target.value)} className="w-full bg-brand-obsidian border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-zinc-400">Description</label>
                        <textarea required value={assignDesc} onChange={(e) => setAssignDesc(e.target.value)} className="w-full bg-brand-obsidian border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none" rows={2} />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-zinc-400">Due Date</label>
                        <input type="date" value={assignDueDate} onChange={(e) => setAssignDueDate(e.target.value)} className="w-full bg-brand-obsidian border border-zinc-800 rounded px-3 py-2 text-xs text-white focus:outline-none relative z-[999] pointer-events-auto cursor-pointer" />
                      </div>
                      <button type="submit" className="btn-gold px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer">
                        Publish Batch Assignment
                      </button>
                    </form>
                  ) : (
                    <div className="space-y-2">
                      {studentAssignments.length === 0 ? (
                        <p className="text-zinc-500 text-xs italic">No batch assignments found.</p>
                      ) : (
                        studentAssignments.map((ass) => {
                          const sub = studentSubmissions.find((s: any) => s.assignmentId === ass.id);
                          const currentStatus = sub?.status || "Pending";
                          const currentGrade = sub?.grade || "";

                          return (
                            <div key={ass.id} className="bg-zinc-950/20 p-4 rounded-xl border border-zinc-900 flex justify-between items-center gap-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <strong className="text-white text-xs">{ass.title}</strong>
                                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded border ${
                                    ass.isGiven ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-zinc-900 text-zinc-500 border-zinc-800"
                                  }`}>
                                    {ass.isGiven ? "Given" : "Not Given"}
                                  </span>
                                </div>
                                <p className="text-zinc-400 text-[10px] mt-0.5">{ass.description}</p>
                                <span className="text-[9px] text-rose-400 font-semibold block mt-1">Due: {new Date(ass.dueDate).toLocaleDateString()}</span>
                              </div>

                              {/* Submission Edit ledger for teachers */}
                              <div className="flex items-center gap-1.5 shrink-0">
                                <select
                                  value={submissionEdits[ass.id]?.status ?? currentStatus}
                                  onChange={(e) => {
                                    const newStatus = e.target.value;
                                    setSubmissionEdits(prev => ({
                                      ...prev,
                                      [ass.id]: {
                                        status: newStatus,
                                        grade: prev[ass.id]?.grade ?? currentGrade
                                      }
                                    }));
                                  }}
                                  className="bg-brand-obsidian border border-zinc-800 rounded px-2 py-1 text-[10px] text-white focus:outline-none"
                                >
                                  <option value="Pending">Pending</option>
                                  <option value="Submitted">Submitted</option>
                                  <option value="Graded">Graded</option>
                                </select>

                                {(submissionEdits[ass.id]?.status ?? currentStatus) === "Graded" && (
                                  <select
                                    value={submissionEdits[ass.id]?.grade ?? currentGrade}
                                    onChange={(e) => {
                                      const newGrade = e.target.value;
                                      setSubmissionEdits(prev => ({
                                        ...prev,
                                        [ass.id]: {
                                          status: prev[ass.id]?.status ?? currentStatus,
                                          grade: newGrade
                                        }
                                      }));
                                    }}
                                    className="bg-brand-obsidian border border-zinc-800 rounded px-2 py-1 text-[10px] text-white focus:outline-none w-14"
                                  >
                                    <option value="">Grade</option>
                                    <option value="A+">A+</option>
                                    <option value="A">A</option>
                                    <option value="B">B</option>
                                    <option value="C">C</option>
                                    <option value="F">F</option>
                                  </select>
                                )}

                                <button
                                  onClick={() => {
                                    const edit = submissionEdits[ass.id] || { status: currentStatus, grade: currentGrade };
                                    handleSaveSubmission(ass.id, edit.status, edit.grade);
                                  }}
                                  className="p-1 rounded bg-brand-gold text-brand-obsidian cursor-pointer hover:bg-brand-gold/80 flex items-center justify-center"
                                  title="Save Submission State"
                                >
                                  <Check className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>
              )}

              {activeDetailTab === "Timetable" && (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-zinc-900 bg-zinc-950/60 text-zinc-500 font-bold uppercase">
                        <th className="px-4 py-2.5">Day</th>
                        <th className="px-4 py-2.5">09:00 AM - 10:00 AM</th>
                        <th className="px-4 py-2.5">10:00 AM - 11:00 AM</th>
                        <th className="px-4 py-2.5">11:30 AM - 12:30 PM</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900/60 text-zinc-300">
                      <tr><td className="px-4 py-2.5 font-bold text-white bg-zinc-950/40">Mon</td><td className="font-mono">DBMS</td><td className="font-mono">Java</td><td className="font-mono">OS</td></tr>
                      <tr><td className="px-4 py-2.5 font-bold text-white bg-zinc-950/40">Tue</td><td className="font-mono">Java</td><td className="font-mono">DBMS</td><td className="font-mono">Web Tech</td></tr>
                      <tr><td className="px-4 py-2.5 font-bold text-white bg-zinc-950/40">Wed</td><td className="font-mono">DBMS</td><td className="font-mono">OS</td><td className="font-mono">Java Lab</td></tr>
                    </tbody>
                  </table>
                </div>
              )}

              {activeDetailTab === "Fees" && (
                <div className="space-y-4 max-w-md">
                  <span className="text-xs text-zinc-500">Fees Payment Ledger</span>
                  <div className="grid grid-cols-3 gap-3 bg-zinc-950/20 p-4 rounded-xl border border-zinc-900">
                    <div>
                      <span className="text-[9px] text-zinc-500 font-bold uppercase block">Total</span>
                      {isStudent ? (
                        <strong className="text-sm font-black text-white">₹{studentFees.totalAmount}</strong>
                      ) : (
                        <input
                          type="number"
                          value={studentFees.totalAmount}
                          onChange={(e) => {
                            const tot = parseInt(e.target.value) || 0;
                            setStudentFees({ ...studentFees, totalAmount: tot, balanceAmount: tot - studentFees.paidAmount });
                          }}
                          className="w-full bg-brand-obsidian border border-zinc-800 rounded px-2 py-1 text-xs text-white focus:outline-none"
                        />
                      )}
                    </div>
                    <div>
                      <span className="text-[9px] text-zinc-500 font-bold uppercase block">Paid</span>
                      {isStudent ? (
                        <strong className="text-sm font-black text-emerald-400">₹{studentFees.paidAmount}</strong>
                      ) : (
                        <input
                          type="number"
                          value={studentFees.paidAmount}
                          onChange={(e) => {
                            const pd = parseInt(e.target.value) || 0;
                            setStudentFees({ ...studentFees, paidAmount: pd, balanceAmount: studentFees.totalAmount - pd });
                          }}
                          className="w-full bg-brand-obsidian border border-zinc-800 rounded px-2 py-1 text-xs text-white focus:outline-none"
                        />
                      )}
                    </div>
                    <div>
                      <span className="text-[9px] text-zinc-500 font-bold uppercase block">Balance</span>
                      <strong className="text-sm font-black text-rose-400 block pt-1">₹{studentFees.balanceAmount}</strong>
                    </div>
                  </div>
                  {!isStudent && (
                    <button 
                      onClick={handleSaveStudentFees}
                      className="btn-gold px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" /> Save Fees Ledger
                    </button>
                  )}
                </div>
              )}

              {activeDetailTab === "Notices" && (
                <div className="space-y-3">
                  <span className="text-xs text-zinc-500">Academic Notices</span>
                  <div className="bg-zinc-950/20 p-4 rounded-xl border border-zinc-900 space-y-1">
                    <div className="flex justify-between items-center">
                      <strong className="text-white text-xs">Submission of DBMS Lab Journal</strong>
                      <span className="text-[9px] font-bold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded">URGENT</span>
                    </div>
                    <p className="text-zinc-500 text-[11px]">All students must submit their DBMS lab files to Mrs. Joshi on or before Friday.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
