# 🚀 Microservices Flow Orchestrator

A high-performance demo showcasing real-time interaction between decoupled services using **Node.js**, **Docker**, and **Nginx**. This project demonstrates the "Order-to-Payment" lifecycle within a containerized ecosystem.



## 🏗️ Architecture Overview

This project consists of three main components:

1.  **Frontend (UI):** An Nginx-hosted dashboard using Tailwind CSS. It visualizes the network traffic and internal system logs.
2.  **Order Service:** The orchestrator. It accepts requests from the UI and manages internal communication with the Payment Service.
3.  **Payment Service:** A specialized backend service that simulates payment processing, transaction validation, and artificial latency.

## 🛠️ Tech Stack

-   **Runtime:** Node.js (v18-alpine)
-   **Server:** Express.js
-   **Reverse Proxy/Static Host:** Nginx
-   **Orchestration:** Docker Compose
-   **Styling:** Tailwind CSS

---

## 🚀 Getting Started

### Prerequisites
-   [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

### Installation & Launch
1.  **Clone the repository** (or navigate to the project folder):
    ```bash
    cd microservices-demo
    ```

2.  **Spin up the infrastructure:**
    ```bash
    docker-compose up --build
    ```

3.  **Access the Dashboard:**
    Open your browser and navigate to:
    `http://localhost:8080`

---

## 📡 Communication Flow

1.  **Client Tier:** User clicks "Place Order" in the browser. A `POST` request is sent to `localhost:3000`.
2.  **Logic Tier:** The **Order Service** receives the request and initiates an internal API call to `http://payment-service:4000` using Docker's internal DNS.
3.  **Data Tier:** The **Payment Service** processes the transaction, simulates a 1-second delay, and returns a transaction ID.
4.  **Feedback Loop:** The UI updates in real-time to show the successful hop-by-hop completion of the order.



## 🧪 Testing Resilience

To see how the system handles failure:
1.  **Kill the Payment Service:**
    ```bash
    docker-compose stop payment-service
    ```
2.  Try placing an order in the UI. 
3.  Observe the **System Logs** in the dashboard—it will gracefully catch the 500 error and report that the Payment Service is unreachable.

## 📁 Project Structure

```text
.
├── order-service/      # Node.js + Express (Port 3000)
├── payment-service/    # Node.js + Express (Port 4000)
├── frontend/           # Nginx + Static HTML/JS (Port 8080)
└── docker-compose.yml  # System Orchestration
