import { useState, useRef, useCallback } from 'react';
import { Upload, FileText, CheckCircle2, X, Loader2, User, Mail, Phone, Briefcase, GraduationCap, Sparkles } from 'lucide-react';
import { parseResume } from '../utils/resumeParser';

/**
 * UploadBox — drag-and-drop zone with PDF parsing and resume info display.
 * Parses uploaded resumes, extracts skills/name/email/phone and shows them.
 */
export default function UploadBox() {
  const [files, setFiles] = useState([]);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);

  /** Process uploaded files — parse each resume */
  const addFiles = useCallback(async (fileList) => {
    if (!fileList || fileList.length === 0) return;

    const newEntries = Array.from(fileList).map((file) => ({
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      file,
      name: file.name,
      size: file.size < 1024 * 1024
        ? (file.size / 1024).toFixed(1) + ' KB'
        : (file.size / (1024 * 1024)).toFixed(1) + ' MB',
      progress: 0,
      status: 'uploading',
      parsedData: null,
    }));

    setFiles((prev) => [...prev, ...newEntries]);

    // Process each file
    for (const entry of newEntries) {
      // Simulate upload progress
      let progress = 0;
      await new Promise((resolve) => {
        const interval = setInterval(() => {
          progress += Math.random() * 20 + 15;
          if (progress >= 70) {
            clearInterval(interval);
            setFiles((prev) =>
              prev.map((f) => (f.id === entry.id ? { ...f, progress: 70, status: 'parsing' } : f))
            );
            resolve();
          } else {
            setFiles((prev) =>
              prev.map((f) => (f.id === entry.id ? { ...f, progress: Math.min(progress, 69) } : f))
            );
          }
        }, 200);
      });

      // Parse the resume
      try {
        const parsedData = await parseResume(entry.file);
        setFiles((prev) =>
          prev.map((f) =>
            f.id === entry.id
              ? { ...f, progress: 100, status: 'done', parsedData }
              : f
          )
        );
      } catch (err) {
        console.error('Parse error:', err);
        setFiles((prev) =>
          prev.map((f) =>
            f.id === entry.id
              ? { ...f, progress: 100, status: 'done', parsedData: { parsed: false, name: entry.name, skills: [] } }
              : f
          )
        );
      }
    }
  }, []);

  const removeFile = (id) => setFiles((prev) => prev.filter((f) => f.id !== id));

  /** Open the native file picker */
  const openFilePicker = (e) => {
    e.stopPropagation();
    if (inputRef.current) {
      inputRef.current.value = '';
      inputRef.current.click();
    }
  };

  const onFileChange = (e) => {
    e.stopPropagation();
    if (e.target.files && e.target.files.length > 0) {
      addFiles(e.target.files);
    }
  };

  /* Drag handlers */
  const onDragOver = (e) => { e.preventDefault(); e.stopPropagation(); setDragging(true); };
  const onDragLeave = (e) => { e.preventDefault(); e.stopPropagation(); setDragging(false); };
  const onDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      addFiles(e.dataTransfer.files);
    }
  };

  return (
    <div className="space-y-6">
      {/* Drop zone */}
      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={openFilePicker}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') openFilePicker(e); }}
        className={`
          relative cursor-pointer rounded-2xl border-2 border-dashed p-12 text-center
          transition-all duration-300 group select-none
          ${dragging
            ? 'border-primary-500 bg-primary-50/60 dark:bg-primary-500/5 scale-[1.01]'
            : 'border-surface-300 dark:border-dark-border hover:border-primary-400 dark:hover:border-primary-600 hover:bg-surface-50 dark:hover:bg-dark-card/50'
          }
        `}
      >
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-r from-primary-500/10 via-accent-purple/10 to-accent-cyan/10" />

        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.txt,.rtf"
          className="sr-only"
          onChange={onFileChange}
          tabIndex={-1}
        />

        <div className="relative z-10 flex flex-col items-center pointer-events-none">
          <div className={`
            w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300
            ${dragging
              ? 'bg-primary-gradient shadow-glow scale-110'
              : 'bg-surface-100 dark:bg-dark-border group-hover:bg-primary-gradient group-hover:shadow-glow'
            }
          `}>
            <Upload className={`w-7 h-7 transition-colors duration-300 ${dragging ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
          </div>
          <p className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-1">
            {dragging ? 'Drop files here' : 'Drag & drop resumes'}
          </p>
          <p className="text-sm text-gray-400">
            or <span className="text-primary-500 font-medium">browse files</span> — PDF, DOC, DOCX, TXT
          </p>
        </div>
      </div>

      {/* Processed files with extracted info */}
      {files.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Processed Resumes ({files.length})
            </h3>
            {files.length > 1 && (
              <button
                onClick={() => setFiles([])}
                className="text-xs text-red-500 hover:text-red-600 transition"
              >
                Clear All
              </button>
            )}
          </div>

          {files.map((file) => (
            <div
              key={file.id}
              className="glass rounded-2xl overflow-hidden animate-fade-in-up"
            >
              {/* File header with progress */}
              <div className="p-4 flex items-center gap-4 border-b border-surface-100 dark:border-dark-border">
                <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-primary-500" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-200 truncate pr-4">
                      {file.name}
                    </p>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs text-gray-400">{file.size}</span>
                      {file.status === 'done' ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 animate-bounce-in" />
                      ) : file.status === 'parsing' ? (
                        <span className="flex items-center gap-1.5 text-xs text-primary-500">
                          <Sparkles className="w-4 h-4 animate-pulse" />
                          Analyzing…
                        </span>
                      ) : (
                        <Loader2 className="w-4 h-4 text-primary-500 animate-spin" />
                      )}
                    </div>
                  </div>

                  <div className="h-1.5 rounded-full bg-surface-100 dark:bg-dark-border overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        file.status === 'done'
                          ? 'bg-emerald-500'
                          : file.status === 'parsing'
                            ? 'bg-gradient-to-r from-accent-purple to-accent-cyan'
                            : 'bg-gradient-to-r from-primary-500 to-accent-indigo'
                      }`}
                      style={{ width: `${file.progress}%` }}
                    />
                  </div>
                </div>

                <button
                  onClick={(e) => { e.stopPropagation(); removeFile(file.id); }}
                  className="p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-dark-border transition text-gray-400 hover:text-red-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Extracted information panel */}
              {file.status === 'done' && file.parsedData && (
                <div className="p-4 space-y-4 animate-fade-in-up">
                  {/* If parsing failed */}
                  {!file.parsedData.parsed && (
                    <p className="text-sm text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 rounded-xl px-4 py-2.5">
                      ⚠️ Could not extract text from this file. Try uploading a text-based PDF.
                    </p>
                  )}

                  {/* Candidate info row */}
                  {file.parsedData.parsed && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* Name */}
                        {file.parsedData.name && (
                          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-surface-50 dark:bg-dark-border/50">
                            <User className="w-4 h-4 text-primary-500 flex-shrink-0" />
                            <div>
                              <p className="text-[11px] text-gray-400 uppercase tracking-wider">Name</p>
                              <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                                {file.parsedData.name}
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Email */}
                        {file.parsedData.email && (
                          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-surface-50 dark:bg-dark-border/50">
                            <Mail className="w-4 h-4 text-primary-500 flex-shrink-0" />
                            <div>
                              <p className="text-[11px] text-gray-400 uppercase tracking-wider">Email</p>
                              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
                                {file.parsedData.email}
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Phone */}
                        {file.parsedData.phone && (
                          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-surface-50 dark:bg-dark-border/50">
                            <Phone className="w-4 h-4 text-primary-500 flex-shrink-0" />
                            <div>
                              <p className="text-[11px] text-gray-400 uppercase tracking-wider">Phone</p>
                              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                {file.parsedData.phone}
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Experience */}
                        {file.parsedData.experience && (
                          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-surface-50 dark:bg-dark-border/50">
                            <Briefcase className="w-4 h-4 text-primary-500 flex-shrink-0" />
                            <div>
                              <p className="text-[11px] text-gray-400 uppercase tracking-wider">Experience</p>
                              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                {file.parsedData.experience}
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Education */}
                        {file.parsedData.education && (
                          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-surface-50 dark:bg-dark-border/50 sm:col-span-2">
                            <GraduationCap className="w-4 h-4 text-primary-500 flex-shrink-0" />
                            <div>
                              <p className="text-[11px] text-gray-400 uppercase tracking-wider">Education</p>
                              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                {file.parsedData.education}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Skills */}
                      {file.parsedData.skills.length > 0 && (
                        <div>
                          <p className="text-[11px] text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-accent-purple" />
                            Skills Detected ({file.parsedData.skills.length})
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {file.parsedData.skills.map((skill) => (
                              <span
                                key={skill}
                                className="px-2.5 py-1 rounded-lg text-xs font-medium bg-primary-50 text-primary-700 dark:bg-primary-500/15 dark:text-primary-300 border border-primary-200 dark:border-primary-500/30"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* No skills found */}
                      {file.parsedData.skills.length === 0 && file.parsedData.parsed && (
                        <p className="text-sm text-gray-400 dark:text-gray-500">
                          No matching skills detected. Skills are matched against a dictionary of 100+ technologies.
                        </p>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
