CREATE DATABASE github_analyzer;
USE github_analyzer;
CREATE TABLE github_profiles(
 id INT AUTO_INCREMENT PRIMARY KEY,
 username VARCHAR(100) UNIQUE,
 name VARCHAR(255),
 followers INT,
 following INT,
 public_repos INT,
 public_gists INT,
 github_score INT,
 developer_level VARCHAR(50),
 analyzed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);