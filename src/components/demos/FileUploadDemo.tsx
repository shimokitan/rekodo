import React, { useState } from "react";
import { FileUpload } from "@rekodo/react";
import { ComponentPreview } from "../ComponentPreview";

const UPLOAD_CODE = `import { FileUpload } from "@rekodo/react";

export function FileUploadExample() {
  return (
    <FileUpload
      accept="image/*"
      label="Upload Cover Artwork"
      description="Drag & drop PNG, JPG, or WebP (max 5 MB)"
      maxSizeBytes={5 * 1024 * 1024}
      onFileSelect={(file) => console.log(file)}
    />
  );
}`;

export function FileUploadDemo() {
  const [fileName, setFileName] = useState<string | null>(null);

  return (
    <div className="space-y-10">
      <ComponentPreview
        id="playground"
        title="Drag & Drop File Upload"
        description="Generic file dropzone with image previews, max-size validation, upload progress bar, and remove button."
        filename="file-upload-example.tsx"
        code={UPLOAD_CODE}
        minHeight={260}
        onReset={() => setFileName(null)}
      >
        <div className="w-full max-w-md space-y-3">
          <FileUpload
            accept="image/*"
            label="Upload Cover Artwork"
            description="Drag & drop PNG, JPG, or WebP (max 5 MB)"
            maxSizeBytes={5 * 1024 * 1024}
            onFileSelect={(file) => setFileName(file ? file.name : null)}
          />
          {fileName && (
            <p className="text-center font-mono text-xs text-violet-600 dark:text-violet-400">
              Selected: {fileName}
            </p>
          )}
        </div>
      </ComponentPreview>
    </div>
  );
}
