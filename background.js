let problemData = {};

const GEMINI_API_KEY = <YOUR_API_KEY>;




console.log("[DSA Mentor] Background loaded");

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  console.log("[DSA Mentor] Message received:", msg.type);

  if (msg.type === "PROBLEM_DATA") {
    problemData = msg.data;
    console.log("[DSA Mentor] Problem stored:", problemData.title);
  }

  if (msg.type === "GET_CONTEXT") {
    console.log("[DSA Mentor] Context requested");
    sendResponse(problemData);
  }

  if (msg.type === "ASK_MENTOR") {
    console.log("[DSA Mentor] ASK_MENTOR called");
    console.log("[DSA Mentor] Question:", msg.question);
    console.log("[DSA Mentor] Has description:", !!problemData.description);

    askMentor(msg.question)
      .then((res) => {
        console.log("[DSA Mentor] Gemini success");
        sendResponse(res);
      })
      .catch((err) => {
        console.error("[DSA Mentor] Gemini failure:", err);
        sendResponse("Error: " + err.message);
      });

    return true; // 🔥 CRITICAL
  }
});


async function askMentor(userQuestion) {
  if (!problemData.description) {
    return "Problem context not ready yet. Please wait a second and try again.";
  }

  const prompt = `
You are a senior DSA mentor.

Rules:
- Do NOT give the full solution
- Give hints only
- Mention constraints and edge cases

Problem:
${problemData.description}

Constraints:
${problemData.constraints}

Student question:
${userQuestion}
`;

  console.log("[DSA Mentor] Sending prompt to Gemini");

  const res = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" +
      GEMINI_API_KEY,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    }
  );

  console.log("[DSA Mentor] Gemini HTTP status:", res.status);

  const data = await res.json();
  console.log("[DSA Mentor] Gemini raw response:", data);

  if (data.error) {
    return "Gemini error: " + data.error.message;
  }

  return (
    data.candidates?.[0]?.content?.parts?.[0]?.text ||
    "Gemini returned no text."
  );
}


