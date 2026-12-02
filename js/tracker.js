// "Visitor tracker" used by challenge 4. It simulates a third-party analytics service:
// loading this file is the tracker being available; Tracker.send() calls its endpoint.
window.Tracker = {
  send(data) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "../js/tracker-endpoint.js?t=" + Date.now();
      s.onload = () => { s.remove(); resolve(window.__trackerAck); };
      s.onerror = () => { s.remove(); reject(new Error("tracker endpoint unreachable")); };
      document.head.appendChild(s);
    });
  },
};
