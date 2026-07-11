import { useCallback, useEffect, useMemo, useState } from "react";
import { BarChart3, Building2, SearchX, Sparkles, Users } from "lucide-react";

import {
  createStudent,
  deleteStudent,
  getStudentStats,
  getStudents,
  updateStudent,
} from "../api/studentApi";
import StatCard from "../components/dashboard/StatCard";
import ConfirmDeleteModal from "../components/students/ConfirmDeleteModal";
import FeedbackBanner from "../components/students/FeedbackBanner";
import Pagination from "../components/students/Pagination";
import StudentFilters from "../components/students/StudentFilters";
import StudentModal from "../components/students/StudentModal";
import StudentTable from "../components/students/StudentTable";

const DEFAULT_PAGE_SIZE = 10;
const DEFAULT_SORT = "name,asc";
const FALLBACK_DEPARTMENTS = ["CSE", "ECE", "EEE", "IT", "MECH", "CIVIL"];

const initialFilters = {
  name: "",
  department: "",
  minCgpa: "",
  maxCgpa: "",
  page: 0,
  size: DEFAULT_PAGE_SIZE,
  sort: DEFAULT_SORT,
};

function Dashboard() {
  const [filters, setFilters] = useState(initialFilters);
  const [studentStats, setStudentStats] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [tableError, setTableError] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 0,
    totalPages: 0,
    totalElements: 0,
    pageSize: DEFAULT_PAGE_SIZE,
  });
  const [modalState, setModalState] = useState({
    open: false,
    mode: "create",
    student: null,
  });
  const [deleteState, setDeleteState] = useState({
    open: false,
    student: null,
    deleting: false,
    error: "",
  });

  const debouncedName = useDebouncedValue(filters.name, 400);

  const departments = useMemo(() => {
    const values = [
      ...new Set(studentStats.map((student) => student.department).filter(Boolean)),
    ];

    return values.length > 0
      ? values.sort((left, right) => left.localeCompare(right))
      : FALLBACK_DEPARTMENTS;
  }, [studentStats]);

  const averageCgpa = useMemo(() => {
    if (studentStats.length === 0) {
      return "0.00";
    }

    const total = studentStats.reduce(
      (sum, student) => sum + Number(student.cgpa || 0),
      0,
    );

    return (total / studentStats.length).toFixed(2);
  }, [studentStats]);

  const fetchStats = useCallback(async () => {
    try {
      setStatsLoading(true);
      const response = await getStudentStats();
      setStudentStats(Array.isArray(response.data) ? response.data : []);
    } catch {
      setStudentStats([]);
      setFeedback({
        type: "error",
        message: "Unable to refresh summary statistics right now.",
      });
    } finally {
      setStatsLoading(false);
    }
  }, []);

  const fetchStudentsPage = useCallback(async (pageOverride) => {
    try {
      setLoading(true);
      setTableError("");

      const targetPage = typeof pageOverride === "number" ? pageOverride : filters.page;
      const params = {
        page: targetPage,
        size: filters.size,
        sort: filters.sort,
      };

      if (debouncedName.trim()) {
        params.name = debouncedName.trim();
      }

      if (filters.department) {
        params.department = filters.department;
      }

      if (filters.minCgpa !== "") {
        params.minCgpa = filters.minCgpa;
      }

      if (filters.maxCgpa !== "") {
        params.maxCgpa = filters.maxCgpa;
      }

      const response = await getStudents(params);
      const page = response.data;

      setStudents(Array.isArray(page.content) ? page.content : []);
      setPagination({
        currentPage: page.number ?? targetPage,
        totalPages: page.totalPages ?? 0,
        totalElements: page.totalElements ?? 0,
        pageSize: page.size ?? filters.size,
      });
    } catch (error) {
      setStudents([]);
      setPagination((previous) => ({
        ...previous,
        totalPages: 0,
        totalElements: 0,
      }));
      setTableError(
        error.response?.data?.message ||
          "Unable to load students. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }, [debouncedName, filters.department, filters.maxCgpa, filters.minCgpa, filters.page, filters.size, filters.sort]);

  const refreshData = useCallback(
    async (pageOverride) => {
      await Promise.all([fetchStats(), fetchStudentsPage(pageOverride)]);
    },
    [fetchStats, fetchStudentsPage],
  );

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  useEffect(() => {
    fetchStudentsPage();
  }, [fetchStudentsPage]);

  useEffect(() => {
    if (!feedback) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setFeedback(null);
    }, 3200);

    return () => window.clearTimeout(timer);
  }, [feedback]);

  const handleFilterChange = (event) => {
    const { name, value } = event.target;

    setFilters((previous) => ({
      ...previous,
      [name]: value,
      page: 0,
    }));
  };

  const handleClearFilters = () => {
    setFilters({ ...initialFilters });
  };

  const openCreateModal = () => {
    setModalState({
      open: true,
      mode: "create",
      student: null,
    });
  };

  const openEditModal = (student) => {
    setModalState({
      open: true,
      mode: "edit",
      student,
    });
  };

  const closeStudentModal = () => {
    setModalState({
      open: false,
      mode: "create",
      student: null,
    });
  };

  const handleStudentSubmit = async (payload) => {
    if (modalState.mode === "edit" && modalState.student) {
      await updateStudent(modalState.student.id, payload);
      closeStudentModal();
      await refreshData(filters.page);
      setFeedback({
        type: "success",
        message: "Student updated successfully.",
      });
      return;
    }

    await createStudent(payload);
    closeStudentModal();

    if (filters.page !== 0) {
      setFilters((previous) => ({
        ...previous,
        page: 0,
      }));
      await fetchStats();
    } else {
      await refreshData(0);
    }

    setFeedback({
      type: "success",
      message: "Student created successfully.",
    });
  };

  const openDeleteModal = (student) => {
    setDeleteState({
      open: true,
      student,
      deleting: false,
      error: "",
    });
  };

  const closeDeleteModal = () => {
    if (deleteState.deleting) {
      return;
    }

    setDeleteState({
      open: false,
      student: null,
      deleting: false,
      error: "",
    });
  };

  const handleDeleteStudent = async () => {
    if (!deleteState.student) {
      return;
    }

    try {
      setDeleteState((previous) => ({
        ...previous,
        deleting: true,
        error: "",
      }));

      await deleteStudent(deleteState.student.id);

      const nextTotal = Math.max(pagination.totalElements - 1, 0);
      const shouldStepBack =
        students.length === 1 &&
        filters.page > 0 &&
        nextTotal <= filters.page * filters.size;
      const nextPage = shouldStepBack ? filters.page - 1 : filters.page;

      setDeleteState({
        open: false,
        student: null,
        deleting: false,
        error: "",
      });

      if (nextPage !== filters.page) {
        setFilters((previous) => ({
          ...previous,
          page: nextPage,
        }));
        await fetchStats();
      } else {
        await refreshData(nextPage);
      }

      setFeedback({
        type: "success",
        message: "Student deleted successfully.",
      });
    } catch (error) {
      setDeleteState((previous) => ({
        ...previous,
        deleting: false,
        error:
          error.response?.data?.message ||
          "Unable to delete this student right now.",
      }));
    }
  };

  const summaryCards = [
    {
      title: "Total Students",
      value: statsLoading ? "..." : studentStats.length,
      description: "Live records in the system",
      icon: Users,
    },
    {
      title: "Average CGPA",
      value: statsLoading ? "..." : averageCgpa,
      description: "Calculated from all students",
      icon: BarChart3,
    },
    {
      title: "Departments",
      value: statsLoading ? "..." : departments.length,
      description: "Distinct academic groups",
      icon: Building2,
    },
  ];

  return (
    <main className="relative isolate overflow-hidden px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-10%] top-[-8rem] h-72 w-72 rounded-full bg-cyan-400/12 blur-3xl" />
        <div className="absolute right-[-8%] top-20 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute bottom-[-10rem] left-1/3 h-72 w-72 rounded-full bg-slate-700/20 blur-3xl" />
      </div>

      <section className="mx-auto max-w-7xl">
        <div className="mb-6 rounded-[32px] border border-white/10 bg-white/[0.03] px-6 py-7 shadow-[0_30px_120px_rgba(2,6,23,0.35)] backdrop-blur-xl sm:px-8 lg:mb-8 lg:flex lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/15 bg-cyan-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-cyan-200">
              <Sparkles size={14} />
              Student Management
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Student Directory Overview
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
              Manage your students from one focused workspace with live search, smart filters, and real CRUD actions backed by the Spring API.
            </p>
          </div>
        </div>

        <FeedbackBanner
          feedback={feedback}
          onClose={() => setFeedback(null)}
        />

        <section className="grid gap-4 md:grid-cols-3">
          {summaryCards.map((card) => (
            <StatCard
              key={card.title}
              title={card.title}
              value={card.value}
              description={card.description}
              icon={card.icon}
            />
          ))}
        </section>

        <section className="glass mt-6 overflow-hidden rounded-[32px] shadow-[0_30px_120px_rgba(2,6,23,0.35)]">
          <StudentFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onClear={handleClearFilters}
            onAddStudent={openCreateModal}
            departments={departments}
          />

          {tableError ? (
            <div className="flex min-h-80 flex-col items-center justify-center px-6 py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-red-500/20 bg-red-500/10 text-red-200">
                <SearchX size={28} />
              </div>

              <h3 className="mt-5 text-lg font-semibold text-white">
                Unable to load student records
              </h3>

              <p className="mt-2 max-w-md text-sm text-slate-400">{tableError}</p>

              <button
                type="button"
                onClick={() => fetchStudentsPage()}
                className="mt-5 inline-flex h-11 items-center justify-center rounded-2xl border border-white/10 px-5 text-sm text-slate-200 transition hover:bg-white/5"
              >
                Try Again
              </button>
            </div>
          ) : (
            <>
              <StudentTable
                students={students}
                loading={loading}
                deletingId={deleteState.deleting ? deleteState.student?.id : null}
                onEdit={openEditModal}
                onDelete={openDeleteModal}
              />

              <Pagination
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                totalElements={pagination.totalElements}
                pageSize={pagination.pageSize}
                onPageChange={(page) =>
                  setFilters((previous) => ({
                    ...previous,
                    page,
                  }))
                }
              />
            </>
          )}
        </section>
      </section>

      <StudentModal
        isOpen={modalState.open}
        mode={modalState.mode}
        student={modalState.student}
        onClose={closeStudentModal}
        onSubmit={handleStudentSubmit}
        departments={departments}
      />

      <ConfirmDeleteModal
        isOpen={deleteState.open}
        student={deleteState.student}
        deleting={deleteState.deleting}
        error={deleteState.error}
        onCancel={closeDeleteModal}
        onConfirm={handleDeleteStudent}
      />
    </main>
  );
}

function useDebouncedValue(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export default Dashboard;
