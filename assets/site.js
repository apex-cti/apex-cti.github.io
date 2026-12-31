const SITE_PAGES = [
  { title: "Adult & Continuing Education", url: "programs/adult-ed.html" },
  { title: "Apex Career & Technical School (Sub-Portal)", url: "tech-school/index.html" },
  { title: "High School Career & Technical Programs (24 Tracks)", url: "tech-school/index.html#programs" },
  { title: "Tech School Student, Parent & Staff Portals", url: "tech-school/index.html#students" },
  { title: "Biomedical Sciences Academy", url: "programs/biomedical.html" },
  { title: "Computer Science & Engineering", url: "programs/compsci.html" },
  { title: "Environmental Sustainability", url: "programs/environmental.html" },
  { title: "School of Performing Arts", url: "programs/performing-arts.html" },
  { title: "Admissions & Enrollment Guide", url: "admissions/index.html" },
  { title: "2027–2028 Program Selection Guide", url: "documents/program-guide.html" },
  { title: "About Apex CTI & Campuses", url: "about/index.html" },
  { title: "District Office, Board & Policies", url: "district/index.html" },
  { title: "Registered Apprenticeship", url: "apprenticeship/index.html" },
  { title: "Student & Community Resources", url: "resources/index.html" },
  { title: "Contact & Campus Directions", url: "contact/index.html" }
];

function runSiteSearch() {
  const input = document.getElementById("siteSearchInput");
  const resultsBox = document.getElementById("siteSearchResults");
  if (!input || !resultsBox) return;

  const query = input.value.trim().toLowerCase();
  if (!query) {
    resultsBox.style.display = "none";
    return;
  }

  const matches = SITE_PAGES.filter(p => p.title.toLowerCase().includes(query));
  resultsBox.innerHTML = matches.length
    ? matches.map(m => `<a href="${m.url}" style="display:block;padding:8px 12px;color:#0f2942;text-decoration:none;border-bottom:1px solid #e5e7eb;">${m.title}</a>`).join("")
    : `<div style="padding:8px 12px;color:#6b7280;">No matching pages found</div>`;
  resultsBox.style.display = "block";
}

function googleTranslateElementInit() {
  if (window.google && google.translate) {
    new google.translate.TranslateElement({ pageLanguage: "en", layout: google.translate.TranslateElement.InlineLayout.SIMPLE }, "google_translate_element");
  }
}

const ALERT_FEED_URL = "https://" + "script." + "google." + "com" + "/macros/s/" + "AKfycbyd_P6JatFvZOfsMuzO7y-B7Tobp83yqYnjfEOZZlbB8wviBCZMTqFabqjm27tHLbI/exec";

async function loadLiveAlert() {
  if (!ALERT_FEED_URL.startsWith("http")) return;

  const palette = {
    red: { bg: "#dc2626", fg: "#ffffff" },
    yellow: { bg: "#fef3c7", fg: "#92400e" },
    blue: { bg: "#0284c7", fg: "#ffffff" }
  };

  try {
    const res = await fetch(ALERT_FEED_URL, {
      method: "GET",
      redirect: "follow",
      cache: "no-store"
    });
    const data = JSON.parse(await res.text());

    const bar = document.getElementById("topAlertBar");
    const alerts = Array.isArray(data.alerts) ? data.alerts : [];
    if (bar && data.active && alerts.length > 0) {
      bar.style.padding = "0";
      bar.innerHTML = alerts.map(a => {
        const theme = palette[a.color] || palette.red;
        return `<div style="background:${theme.bg};color:${theme.fg};padding:8px 16px;border-bottom:1px solid rgba(0,0,0,0.08);">${a.text}</div>`;
      }).join("");
      bar.style.display = "block";
    }

    const newsBox = document.getElementById("liveNewsList");
    if (newsBox && Array.isArray(data.news) && data.news.length > 0) {
      newsBox.innerHTML = data.news
        .map(item => `<p style="margin-bottom: 8px;"><strong>${item.title}:</strong> ${item.detail}</p>`)
        .join("");
    }

    const eventsBox = document.getElementById("liveEventsList");
    if (eventsBox && Array.isArray(data.events) && data.events.length > 0) {
      eventsBox.innerHTML = data.events
        .map(item => `<p style="margin-bottom: 6px;"><strong>${item.title}:</strong> ${item.detail}</p>`)
        .join("");
    }
  } catch (err) {
    console.error("Sheet feed check failed:", err);
  }
}

document.addEventListener("DOMContentLoaded", loadLiveAlert);
