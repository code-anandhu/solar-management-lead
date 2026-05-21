# Solar Lead Management CRM

A full-stack Solar Lead Management CRM application built using:

## Tech Stack

### Frontend
- React
- TypeScript
- Bootstrap 5

### Backend
- Node.js
- Express.js

### Database
- MongoDB Local Database
- MongoDB Compass

---

# Features

## Lead Management
- Add New Leads
- View Leads
- Edit Leads
- Delete Leads
- Update Lead Status

## Dashboard Analytics
- Total Leads
- Lead Status Breakdown
- Conversion Rate
- 5 Recent Leads

## Lead Pipeline Flow
New Lead → Contacted → Site Visit Scheduled → Proposal Sent → Won / Lost

## Filter & Search
- Filter by Status
- Filter by Location
- Filter by Date Range

## Validation
- Required Fields Validation
- Email Validation
- 10-digit Phone Validation
- System Size Range Validation

---

# Project Structure

## Client
- React + TypeScript
- Bootstrap UI

## Server
- Node.js + Express.js REST API

---

# Database Configuration

Initially, the project requirement suggested using PostgreSQL, SQLite, or MariaDB. However, due to local development environment and MongoDB Atlas network/IP connection restrictions, the project was implemented using:

- MongoDB Local Server
- MongoDB Compass

This provided a stable local database environment for development and testing.

MongoDB Connection:

```env
MONGODB_URI=mongodb://localhost:27017/solarcrm