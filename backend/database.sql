-- Pilih database hosting melalui phpMyAdmin sebelum mengimpor file ini.
-- Shared hosting biasanya tidak mengizinkan perintah CREATE DATABASE atau USE.

-- ========================
-- TABLE: users
-- ========================
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ========================
-- TABLE: kalender
-- ========================
CREATE TABLE kalender (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(100) NOT NULL,
  description TEXT,
  event_date VARCHAR(20) NOT NULL,
  time VARCHAR(10) DEFAULT '00:00',
  priority VARCHAR(20) DEFAULT 'Sedang',
  completed TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ========================
-- TABLE: cloud_storage
-- ========================
CREATE TABLE cloud_storage (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  file_name VARCHAR(255) NOT NULL,
  file_path VARCHAR(255) NOT NULL,
  file_type VARCHAR(50) NOT NULL,
  file_size INT NOT NULL,
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ========================
-- DATA: users
-- ========================
INSERT INTO users (id, username, email, password) VALUES
(1, 'user_biasa', 'user@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'),
(2, 'vanes', 'vanesryan18@gmail.com', '$2y$10$ewQbqatDPZb91BtIyvw8pube.w0NkNglqiytcGoKbY5floGIUU.cO'),
(3, 'vanesrr', 'vanes200@gmail.com', '$2y$10$nKqiNDJnqS3iUfQmI5rIMOI2gQaadPL5khg0UBnNShDYCwMKb1qWS'),
(4, 'mahasiswa_baru', 'test_mhs@gmail.com', '$2y$10$oQz2Zx8zYal5QSXqPMGYUO7u5v6mAov5J1fmJcEJ3tIKG0Q/8skt6'),
(5, 'vanesryansa', 'ismail11@gmail.com', '$2y$10$8EkIJUDLWxT1c2h6JiBcDueVsNyD/ByIi7uWYSOn3EQuhXAn3VxNK');

-- ========================
-- DATA: kalender
-- ========================
INSERT INTO kalender (id, user_id, title, description, event_date, time, priority, completed) VALUES
(1, 3, 'Tugas matematika', '-', '25 Juni 2026', '12:33', 'Sedang', 0),
(2, 1, 'Tugas Besar Webpro', 'Deadline pengumpulan aplikasi fullstack.', '13 Juni 2026', '23:59', 'Tinggi', 0),
(3, 1, 'Ujian Tengah Semester', 'Belajar materi React dan PHP MVC.', '20 Juni 2026', '08:00', 'Tinggi', 0);

-- ========================
-- DATA: cloud_storage
-- ========================
INSERT INTO cloud_storage (id, user_id, file_name, file_path, file_type, file_size) VALUES
(3, 4, 'Aturan Assessment 3.pdf', '6a2d04482b3f8_1781335112.pdf', 'application/pdf', 189429),
(4, 4, 'Aturan Assessment 3.pdf', '6a2d045b14852_1781335131.pdf', 'application/pdf', 189429),
(5, 4, '707012500054_Vanesryansaputra_Modul5.pdf', '6a2d047a032b6_1781335162.pdf', 'application/pdf', 1323058),
(6, 4, '707012500054_Vanesryansaputra_Modul5.pdf', '6a2d0545695ea_1781335365.pdf', 'application/pdf', 1323058),
(7, 1, '707012500054_Vanesryansaputra_Modul5.pdf', '6a2d054c1d6c1_1781335372.pdf', 'application/pdf', 1323058),
(8, 5, 'Cuplikan layar 2026-06-10 235622.png', '6a2d0559171e9_1781335385.png', 'image/png', 355986);
