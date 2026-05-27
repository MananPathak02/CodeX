(function () {

  if (document.getElementById("ai-root")) return;

  // ROOT
  const root = document.createElement("div");

  root.id = "ai-root";

  document.body.appendChild(root);

  const shadow = root.attachShadow({
    mode: "open",
  });

  // FLOATING BUTTON
  const button = document.createElement("div");

  button.id = "ai-button";

  button.innerHTML = "AI";

  // POPUP
  const popup = document.createElement("div");

  popup.id = "ai-popup";

  popup.innerHTML = `

    <div id="top">

      <span>AI Assistant</span>

      <button id="close">×</button>

    </div>

    <textarea
      id="input"
      placeholder="Paste or type..."
    ></textarea>

    <div id="controls">

      <button id="selected">
        Selected
      </button>

      <button id="ask">
        Ask AI
      </button>

    </div>

    <div id="opacity-box">

      <span>Transparency</span>

      <input
        type="range"
        min="30"
        max="100"
        value="95"
        id="opacity-slider"
      />

    </div>

    <div id="response"></div>

  `;

  // STYLE
  const style = document.createElement("style");

  style.textContent = `

    #ai-button {

      position: fixed;

      right: 20px;
      bottom: 20px;

      width: 75px;
      height: 75px;

      border-radius: 50%;

      background: black;
      color: white;

      display: flex;
      align-items: center;
      justify-content: center;

      font-size: 22px;
      font-weight: bold;

      cursor: grab;

      z-index: 2147483647;

      user-select: none;

      box-shadow: 0 0 15px rgba(0,0,0,0.3);

    }

    #ai-popup {

      position: fixed;

      right: 20px;
      bottom: 105px;

      width: 380px;
      height: 500px;

      background: rgba(255,255,255,0.95);

      border-radius: 14px;

      display: none;
      flex-direction: column;

      padding: 12px;

      box-shadow: 0 0 20px rgba(0,0,0,0.25);

      z-index: 2147483647;

      font-family: Arial;

      backdrop-filter: blur(12px);

    }

    #top {

      display: flex;
      justify-content: space-between;
      align-items: center;

      margin-bottom: 10px;

      font-size: 18px;
      font-weight: bold;

    }

    #close {

      border: none;
      background: transparent;

      font-size: 22px;

      cursor: pointer;

    }

    #input {

      width: 100%;
      height: 120px;

      resize: none;

      border: 1px solid #ccc;

      border-radius: 10px;

      padding: 10px;

      box-sizing: border-box;

      outline: none;

      font-size: 14px;

    }

    #controls {

      display: flex;

      gap: 10px;

      margin-top: 10px;

    }

    #controls button {

      flex: 1;

      border: none;

      background: black;
      color: white;

      padding: 12px;

      border-radius: 10px;

      cursor: pointer;

      font-size: 14px;

    }

    #opacity-box {

      margin-top: 12px;

      display: flex;
      align-items: center;
      gap: 10px;

      font-size: 14px;

    }

    #opacity-slider {

      flex: 1;

    }

    #response {

      flex: 1;

      margin-top: 15px;

      overflow-y: auto;

      white-space: pre-wrap;

      font-size: 15px;

      line-height: 1.5;

      border-top: 1px solid #eee;

      padding-top: 12px;

    }

  `;

  shadow.appendChild(style);

  shadow.appendChild(button);

  shadow.appendChild(popup);

  // TOGGLE POPUP
  button.onclick = () => {

    popup.style.display =
      popup.style.display === "flex"
        ? "none"
        : "flex";

  };

  // CLOSE
  shadow.getElementById("close").onclick = () => {

    popup.style.display = "none";

  };

  // SELECTED TEXT
  shadow.getElementById("selected").onclick = () => {

    const selected = window.getSelection().toString();

    shadow.getElementById("input").value = selected;

  };

  // TRANSPARENCY
  shadow.getElementById("opacity-slider").oninput = (e) => {

    popup.style.opacity = e.target.value / 100;

  };

  // ASK AI
  shadow.getElementById("ask").onclick = async () => {

    const input =
      shadow.getElementById("input").value;

    const responseBox =
      shadow.getElementById("response");

    if (!input) {

      responseBox.innerHTML =
        "Enter text first.";

      return;
    }

    responseBox.innerHTML = "Thinking...";

    try {

      const response = await fetch(
        "https://codex-backend-blsd.onrender.com/ask",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            prompt: input,
          }),
        }
      );

      const data = await response.json();

      // FIX UNDEFINED ISSUE
      if (data.answer) {

        responseBox.innerText = data.answer;

      } else if (data.error) {

        responseBox.innerText = data.error;

      } else {

        responseBox.innerText =
          "No response received.";

      }

    } catch (err) {

      responseBox.innerText =
        "Server connection error.";

    }

  };

  // DRAGGING
  let isDragging = false;

  let offsetX = 0;
  let offsetY = 0;

  button.addEventListener("mousedown", (e) => {

    isDragging = true;

    offsetX =
      e.clientX - button.getBoundingClientRect().left;

    offsetY =
      e.clientY - button.getBoundingClientRect().top;

    button.style.cursor = "grabbing";

  });

  document.addEventListener("mousemove", (e) => {

    if (!isDragging) return;

    const x = e.clientX - offsetX;
    const y = e.clientY - offsetY;

    button.style.left = x + "px";
    button.style.top = y + "px";

    button.style.right = "auto";
    button.style.bottom = "auto";

    popup.style.left = x + "px";
    popup.style.top = y - 520 + "px";

    popup.style.right = "auto";
    popup.style.bottom = "auto";

  });

  document.addEventListener("mouseup", () => {

    isDragging = false;

    button.style.cursor = "grab";

  });

})();