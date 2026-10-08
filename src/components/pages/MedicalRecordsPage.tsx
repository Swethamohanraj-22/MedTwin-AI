import React, { useState } from 'react';
import {
  FolderHeart,
  Plus,
  FileText,
  Eye,
  Download,
  Trash2,
  Calendar,
  Lock,
  File,
} from 'lucide-react';
import { useHealthData } from '../../context/HealthDataContext';
import { Modal } from '../common/Modal';
import { EmptyState } from '../common/EmptyState';
import { getTodayDateStr } from '../../lib/demoData';
import type { MedicalRecord, RecordCategory } from '../../types';

const getCategoryBadgeClass = (cat: string) => {
  switch (cat) {
    case 'Lab reports':       return 'bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]';
    case 'Prescriptions':     return 'bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0]';
    case 'Medical documents': return 'bg-[#FFFBEB] text-[#92400E] border border-[#FDE68A]';
    default:                  return 'bg-[#F9FAFB] text-[#6B7280] border border-[#E5E7EB]';
  }
};

export const MedicalRecordsPage: React.FC = () => {
  const { medicalRecords, addMedicalRecord, deleteMedicalRecord } = useHealthData();

  const [activeCategory, setActiveCategory] = useState<string>('All');

  // Upload Modal State
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [fileName, setFileName] = useState('');
  const [category, setCategory] = useState<RecordCategory>('Lab reports');
  const [fileType, setFileType] = useState('PDF');
  const [notes, setNotes] = useState('');

  // Preview Modal State
  const [previewRecord, setPreviewRecord] = useState<MedicalRecord | null>(null);

  const openUploadModal = () => {
    setFileName('');
    setCategory('Lab reports');
    setFileType('PDF');
    setNotes('');
    setIsUploadOpen(true);
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileName.trim()) return;

    let finalName = fileName.trim();
    if (!finalName.includes('.')) {
      finalName = `${finalName}.${fileType.toLowerCase()}`;
    }

    addMedicalRecord({
      fileName: finalName,
      fileType,
      category,
      uploadDate: getTodayDateStr(),
      fileSize: '1.4 MB',
      notes: notes.trim() || undefined,
      isSampleRecord: false,
    });

    setIsUploadOpen(false);
  };

  const handleDownload = (rec: MedicalRecord) => {
    // Generate simulated downloadable file
    const content = `MedTwin AI - Personal Health Record Export\n\nDocument: ${rec.fileName}\nCategory: ${rec.category}\nUpload Date: ${rec.uploadDate}\nNotes: ${rec.notes || 'None'}\n\nDisclaimer: This document is for personal preventive health archiving. MedTwin AI does not issue medical certifications.`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = rec.fileName.endsWith('.txt') ? rec.fileName : `${rec.fileName}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const filteredRecords = medicalRecords.filter(r =>
    activeCategory === 'All' ? true : r.category === activeCategory
  );

  const categories = ['All', 'Lab reports', 'Prescriptions', 'Medical documents', 'Other health files'];

  return (
    <div className="space-y-6">
      {/* Privacy Notice */}
      <div className="bg-[#F0FDFA] border border-[#99F6E4] rounded-2xl p-4 flex items-start gap-3"
           style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
        <Lock className="w-5 h-5 text-[#0EA5A4] flex-shrink-0 mt-0.5" />
        <div className="text-xs text-[#0F766E] leading-relaxed">
          <strong className="font-semibold">Private &amp; User-Isolated Storage:</strong> Medical records uploaded here are kept strictly within your private session context. When connected to Supabase, Row-Level Security (RLS) guarantees that only you can query or view your documents.
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#1F2937] flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#F0FDFA] flex items-center justify-center">
              <FolderHeart className="w-4 h-4 text-[#0EA5A4]" />
            </div>
            Medical Records
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Store and organize personal lab reports, doctor prescriptions, and health documents.
          </p>
        </div>

        <button
          onClick={openUploadModal}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl text-sm font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Record</span>
        </button>
      </div>

      {/* Category Pills Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeCategory === cat
                ? 'bg-[#0EA5A4] text-white shadow-sm'
                : 'bg-white hover:bg-[#F0FDFA] text-[#6B7280] border border-[#E5E7EB] hover:border-[#99F6E4] hover:text-[#0F766E]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Records Cards Grid */}
      {filteredRecords.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-[#F0FDFA] rounded-2xl flex items-center justify-center mx-auto mb-3">
            <FolderHeart className="w-8 h-8 text-[#0EA5A4]" />
          </div>
          <h3 className="text-sm font-semibold text-[#1F2937] mb-1">No records found in this category</h3>
          <p className="text-xs text-[#6B7280] mb-4">
            Upload your health documents to keep them accessible in your companion.
          </p>
          <button
            onClick={openUploadModal}
            className="bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl px-4 py-2 text-xs font-semibold transition-all"
          >
            Upload Document
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredRecords.map(rec => (
            <div
              key={rec.id}
              className="bg-white rounded-2xl border border-[#E5E7EB] hover:border-[#99F6E4] p-5 transition-all duration-200 flex flex-col justify-between hover:shadow-md hover:-translate-y-0.5"
              style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <FileText className="w-5 h-5 text-[#0EA5A4]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#F9FAFB] text-[#6B7280] border border-[#E5E7EB]">
                          {rec.fileType}
                        </span>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${getCategoryBadgeClass(rec.category)}`}>
                          {rec.category}
                        </span>
                        {rec.isSampleRecord && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#FFFBEB] text-[#92400E] border border-[#FDE68A]">
                            Sample Demo File
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-bold text-[#1F2937] leading-snug mt-1.5 break-all">
                        {rec.fileName}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-[11px] text-[#9CA3AF] pt-1">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-[#0EA5A4]" />
                    {rec.uploadDate}
                  </span>
                  <span>•</span>
                  <span>{rec.fileSize}</span>
                </div>

                {rec.notes && (
                  <p className="text-xs text-[#6B7280] bg-[#F8FAFC] p-2.5 rounded-xl border border-[#E5E7EB] leading-relaxed italic">
                    "{rec.notes}"
                  </p>
                )}
              </div>

              {/* Action Toolbar */}
              <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#F3F4F6]">
                <button
                  onClick={() => setPreviewRecord(rec)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-[#0F766E] bg-[#F0FDFA] hover:bg-[#CCFBF1] border border-[#99F6E4] transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDownload(rec)}
                    className="p-1.5 text-[#9CA3AF] hover:text-[#0EA5A4] rounded-lg hover:bg-[#F0FDFA] transition-colors cursor-pointer"
                    title="Download file"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete record "${rec.fileName}"?`)) {
                        deleteMedicalRecord(rec.id);
                      }
                    }}
                    className="p-1.5 text-[#9CA3AF] hover:text-[#9F1239] rounded-lg hover:bg-[#FFF1F2] transition-colors cursor-pointer"
                    title="Delete record"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Modal */}
      <Modal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        title="Upload Medical Record"
        subtitle="Store clinical documents for your preventive archive"
      >
        <form onSubmit={handleUploadSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">Document Title / File Name *</label>
            <input
              type="text"
              required
              placeholder="e.g., Annual_Metabolic_Panel_Oct2026"
              value={fileName}
              onChange={e => setFileName(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as RecordCategory)}
                className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
              >
                <option value="Lab reports">Lab reports</option>
                <option value="Prescriptions">Prescriptions</option>
                <option value="Medical documents">Medical documents</option>
                <option value="Other health files">Other health files</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">Format</label>
              <select
                value={fileType}
                onChange={e => setFileType(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
              >
                <option value="PDF">PDF</option>
                <option value="JPEG">JPEG</option>
                <option value="PNG">PNG</option>
                <option value="DOCX">DOCX</option>
              </select>
            </div>
          </div>

          <div className="border border-dashed border-[#99F6E4] rounded-xl p-6 text-center bg-[#F0FDFA]">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mx-auto mb-2 border border-[#E5E7EB]">
              <File className="w-5 h-5 text-[#0EA5A4]" />
            </div>
            <p className="text-xs font-bold text-[#1F2937]">Prototype Health File Vault</p>
            <p className="text-[11px] text-[#9CA3AF] mt-1">
              Encrypted browser storage simulator for hackathon &amp; presentation safety.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">Notes / Physician Comments</label>
            <input
              type="text"
              placeholder="e.g., Reviewed by Dr. Jenkins, all biomarkers in normal range"
              value={notes}
              onChange={e => setNotes(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsUploadOpen(false)}
              className="px-4 py-2.5 border border-[#E5E7EB] text-[#6B7280] rounded-xl text-xs font-semibold hover:bg-[#F9FAFB] cursor-pointer transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2.5 bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl text-xs font-semibold shadow-sm hover:shadow-md cursor-pointer transition-all"
            >
              Save Record
            </button>
          </div>
        </form>
      </Modal>

      {/* Document Preview Modal */}
      <Modal
        isOpen={!!previewRecord}
        onClose={() => setPreviewRecord(null)}
        title={previewRecord?.fileName || 'Document Preview'}
        subtitle={`Category: ${previewRecord?.category} • Uploaded on ${previewRecord?.uploadDate}`}
        maxWidth="max-w-2xl"
      >
        {previewRecord && (
          <div className="space-y-4">
            {/* Document Header Mock */}
            <div className="border border-[#E5E7EB] rounded-xl p-5 bg-white space-y-4"
                 style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
              <div className="flex items-center justify-between pb-3 border-b border-[#F3F4F6]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#F0FDFA] text-[#0F766E] flex items-center justify-center font-bold text-xs border border-[#99F6E4]">
                    RX
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#1F2937]">{previewRecord.fileName}</h4>
                    <span className="text-[11px] text-[#6B7280]">Official Health Archival Record</span>
                  </div>
                </div>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0]">
                  Verified Archive
                </span>
              </div>

              <div className="bg-[#F8FAFC] p-4 rounded-xl space-y-2 text-xs text-[#6B7280]">
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div>
                    <span className="text-[#9CA3AF] block">File Type:</span>
                    <strong className="text-[#1F2937]">{previewRecord.fileType} Document</strong>
                  </div>
                  <div>
                    <span className="text-[#9CA3AF] block">File Size:</span>
                    <strong className="text-[#1F2937]">{previewRecord.fileSize}</strong>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E5E7EB]">
                  <span className="text-[#9CA3AF] block text-[11px]">Archival Notes:</span>
                  <p className="text-xs text-[#1F2937] font-medium mt-0.5">
                    {previewRecord.notes || 'No specific notes recorded for this document.'}
                  </p>
                </div>
              </div>

              {/* Sample simulated content */}
              <div className="p-4 rounded-xl border border-dashed border-[#E5E7EB] bg-white text-xs text-[#6B7280] space-y-2">
                <p className="font-semibold text-[#1F2937]">Summary Inspection Preview:</p>
                <p className="text-[11px] leading-relaxed">
                  This document is securely stored within your MedTwin personal preventive vault. Data is preserved for consultation reference with your primary healthcare provider.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setPreviewRecord(null)}
                className="text-xs text-[#6B7280] hover:text-[#1F2937] cursor-pointer transition-colors"
              >
                Close Preview
              </button>
              <button
                onClick={() => handleDownload(previewRecord)}
                className="flex items-center gap-1.5 px-4 py-2.5 bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-sm hover:shadow-md"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download File</span>
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
