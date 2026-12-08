/* Assignment: SDC260 5.5 Project - Grand Opening
   Author: Roger Nguang Nanjoh
   Student ID: ROGNAN5104
   Last updated: December 8, 2026
   Purpose: Display hosting telemetry and preserve launch history. */
(() => {
    'use strict';
    const byId = id => document.getElementById(id);
    const protocol = location.protocol;
    const hosted = ['http:', 'https:'].includes(protocol);
    const local = hosted && ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
    const now = new Date().toLocaleString();
    const name = 'grandOpeningLastLaunch';
    // Read previous launch before writing the current launch.
    function getCookie() {
        const entry = document.cookie.split(';').map(v => v.trim()).find(v => v.startsWith(name + '='));
        return entry ? decodeURIComponent(entry.slice(name.length + 1)) : '';
    }
    byId('host-name').textContent = location.hostname || 'Not hosted (local file)';
    byId('port-number').textContent = location.port || (hosted ? (protocol === 'https:' ? '443' : '80') : 'Not applicable');
    byId('protocol').textContent = protocol.replace(':', '').toUpperCase();
    byId('current-launch').textContent = now;
    const status = byId('network-status');
    status.textContent = local ? 'NETWORK CONNECTION ESTABLISHED - LOCAL SERVER' : hosted ? 'NETWORK CONNECTION ESTABLISHED - HOSTED WEBSITE' : 'OFFLINE MODE - LOCAL FILE';
    status.classList.add(hosted ? 'network-online' : 'network-offline');
    if (hosted) {
        try {
            const previous = getCookie();
            document.cookie = `${name}=${encodeURIComponent(now)}; Max-Age=2592000; Path=${location.pathname.slice(0, location.pathname.lastIndexOf('/') + 1)}; SameSite=Lax${protocol === 'https:' ? '; Secure' : ''}`;
            byId('last-launch').textContent = getCookie() === now ? (previous || 'First launch: ' + now) : 'Cookie storage unavailable';
        } catch {
            byId('last-launch').textContent = 'Cookie storage unavailable';
        }
    } else {
        byId('last-launch').textContent = 'Launch history requires HTTP or HTTPS hosting';
    }
    byId('refresh-network').addEventListener('click', () => location.reload());
})();
