-- ===========================
-- Real Estate Management System
-- Database Schema + Sample Data
-- ===========================-- ===========================

DROP DATABASE IF EXISTS REAL_ESTATE_DB;
CREATE DATABASE IF NOT EXISTS REAL_ESTATE_DB;
USE REAL_ESTATE_DB;

-- ===========================
-- TABLES
-- ===========================

CREATE TABLE IF NOT EXISTS CUSTOMER(
  customer_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255) DEFAULT '$2a$10$wT/p7.J6gXY.z3p0W1zO1uT/.yG.sK3w97XnE/.kE.uM2X3tX.4a',
  address TEXT
);

CREATE TABLE IF NOT EXISTS AGENT(
  agent_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255) DEFAULT '$2a$10$wT/p7.J6gXY.z3p0W1zO1uT/.yG.sK3w97XnE/.kE.uM2X3tX.4a',
  commission_rate DECIMAL(5,2)
);

CREATE TABLE IF NOT EXISTS PROPERTY_OWNER(
  owner_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255) DEFAULT '$2a$10$wT/p7.J6gXY.z3p0W1zO1uT/.yG.sK3w97XnE/.kE.uM2X3tX.4a'
);

CREATE TABLE IF NOT EXISTS PROPERTY_TYPE(
  type_id INT PRIMARY KEY,
  type_name VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS PROPERTY(
  property_id INT PRIMARY KEY,
  owner_id INT,
  type_id INT,
  agent_id INT,
  location VARCHAR(100),
  price DECIMAL(12,2),
  status VARCHAR(20),
  FOREIGN KEY(owner_id) REFERENCES PROPERTY_OWNER(owner_id) ON DELETE CASCADE,
  FOREIGN KEY(type_id) REFERENCES PROPERTY_TYPE(type_id) ON DELETE CASCADE,
  FOREIGN KEY(agent_id) REFERENCES AGENT(agent_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS TRANSACTION(
  transaction_id INT PRIMARY KEY,
  property_id INT,
  customer_id INT,
  agent_id INT,
  transaction_date DATE,
  transaction_type VARCHAR(20),
  final_price DECIMAL(12,2),
  FOREIGN KEY(property_id) REFERENCES PROPERTY(property_id) ON DELETE CASCADE,
  FOREIGN KEY(customer_id) REFERENCES CUSTOMER(customer_id) ON DELETE CASCADE,
  FOREIGN KEY(agent_id) REFERENCES AGENT(agent_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS PAYMENT(
  payment_id INT PRIMARY KEY,
  transaction_id INT,
  amount DECIMAL(12,2),
  payment_date DATE,
  payment_mode VARCHAR(30),
  FOREIGN KEY(transaction_id) REFERENCES TRANSACTION(transaction_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS VISIT(
  visit_id INT PRIMARY KEY,
  property_id INT,
  customer_id INT,
  visit_date DATE,
  FOREIGN KEY(property_id) REFERENCES PROPERTY(property_id) ON DELETE CASCADE,
  FOREIGN KEY(customer_id) REFERENCES CUSTOMER(customer_id) ON DELETE CASCADE
);

-- Admin user table for authentication
CREATE TABLE IF NOT EXISTS ADMIN_USER(
  admin_id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===========================
-- SAMPLE DATA
-- ===========================

-- Admin (password: admin123 — bcrypt hash)
INSERT IGNORE INTO ADMIN_USER (admin_id, username, password, name) VALUES
(1, 'admin', '$2a$10$vg.MEJqRBYVdjHIs1xpOu.GUrty/xrWdqbJtg.m0Ki6M4zU5p77FG', 'System Admin');

-- Customers (password: password123)
INSERT IGNORE INTO CUSTOMER (customer_id, name, phone, email, password, address) VALUES
(1, 'Rahul Sharma', '9876543210', 'rahul@email.com', '$2a$10$wT/p7.J6gXY.z3p0W1zO1uT/.yG.sK3w97XnE/.kE.uM2X3tX.4a', '12 MG Road, Mumbai'),
(2, 'Priya Patel', '9876543211', 'priya@email.com', '$2a$10$wT/p7.J6gXY.z3p0W1zO1uT/.yG.sK3w97XnE/.kE.uM2X3tX.4a', '45 Park Street, Delhi'),
(3, 'Amit Kumar', '9876543212', 'amit@email.com', '$2a$10$wT/p7.J6gXY.z3p0W1zO1uT/.yG.sK3w97XnE/.kE.uM2X3tX.4a', '78 Lake View, Bangalore'),
(4, 'Sneha Reddy', '9876543213', 'sneha@email.com', '$2a$10$wT/p7.J6gXY.z3p0W1zO1uT/.yG.sK3w97XnE/.kE.uM2X3tX.4a', '23 Hill Road, Hyderabad'),
(5, 'Vikram Singh', '9876543214', 'vikram@email.com', '$2a$10$wT/p7.J6gXY.z3p0W1zO1uT/.yG.sK3w97XnE/.kE.uM2X3tX.4a', '56 River Lane, Chennai');

-- Agents (password: password123)
INSERT IGNORE INTO AGENT (agent_id, name, phone, email, password, commission_rate) VALUES
(1, 'Arjun Mehra', '9988776655', 'arjun@realty.com', '$2a$10$wT/p7.J6gXY.z3p0W1zO1uT/.yG.sK3w97XnE/.kE.uM2X3tX.4a', 3.50),
(2, 'Kavita Nair', '9988776656', 'kavita@realty.com', '$2a$10$wT/p7.J6gXY.z3p0W1zO1uT/.yG.sK3w97XnE/.kE.uM2X3tX.4a', 2.75),
(3, 'Ravi Deshmukh', '9988776657', 'ravi@realty.com', '$2a$10$wT/p7.J6gXY.z3p0W1zO1uT/.yG.sK3w97XnE/.kE.uM2X3tX.4a', 4.00);

-- Property Owners (password: password123)
INSERT IGNORE INTO PROPERTY_OWNER (owner_id, name, phone, email, password) VALUES
(1, 'Suresh Gupta', '9112233445', 'suresh@email.com', '$2a$10$wT/p7.J6gXY.z3p0W1zO1uT/.yG.sK3w97XnE/.kE.uM2X3tX.4a'),
(2, 'Meena Iyer', '9112233446', 'meena@email.com', '$2a$10$wT/p7.J6gXY.z3p0W1zO1uT/.yG.sK3w97XnE/.kE.uM2X3tX.4a'),
(3, 'Rajesh Kapoor', '9112233447', 'rajesh@email.com', '$2a$10$wT/p7.J6gXY.z3p0W1zO1uT/.yG.sK3w97XnE/.kE.uM2X3tX.4a');

-- Property Types
INSERT IGNORE INTO PROPERTY_TYPE VALUES
(1, 'Apartment'),
(2, 'Villa'),
(3, 'Commercial'),
(4, 'Plot');

-- Properties
INSERT IGNORE INTO PROPERTY VALUES
(1, 1, 1, 1, 'Bandra, Mumbai', 8500000.00, 'Available'),
(2, 1, 2, 2, 'Whitefield, Bangalore', 15000000.00, 'Sold'),
(3, 2, 1, 1, 'Andheri, Mumbai', 6500000.00, 'Available'),
(4, 2, 3, 3, 'Cyber City, Gurgaon', 25000000.00, 'Rented'),
(5, 3, 4, 2, 'Electronic City, Bangalore', 3500000.00, 'Available'),
(6, 3, 2, 3, 'Jubilee Hills, Hyderabad', 22000000.00, 'Available');

-- Transactions
INSERT IGNORE INTO TRANSACTION VALUES
(1, 2, 1, 2, '2025-06-15', 'Sale', 14500000.00),
(2, 4, 3, 3, '2025-07-20', 'Rent', 150000.00),
(3, 1, 2, 1, '2025-08-10', 'Sale', 8200000.00);

-- Payments
INSERT IGNORE INTO PAYMENT VALUES
(1, 1, 5000000.00, '2025-06-15', 'Bank Transfer'),
(2, 1, 9500000.00, '2025-07-01', 'Cheque'),
(3, 2, 150000.00, '2025-07-20', 'Online'),
(4, 3, 8200000.00, '2025-08-10', 'Bank Transfer');

-- Visits
INSERT IGNORE INTO VISIT VALUES
(1, 1, 2, '2025-08-05'),
(2, 3, 4, '2025-08-06'),
(3, 5, 1, '2025-08-07'),
(4, 6, 5, '2025-08-08'),
(5, 1, 3, '2025-08-09');
