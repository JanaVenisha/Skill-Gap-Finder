(() => {
  const API_BASE = window.SKILL_GAP_API || (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "http://127.0.0.1:8080/api" : "https://skill-gap-backend-1lyk.onrender.com/api");
  async function request(path, options = {}) {
    const config = { method: options.method || "GET", credentials: "include", headers: { "Content-Type": "application/json", ...(options.headers || {}) } };
    if (options.body !== undefined) config.body = JSON.stringify(options.body);
    const response = await fetch(`${API_BASE}${path}`, config);
    if (response.status === 204) return null;
    const contentType = response.headers.get("content-type") || "";
    const text = contentType.includes("application/json") ? await response.text() : "";
    const data = text ? JSON.parse(text) : null;
    if (!response.ok) {
      const error = new Error(data?.message || `Request failed (${response.status})`);
      error.status = response.status;
      throw error;
    }
    return data;
  }
  window.api = {
    get: path => request(path),
    post: (path, body = {}) => request(path, { method: "POST", body }),
    put: (path, body = {}) => request(path, { method: "PUT", body }),
    patch: (path, body = {}) => request(path, { method: "PATCH", body }),
    delete: path => request(path, { method: "DELETE" })
  };
})();