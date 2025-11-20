"use client";

import React, { useEffect, useRef, useState } from "react";

type PatientNote = {
  id: string;
  createdAt: string;
  text: string;
};

type Patient = {
  id: string;
  name: string;
  location: string;
  notes: PatientNote[];
};

export default function Home() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(
    null
  );
  const [newPatientName, setNewPatientName] = useState("");
  const [newPatientLocation, setNewPatientLocation] = useState("");
  const [dictation, setDictation] = useState("");
  const [generatedNote, setGeneratedNote] = useState("");
  const [loadingNote, setLoadingNote] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);

  // SpeechRecognition instance
  const recognitionRef = useRef<any | null>(null);

  // Load patients from localStorage on first render
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const stored = window.localStorage.getItem("hh-patients-v1");
      if (stored) {
        setPatients(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Error loading patients from localStorage", e);
    }
  }, []);

  // Save patients to localStorage whenever they change
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem("hh-patients-v1", JSON.stringify(patients));
    } catch (e) {
      console.error("Error saving patients to localStorage", e);
    }
  }, [patients]);

  // Set up browser speech recognition (no backend) 
  useEffect(() => {
    if (typeof window === "undefined") return;

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechSupported(false);
      return;
    }

    setSpeechSupported(true);
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event: any) => {
      let finalTranscript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const transcript = result[0].transcript;
        if (result.isFinal) {
          finalTranscript += transcript + " ";
        }
      }
      if (finalTranscript) {
        setDictation((prev) =>
          prev
            ? `${prev.trim()} ${finalTranscript.trim()}`
            : finalTranscript.trim()
        );
      }
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
      recognitionRef.current = null;
    };
  }, []);

  const handleStartRecording = () => {
    if (!speechSupported || !recognitionRef.current || isRecording) return;
    setErrorMsg("");
    setIsRecording(true);
    try {
      recognitionRef.current.start();
    } catch (err) {
      console.error("Error starting recognition", err);
      setIsRecording(false);
    }
  };

  const handleStopRecording = () => {
    if (!recognitionRef.current) return;
    try {
      recognitionRef.current.stop();
    } catch (err) {
      console.error("Error stopping recognition", err);
    }
    setIsRecording(false);
  };

  const handleAddPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientName.trim()) {
      setErrorMsg("Enter a patient name before adding.");
      return;
    }
    const id = `p-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const newPatient: Patient = {
      id,
      name: newPatientName.trim(),
      location: newPatientLocation.trim(),
      notes: [],
    };
    setPatients((prev) => [...prev, newPatient]);
    setSelectedPatientId(id);
    setNewPatientName("");
    setNewPatientLocation("");
    setDictation("");
    setGeneratedNote("");
    setErrorMsg("");
  };

  const handleSelectPatient = (id: string) => {
    setSelectedPatientId(id);
    setDictation("");
    setGeneratedNote("");
    setErrorMsg("");
  };

  const handleRemovePatient = (id: string) => {
    setPatients((prev) => prev.filter((p) => p.id !== id));
    if (selectedPatientId === id) {
      setSelectedPatientId(null);
      setDictation("");
      setGeneratedNote("");
    }
  };

  const selectedPatient =
    patients.find((p) => p.id === selectedPatientId) || null;

  const handleGenerateNote = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedPatient) {
      setErrorMsg("Select or add a patient first.");
      return;
    }

    if (!dictation.trim()) {
      setErrorMsg("Please dictate or type something before generating the note.");
      return;
    }

    setLoadingNote(true);
    setErrorMsg("");
    setGeneratedNote("");

    try {
      const res = await fetch("/api/generate-note", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dictation }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to generate note");
      }

      const data = await res.json();
      const noteText: string = data.note || "No note generated.";
      setGeneratedNote(noteText);

      // Save note into this patient's history (latest on top)
      const noteId = `n-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`;
      const createdAt = new Date().toLocaleString();

      setPatients((prev) =>
        prev.map((p) =>
          p.id === selectedPatient.id
            ? {
                ...p,
                notes: [
                  { id: noteId, createdAt, text: noteText },
                  ...p.notes,
                ],
              }
            : p
        )
      );
    } catch (err: any) {
      console.error("Generate note error", err);
      setErrorMsg(
        err.message || "Something went wrong while generating the note."
      );
    } finally {
      setLoadingNote(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 flex justify-center p-4">
      <div className="w-full max-w-6xl bg-white shadow-md rounded-2xl p-4 md:p-6 flex flex-col md:flex-row gap-4">
        {/* Sidebar: Patient list */}
        <aside className="w-full md:w-64 border border-slate-200 rounded-2xl p-3 flex flex-col gap-3">
          <h2 className="text-base font-semibold text-slate-900">Patients</h2>

          <form onSubmit={handleAddPatient} className="space-y-2">
            <input
              type="text"
              value={newPatientName}
              onChange={(e) => setNewPatientName(e.target.value)}
              placeholder="Patient name"
              className="w-full text-sm border border-slate-400 bg-white text-slate-900 placeholder-slate-400 rounded-xl px-2 py-1.5"
            />
            <input
              type="text"
              value={newPatientLocation}
              onChange={(e) => setNewPatientLocation(e.target.value)}
              placeholder="Location (optional)"
              className="w-full text-sm border border-slate-400 bg-white text-slate-900 placeholder-slate-400 rounded-xl px-2 py-1.5"
            />
            <button
              type="submit"
              className="w-full text-sm rounded-xl bg-slate-900 text-white py-1.5"
            >
              Add Patient
            </button>
          </form>

          <div className="border-t border-slate-200 pt-2 mt-1 space-y-1 max-h-80 overflow-y-auto">
            {patients.length === 0 && (
              <p className="text-xs text-slate-500">
                No patients yet. Add one above.
              </p>
            )}

            {patients.map((p) => (
              <div
                key={p.id}
                className={`flex items-center justify-between gap-2 rounded-xl px-2 py-1.5 text-sm cursor-pointer ${
                  selectedPatientId === p.id
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-900"
                }`}
                onClick={() => handleSelectPatient(p.id)}
              >
                <div className="flex-1">
                  <div className="font-medium truncate">{p.name}</div>
                  {p.location && (
                    <div className="text-[11px] opacity-80 truncate">
                      {p.location}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  className={`text-[11px] px-2 py-0.5 rounded-lg ${
                    selectedPatientId === p.id
                      ? "bg-white text-slate-900"
                      : "bg-slate-200 text-slate-800"
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemovePatient(p.id);
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </aside>

        {/* Main content */}
        <section className="flex-1 flex flex-col gap-4">
          <header className="space-y-1">
            <h1 className="text-xl font-semibold text-slate-900">
              Home Health AI Documentation – Dictation MVP
            </h1>
            <p className="text-xs md:text-sm text-slate-700">
              Select a patient, dictate your full skilled nursing visit in one
              box (OASIS-style), then generate an AI-formatted note. Notes are
              saved per patient in this browser only.
            </p>
          </header>

          {/* Dictation + Generate form */}
          <form onSubmit={handleGenerateNote} className="space-y-3">
            <div className="space-y-2">
              <label className="font-medium text-sm text-slate-900 block">
                Dictation (free text or voice)
                {selectedPatient && (
                  <span className="ml-1 text-xs text-slate-500">
                    – for {selectedPatient.name}
                  </span>
                )}
              </label>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={handleStartRecording}
                  disabled={!speechSupported || isRecording}
                  className="px-3 py-1.5 rounded-xl text-xs md:text-sm text-white bg-blue-600 disabled:opacity-50"
                >
                  {isRecording ? "Recording..." : "Start Recording"}
                </button>
                <button
                  type="button"
                  onClick={handleStopRecording}
                  disabled={!isRecording}
                  className="px-3 py-1.5 rounded-xl text-xs md:text-sm text-white bg-red-600 disabled:opacity-50"
                >
                  Stop Recording
                </button>
                {!speechSupported && (
                  <span className="text-[11px] text-red-600">
                    Speech recognition not supported in this browser. Type
                    instead.
                  </span>
                )}
              </div>

              <textarea
                value={dictation}
                onChange={(e) => setDictation(e.target.value)}
                placeholder="Example: SN visit for John Doe, 72 y/o male with CHF and DM2. Time in 1400, time out 1530. Lives alone in 1-story home, daughter Sarah (emergency contact 555-123-4567) checks in twice weekly. Pharmacy CVS on Main St in Pasadena. Primary MD Dr. Smith. Code status Full Code. Low-sodium diet, fair adherence. Functional status: ambulates with walker... Include psychosocial & safety concerns and head-to-toe findings."
                className="w-full border border-slate-500 bg-white text-slate-900 placeholder-slate-400 rounded-xl p-3 min-h-[200px] text-sm resize-vertical"
              />
            </div>

            <div className="flex justify-between items-center gap-4">
              {errorMsg && (
                <p className="text-xs md:text-sm text-red-600 max-w-xs">
                  {errorMsg}
                </p>
              )}
              <button
                type="submit"
                disabled={
                  loadingNote || !dictation.trim() || !selectedPatient
                }
                className="ml-auto px-4 py-2 rounded-xl border border-slate-900 bg-slate-900 text-white text-xs md:text-sm disabled:opacity-60"
              >
                {loadingNote ? "Generating..." : "Generate Note"}
              </button>
            </div>
          </form>

          {/* Latest generated note */}
          <section className="space-y-2">
            <h2 className="text-sm md:text-base font-semibold text-slate-900">
              Generated OASIS-Style Note
            </h2>
            <textarea
              readOnly
              value={generatedNote}
              placeholder="Your latest AI-generated note for this patient will appear here."
              className="w-full border border-slate-500 bg-white text-slate-900 placeholder-slate-400 rounded-xl p-3 min-h-[220px] text-sm whitespace-pre-wrap"
            />
          </section>

          {/* Note history per patient */}
          <section className="space-y-2 border-top border-slate-200 pt-3">
            <h3 className="text-sm md:text-base font-semibold text-slate-900">
              {selectedPatient
                ? `${selectedPatient.name} – Note History`
                : "Note History"}
            </h3>

            {!selectedPatient && (
              <p className="text-xs text-slate-500">
                Select a patient to view their note history.
              </p>
            )}

            {selectedPatient && selectedPatient.notes.length === 0 && (
              <p className="text-xs text-slate-500">
                No notes yet for this patient. Generate a note to see it here.
              </p>
            )}

            {selectedPatient && selectedPatient.notes.length > 0 && (
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {selectedPatient.notes.map((note) => (
                  <div
                    key={note.id}
                    className="border border-slate-200 rounded-xl p-2 text-xs md:text-sm bg-slate-50"
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-slate-900">
                        Visit note
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {note.createdAt}
                      </span>
                    </div>
                    <p className="whitespace-pre-wrap text-slate-800">
                      {note.text}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </section>
      </div>
    </main>
  );
}



