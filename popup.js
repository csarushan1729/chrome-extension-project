

document.addEventListener("DOMContentLoaded", () => {
  const titleDiv = document.getElementById("title");
  const output = document.getElementById("output");
  const askBtn = document.getElementById("ask");
  const textarea = document.getElementById("question");
  const clearBtn = document.getElementById("clearChat");

  const CHAT_KEY = "dsa_chat";

  function wantsCodeReview(text) {
  return /review|optimi[sz]e|bug|error|tle|fix|improve|wrong|fail/i.test(text);
}


  /* =========================
     Helpers
  ========================= */

  function saveChat() {
    localStorage.setItem(CHAT_KEY, output.innerHTML);
  }

  function loadChat() {
    output.innerHTML = localStorage.getItem(CHAT_KEY) || "";
    output.scrollTop = output.scrollHeight;
  }

  function resetTextareaHeight() {
    textarea.style.height = "auto";
  }

  function autoResize() {
    textarea.style.height = "auto";
    textarea.style.height = textarea.scrollHeight + "px";
  }

  function appendMessage(role, content) {
    const block = document.createElement("div");
    block.className = "chat-block";
    if (role === "You") block.classList.add("you");

    block.innerHTML = `
      <div class="chat-role">${role}</div>
      <div class="chat-content">${content}</div>
    `;

    output.appendChild(block);
    output.scrollTop = output.scrollHeight;
  }

  function formatResponse(text) {
    return text
      .replace(/â€¢/g, "•")
      .replace(/^(?:\s*[\*\-•])\s+/gm, "• ")
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\n{2,}/g, "<br><br>")
      .replace(/\n/g, "<br>");
  }

  /* =========================
     Send Message (ONE SOURCE)
  ========================= */

  function sendMessage() {
  const question = textarea.value.trim();
  if (!question) return;

  appendMessage("You", question);
  saveChat();

  textarea.value = "";
  resetTextareaHeight();

  appendMessage("Mentor", "<em>Thinking...</em>");
  saveChat();

  const handleResponse = (extra = {}) => {
    chrome.runtime.sendMessage(
      {
        type: "ASK_MENTOR",
        question,
        ...extra
      },
      (response) => {
        const last = output.lastElementChild;
        last.querySelector(".chat-content").innerHTML =
          formatResponse(response);
        saveChat();
      }
    );
  };

  // 🔥 ONLY fetch code if needed
  if (wantsCodeReview(question)) {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(
        tabs[0].id,
        { type: "GET_CODE" },
        (res) => {
          handleResponse({ userCode: res?.code || "" });
        }
      );
    });
  } else {
    handleResponse();
  }
}


  /* =========================
     Event bindings
  ========================= */

  askBtn.onclick = sendMessage;

  textarea.addEventListener("input", autoResize);

  textarea.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  clearBtn.onclick = () => {
    localStorage.removeItem(CHAT_KEY);
    output.innerHTML = "";
    textarea.value = "";
    resetTextareaHeight();
  };

  /* =========================
     Init
  ========================= */

  loadChat();

  chrome.runtime.sendMessage({ type: "GET_CONTEXT" }, (data) => {
    titleDiv.textContent = data?.title || "Open a LeetCode problem first";
  });
});
