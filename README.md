# VacationPlanner – Multi-Cloud Application

## 📌 Application Overview
The Vacation Planner & Booking Application is a multi-cloud prototype designed to offer seamless vacation planning and hotel booking services.  
It integrates **Amazon Web Services (AWS)** and **Google Cloud Platform (GCP)** to deliver a highly available, scalable, and secure booking experience.  
The system allows users to create accounts, log in, search for rooms, make bookings, modify reservations, and receive booking confirmations.

---

## 🎯 Key Tasks
- **User Authentication & Authorization**
  - Secure login and logout functionality.
- **Room Browsing & Booking**
  - View available rooms, select dates, and confirm reservations.
- **Reservation Management**
  - Modify or cancel existing bookings.
- **Booking Notifications**
  - Send confirmation or modification alerts to users.
- **Multi-Cloud Integration**
  - Seamless interaction between AWS and GCP services for resilience and scalability.

---

## 🛠️ Technologies Used

### **Amazon Web Services (AWS)**
- **AWS Lambda** – Serverless backend functions for booking workflows.
- **Amazon SNS** – Notification service for sending booking confirmations.
- **Amazon SQS** – Message queuing for asynchronous communication.
- **Amazon EC2** – Compute instances for hosting services.
- **Amazon API Gateway** – REST API management.
- **Amazon DynamoDB** – NoSQL database for storing user and booking data.
- **VPC, Subnets, NACL** – Networking and security configurations.
- **IAM** – Identity and access management.

### **Google Cloud Platform (GCP)**
- **Google Compute Engine (VM)** – Virtual machine hosting.
- **Google Cloud Pub/Sub** – Messaging and event-driven communication.
- **Google Cloud Functions (Cloud Run Functions)** – Serverless functions on GCP.
- **Google Cloud Storage** – Storing documents and media.
- **Google Cognito** – User authentication (integrated for GCP services).

---

## 🧩 Work Done in Developing the Proposed Application Prototype
1. **Requirement Analysis**
   - Identified multi-cloud integration points and core user functionalities.
2. **Cloud Architecture Design**
   - Designed a hybrid architecture combining AWS and GCP services.
3. **Backend Implementation**
   - Developed serverless functions using AWS Lambda and Google Cloud Functions.
4. **Networking & Security**
   - Configured VPCs, Subnets, NACLs, IAM roles, and permissions for secure access.
5. **Database & Storage Setup**
   - DynamoDB for booking data; GCP Storage for storing documents and media.
6. **Messaging & Notifications**
   - Integrated SNS, SQS (AWS) and Pub/Sub (GCP) for communication between services.
7. **Testing & Validation**
   - Tested booking flow, notifications, and failover between clouds.
8. **Deployment**
   - Deployed and validated system performance across AWS and GCP environments.

---
