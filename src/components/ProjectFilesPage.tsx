import { useState } from 'react';
import { Check, Copy, Download, FileCode2 } from 'lucide-react';
import { PROJECT_FILES, type ProjectFile } from '../data/projectFiles';

export function ProjectFilesPage() {
  const [selectedPath, setSelectedPath] = useState<string>(PROJECT_FILES[0].path);
  const [copiedPath, setCopiedPath] = useState<string | null>(null);

  const activeFile: ProjectFile =
    PROJECT_FILES.find((f) => f.path === selectedPath) ?? PROJECT_FILES[0];

  const handleCopy = async (file: ProjectFile) => {
    try {
      await navigator.clipboard.writeText(file.content);
      setCopiedPath(file.path);
      window.setTimeout(() => setCopiedPath(null), 1800);
    } catch {
      // Fallback ignored if clipboard permissions are blocked in sandbox
    }
  };

  const handleDownload = (file: ProjectFile) => {
    const blob = new Blob([file.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.filename.split('/').pop() ?? file.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-[1160px] px-5 py-12 sm:px-6 md:py-16">
      <div className="mb-8">
        <p className="mb-2 text-sm font-medium text-blue-300">
          Python Flask Project · {PROJECT_FILES.length} files
        </p>
        <h1 className="headline-balance mb-3 text-[clamp(1.85rem,3vw,2.4rem)] font-bold tracking-[-0.02em] text-white">
          Student Registration System Files
        </h1>
        <p className="max-w-[66ch] text-base leading-relaxed text-[#98a9c5]">
          Inspect, copy, or download every file in the{' '}
          <code className="text-blue-200">student_registration_system/</code> folder ready to run
          locally with Python and Flask.
        </p>
      </div>

      {/* File Explorer */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Sidebar file list */}
        <aside className="rounded-xl border border-navy-800 bg-navy-900 p-4 lg:col-span-4">
          <p className="mb-3 px-2 font-mono text-xs font-medium text-[#98a9c5]">
            student_registration_system/
          </p>
          <div className="flex flex-col gap-1">
            {PROJECT_FILES.map((file) => {
              const isSelected = file.path === activeFile.path;
              return (
                <button
                  key={file.path}
                  type="button"
                  onClick={() => setSelectedPath(file.path)}
                  className={`flex min-h-[40px] w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    isSelected
                      ? 'bg-cobalt-600/20 text-white'
                      : 'text-[#98a9c5] hover:bg-navy-850 hover:text-white'
                  }`}
                >
                  <FileCode2
                    className={`h-4 w-4 shrink-0 ${isSelected ? 'text-blue-300' : 'text-[#647899]'}`}
                    aria-hidden="true"
                  />
                  <span className="truncate font-mono text-xs">{file.filename}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Source viewer */}
        <section className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-navy-800 bg-navy-900 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy-800 px-5 py-4">
            <div className="min-w-0">
              <p className="truncate font-mono text-sm font-medium text-white">
                {activeFile.filename}
              </p>
              <p className="mt-0.5 text-xs text-[#98a9c5]">
                {activeFile.language} · {activeFile.description}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCopy(activeFile)}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-navy-800 bg-navy-950 px-3 py-1.5 text-xs font-semibold text-[#d7e2f4] transition-colors hover:border-navy-700 hover:text-white"
              >
                {copiedPath === activeFile.path ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => handleDownload(activeFile)}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-cobalt-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-cobalt-700"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download
              </button>
            </div>
          </div>

          <div className="max-h-[540px] overflow-auto bg-[#070d19] p-5">
            <pre className="font-mono text-xs leading-relaxed text-[#d7e2f4]">
              <code>{activeFile.content}</code>
            </pre>
          </div>
        </section>
      </div>

      {/* Quick Run Commands */}
      <section className="mt-8 rounded-xl border border-navy-800 bg-navy-900 p-6">
        <h2 className="mb-3 text-base font-semibold text-white">Run Locally with Python &amp; Flask</h2>
        <pre className="overflow-x-auto rounded-lg bg-[#070d19] p-4 font-mono text-xs leading-relaxed text-blue-200">
          <code>{`cd student_registration_system
python -m venv venv
# Windows: venv\\Scripts\\activate    |    macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
python app.py
# Open http://127.0.0.1:5000 in your browser`}</code>
        </pre>
      </section>
    </div>
  );
}
