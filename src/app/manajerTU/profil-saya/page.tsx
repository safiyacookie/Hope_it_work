"use client";

export default function ProfilSayaPage() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Breadcrumb / Title kecil */}
      <p className="text-sm text-gray-500 mb-4">Profil saya</p>

      {/* Card utama */}
      <div className="bg-gray-200 rounded-xl p-8">
        <h1 className="text-2xl font-semibold mb-6">Profil Saya</h1>

        <div className="bg-white rounded-lg shadow-sm p-8 flex gap-8">
          {/* ===== AVATAR ===== */}
          <div className="flex flex-col items-center justify-center w-1/4">
            <div className="w-32 h-32 rounded-full bg-blue-500 flex items-center justify-center">
              {/* Icon user */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-14 h-14 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5.121 17.804A13.937 13.937 0 0112 15c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
          </div>

          {/* Divider */}
          <div className="w-px bg-gray-300" />

          {/* ===== DATA PROFIL ===== */}
          <div className="flex-1 space-y-3 text-sm">
            <h2 className="font-semibold text-lg mb-4">Ahmad Douglas</h2>

            <ProfileRow label="Nama" value="Ahmad Douglas" />
            <ProfileRow label="NIP" value="198012102005011001" />
            <ProfileRow label="Prodi" value="Informatika" />
            <ProfileRow label="Email" value="ahmaddouglas12345@gmail.com" />

            <div className="flex gap-6 items-center">
              <span className="text-gray-500 w-24">Role</span>
              <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
                Manager TU
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===== Helper Component ===== */

interface ProfileRowProps {
  label: string;
  value: string;
}

function ProfileRow({ label, value }: ProfileRowProps) {
  return (
    <div className="flex gap-6">
      <span className="text-gray-500 w-24">{label}</span>
      <span className="text-gray-800">{value}</span>
    </div>
  );
}
