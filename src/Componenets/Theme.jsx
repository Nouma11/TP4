import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext('light');

function ThemeProvider({ children }) {
    const [theme, setTheme] = useState('light');

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <div className={theme === 'light' ? 'bg-white text-black' : 'bg-black text-white'}>
                {children}
            </div>
        </ThemeContext.Provider>
    );
}

function ThemeToggle() {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <div className="p-4">
            <label className="flex items-center gap-2 cursor-pointer">
                <input
                    type="checkbox"
                    checked={theme === 'dark'}
                    onChange={toggleTheme}
                    className="accent-blue-600"
                />
                <span>{theme === 'light' ? '☀️ Light Mode' : '🌙 Dark Mode'}</span>
            </label>
        </div>
    );
}

function Theme() {
    return (
        <ThemeProvider>
            <ThemeToggle />
        </ThemeProvider>
    );
}

export default Theme;
