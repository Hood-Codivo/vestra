import { ArrowRight, CheckCircle2, FileText, UploadCloud, X } from "lucide-react";
import { useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import { StepLabel } from "./StepLabel";
import type { OnboardingData, UpdateOnboardingData } from "./types";

interface UploadDocumentStepProps {
  data: OnboardingData;
  updateData: UpdateOnboardingData;
  onNext: () => void;
}

const acceptedDocuments = [
  "NIN Slip",
  "National ID",
  "Driver's License",
  "International Passport",
];

export function UploadDocumentStep({
  data,
  updateData,
  onNext,
}: UploadDocumentStepProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (selectedFile: File) => {
    if (selectedFile.size > 5 * 1024 * 1024) {
      alert("File too large. Max 5MB.");
      return;
    }
    updateData({ file: selectedFile });
  };

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = () => setIsDragging(false);
  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) handleFile(droppedFile);
  };
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };
  const removeFile = () => {
    updateData({ file: null });
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div>
      <StepLabel step={4} title="Documents" />
      <h2 className="mt-3 font-[Newsreader] text-3xl text-landing-ink">
        Upload your document
      </h2>
      <p className="mt-2 text-base text-black/55">
        A government-issued photo ID to complete your verification.
      </p>

      <div className="mt-7">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-black/40">
          Accepted documents
        </p>
        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
          {acceptedDocuments.map((doc) => (
            <div
              className="flex items-center gap-2 text-sm text-landing-ink"
              key={doc}
            >
              <CheckCircle2
                aria-hidden="true"
                className="shrink-0 text-landing-gold"
                size={16}
              />
              {doc}
            </div>
          ))}
        </div>
      </div>

      <input
        accept=".jpg,.jpeg,.png,.pdf"
        className="hidden"
        onChange={handleFileChange}
        ref={fileInputRef}
        type="file"
      />

      {!data.file ? (
        <div
          className={`mt-5 cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition-colors duration-200 ${
            isDragging
              ? "border-landing-gold bg-landing-gold/5"
              : "border-black/15 hover:border-black/25 hover:bg-black/[0.02]"
          }`}
          onClick={() => fileInputRef.current?.click()}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-landing-gold/10 text-landing-gold">
            <UploadCloud aria-hidden="true" size={24} />
          </div>
          <p className="font-medium text-landing-ink">
            Drag &amp; drop your file here
          </p>
          <p className="mt-1 text-sm text-black/50">
            or{" "}
            <span className="font-medium text-landing-gold">
              browse files
            </span>
          </p>
          <p className="mt-3 text-xs text-black/40">
            PNG · JPEG · PDF · Max 5MB
          </p>
        </div>
      ) : (
        <div className="mt-5 rounded-2xl border border-black/10 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-landing-gold/15 text-landing-gold">
                <FileText aria-hidden="true" size={18} />
              </div>
              <div className="overflow-hidden">
                <p className="max-w-[220px] truncate text-sm font-medium text-landing-ink">
                  {data.file.name}
                </p>
                <p className="text-xs text-black/40">
                  {(data.file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            <button
              className="p-2 text-black/40 transition-colors duration-200 hover:text-red-500"
              onClick={removeFile}
              type="button"
            >
              <X aria-hidden="true" size={18} />
            </button>
          </div>
        </div>
      )}

      <button
        className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-landing-ink px-6 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-landing-bg disabled:cursor-not-allowed disabled:bg-black/10 disabled:text-black/40"
        disabled={!data.file}
        onClick={onNext}
        type="button"
      >
        Submit Verification
        <ArrowRight aria-hidden="true" size={16} />
      </button>
    </div>
  );
}
