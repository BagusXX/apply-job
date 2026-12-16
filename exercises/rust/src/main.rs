//! Latihan Rust dasar: tracker lamaran kerja.
//!
//! Jalankan dari folder exercises/rust:
//! `cargo run`
//!
//! Konsep yang dilatih:
//! - ownership dan borrowing
//! - struct dan enum
//! - Option dan Result
//! - Vec dan HashMap
//! - method dan pattern matching

use std::collections::HashMap;
use std::fmt;

#[derive(Debug, Clone, PartialEq, Eq, Hash)]
enum Status {
    Draft,
    Submitted,
    Interview,
    Rejected,
    Accepted,
}

impl fmt::Display for Status {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        let label = match self {
            Status::Draft => "draft",
            Status::Submitted => "submitted",
            Status::Interview => "interview",
            Status::Rejected => "rejected",
            Status::Accepted => "accepted",
        };
        write!(formatter, "{label}")
    }
}

#[derive(Debug, Clone)]
struct Application {
    company: String,
    position: String,
    expected_salary: u64,
    status: Status,
}

impl Application {
    fn new(company: &str, position: &str, expected_salary: u64) -> Result<Self, String> {
        if company.trim().is_empty() || position.trim().is_empty() {
            return Err("Perusahaan dan posisi wajib diisi.".to_string());
        }

        Ok(Self {
            company: company.to_string(),
            position: position.to_string(),
            expected_salary,
            status: Status::Draft,
        })
    }

    fn submit(&mut self) -> Result<(), String> {
        if self.status != Status::Draft {
            return Err("Hanya lamaran draft yang bisa dikirim.".to_string());
        }
        self.status = Status::Submitted;
        Ok(())
    }

    fn move_to_interview(&mut self) -> Result<(), String> {
        if self.status != Status::Submitted {
            return Err("Lamaran harus terkirim sebelum masuk interview.".to_string());
        }
        self.status = Status::Interview;
        Ok(())
    }
}

/// Borrowing immutable: fungsi meminjam data, tidak mengambil kepemilikan.
fn print_application(application: &Application) {
    println!(
        "- {} | {} | Rp{} | {}",
        application.company,
        application.position,
        application.expected_salary,
        application.status
    );
}

/// Option dipakai karena lamaran yang dicari mungkin tidak ditemukan.
fn find_company<'a>(applications: &'a [Application], company: &str) -> Option<&'a Application> {
    applications
        .iter()
        .find(|application| application.company == company)
}

fn count_by_status(applications: &[Application]) -> HashMap<Status, usize> {
    let mut counts = HashMap::new();
    for application in applications {
        *counts.entry(application.status.clone()).or_insert(0) += 1;
    }
    counts
}

fn main() -> Result<(), String> {
    // Ownership: String berpindah ke struct saat Application dibuat.
    let mut pamapersada = Application::new(
        "PT Pamapersada Nusantara",
        "IT Service Group Leader",
        5_000_000,
    )?;
    pamapersada.submit()?;

    let mut nesta = Application::new(
        "PT Nesta Indo Media",
        "Full Stack Developer",
        3_500_000,
    )?;
    nesta.submit()?;
    nesta.move_to_interview()?;

    let educa = Application::new("Educa Studio", "Full Stack Developer", 3_500_000)?;

    let applications: Vec<Application> = vec![pamapersada, nesta, educa];

    println!("Daftar lamaran:");
    for application in &applications {
        print_application(application);
    }

    println!("\nJumlah per status:");
    for (status, count) in count_by_status(&applications) {
        println!("- {status}: {count}");
    }

    match find_company(&applications, "PT Pamapersada Nusantara") {
        Some(application) => {
            println!(
                "\nDitemukan: {} dengan status {}",
                application.company, application.status
            );
        }
        None => println!("\nLamaran tidak ditemukan."),
    }

    // Contoh borrowing sederhana.
    let message = String::from("Mulai dulu, lalu compound.");
    print_message(&message);
    println!("Pesan masih milik main: {message}");

    Ok(())
}

fn print_message(message: &String) {
    println!("Pesan dipinjam: {message}");
}

// Latihan lanjutan:
// 1. Tambahkan method reject() dan accept().
// 2. Hitung rata-rata ekspektasi gaji dari Vec<Application>.
// 3. Urutkan lamaran berdasarkan gaji terbesar.
// 4. Simpan tracker ke file JSON memakai serde setelah memahami dasarnya.
