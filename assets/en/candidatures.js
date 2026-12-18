/* English (US) copy, made by tools/en/build.py from assets/candidatures.js. Do not edit by hand. */
(function () {
  "use strict";
  var KEY = "cvl_cand_en", $ = function (s) { return document.getElementById(s); };
  var ST = [["envoyee", "Applied", ""], ["relancee", "Followed up", "rel"], ["entretien", "Interview", "ent"], ["offre", "Offer", "off"], ["refus", "Rejected", "ref"]];
  var LAB = {}, CLS = {}; ST.forEach(function (s) { LAB[s[0]] = s[1]; CLS[s[0]] = s[2]; });
  var items = load(), user = null, A = null, saving = null, rappel = false;

  function load() { try { var a = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function saveLocal() { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {} }
  function live() { return items.filter(function (x) { return !x.del; }); }
  function today() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function iso(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function parse(s) { var p = (s || "").split("-"); return new Date(+p[0], (+p[1] || 1) - 1, +p[2] || 1); }
  function fr(s) { try { return parse(s).toLocaleDateString("en-US", { month: "long", day: "numeric" }); } catch (e) { return s; } }
  function esc(t) { return String(t || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function relDate(x) { if (!x.delay) return null; var d = parse(x.relance || x.date); if (!x.relance) d.setDate(d.getDate() + x.delay); return d; }
  function isDue(x) { if (x.del || (x.st !== "envoyee" && x.st !== "relancee") || !x.delay) return false; var r = relDate(x); return r && r <= today(); }
  function hit(t) { try { window.cvlHit && window.cvlHit("cand", t); } catch (e) {} }

  function card(x) {
    var due = isDue(x), r = relDate(x), d = document.createElement("article");
    d.className = "cd-item" + (due ? " due" : "");
    var link = x.url && /^https?:\/\//.test(x.url) ? ' · <a href="' + esc(x.url) + '" target="_blank" rel="noopener nofollow">see the job</a>' : "";
    var relTxt = (x.st === "envoyee" || x.st === "relancee") && r ? (due ? ' · <span class="cd-due">follow up since ' + fr(iso(r)) + "</span>" : " · follow up on " + fr(iso(r))) : "";
    d.innerHTML = "<div><h3>" + esc(x.co) + "</h3><div class=\"meta\">" + esc(x.job) + " · applied " + fr(x.date) + relTxt + link + "</div></div>" +
      '<span class="cd-badge ' + (CLS[x.st] || "") + '">' + esc(LAB[x.st] || "Applied") + "</span>" +
      (x.note ? '<div class="note">' + esc(x.note) + "</div>" : "") +
      '<div class="acts"><select aria-label="Application status">' + ST.map(function (s) { return '<option value="' + s[0] + '"' + (s[0] === x.st ? " selected" : "") + ">" + s[1] + "</option>"; }).join("") + "</select>" +
      (due ? '<button type="button" class="btn btn-sm" data-a="rel">I followed up</button>' : "") +
      '<button type="button" class="link-btn" data-a="del">Delete</button></div>';
    d.querySelector("select").onchange = function () { upd(x, { st: this.value, relance: this.value === "relancee" ? iso(plus(today(), x.delay || 7)) : x.relance }); hit("statut:" + this.value); };
    var rb = d.querySelector('[data-a="rel"]');
    if (rb) rb.onclick = function () { upd(x, { st: "relancee", relance: iso(plus(today(), x.delay || 7)) }); hit("relance"); };
    var del = d.querySelector('[data-a="del"]');
    del.onclick = function () { if (del.dataset.arm) { upd(x, { del: 1 }); hit("suppr"); } else { del.dataset.arm = "1"; del.textContent = "Confirm delete"; } };
    return d;
  }
  function plus(d, n) { var c = new Date(d); c.setDate(c.getDate() + n); return c; }
  function upd(x, ch) { for (var k in ch) x[k] = ch[k]; x.u = Date.now(); commit(); }

  function render() {
    var L = live().sort(function (a, b) { return (b.date || "").localeCompare(a.date || "") || b.u - a.u; });
    var due = L.filter(isDue), rest = L.filter(function (x) { return !isDue(x); });
    $("st-tot").textContent = L.length; $("st-due").textContent = due.length;
    $("st-ent").textContent = L.filter(function (x) { return x.st === "entretien" || x.st === "offre"; }).length;
    $("st-off").textContent = L.filter(function (x) { return x.st === "offre"; }).length;
    var bd = $("cd-due"), bl = $("cd-list"); bd.innerHTML = ""; bl.innerHTML = "";
    $("cd-due-t").hidden = !due.length;
    due.forEach(function (x) { bd.appendChild(card(x)); });
    if (!rest.length && !due.length) bl.innerHTML = '<p class="cd-empty">No applications yet. Add your first one above.</p>';
    rest.forEach(function (x) { bl.appendChild(card(x)); });
  }

  function commit() { saveLocal(); render(); push(); }

  /* --- Account --- */
  function merge(a, b) {
    var m = {}; a.concat(b).forEach(function (x) { if (x && x.id && (!m[x.id] || (x.u || 0) > (m[x.id].u || 0))) m[x.id] = x; });
    var out = Object.keys(m).map(function (k) { return m[k]; });
    var old = Date.now() - 90 * 864e5; 
    return out.filter(function (x) { return !x.del || (x.u || 0) > old; }).slice(0, 500);
  }
  function push() {
    if (!user || !A) return;
    clearTimeout(saving);
    saving = setTimeout(function () {
      A.sb.from("candidatures").upsert({ user_id: user.id, data: items, updated_at: new Date().toISOString() }).then(function (r) {
        syncTxt(r.error ? "err" : "ok");
      });
    }, 600);
  }
  function pull() {
    A.sb.from("candidatures").select("data,rappel").eq("user_id", user.id).maybeSingle().then(function (r) {
      if (r.error) { syncTxt("err"); return; }
      rappel = !!(r.data && r.data.rappel); syncTxt("ok");
      var srv = r.data && Array.isArray(r.data.data) ? r.data.data : [];
      items = merge(items, srv); saveLocal(); render(); push();
    });
  }
  function syncTxt(s) {
    var el = $("cd-sync");
    if (!user) { el.innerHTML = "Your applications are saved on this device. <button type=\"button\" class=\"link-btn\" id=\"cd-login\">Sign in</button> to find them on your phone and computer too (free, no password)."; var b = $("cd-login"); if (b) b.onclick = function () { A && A.open(); }; return; }
    if (s === "err") { el.textContent = "Signed in, but saving online did not work. Your applications stay on this device."; return; }
    el.innerHTML = "✓ Signed in: your applications are also saved in your account (" + esc(user.email || "") + ")." +
      '<label style="display:flex;gap:10px;align-items:flex-start;margin-top:10px;cursor:pointer"><input type="checkbox" id="cd-rappel" style="width:20px;height:20px;margin:2px 0 0;flex:none"' + (rappel ? " checked" : "") + '> <span>📧 Email me on the day an application needs a follow-up (stop in one click)</span></label>';
    var cb = $("cd-rappel"); if (!cb) return;
    cb.onchange = function () {
      var on = cb.checked; cb.disabled = true;
      A.sb.from("candidatures").upsert({ user_id: user.id, data: items, rappel: on, updated_at: new Date().toISOString() }).then(function (r) {
        cb.disabled = false; if (r.error) { cb.checked = !on; return; } rappel = on; hit(on ? "rappel:on" : "rappel:off");
      });
    };
  }

  /* --- Form --- */
  $("f-date").value = iso(today());
  $("cd-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var co = $("f-co").value.trim(), job = $("f-job").value.trim();
    if (!co || !job) return;
    items.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), co: co, job: job, date: $("f-date").value || iso(today()), delay: +$("f-delay").value, url: $("f-url").value.trim(), note: $("f-note").value.trim(), st: "envoyee", u: Date.now() });
    ["f-co", "f-job", "f-url", "f-note"].forEach(function (k) { $(k).value = ""; });
    $("f-date").value = iso(today());
    commit(); hit("ajout"); $("f-co").focus();
  });
  $("cd-csv").addEventListener("click", function () {
    var rows = [["Company", "Job", "Applied on", "Status", "Follow up", "Link", "Notes"]].concat(live().map(function (x) { var r = relDate(x); return [x.co, x.job, x.date, LAB[x.st] || "", r ? iso(r) : "", x.url || "", x.note || ""]; }));
    var csv = "﻿" + rows.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(","); }).join("\r\n");
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })); a.download = "my-applications.csv"; document.body.appendChild(a); a.click(); a.remove(); hit("csv");
  });

  render();
  A = window.CVAUTH || null;
  if (A) A.on(function (u) { user = u; syncTxt(); if (u) pull(); });
  else syncTxt();
})();
