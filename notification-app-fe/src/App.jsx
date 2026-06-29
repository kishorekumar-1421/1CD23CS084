import "./App.css";
import NotificationsPage from "./pages/NotificationsPage";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Campus Notification System</h1>
        <p>Priority Inbox</p>
      </header>

      <main className="app-content">
        <NotificationsPage />
      </main>
    </div>
  );
}

export default App;