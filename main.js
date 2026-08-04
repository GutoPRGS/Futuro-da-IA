:root {
    --bg-color: #0f172a;
    --card-bg: #1e293b;
    --text-color: #f8fafc;
    --primary: #6366f1;
    --primary-hover: #4f46e5;
    --great: #10b981;
    --good: #3b82f6;
    --bad: #f59e0b;
    --terrible: #ef4444;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: var(--bg-color);
    color: var(--text-color);
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    margin: 0;
    padding: 20px;
}

.quiz-container {
    background-color: var(--card-bg);
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);
    max-width: 600px;
    width: 100%;
    text-align: center;
}

h1 {
    margin-top: 0;
    font-size: 2rem;
    color: var(--primary);
}

.progress-bar {
    background-color: #334155;
    border-radius: 6px;
    height: 10px;
    width: 100%;
    margin-bottom: 15px;
    overflow: hidden;
}

#progress {
    background-color: var(--primary);
    height: 100%;
    transition: width 0.3s ease;
}

#question-number {
    font-size: 0.9rem;
    color: #94a3b8;
}

.options-grid {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 20px;
}

button {
    background-color: var(--primary);
    color: white;
    border: none;
    padding: 14px 20px;
    font-size: 1rem;
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.2s ease, transform 0.1s ease;
}

button:hover {
    background-color: var(--primary-hover);
}

button:active {
    transform: scale(0.98);
}

.hidden {
    display: none !important;
}

.status-badge {
    font-size: 1.8rem;
    font-weight: bold;
    padding: 15px;
    border-radius: 8px;
    margin: 20px 0;
    text-transform: uppercase;
}

/* Cores dinâmicas para o resultado */
.status-great { background-color: var(--great); }
.status-good { background-color: var(--good); }
.status-bad { background-color: var(--bad); }
.status-terrible { background-color: var(--terrible); }

#result-text {
    font-size: 1.1rem;
    line-height: 1.6;
    margin-bottom: 25px;
    color: #cbd5e1;
}
