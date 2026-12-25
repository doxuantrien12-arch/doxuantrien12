if ("serviceWorker" in navigator) {
  const workers = navigator.serviceWorker;
  const updating = location.pathname.endsWith("/update.html");
  if (workers.controller && !updating) {
    workers.addEventListener("controllerchange", () => {
      const button = document.createElement("button");
      button.className = "btn";
      button.style.cssText = "position:fixed;bottom:5rem;left:50%;transform:translateX(-50%);z-index:9999;white-space:nowrap;background:#0769d5;color:white";
      button.textContent = "Có bản mới · Tải lại khi đã lưu";
      button.onclick = () => location.reload();
      document.body.append(button);
    }, { once:true });
  }
  window.addEventListener("load", async () => {
    try {
      const reg = await workers.register("./sw.js", {scope:"./",updateViaCache:"none"});
      if (reg.active && !reg.installing) await reg.update();
      if (!updating) return;
      const next = reg.installing || reg.waiting || reg.active;
      if (!next) throw Error("No worker");
      const check = () => {
        if (next.state === "activated") location.replace("./");
        if (next.state === "redundant") document.querySelector("p").textContent = "Chưa cập nhật được. Hãy thử lại khi có mạng.";
      };
      next.addEventListener("statechange",check);
      check();
    } catch {
      if (updating) document.querySelector("p").textContent = "Chưa cập nhật được. Hãy kiểm tra kết nối hoặc mở ứng dụng.";
    }
  });
} else if (location.pathname.endsWith("/update.html")) location.replace("./");
