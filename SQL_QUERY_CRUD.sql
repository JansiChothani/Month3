CREATE DATABASE users;
USE users;
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INT,
    email VARCHAR(100) UNIQUE,
    contact VARCHAR(15),
    password VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO users (name, age, email, contact, password)
VALUES ('Jansi', 21, 'jansi@gmail.com', '9876543210', 'password123');

INSERT INTO users (name, age, email, contact, password)
VALUES
('Dipti', 22, 'dipti@gmail.com', '9876541111', 'pass123'),
('Nency', 23, 'nency@gmail.com', '9876542222', 'pass456');

SELECT * FROM users;
SELECT name, email FROM users;
SELECT * FROM users WHERE id = 1;

UPDATE users
SET name = 'Jansi Chothani', age = 20
WHERE id = 1;

DELETE FROM users WHERE id = 3;
DELETE FROM users;
DROP TABLE users;
DESCRIBE users;