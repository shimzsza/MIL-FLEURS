-- Database Schema for COD Clan Website
-- Run this script in phpMyAdmin or MySQL CLI to create the database and tables

CREATE DATABASE IF NOT EXISTS cod_clan_db;
USE cod_clan_db;

-- Members table
CREATE TABLE IF NOT EXISTS members (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    rank VARCHAR(50) NOT NULL,
    join_date DATE NOT NULL,
    profile_image VARCHAR(255) DEFAULT 'https://via.placeholder.com/100x100?text=No+Image',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Events table
CREATE TABLE IF NOT EXISTS events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    event_name VARCHAR(100) NOT NULL,
    date DATE NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Leaderboard table
CREATE TABLE IF NOT EXISTS leaderboard (
    id INT AUTO_INCREMENT PRIMARY KEY,
    player_name VARCHAR(50) NOT NULL,
    kills INT DEFAULT 0,
    wins INT DEFAULT 0,
    score INT DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Contacts table for contact form
CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO members (username, password, role, rank, join_date, profile_image) VALUES
('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Admin', 'Legend', '2023-01-01', 'https://via.placeholder.com/100x100?text=Admin'),
('player1', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Member', 'Expert', '2023-02-01', 'https://via.placeholder.com/100x100?text=Player1'),
('player2', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Member', 'Gold', '2023-02-15', 'https://via.placeholder.com/100x100?text=Player2'),
('ShadowHunter', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Member', 'Master', '2023-03-15', 'https://via.placeholder.com/100x100?text=Shadow'),
('NightWolf', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Member', 'Diamond', '2023-04-20', 'https://via.placeholder.com/100x100?text=Night'),
('StormBreaker', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Member', 'Platinum', '2023-05-10', 'https://via.placeholder.com/100x100?text=Storm'),
('GhostRider', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Member', 'Master', '2023-06-05', 'https://via.placeholder.com/100x100?text=Ghost'),
('IceQueen', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Member', 'Diamond', '2023-07-12', 'https://via.placeholder.com/100x100?text=Ice'),
('ThunderBolt', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Member', 'Platinum', '2023-08-20', 'https://via.placeholder.com/100x100?text=Thunder'),
('DarkPhoenix', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Member', 'Legend', '2023-09-15', 'https://via.placeholder.com/100x100?text=Dark'),
('BlazeMaster', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Member', 'Master', '2023-10-08', 'https://via.placeholder.com/100x100?text=Blaze'),
('ViperStrike', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Member', 'Diamond', '2023-11-22', 'https://via.placeholder.com/100x100?text=Viper');

INSERT INTO events (event_name, date, description) VALUES
('Clan War', '2023-12-15', 'Monthly clan war against rivals'),
('Tournament', '2023-12-20', 'COD Mobile tournament');

INSERT INTO leaderboard (player_name, kills, wins, score) VALUES
('Tori', 1400, 1200, 10000),
('Azi', 1208, 1000, 8000);
