(() => {
  "use strict";

  const { projectId, apiKey } = window.moiFinnishActivation || {};
  if (!projectId || !apiKey) return;

  const root = document.documentElement;
  const panel = document.querySelector("#activation-panel");
  const form = document.querySelector("#activation-form");
  const status = document.querySelector("#activation-status");
  const accountBar = document.querySelector("#account-bar");
  const accountIdentity = document.querySelector("#account-identity");
  const signOutButton = document.querySelector("#sign-out");
  const storageKey = `moi-finnish-activation-v1:${projectId}`;
  const buttons = [...form.querySelectorAll("button")];
  let signedIn = readActivation();

  function readActivation() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (typeof saved?.uid === "string" && saved.uid) {
        return { uid: saved.uid, email: typeof saved.email === "string" ? saved.email : "" };
      }
    } catch { /* A fresh activation is needed when local storage is unavailable. */ }
    return null;
  }

  function renderAccount() {
    panel.hidden = Boolean(signedIn);
    accountBar.hidden = !signedIn;
    if (signedIn) {
      delete root.dataset.activation;
      accountIdentity.textContent = signedIn.email ? `Signed in as ${signedIn.email}` : "Signed in on this device";
    } else {
      root.dataset.activation = "required";
      document.querySelector("#activation-title").focus();
    }
  }

  function reloadIfAccountChanged() {
    const latest = readActivation();
    if (latest?.uid !== signedIn?.uid || latest?.email !== signedIn?.email) location.reload();
  }

  renderAccount();
  window.addEventListener("storage", event => {
    if (event.key === storageKey || event.key === null) reloadIfAccountChanged();
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) reloadIfAccountChanged();
  });

  signOutButton.addEventListener("click", () => {
    try {
      localStorage.removeItem(storageKey);
    } catch {
      document.querySelector("#account-status").textContent = "Couldn’t sign out. Check your device’s site storage settings.";
      return;
    }
    location.reload();
  });

  async function firebaseAccount(operation, body) {
    const endpoint = new URL(`https://identitytoolkit.googleapis.com/v1/accounts:${operation}`);
    endpoint.searchParams.set("key", apiKey);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: controller.signal
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message || "REQUEST_FAILED");
      return data;
    } finally {
      clearTimeout(timeout);
    }
  }

  function messageFor(error) {
    const code = String(error.message).split(" : ")[0];
    switch (code) {
      case "EMAIL_EXISTS":
        return "That email may already be registered. Try signing in or resetting your password.";
      case "INVALID_LOGIN_CREDENTIALS":
      case "INVALID_PASSWORD":
      case "EMAIL_NOT_FOUND":
      case "USER_DISABLED":
        return "We couldn’t sign you in. Check your email and password or reset your password.";
      case "WEAK_PASSWORD":
      case "PASSWORD_DOES_NOT_MEET_REQUIREMENTS":
        return "Choose a stronger password and try again.";
      case "TOO_MANY_ATTEMPTS_TRY_LATER":
      case "QUOTA_EXCEEDED":
        return "Too many requests. Wait and try again later.";
      case "OPERATION_NOT_ALLOWED":
      case "API_KEY_INVALID":
      case "API_KEY_SERVICE_BLOCKED":
      case "CONFIGURATION_NOT_FOUND":
        return "Email activation needs attention from the app owner.";
      default:
        return error.name === "TypeError" || error.name === "AbortError"
          ? "Couldn’t connect. Check your internet connection and try again."
          : "Email activation couldn’t finish. Try again.";
    }
  }

  async function activate(mode, email, password) {
    if (mode === "reset") {
      try {
        await firebaseAccount("sendOobCode", { requestType: "PASSWORD_RESET", email });
      } catch (error) {
        if (error.message !== "EMAIL_NOT_FOUND") throw error;
      }
      status.textContent = "If an account exists for that email, you’ll receive a password reset link.";
      return;
    }

    const session = await firebaseAccount(
      mode === "register" ? "signUp" : "signInWithPassword",
      { email, password, returnSecureToken: true }
    );
    const { idToken } = session;
    if (mode === "register") {
      status.textContent = "Account created. If the email doesn’t arrive, use Resend verification.";
    }

    if (mode === "register" || mode === "resend") {
      try {
        await firebaseAccount("sendOobCode", { requestType: "VERIFY_EMAIL", idToken });
      } catch (error) {
        if (mode === "register") {
          status.textContent = "Your account was created. Use Resend verification to request the email again.";
          return;
        }
        throw error;
      }
      status.textContent = "Check your inbox for a verification link. Then return here and sign in.";
      return;
    }

    const account = (await firebaseAccount("lookup", { idToken })).users?.[0];
    if (account?.emailVerified !== true || !account.localId) {
      status.textContent = "Verify your email before signing in. Use Resend verification if you need a new link.";
      return;
    }

    const activation = { uid: account.localId, email: account.email || email };
    try {
      localStorage.setItem(storageKey, JSON.stringify(activation));
    } catch {
      status.textContent = "Allow site storage on this device to save your offline activation, then sign in again.";
      return;
    }
    form.reset();
    status.textContent = "";
    signedIn = activation;
    renderAccount();
    document.querySelector("#screen").focus();
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const mode = event.submitter?.value || "signin";
    const email = form.elements.email.value.trim();
    const password = form.elements.password.value;
    if (!form.elements.email.reportValidity()) return;
    if (mode !== "reset" && (!password || (mode === "register" && password.length < 6))) {
      status.textContent = mode === "register"
        ? "Choose a password with at least six characters."
        : "Enter your password first.";
      form.elements.password.focus();
      return;
    }
    buttons.forEach(button => { button.disabled = true; });
    status.textContent = "Connecting…";
    try {
      await activate(mode, email, password);
    } catch (error) {
      status.textContent = messageFor(error);
    } finally {
      buttons.forEach(button => { button.disabled = false; });
    }
  });
})();
