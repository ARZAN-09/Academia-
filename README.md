# Academia - Student Management App

Academia is a modern, mobile-first student management application built with React, Tailwind CSS, and Lucide icons.

## Features
- **Dashboard**: Overview of attendance, tasks, and budget.
- **Schedule**: Manage your weekly class timetable.
- **Tasks**: Track assignments and deadlines with priority levels.
- **Expenses**: Monitor your spending and budget.
- **Notes**: Quick notes with tagging support.
- **Attendance**: Track your presence in each subject.

## Local Development

### Prerequisites
- Node.js (v18 or higher)
- npm

### Setup
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Convert to Android App

We use **Capacitor** to wrap the web application into a native Android container.

### 1. Install Capacitor
```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
```

### 2. Initialize Capacitor
```bash
npx cap init Academia com.academia.app --web-dir dist
```

### 3. Build the Web Project
```bash
npm run build
```

### 4. Add Android Platform
```bash
npx cap add android
```

### 5. Sync and Open in Android Studio
```bash
npx cap sync
npx cap open android
```

### 6. Run on Device
In Android Studio, select your device/emulator and click the "Run" button.

---

## Device Integration
- **Date & Time**: The app automatically syncs with the device's system clock for all scheduling, task deadlines, and expense tracking.
- **Responsive UI**: The interface is built with a mobile-first approach using Tailwind CSS, ensuring it adapts perfectly to various screen sizes and orientations.
- **Notch & Safe Area Support**: The app includes `viewport-fit=cover` and safe area padding (`pb-safe`) to ensure the UI looks great on modern devices with notches or home indicators.
