# GitHub Profile Analyzer API

## Overview

A Node.js and Express.js backend service that analyzes GitHub user profiles using the GitHub Public API and stores useful insights in a MySQL database.

## Tech Stack

* Node.js
* Express.js
* MySQL
* Axios
* GitHub Public API

## Features

* Analyze GitHub user profiles
* Store profile insights in MySQL
* Calculate custom GitHub Score
* Determine Developer Level
* Fetch all analyzed profiles
* Fetch a single analyzed profile
* Automatically update existing profiles

## Installation

```bash
git clone <repository-url>
cd github-profile-analyzer
npm install
```

Create a `.env` file:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=github_analyzer
```

Run:

```bash
npm run dev
```

## API Endpoints

### Analyze Profile

POST /api/analyze/:username

### Get All Profiles

GET /api/profiles

### Get Single Profile

GET /api/profiles/:username

## Database Schema

Table: github_profiles

Fields:

* id
* username
* name
* followers
* following
* public_repos
* public_gists
* github_score
* developer_level
* analyzed_at

## Improvements Added

* GitHub Score Calculation
* Developer Level Classification
* Duplicate Profile Handling
