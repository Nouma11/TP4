import React, { useContext, useState, useEffect } from "react";
import { UserContext, UserProvider } from "./context/UserContext";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Timer from "./Componenets/Timer.jsx";
import Theme from "./Componenets/Theme.jsx";
import UserList from "./Componenets/UserList.jsx";





// --- Composant 1 : Profil utilisateur ---
function UserProfile() {
    const { user, toggleConnection } = useContext(UserContext);

    return (
        <div style={{ marginBottom: 20 }}>
            <h2>Profil utilisateur</h2>
            <p>Nom : {user.name}</p>
            <p>Status : {user.connected ? "Connecté ✅" : "Déconnecté ❌"}</p>
            <button onClick={toggleConnection}>
                {user.connected ? "Se déconnecter" : "Se connecter"}
            </button>
        </div>
    );
}

// --- Composant 2 : Notifications ---
function Notifications() {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    // Simule un chargement de données après 2 secondes
    useEffect(() => {
        const timer = setTimeout(() => {
            setNotifications([
                "Bienvenue dans l'application !",
                "Nouveau message reçu 📩",
                "Mise à jour disponible ⬆️",
            ]);
            setLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    if (loading) return <p>Chargement des notifications...</p>;

    return (
        <div>
            <h3>Notifications</h3>
            <ul>
                {notifications.map((note, i) => (
                    <li key={i}>{note}</li>
                ))}
            </ul>
        </div>
    );
}

// --- Composant 3 : Compteur de notifications ---
function NotificationCounter() {
    const [count, setCount] = useState(0);

    return (
        <div style={{ marginTop: 20 }}>
            <p>Notifications lues : {count}</p>
            <button onClick={() => setCount(count + 1)}>Marquer comme lue</button>
            <button onClick={() => setCount(0)} style={{ marginLeft: 10 }}>
                Réinitialiser
            </button>
        </div>
    );
}

// --- Composant principal ---
function App() {
    return (
        <>
            <Timer/>
            <Theme/>
            <UserList/>
        <UserProvider>
            <div style={{ fontFamily: "Arial", padding: 20 }}>
                <h1>Application React – TP Hooks</h1>
                <UserProfile />
                <Notifications />
                <NotificationCounter />
            </div>
        </UserProvider>
        </>
    );
}

export default App;
