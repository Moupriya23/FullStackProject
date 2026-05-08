import { useEffect, useState } from "react";
import {
  getAllStudents,
  addStudent,
  deleteStudent,
  updateStudent,
} from "./api";

// ── Edit Modal ───────────────────────────────────────────────────────────────
function EditModal({ student, onClose, onSaved }) {
  const [name, setName] = useState(student.name);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!name.trim() || name.trim() === student.name) return;
    setSaving(true);
    await updateStudent(student.id, { name: name.trim() });
    await onSaved();
    setSaving(false);
    onClose();
  };

  const handleKey = (e) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") onClose();
  };

  return (
    // Backdrop
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Panel */}
      <div className="w-full max-w-md mx-4 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl overflow-hidden animate-in">
        {/* Modal header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
          <div>
            <p className="text-xs tracking-widest uppercase text-amber-400 font-mono mb-0.5">
              Edit Record
            </p>
            <p className="text-white font-semibold tracking-tight">
              Student #{student.id}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-gray-300 text-xl leading-none transition-colors duration-150 px-1"
          >
            ✕
          </button>
        </div>

        {/* Modal body */}
        <div className="px-6 py-5">
          <label className="block text-xs tracking-widest uppercase text-gray-500 font-mono mb-2">
            Name
          </label>
          <div className="flex gap-2 bg-gray-950 border border-gray-700 rounded-lg px-4 py-3 focus-within:border-amber-400 transition-colors duration-200">
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={handleKey}
              className="flex-1 bg-transparent outline-none text-sm text-gray-100 placeholder-gray-600 font-mono tracking-wide"
              placeholder="Enter new name…"
            />
          </div>
        </div>

        {/* Modal footer */}
        <div className="flex gap-3 px-6 pb-5">
          <button
            onClick={onClose}
            className="flex-1 text-xs font-mono tracking-widest uppercase text-gray-500 border border-gray-700 rounded-md py-2.5 hover:border-gray-500 hover:text-gray-300 transition-all duration-150"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving || !name.trim() || name.trim() === student.name}
            className="flex-1 bg-amber-400 text-gray-950 text-xs font-semibold font-mono tracking-widest uppercase rounded-md py-2.5 hover:bg-amber-300 active:scale-95 transition-all duration-150 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed"
          >
            {saving ? "Saving…" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main App ─────────────────────────────────────────────────────────────────
function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editTarget, setEditTarget] = useState(null); // student object to edit

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    const res = await getAllStudents();
    setStudents(res.data);
    setLoading(false);
  };

  const handleAdd = async () => {
    if (!name.trim()) return;
    setAdding(true);
    await addStudent({ name: name.trim() });
    setName("");
    await fetchStudents();
    setAdding(false);
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    await deleteStudent(id);
    await fetchStudents();
    setDeletingId(null);
  };

  const handleKey = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <>
      {/* <style>{`
        @keyframes animate-in {
          from { opacity: 0; transform: scale(0.95) translateY(8px); }
          to   { opacity: 1; transform: scale(1)    translateY(0); }
        }
        .animate-in { animation: animate-in 0.18s ease both; }
      `}</style> */}

      <div className="min-h-screen bg-gray-950 text-gray-100 px-4 py-12">
        <div className="max-w-xl mx-auto">
          {/* Header */}
          <div className="mb-10">
            <p className="text-xs tracking-widest uppercase text-amber-400 mb-2 font-mono">
              Registry
            </p>
            <h1 className="text-5xl font-bold tracking-tight text-white">
              Students
            </h1>
            <div className="mt-4 h-px bg-linear-to-r from-amber-400 to-transparent" />
          </div>

          {/* Add form */}
          <div className="flex gap-2 mb-8 bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 focus-within:border-amber-400 transition-colors duration-200">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Enter student name…"
              className="flex-1 bg-transparent outline-none text-sm text-gray-100 placeholder-gray-600 font-mono tracking-wide"
            />
            <button
              onClick={handleAdd}
              disabled={adding || !name.trim()}
              className="bg-amber-400 text-gray-950 text-xs font-semibold font-mono tracking-widest uppercase px-4 py-1.5 rounded-md hover:bg-amber-300 active:scale-95 transition-all duration-150 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed whitespace-nowrap"
            >
              {adding ? "Adding…" : "Add"}
            </button>
          </div>

          {/* Count bar */}
          {!loading && (
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs tracking-widest uppercase text-gray-200 font-mono">
                Enrolled
              </span>
              <span className="text-xs font-mono tracking-wider text-amber-400 bg-amber-400/10 border border-amber-400/25 rounded-full px-3 py-0.5">
                {students.length} student{students.length !== 1 ? "s" : ""}
              </span>
            </div>
          )}

          {/* List / loading / empty */}
          {loading ? (
            <div className="flex items-center gap-3 bg-gray-900 border border-gray-800 rounded-lg px-5 py-5">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
              <span className="text-xs tracking-widest uppercase text-gray-600 font-mono ml-1">
                Fetching records
              </span>
            </div>
          ) : students.length === 0 ? (
            <div className="text-center py-16 border border-dashed border-gray-800 rounded-lg">
              <div className="text-3xl mb-3 opacity-20">◻</div>
              <p className="text-xs tracking-widest uppercase text-gray-600 font-mono">
                No students enrolled
              </p>
            </div>
          ) : (
            <div className="border border-gray-800 rounded-lg overflow-hidden divide-y divide-gray-800">
              {students.map((s, i) => (
                <div
                  key={s.id}
                  className="flex items-center gap-4 bg-gray-900 px-5 py-3.5 hover:bg-gray-800/70 transition-colors duration-150 group"
                >
                  {/* Row number */}
                  <span className="text-xs text-gray-600 font-mono w-6 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Name */}
                  <span className="flex-1 text-sm text-gray-100 font-mono tracking-wide">
                    {s.name}
                  </span>

                  {/* ID */}
                  <span className="text-xs text-gray-600 font-mono tabular-nums">
                    #{s.id}
                  </span>

                  {/* Edit */}
                  <button
                    onClick={() => setEditTarget(s)}
                    className="text-xs font-mono tracking-widest uppercase text-gray-600 border border-transparent px-2.5 py-1 rounded hover:text-amber-400 hover:border-amber-800 transition-all duration-150"
                  >
                    Edit
                  </button>

                  {/* Delete */}
                  <button
                    onClick={() => handleDelete(s.id)}
                    disabled={deletingId === s.id}
                    className="text-xs font-mono tracking-widest uppercase text-gray-600 border border-transparent px-2.5 py-1 rounded hover:text-red-400 hover:border-red-800 transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {deletingId === s.id ? "…" : "Remove"}
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Footer */}
          <p className="mt-12 text-right text-xs font-mono tracking-widest uppercase text-gray-200">
            Student Management System
          </p>
        </div>
      </div>

      {/* Edit Modal */}
      {editTarget && (
        <EditModal
          student={editTarget}
          onClose={() => setEditTarget(null)}
          onSaved={fetchStudents}
        />
      )}
    </>
  );
}

export default App;
