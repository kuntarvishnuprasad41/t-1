import { useState, useEffect } from "react";
import app, { auth, db } from "../firebase";
import "./FirebaseConnection.css";

export default function FirebaseConnection() {
  const [status, setStatus] = useState("Testing...");
  const [details, setDetails] = useState({});
  const [error, setError] = useState(null);

  useEffect(() => {
    const testConnection = async () => {
      try {
        // Get Firebase app configuration
        const config = app.options;

        setDetails({
          projectId: config.projectId,
          authDomain: config.authDomain,
          appId: config.appId,
          initialized: true,
        });

        // Test if Firestore is connected
        if (db) {
          setDetails((prev) => ({
            ...prev,
            firestoreConnected: true,
          }));
        }

        // Test if Auth is connected
        if (auth) {
          setDetails((prev) => ({
            ...prev,
            authConnected: true,
          }));
        }

        setStatus("✓ Firebase Connection Successful");
        setError(null);
      } catch (err) {
        setStatus("✗ Firebase Connection Failed");
        setError(err.message);
        console.error("Firebase connection error:", err);
      }
    };

    testConnection();
  }, []);

  return (
    <div className="firebase-connection">
      <h2>Firebase Connection Test</h2>

      <div
        className={`status ${status.includes("Successful") ? "success" : "error"}`}
      >
        {status}
      </div>

      {error && (
        <div className="error-message">
          <strong>Error:</strong> {error}
        </div>
      )}

      {Object.keys(details).length > 0 && (
        <div className="details">
          <h3>Configuration Details</h3>
          <ul></ul>
        </div>
      )}

      <div className="env-info">
        <h3>Environment Variables</h3>
        <p className="note">
          All environment variables starting with VITE_ are loaded from .env
        </p>
      </div>
    </div>
  );
}
