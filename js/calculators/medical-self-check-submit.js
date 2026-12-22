(function () {
  const ENDPOINT = "/medical-self-check-api";

  function loadTurnstile() {
    if (window.turnstile) return Promise.resolve(window.turnstile);
    if (!window.__cdcMedicalTurnstile) {
      window.__cdcMedicalTurnstile = new Promise(function (resolve, reject) {
        const script = document.createElement("script");
        script.src =
          "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.onload = function () {
          resolve(window.turnstile);
        };
        script.onerror = function () {
          reject(new Error("turnstile"));
        };
        document.head.append(script);
      });
    }
    return window.__cdcMedicalTurnstile;
  }

  async function verify(siteKey) {
    const turnstile = await loadTurnstile();
    const container = document.getElementById("cdc-medical-turnstile");
    if (!container) throw new Error("turnstile");
    container.replaceChildren();
    return new Promise(function (resolve, reject) {
      let widget;
      const cleanup = function () {
        if (widget == null) return;
        try {
          turnstile.remove(widget);
        } catch (error) {}
        widget = null;
        container.replaceChildren();
      };
      const timer = setTimeout(function () {
        cleanup();
        reject(new Error("turnstile"));
      }, 20000);
      widget = turnstile.render(container, {
        sitekey: siteKey,
        action: "medical_self_check",
        execution: "execute",
        appearance: "interaction-only",
        callback: function (token) {
          clearTimeout(timer);
          cleanup();
          resolve(token);
        },
        "error-callback": function () {
          clearTimeout(timer);
          cleanup();
          reject(new Error("turnstile"));
        },
      });
      turnstile.execute(widget);
    });
  }

  window.cdcMedicalSend = async function (payload) {
    const configResponse = await fetch(ENDPOINT, { cache: "no-store" });
    const config = await configResponse.json();
    if (!configResponse.ok || config.code !== "ready" || !config.siteKey) {
      throw new Error("unavailable");
    }
    const token = await verify(config.siteKey);
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(
        Object.assign({}, payload, { token: token, website: "" })
      ),
    });
    const result = await response.json();
    if (!response.ok || result.code !== "sent") {
      throw new Error(result.reason || "unavailable");
    }
    return result;
  };
})();
