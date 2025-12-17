# Chrome Extension: LeetHomie 

## Introduction  
**LeetHomie** is a Chrome extension that helps you get context-aware DSA guidance while solving LeetCode problems.
It provides hints, explanations, and on-demand code review in a clean, chat-style interface.

The extension uses content scripts and Chrome APIs to understand the current problem and, when asked, analyze the code written in the editor.
It’s built as a practical developer tool focused on improving problem-solving efficiency and learning experience.

With this extension, users can:  
- Ask for hints and approaches for the current problem
- Get code review and optimization suggestions on demand
- Maintain a persistent chat history
- Use a lightweight, developer-friendly chat UI

---

## Repository Structure  

This repository contains the following folders:  

    dsa-mentor-extension/
    ├── manifest.json — Chrome extension configuration
    ├── background.js — API calls to Gemini
    ├── popup.html — Extension popup UI
    ├── popup.js — Chat logic and user interactions
    ├── content.js — Reads problem context and editor code from LeetCode
    ├── style.css — Styling for the popup UI
    └── README.md — Project documentation

---

## Getting Started  

### Prerequisites  
- Basic knowledge of JavaScript, HTML, and CSS.  
- A text editor (e.g., Visual Studio Code).  
- Google Chrome browser for testing.

### Installation  

1. **Clone the Repository**  
   ```bash
   git clone https://github.com/csarushan1729/chrome-extension-project.git
   ```

2. **Load the Extension in Chrome**  
   - Open Chrome and go to `chrome://extensions/`.  
   - Enable **Developer Mode** (toggle at the top-right).  
   - Click on **Load unpacked** and select the  `` folder.

---

⚠️ Note:
This project requires a Gemini API key.
For security reasons, the key is not included in this repository.
Developers must configure their key locally and the respective changes  are present in upper code section of the background.js file 

---

## How to Use  

1. Visit the [Leetcode](https://Leetcode.com) website.  
2. Use the LeetHomie extension to ask questions.  
3. Access your responses  from the extension popup.

---

## Learnings

- Chrome extension architecture.  
- Interacting with web pages using content scripts.  
- Saving data with Chrome's Storage API.  
- Debugging and testing extensions.  

