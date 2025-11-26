# Study Habit Productivity Tracker

A modern web platform to help users build effective study routines, manage tasks, and boost personal productivity.

## Features

- **User Authentication**: Secure registration and login (JWT-based)
- **Task Management**: Create, edit, delete, and prioritize study tasks
- **Personal Dashboard**: Real-time statistics and progress visualization
- **Pomodoro Timer**: Built-in timer for focused study sessions
- **Responsive Design**: Works on desktops, tablets, and smartphones
- **Data Management**: All data stored in MongoDB
- **Notifications & Reminders**: Activity alerts and daily summaries
- **Multi-User Support**: Each user has a private dashboard and task list

## Tech Stack

- **Frontend**: React, CSS
- **Backend**: Node.js, Express
- **Database**: MongoDB
- **Authentication**: JWT
- **Dev Platform**: Visual Studio Code

## Getting Started

### Prerequisites

- Node.js & npm
- MongoDB (local or Atlas)

### Backend Setup

```bash
cd backend
npm install
# Create backend/.env with your MongoDB URI and JWT secret
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Environment Variables

- Do NOT commit `.env` files. See `.gitignore` for details.

## Usage

- Register and log in to create your own dashboard
- Add, edit, and delete study tasks
- Use the Pomodoro timer to stay focused
- View your productivity stats and progress

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

## License

This project is open source and available under the MIT License.

---

**Live Demo:** [Add link if deployed]
**Author:** Abinash Mishra
