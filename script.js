const WORKER_URL = "https://websitecevirici-ai.tahaemreozturk2007.workers.dev";
let activeMode = "osmanlica";
let activeLength = "kisa";

const modeNames = {
  osmanlica: "Osmanlı Türkçesi",
  edebi: "Edebi Türkçe",
  kurumsal: "Kurumsal",
};

async function convertText() {
  const raw = document.getElementById("inputText").value.trim();
  const outputBox = document.getElementById("outputText");
  const statusText = document.getElementById("statusText");
  const convertBtn = document.getElementById("convertBtn");

  if (!raw) {
    outputBox.textContent = "Lütfen önce bir cümle yazın.";
    statusText.textContent = "";
    return;
  }

  convertBtn.disabled = true;
  convertBtn.textContent = "Dönüştürülüyor...";
  outputBox.textContent = "Edebi zeka düşünüyor...";
  statusText.textContent = "";

  try {
    const response = await fetch(WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: raw,
        mode: activeMode,
        length: activeLength,
      }),
    });

    const data = await response.json();

    if (!response.ok || data.error) {
      outputBox.textContent = "Hata: " + (data.error || "Bir sorun oluştu.");
      statusText.textContent = "";
    } else {
      outputBox.textContent = data.result;
      statusText.textContent = `${modeNames[activeMode]} (${
        activeLength === "kisa" ? "Kısa" : "Uzun"
      }) üslubuyla AI tarafından dönüştürüldü.`;
    }
  } catch (err) {
    outputBox.textContent = "Bağlantı hatası: Worker adresine ulaşılamadı.";
    statusText.textContent = err.message;
  } finally {
    convertBtn.disabled = false;
    convertBtn.textContent = "Dönüştür";
  }
}

document.querySelectorAll(".mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeMode = btn.dataset.mode;
    if (document.getElementById("inputText").value.trim()) {
      convertText();
    }
  });
});

document.querySelectorAll(".length-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".length-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeLength = btn.dataset.length;
    if (document.getElementById("inputText").value.trim()) {
      convertText();
    }
  });
});

document.getElementById("convertBtn").addEventListener("click", convertText);

document.getElementById("copyBtn").addEventListener("click", () => {
  const text = document.getElementById("outputText").textContent;
  navigator.clipboard.writeText(text).then(() => {
    document.getElementById("statusText").textContent = "Sonuç panoya kopyalandı.";
  });
});
