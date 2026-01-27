"use client";

import { useState } from "react";
import Link from "next/link";

export default function PenandatangananSuratPage() {
  const [zoom, setZoom] = useState(1);
  const [signature, setSignature] = useState<string | null>(
    "/signature-placeholder.png"
  );

  const zoomIn = () => setZoom((z) => Math.min(z + 0.1, 2));
  const zoomOut = () => setZoom((z) => Math.max(z - 0.1, 0.5));

  const handleChangeSignature = () => {
    // dummy ganti tanda tangan
    setSignature("/signature-new.png");
  };

  const handleResetSignature = () => {
    setSignature(null);
  };

  const handleSave = () => {
    alert("Surat berhasil ditandatangani (dummy)");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* ===== MAIN ===== */}
      <main className="flex-1 flex flex-col">
        {/* ===== HEADER ===== */}
        <header className="bg-white border-b px-6 py-4">
          <p className="text-sm text-gray-500 mb-1">
            Form Pengajuan Surat / Identitas Pemohon
          </p>
          <h1 className="text-lg font-semibold">
            Proses Penandatanganan Surat
          </h1>
          <p className="text-sm text-gray-500">
            Lengkapi dan cek kembali data sebelum tanda tangan diterbitkan
          </p>
        </header>

        {/* ===== CONTENT ===== */}
        <div className="flex flex-1 overflow-hidden">
          {/* ===== LEFT PANEL ===== */}
          <aside className="w-80 bg-white border-r p-4 space-y-4">
            {/* Detail Permohonan */}
            <div className="border rounded-lg p-4 text-sm">
              <h3 className="font-semibold mb-3">Detail Permohonan</h3>
              <div className="space-y-1">
                <Detail label="Pengaju" value="Ahmad Douglas" />
                <Detail label="Perihal" value="Surat Keterangan Mahasiswa" />
                <Detail label="Tgl Masuk" value="20 Oktober 2023" />
                <Detail label="Jenis Surat" value="Surat Keterangan Mahasiswa" />
              </div>
            </div>

            {/* Signature */}
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold mb-2 text-sm">
                Klik dan seret untuk disematkan
              </h3>

              <div className="border border-dashed rounded h-32 flex items-center justify-center bg-gray-50 mb-3">
                {signature ? (
                  <img
                    src={signature}
                    alt="Signature"
                    className="h-16 object-contain"
                  />
                ) : (
                  <span className="text-xs text-gray-400">
                    Belum ada tanda tangan
                  </span>
                )}
              </div>

              <button
                onClick={handleChangeSignature}
                className="w-full bg-orange-500 text-white py-2 rounded text-sm"
              >
                Ubah Tanda Tangan
              </button>
            </div>
          </aside>

          {/* ===== PREVIEW AREA ===== */}
          <section className="flex-1 flex flex-col">
            {/* Toolbar */}
            <div className="bg-white border-b px-6 py-3 flex justify-between items-center">
              <span className="text-sm font-medium">Pratinjau Surat</span>

              <div className="flex items-center gap-3 text-sm">
                <button
                  onClick={zoomOut}
                  className="px-3 py-1 border rounded"
                >
                  −
                </button>
                <span>{Math.round(zoom * 100)}%</span>
                <button
                  onClick={zoomIn}
                  className="px-3 py-1 border rounded"
                >
                  +
                </button>
                <span className="ml-4 text-gray-400">
                  Halaman 1 dari 1
                </span>
              </div>
            </div>

            {/* Document Preview */}
            <div className="flex-1 overflow-auto bg-gray-200 p-8 flex justify-center">
              <div
                className="origin-top transition-transform"
                style={{ transform: `scale(${zoom})` }}
              >
                <div className="bg-white shadow-lg w-[700px] h-[900px] flex items-center justify-center">
                  <span className="text-gray-400 text-sm">
                    Preview Surat (PDF/Image)
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* ===== FOOTER ===== */}
        <footer className="bg-white border-t px-6 py-4 flex justify-between">
          <Link
            href="/manajerTU/identitas-pemohon"
            className="px-4 py-2 border rounded text-sm"
          >
            Kembali
          </Link>

          <div className="flex gap-3">
            <button
              onClick={handleResetSignature}
              className="bg-red-600 text-white px-4 py-2 rounded text-sm"
            >
              Ulangi
            </button>

            <button
              onClick={handleSave}
              className="bg-blue-600 text-white px-4 py-2 rounded text-sm"
            >
              Simpan & Tandatangani
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}

/* ===== Helper ===== */

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-gray-700">
      <span>{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
