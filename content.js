function getProblemData() {
  const title =
    document.querySelector("h1")?.innerText ||
    document.title.replace(" - LeetCode", "");

  const ogDesc =
    document.querySelector('meta[property="og:description"]')?.content || "";

  let description = ogDesc;
  let constraints = "Not found";

  const idx = ogDesc.indexOf("Constraints:");
  if (idx !== -1) {
    description = ogDesc.substring(0, idx).trim();
    constraints = ogDesc.substring(idx).trim();
  }

  return {
    title,
    description,
    constraints
  };
}

chrome.runtime.sendMessage({
  type: "PROBLEM_DATA",
  data: getProblemData()
});




// /* =========================
//    GET USER CODE (Monaco)
// ========================= */
function getUserCode() {
  const model = window.monaco?.editor?.getModels?.()[0];
  return model ? model.getValue() : "";
}

/* =========================
   Message listener
========================= */
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "GET_CODE") {
    sendResponse({ code: getUserCode() });
  }

  if (msg.type === "GET_PROBLEM_DATA") {
    sendResponse({ data: getProblemData() });
  }
});
