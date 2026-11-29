import { DocumentViewer } from '@/components/apps/DocumentViewer';

export function ResumeViewer() {
  return (
    <DocumentViewer
      title="Resume"
      fileUrl="/resume/Kushagra_Gupta_Resume.pdf"
      fileName="Kushagra_Gupta_Resume.pdf"
      fileSizeLabel="1 page"
      description="Applied AI Engineer resume: skills, internship and selected projects."
    />
  );
}
