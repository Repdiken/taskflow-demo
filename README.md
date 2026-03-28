# 🚀 TaskFlow

**TaskFlow** is a team workflow management web application designed to help teams of any size, from indie developers to growing companies—organize their projects, tasks, and communication in one place.

This repository contains a **demo version** created as a midterm project for the *Internet and Web Programming* course with the professor [Deniz Dahman](https://www.linkedin.com/in/denizdahman/). While limited in scope, it represents the foundation of a fully-featured project planned to be developed later as a CV portfolio project.



## 🔍 Research Problem

Many teams—especially small or growing ones—struggle to manage their workflow efficiently due to fragmented tools for communication, task management, and project tracking. Switching between multiple platforms increases cognitive load, causes miscommunication, and reduces overall productivity.

The research problem addressed in this project is **how to design a centralized, intuitive web-based system that enables teams to organize tasks, track progress, and communicate effectively within a single workspace**, using simple and accessible web technologies.



## 🎯 Motivation

The motivation behind creating **TaskFlow** comes from a personal experience when I worked with the [Paradoxmation](https://www.paradoxmation.com/) animation team. Managing team tasks and communication efficiently is often harder than it should be, especially for small teams or indie projects. Many existing tools are either too complex, too expensive, or scattered across multiple platforms.  

By creating TaskFlow, I aim to explore how a **simple, unified, and intuitive web application** can help teams organize their workflow, assign tasks, track progress, and collaborate effectively—all in one place.  

Additionally, this project serves as a stepping stone toward a **full-scale portfolio project** that demonstrates my skills as a software engineer and my ability to turn real-world problems into functional software solutions.


## ✨ Project Vision

The long-term goal of **TaskFlow** is to provide an all-in-one platform where companies can:

- Create and manage teams
- Assign roles to members
- Organize projects and workflows
- Assign tasks with deadlines
- Track task progress
- Communicate through chat and meetings
- Share and update project files

This demo focuses on showcasing the **core idea and UI/UX**, not full backend functionality.


## 🧪 Current Demo Features

✔️ Implemented using **HTML, CSS, and JavaScript** only  
✔️ No backend or database (frontend demo)

### Included in this demo:
- 🔐 **Login Page** (UI only)
- 👥 **Team Workspace UI**
- 💬 **Team Chat** (UI-level demo)
- 📝 **Task Management**
  - Assign tasks to hardcoded team members
  - Update task status (“WIP”, “Complete”)
  - Remove tasks

> All team members and data are currently **hardcoded** for demonstration purposes.


## 🛠️ Tech Stack

- **HTML5** – Structure
- **CSS3** – Styling & layout
- **JavaScript (Vanilla)** – Logic & interactivity

No frameworks or libraries were used, in line with course requirements.


## 🏗️ Implementation Strategy

### Code Structure

The project follows a modular, separated-concerns architecture:

```
Web/
├── index.html              # Main home page (team workspace)
├── pages/
│   └── login.html          # Login page
├── css/
│   ├── base.css            # Global styles, header, reset
│   ├── home.css            # Home/dashboard layout & styling
│   └── login.css           # Login page specific styling
└── js/
    ├── home.js             # Main application logic
    └── login.js            # Login page logic
```

### Modules & Logic

**1. Chat Module** (`js/home.js`)
- Handles sending and displaying team messages
- Dynamically creates message elements with user info
- Supports both button click and Enter key submission
- Auto-scrolls to latest message

**2. Task Management Module** (`js/home.js`)
- **Create**: Add tasks status (WIP, Completed, Blocked)
- **Read**: Display tasks in a dynamic list
- **Update**: Change task status with dropdown, CSS updates reflect changes
- **Delete**: Remove tasks from the list immediately
- Supports Enter key for quick task creation

**3. UI Components** (`css/base.css`, `css/home.css`)
- **Topbar**: Fixed header with app title and navigation
- **Left Sidebar**: Team/project selection list
- **Main Content**: Central task management panel
- **Right Sidebar**: Team members grouped by role
- **Chat Float**: Floating chat widget in bottom-right corner

**4. Login Module** (`js/login.js`)
- Form submission prevents default page reload
- Redirects to home page on login (hardcoded redirect)

### Data Flow

- **Frontend-Only**: All data (teams, members, tasks, messages) are hardcoded in HTML
- **DOM Manipulation**: Changes are purely JavaScript-driven, updating the DOM directly
- **No Persistence**: Browser refresh resets all data to initial state

## 🔄 Control Flow

This section explains how **TaskFlow** works step by step in its current demo version. Since this is a frontend-only prototype, all users, teams, and tasks are currently hardcoded, but the flow simulates a real team workflow.

### Step-by-Step Flow

1. **Login Page**
   - User (assumed to be the manager) opens the app and lands on the login screen.
   - User enters credentials (hardcoded for demo purposes).
   - Upon successful login, the user is redirected to the team workspace.

2. **Team Workspace**
   - User sees the team dashboard with a chat area and task list.
   - UI displays hardcoded team members and projects.

3. **Task Management**
   - User can **assign a task** to a team member.
   - User can **update the status** of a task (“WIP”, “Complete”).
   - User can **remove a task**.
   - All changes update the frontend dynamically but are not stored permanently.

4. **Chat Functionality**
   - User can send messages in the team chat area.
   - Messages are displayed in the UI only (no backend or real-time functionality).

5. **Session End**
   - Closing or refreshing the browser resets all data to its initial state.

---

### Visual Control Flow Diagram (Demo Version)

```text
+-------------------+
|    Login Page     |
|     (UI only)     |
+---------+---------+
          |
          v
+-------------------+
|  Team Workspace   |
|  - Chat           |
|  - Task List      |
+---------+---------+
          |
          v
   +------+------+ 
   |             |
   v             v
+---------+   +---------------+
| Tasks   |   | Chat Messages |
| Add/    |   | Send/Display  |
| Update  |   +---------------+
| Remove  |
+---------+