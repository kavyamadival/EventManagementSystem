CREATE DATABASE event_system;
USE event_system;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50),
    password VARCHAR(50)
);

CREATE TABLE events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    name VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20),
    event_name VARCHAR(100),
    event_date DATE
);

CREATE TABLE requirements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    event_id INT,
    games BOOLEAN,
    orchestra BOOLEAN,
    mc BOOLEAN,
    dance BOOLEAN
);

CREATE TABLE food (
    id INT AUTO_INCREMENT PRIMARY KEY,
    event_id INT,
    food_type VARCHAR(20),
    tasting_date DATE
);