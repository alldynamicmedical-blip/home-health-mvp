"use client";

import React, { useEffect, useRef, useState } from "react";

type Patient = {
  id: number;
  name: string;
  location: string;
};

export default function Home() {
  const [dictation, setDictation] = useState("");
  const [generatedNote, setGeneratedNote] = useState("");
  const [loadingNote, setLoadingNote] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Speech recognition state
  const [isRecording, setIsRecording] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const recognitionRef = useRef<any | null>(null);

  // Patient list state
  const [patients, setPatients] = useState<Patient[]>([]);
  const [newPatientName, setNewPatientName] = useState("");
  const [newPatientLocation, setNewPatientLocation] = useState("");
  const [selectedPatientId, setSelectedPatientId] = useState<number | null>(
    null
  );

  // Set up Web Speech API on the client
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
      try {
        recognition.stop();
      } catch {
        /* ignore */
      }
      recognitionRef.current = null;
    };
  }, []);

  const handleStartRecording = () => {
    if (!speechSupported || !recognitionRef.current) {
      setErrorMsg("Browser does not support voice dictation (try Chrome).");
      return;
    }
    if (isRecording) return;

    setErrorMsg("");
    setIsRecording(true);
    try {
      recognitionRef.current.start();
    } catch (err) {
      console.error("Error starting recognition:", err);
      setIsRecording(false);
    }
  };

  const handleStopRecording = () => {
    if (!recognitionRef.current) return;
    try {
      recognitionRef.current.stop();
    } catch (err) {
      console.error("Error stopping recognition:", err);
    }
    setIsRecording(false);
  };

  // Add a patient to the sidebar list
  const handleAddPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientName.trim()) return;

    const newPatient: Patient = {
      id: Date.now(),
      name: newPatientName.trim(),
      location: newPatientLocation.trim(),
    };

    setPatients((prev) => [...prev, newPatient]);
    setNewPatientName("");
    setNewPatientLocation("");
  };

  // When clicking a patient, inject a header into dictation
  const handleSelectPatient = (patient: Patient) => {
    setSelectedPatientId(patient.id);

    const headerLines = [
      `Patient: ${patient.name}`,
      patient.location ? `Location: ${patient.location}` : "",
      "",
    ]
      .filter(Boolean)
      .join("\n");

    // If dictation already has content, just prepend header once
    if (!dictation.trim().startsWith("Patient:")) {
      setDictation((prev) =>
        prev ? `${headerLines}${prev.trim() ? "\n" + prev.trim() : ""}` : headerLines
      );
    }
  };

  // Generate OASIS-style note from dictation
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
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
      setGeneratedNote(data.note || "No note generated.");
    } catch (err: any) {
      console.error("Generate note error:", err);
      setErrorMsg(
        err.message || "Something went wrong while generating the note."
      );
    } finally {
      setLoadingNote(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 flex justify-center p-4">
      <div className="w-full max-w-6xl bg-white shadow-md rounded-2xl p-4 md:p-6">
        {/* Layout: sidebar + main area */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6">
          {/* Patient list sidebar */}
          <aside className="w-full md:w-64 border border-slate-200 rounded-2xl p-3 space-y-4 bg-slate-50">
            <h2 className="text-base font-semibold text-slate-900">
              Patients
            </h2>

            <form onSubmit={handleAddPatient} className="space-y-2">
              <input
                type="text"
                value={newPatientName}
                onChange={(e) => setNewPatientName(e.target.value)}
                placeholder="Patient name"
                className="w-full border border-slate-300 bg-white text-slate-900 placeholder-slate-400 rounded-xl px-2 py-1.5 text-sm"
              />
              <input
                type="text"
                value={newPatientLocation}
                onChange={(e) => setNewPatientLocation(e.target.value)}
                placeholder="Location / city"
                className="w-full border border-slate-300 bg-white text-slate-900 placeholder-slate-400 rounded-xl px-2 py-1.5 text-sm"
              />
              <button
                type="submit"
                className="w-full px-2 py-1.5 rounded-xl bg-slate-900 text-white text-xs"
              >
                Add Patient
              </button>
            </form>

            <div className="border-t border-slate-200 pt-3 space-y-1 max-h-64 overflow-y-auto">
              {patients.length === 0 && (
                <p className="text-xs text-slate-500">
                  No patients yet. Add one above.
                </p>
              )}
              {patients.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectPatient(p)}
                  className={`w-full text-left px-2 py-1.5 rounded-xl text-sm ${
                    selectedPatientId === p.id
                      ? "bg-slate-900 text-white"
                      : "bg-white text-slate-900 border border-slate-200"
                  }`}
                >
                  <div className="truncate">{p.name}</div>
                  {p.location && (
                    <div className="text-xs opacity-80 truncate">
                      {p.location}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </aside>

          {/* Main dictation + output */}
          <section className="flex-1 space-y-4">
            <header className="space-y-1">
              <h1 className="text-xl font-semibold text-slate-900">
                Home Health AI Documentation – Dictation MVP
              </h1>
              <p className="text-sm text-slate-700">
                Use the patient list on the left, dictate or type your full
                skilled nursing visit (start of care or revisit), then click{" "}
                <span className="font-semibold">Generate Note</span>.
              </p>
            </header>

            <form onSubmit={handleSubmit} className="space-y-4">
              <section className="space-y-2">
                <label className="font-medium text-sm text-slate-900 block">
                  Dictation (free text or voice)
                </label>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={handleStartRecording}
                    disabled={!speechSupported || isRecording}
                    className="px-3 py-2 rounded-xl text-xs sm:text-sm text-white bg-blue-600 disabled:opacity-50"
                  >
                    {isRecording ? "Recording…" : "Start Recording"}
                  </button>
                  <button
                    type="button"
                    onClick={handleStopRecording}
                    disabled={!isRecording}
                    className="px-3 py-2 rounded-xl text-xs sm:text-sm text-white bg-red-600 disabled:opacity-50"
                  >
                    Stop Recording
                  </button>
                  {!speechSupported && (
                    <span className="text-xs text-red-600">
                      Browser doesn&apos;t support voice dictation (try Chrome).
                    </span>
                  )}
                </div>

                <textarea
                  value={dictation}
                  onChange={(e) => setDictation(e.target.value)}
                  placeholder="Example: Start of care for John Doe, 72 y/o male in Los Angeles. Time in 1400, time out 1530. Emergency contact is daughter Sarah, 555-123-4567. Primary provider Dr. Smith..."
                  className="w-full border border-slate-500 bg-white text-slate-900 placeholder-slate-400 rounded-xl p-3 min-h-[220px] resize-vertical text-sm"
                />
              </section>

              <div className="flex justify-between items-center gap-4">
                {errorMsg && (
                  <p className="text-sm text-red-600 max-w-xs">{errorMsg}</p>
                )}
                <button
                  type="submit"
                  disabled={loadingNote || !dictation.trim()}
                  className="ml-auto px-4 py-2 rounded-xl border border-slate-900 bg-slate-900 text-white text-sm disabled:opacity-60"
                >
                  {loadingNote ? "Generating..." : "Generate Note"}
                </button>
              </div>
            </form>

            <section className="space-y-2">
              <h2 className="text-base font-semibold text-slate-900">
                Generated Note
              </h2>
              <textarea
                readOnly
                value={generatedNote}
                placeholder="Your AI-generated skilled nursing note will appear here."
                className="w-full border border-slate-500 bg-white text-slate-900 placeholder-slate-400 rounded-xl p-3 min-h-[260px] whitespace-pre-wrap text-sm"
              />
            </section>
          </section>
        </div>
      </div>
    </main>
  );
}





