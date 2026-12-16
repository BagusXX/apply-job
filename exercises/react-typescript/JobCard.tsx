import { useEffect, useState } from "react";

/**
 * Latihan React + TypeScript — JobCard
 *
 * Tujuan:
 * - Mendefinisikan type untuk data API dan props.
 * - Memakai useState untuk status lokal.
 * - Memahami pola fetch dengan loading dan error state.
 *
 * File ini contoh komponen untuk proyek Vite/Next.js.
 * Aplikasi Laravel utama tidak bergantung pada file ini.
 */

export type ApplicationStatus =
  | "draft"
  | "submitted"
  | "interview"
  | "rejected"
  | "accepted";

export type JobApplication = {
  id: number;
  company: string;
  position: string;
  city: string;
  expectedSalary: number | null;
  status: ApplicationStatus;
};

type JobCardProps = {
  application: JobApplication;
  onStatusChange?: (id: number, status: ApplicationStatus) => void;
};

const statusLabel: Record<ApplicationStatus, string> = {
  draft: "Draft",
  submitted: "Terkirim",
  interview: "Interview",
  rejected: "Ditolak",
  accepted: "Diterima",
};

function formatSalary(value: number | null): string {
  if (value === null) {
    return "Gaji tidak ditampilkan";
  }

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function JobCard({ application, onStatusChange }: JobCardProps) {
  const [status, setStatus] = useState<ApplicationStatus>(application.status);

  function changeStatus(nextStatus: ApplicationStatus) {
    setStatus(nextStatus);
    onStatusChange?.(application.id, nextStatus);
  }

  return (
    <article className="job-card">
      <header>
        <h3>{application.position}</h3>
        <p>{application.company}</p>
      </header>

      <dl>
        <div>
          <dt>Lokasi</dt>
          <dd>{application.city}</dd>
        </div>
        <div>
          <dt>Ekspektasi gaji</dt>
          <dd>{formatSalary(application.expectedSalary)}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>{statusLabel[status]}</dd>
        </div>
      </dl>

      <label>
        Ubah status
        <select
          value={status}
          onChange={(event) =>
            changeStatus(event.target.value as ApplicationStatus)
          }
        >
          {Object.entries(statusLabel).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
    </article>
  );
}

/**
 * Contoh pola fetch API.
 *
 * Di proyek nyata, pindahkan fungsi ini ke file service/API client.
 * Tangani token, timeout, dan format error sesuai API Laravel kamu.
 */
export async function fetchApplications(): Promise<JobApplication[]> {
  const response = await fetch("/api/applications", {
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Gagal mengambil lamaran: ${response.status}`);
  }

  const payload: { data: JobApplication[] } = await response.json();
  return payload.data;
}

export function JobListExample() {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const data = await fetchApplications();
        if (!cancelled) {
          setApplications(data);
        }
      } catch (caught) {
        if (!cancelled) {
          setError(
            caught instanceof Error
              ? caught.message
              : "Terjadi kesalahan tidak dikenal.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void load();

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return <p>Memuat lamaran...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  if (applications.length === 0) {
    return <p>Belum ada lamaran. Mulai dari satu lamaran selektif.</p>;
  }

  return (
    <section>
      {applications.map((application) => (
        <JobCard key={application.id} application={application} />
      ))}
    </section>
  );
}

// Latihan lanjutan:
// 1. Tambahkan tombol hapus dengan konfirmasi.
// 2. Kirim perubahan status ke API Laravel dengan PATCH.
// 3. Tambahkan filter status dan pencarian perusahaan.
// 4. Pisahkan type ke file types.ts dan fetch ke file api.ts.
