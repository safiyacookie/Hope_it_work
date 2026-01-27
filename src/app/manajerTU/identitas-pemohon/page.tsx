"use client";
import Link from "next/link";

import { useState } from "react";
import TolakModal from "@/components/manajerTU/tolak";
import RevisiModal from "@/components/manajerTU/revisi";

export default function IdentitasPemohonPage() {
  // ===== STATE =====
  const [openTolak, setOpenTolak] = useState(false);
  const [openRevisi, setOpenRevisi] = useState(false);

  // ===== HANDLERS =====
  const handleSubmitTolak = (note: string) => {
    console.log("Catatan penolakan:", note);
    setOpenTolak(false);
  };

  const handleSubmitRevisi = (target: string, note: string) => {
    console.log("Target revisi:", target);
    console.log("Catatan revisi:", note);
    setOpenRevisi(false);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 mb-4">
        Surat Masuk / Penerima / Identitas Pemohon
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ===== LEFT ===== */}
        <div className="lg:col-span-2 space-y-6">
          {/* Identitas */}
          <section className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="font-semibold mb-4">Identitas Pengaju</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 text-sm">
              <Field label="Nama Lengkap" value="Ananda Putri" />
              <Field label="Role" value="Mahasiswa" />
              <Field label="NIM" value="24060131130063" />
              <Field label="Program Studi" value="S1 - Informatika" />
              <Field label="Email" value="anandap@students.undip.ac.id" />
              <Field label="No. HP" value="0912391023909123" />
            </div>
          </section>

          {/* Detail Surat */}
          <section className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="font-semibold mb-4">Detail Surat</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 text-sm">
              <Field label="Jenis & Kategori" value="Surat Keterangan / Aktif Kuliah" />
              <Field label="Tujuan" value="Manager TU" />
              <Field label="No Surat" value="INV/2024/X/102" />
              <Field
                label="Perihal"
                value="Pengajuan Surat Keterangan Aktif Kuliah untuk Tunjangan"
              />
              <Field label="Diterima" value="2024-10-26" />
              <Field label="Keperluan" value="Asdasdasdas" />
            </div>
          </section>

          {/* Lampiran */}
          <section className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="font-semibold mb-4">Lampiran</h3>
            <p className="text-sm mb-3">KTM - KTM_24060121120001.pdf</p>
            <div className="border rounded-lg p-4 bg-gray-50 flex justify-center">
              <div className="w-64 h-80 bg-green-200 rounded shadow flex items-center justify-center text-sm">
                Preview Dokumen
              </div>
            </div>
          </section>
        </div>

        {/* ===== RIGHT ===== */}
        <div className="space-y-6">
          {/* Pratinjau */}
          <section className="bg-white rounded-lg p-5 shadow-sm">
            <h3 className="font-semibold mb-3">Pratinjau Surat</h3>
            <Link href="/manajerTU/pratinjau-surat">
            <button className="w-full bg-green-600 text-white py-2 rounded text-sm">
            Buka Pratinjau
            </button>
            </Link>
          </section>

          {/* Aksi */}
          <section className="bg-white rounded-lg p-5 shadow-sm space-y-3">
            <h3 className="font-semibold">Aksi</h3>

            <Link href="/manajerTU/beri-ttd">
            <button className="w-full bg-green-600 text-white py-2 rounded text-sm"
            >
            Beri Tanda Tangan
            </button>
            </Link>

            <button
              onClick={() => setOpenRevisi(true)}
              className="w-full bg-orange-500 text-white py-2 rounded text-sm"
            >
              Revisi
            </button>

            <button
              onClick={() => setOpenTolak(true)}
              className="w-full bg-red-600 text-white py-2 rounded text-sm"
            >
              Tolak
            </button>
          </section>

          {/* Riwayat */}
          <section className="bg-white rounded-lg p-5 shadow-sm">
            <h3 className="font-semibold mb-4">Riwayat Surat (4)</h3>
            <Timeline role="Manager TU" status="Verifikasi Manager TU" />
            <Timeline role="Admin Surat" status="Verifikasi Admin Surat" />
            <Timeline role="Supervisor Akademik" status="Verifikasi Supervisor Akademik" />
            <Timeline role="Mahasiswa" status="Pengajuan Surat" />
          </section>
        </div>
      </div>

      {/* ===== MODALS ===== */}
      <TolakModal
        open={openTolak}
        onClose={() => setOpenTolak(false)}
        onSubmit={handleSubmitTolak}
      />

      <RevisiModal
        open={openRevisi}
        onClose={() => setOpenRevisi(false)}
        onSubmit={handleSubmitRevisi}
      />
    </div>
  );
}

/* ===== Helpers ===== */

interface FieldProps {
  label: string;
  value: string;
}

function Field({ label, value }: FieldProps) {
  return (
    <div>
      <p className="text-gray-500 text-xs">{label}</p>
      <p className="text-gray-800">{value}</p>
    </div>
  );
}

interface TimelineProps {
  role: string;
  status: string;
}

function Timeline({ role, status }: TimelineProps) {
  return (
    <div className="mb-4 text-sm">
      <p className="font-medium">{role}</p>
      <p className="text-gray-500">{status}</p>
      <p className="text-xs text-gray-400">Tidak ada catatan</p>
    </div>
  );
}
