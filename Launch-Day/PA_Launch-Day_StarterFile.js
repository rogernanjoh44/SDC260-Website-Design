/*
    Assignment: SDC260 5.4 Performance Assessment - Launch Day
    Author: Roger Nugang Nanjoh
    Student ID: ROGNAN5104
    Date: December 8, 2026
    Purpose: Detect local hosting, update telemetry, and retain launch timestamps.
*/
"use strict";

// Read and write the persistent launch cookie.
function getCookie(name) {
    const prefix = name + "=";
    const entry = document.cookie.split(";").map(item => item.trim())
        .find(item => item.startsWith(prefix));
    if (!entry) return "";
    try {
        return decodeURIComponent(entry.slice(prefix.length));
    } catch {
        return "";
    }
}

function setCookie(name, value) {
    document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=2592000; Path=/; SameSite=Lax`;
}

// Detect local HTTP hosting, not general internet connectivity.
const isLive = ["http:", "https:"].includes(location.protocol) &&
    ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
const byId = id => document.getElementById(id);

// Display actual browser location telemetry.
byId("hostInfo").textContent = location.hostname || "Not hosted (local file)";
byId("portInfo").textContent = location.port ||
    (isLive ? (location.protocol === "https:" ? "443" : "80") : "Not applicable");
byId("protocolInfo").textContent = location.protocol.replace(":", "").toUpperCase();

// Switch themes and preserve the previous successful launch.
if (isLive) {
    document.body.classList.add("uplink-mode");
    byId("heroTitle").textContent = "SATELLITE UPLINK ESTABLISHED";
    byId("heroText").textContent = "Uplink Mode active. Satellite telemetry available.";
    byId("connectionStatus").textContent = "ONLINE - UPLINK ACTIVE";
    const previousLaunch = getCookie("lastUplink");
    const currentLaunch = new Date().toLocaleString();
    byId("lastOnline").textContent = previousLaunch || "First launch: " + currentLaunch;
    setCookie("lastUplink", currentLaunch);
} else {
    byId("heroTitle").textContent = "GROUND STANDBY MODE";
    byId("heroText").textContent = "Awaiting Uplink Authorization...";
    byId("connectionStatus").textContent = "OFFLINE - GROUND STANDBY";
}

// Manually reload the page to refresh telemetry.
byId("refreshButton").addEventListener("click", () => location.reload());
