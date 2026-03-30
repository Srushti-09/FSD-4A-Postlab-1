const express = require('express');
const path = require('path');
const morgan = require('morgan');

const app = express();
const PORT = 3001;

// Use Morgan to log requests to the console
app.use(morgan('dev'));

// Middleware to parse URL-encoded bodies (form data)
// Uses express.urlencoded() as requested to process form submission.
app.use(express.urlencoded({ extended: true }));
// Middleware to parse JSON bodies (for tools like Postman)
app.use(express.json());

// Serve static files from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Handle the form submission
app.post('/submit', (req, res) => {
    // Extract form data from req.body with fallback to avoid crashes if body is undefined
    const { name, branch, year } = req.body || {};
    
    // Log the received data to the terminal
    console.log('\n--- New Form Submission ---');
    console.log('Student Name:', name || 'N/A');
    console.log('Branch:', branch || 'N/A');
    console.log('Year:', year || 'N/A');
    console.log('---------------------------\n');

    // Display the submitted information on the webpage via a sleek terminal-style interface
    const htmlResponse = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registration Output</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;700&display=swap');

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'JetBrains Mono', monospace;
        }

        body {
            background-color: #0d1117;
            color: #f0f6fc;
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
        }
        
        .terminal-window {
            width: 100%;
            max-width: 600px;
            background: rgba(22, 27, 34, 0.85);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border-radius: 10px;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.5), 0 0 20px rgba(0, 255, 255, 0.1);
            overflow: hidden;
            border: 1px solid #30363d;
            animation: fadeInTerminal 0.5s ease-out forwards;
        }

        @keyframes fadeInTerminal {
            from { opacity: 0; transform: translateY(20px) scale(0.98); }
            to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .terminal-header {
            background: #21262d;
            padding: 12px 15px;
            display: flex;
            align-items: center;
            border-bottom: 1px solid #30363d;
        }

        .mac-dots {
            display: flex;
            gap: 8px;
        }

        .dot {
            width: 12px;
            height: 12px;
            border-radius: 50%;
        }

        .dot.red { background: #ff5f56; }
        .dot.yellow { background: #ffbd2e; }
        .dot.green { background: #27c93f; }

        .terminal-title {
            flex-grow: 1;
            text-align: center;
            color: #8b949e;
            font-size: 14px;
            margin-right: 44px; /* balance out the dots */
        }

        .terminal-content {
            padding: 25px;
            font-size: 16px;
            line-height: 1.6;
        }

        .typewriter-line {
            overflow: hidden; 
            white-space: nowrap;
            margin-bottom: 15px;
            opacity: 0;
            width: 0;
        }

        /* 40 steps roughly corresponds to characters length */
        .line1 { animation: typing 1s steps(40, end) forwards; animation-delay: 0.5s; }
        .line2 { animation: typing 1s steps(40, end) forwards; animation-delay: 1.5s; }
        .line3 { animation: typing 1s steps(40, end) forwards; animation-delay: 2.5s; }
        
        .token-key { color: #f0f6fc; font-weight: 300; }
        .token-value { color: #58a6ff; font-weight: 700; margin-left: 8px; }
        .prompt { color: #3fb950; margin-right: 8px; font-weight: bold; }

        @keyframes typing {
            from { width: 0; opacity: 1; }
            to { width: 100%; opacity: 1; }
        }

        .cursor-line {
            display: flex;
            align-items: center;
            opacity: 0;
            animation: showCursor 0.1s forwards;
            animation-delay: 3.5s;
            margin-top: 15px;
        }

        @keyframes showCursor {
            to { opacity: 1; }
        }

        .cursor {
            width: 10px;
            height: 20px;
            background: #3fb950;
            animation: blink 1s step-end infinite;
        }

        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
        }
        
        .return-btn {
            display: inline-block;
            margin-top: 40px;
            padding: 8px 16px;
            background: transparent;
            border: 1px solid #30363d;
            color: #8b949e;
            text-decoration: none;
            font-size: 13px;
            border-radius: 4px;
            transition: all 0.2s;
            opacity: 0;
            animation: fadeIn 0.5s ease forwards;
            animation-delay: 4.5s;
        }
        
        .return-btn:hover {
            color: #c9d1d9;
            border-color: #8b949e;
            background: rgba(139, 148, 158, 0.1);
        }
        
        @keyframes fadeIn {
            to { opacity: 1; }
        }
    </style>
</head>
<body>
    <div class="terminal-window">
        <div class="terminal-header">
            <div class="mac-dots">
                <div class="dot red"></div>
                <div class="dot yellow"></div>
                <div class="dot green"></div>
            </div>
            <div class="terminal-title">admin@system:~</div>
        </div>
        <div class="terminal-content">
            <div class="typewriter-line line1">
                <span class="prompt">&gt;</span> <span class="token-key">Student Name:</span> <span class="token-value">${name || 'N/A'}</span>
            </div>
            <div class="typewriter-line line2">
                <span class="prompt">&gt;</span> <span class="token-key">Branch:</span> <span class="token-value">${branch || 'N/A'}</span>
            </div>
            <div class="typewriter-line line3">
                <span class="prompt">&gt;</span> <span class="token-key">Year:</span> <span class="token-value">${year || 'N/A'}</span>
            </div>
            <div class="cursor-line">
                <span class="prompt">&gt;</span>
                <div class="cursor"></div>
            </div>
            
            <a href="/" class="return-btn">RETURN TO ROOT</a>
        </div>
    </div>
</body>
</html>
    `;
    
    res.send(htmlResponse);
});

app.listen(PORT, () => {
    console.log(`Server running efficiently on port ${PORT}`);
});
