let activeMode = "osmanlica";

const sozluk = {
  aptal: {
    osmanlica: ["akl-ı kasır", "zihni muhayyile fukarası", "iz'an yoksunu"],
    edebi: ["kavrayış ışığı sönük", "düşüncenin gölgesinde kalmış", "zihinsel dinginlik içinde"],
    kurumsal: ["analitik derinliği gelişime açık", "kavrayış hızı optimize edilmemiş"]
  },
  salak: {
    osmanlica: ["bî-idrak", "ferasetsiz zat", "basiret sahibi olmayan"],
    edebi: ["mantıkla arasına mesafe koymuş", "algıları dinlenme moduna geçmiş"],
    kurumsal: ["stratejik odaklanma konusunda desteğe ihtiyacı olan"]
  },
  gerizekali: {
    osmanlica: ["akl-ı selimden bîhaber", "idrak-i muhal"],
    edebi: ["akıl yürütme serüvenine henüz başlamamış", "fikir dünyası oldukça sade"],
    kurumsal: ["karar alma süreçlerinde alternatif desteğe ihtiyaç duyan"]
  },
  mal: {
    osmanlica: ["bî-şuûr", "gafil kimse"],
    edebi: ["farkındalık rüzgarına ters duran", "sakin bir zihinsel uykuda"],
    kurumsal: ["durumsal farkındalığı geliştirilebilir"]
  },
  okuz: {
    osmanlica: ["zarafetten bî-nasip", "kaba-saba tıynetli"],
    edebi: ["ince ruhluluğun yanından dahi geçmemiş", "yontulmayı bekleyen bir mermer"],
    kurumsal: ["iletişimde empati katsayısı düşük"]
  },
  hayvan: {
    osmanlica: ["tabiat-ı vahşiyye", "adabtan uzak mahlûk"],
    edebi: ["medeniyetin sesini henüz duymamış", "içgüdülerinin esiri"],
    kurumsal: ["sosyal uyum standartlarının dışında"]
  },
  obez: {
    osmanlica: ["cüssesi azîm", "bedeni bereketli"],
    edebi: ["yerçekimiyle derin bağlar kurmuş", "kütlesel olarak oldukça cömert"],
    kurumsal: ["hacimsel verimliliği yüksek", "metabolik süreçleri yavaşlatılmış"]
  },
  sacma: {
    osmanlica: ["abestir", "manâsız", "hevâ-yı nefs"],
    edebi: ["gerçeklikten zarifçe kopmuş", "mantık sınırlarını aşan hayal gücü"],
    kurumsal: ["iş hedefleriyle örtüşmeyen", "yeniden değerlendirilmeye muhtaç"]
  },
  serefsiz: {
    osmanlica: ["bî-vefa", "mürüvvetsiz", "adab-ı muaşeretten uzak"],
    edebi: ["nezaket terazisinde hafif kalan", "ahlaki pusulası şaşmış"],
    kurumsal: ["etik standartlarımızla uyumsuz hareket eden"]
  },
  alcak: {
    osmanlica: ["denî", "süflî tıynetli"],
    edebi: ["erdem merdiveninin en alt basamağında konaklayan"],
    kurumsal: ["kurumsal değerlerimizle örtüşmeyen"]
  },
  namussuz: {
    osmanlica: ["haysiyet-i meçhul", "âr perdesi yırtık"],
    edebi: ["vicdanının sesini kısmış", "güven limanını terk etmiş"],
    kurumsal: ["güvenilirlik kriterlerini karşılamayan"]
  },
  yavsak: {
    osmanlica: ["riyakâr", "münafık tıynetli"],
    edebi: ["rüzgara göre yön değiştiren yaprak", "içtenliği gölgede kalmış"],
    kurumsal: ["şeffaflık ilkesiyle çelişen tutum sergileyen"]
  },
  ezik: {
    osmanlica: ["bî-çare", "hâk-i pây"],
    edebi: ["özgüven rüzgarına hasret kalmış", "kendi gölgesinden çekinen"],
    kurumsal: ["liderlik ve girişkenlik yönü gelişime açık"]
  },
  embesil: {
    osmanlica: ["nakıs-ül akl", "idrak-i dûn"],
    edebi: ["düşünce dünyası asgari düzeyde seyreden"],
    kurumsal: ["bilişsel performansında dalgalanma gözlemlenen"]
  },
  angut: {
    osmanlica: ["bî-haber", "mütehayyir gafil"],
    edebi: ["olaylara uzak bir gezegenden bakar gibi"],
    kurumsal: ["sürece adaptasyon süresi beklenenin üzerinde"]
  },
  keriz: {
    osmanlica: ["safdil", "aldanmaya âmâde"],
    edebi: ["dünyanın oyunlarına henüz uyanmamış masumiyet"],
    kurumsal: ["risk değerlendirme becerisi geliştirilebilir"]
  },
  enayi: {
    osmanlica: ["sâde-dil", "gaflet uykusunda"],
    edebi: ["gerçeklerin ardını görmekte cömertçe davranan"],
    kurumsal: ["maliyet-fayda analizinde iyimser"]
  },
  pislik: {
    osmanlica: ["nâ-pak", "mülevves"],
    edebi: ["ruhunun aynası tozlanmış", "temizlikten uzak bir tavır"],
    kurumsal: ["hijyenik ve etik standartların gerisinde"]
  },
  defol: {
    osmanlica: ["çekil gözümden", "uzaklaş huzurdan"],
    edebi: ["varlığınızla başka diyarları şereflendiriniz"],
    kurumsal: ["görüşmeyi bu noktada sonlandırıp kendi alanınıza geçebilirsiniz"]
  },
  kes: {
    osmanlica: ["sükût eyle", "lisanını zapt et"],
    edebi: ["kelimelerinize kısa bir istirahat veriniz"],
    kurumsal: ["lütfen toplantının akışı için mikrofonunuzu sessize alınız"]
  },
  lan: {
    osmanlica: ["ey gafil", "heyhat"],
    edebi: ["ey aziz dostum", "muhterem muhatabım"],
    kurumsal: ["değerli paydaşım"]
  },
  oc: {
    osmanlica: ["veled-i zina", "soy-ı nâ-pak"],
    edebi: ["kökeni tarihin sisleri arasında kaybolmuş", "aile terbiyesi eksik kalmış"],
    kurumsal: ["kurumsal nezaket sınırlarını zorlayan birey"]
  },
  amk: {
    osmanlica: ["fesübhanallah", "la havle"],
    edebi: ["kelimelerin kifayetsiz kaldığı an", "ah ne yazık"],
    kurumsal: ["beklenmeyen bir durumla karşılaşıldı"]
  },
  siktir: {
    osmanlica: ["var git yoluna", "def-i belâ"],
    edebi: ["yollarımızın burada zarifçe ayrılması elzemdir"],
    kurumsal: ["bu iş birliğini sürdürmeme kararı alınmıştır"]
  }

  // --- KENDİ KELİMELERİNİ BURADAN AŞAĞIYA EKLEYEBİLİRSİN ---
  // Örnek (türkçe karaktersiz ve küçük harfle yaz):
  // "kelime": {
  //   osmanlica: ["osmanlica karsilik 1", "osmanlica karsilik 2"],
  //   edebi: ["edebi karsilik 1"],
  //   kurumsal: ["kurumsal karsilik 1"]
  // },
};

// Türkçe karakterleri karşılaştırma için sadeleştir
function normalize(str) {
  return str
    .toLowerCase()
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]/g, "");
}

// Levenshtein mesafesi (yazım hatası yakalama)
function levenshtein(a, b) {
  const dp = Array.from({ length: a.length + 1 }, () =>
    Array(b.length + 1).fill(0)
  );
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[a.length][b.length];
}

function findMatch(cleanWord) {
  if (!cleanWord) return null;
  if (sozluk[cleanWord]) return cleanWord;

  let bestKey = null;
  let bestDist = Infinity;

  for (const key of Object.keys(sozluk)) {
    const maxAllowed = key.length <= 3 ? 0 : key.length <= 5 ? 1 : 2;
    const dist = levenshtein(cleanWord, key);
    if (dist <= maxAllowed && dist < bestDist) {
      bestDist = dist;
      bestKey = key;
    }
  }
  return bestKey;
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function convertText() {
  const raw = document.getElementById("inputText").value.trim();
  const outputBox = document.getElementById("outputText");
  const statusText = document.getElementById("statusText");

  if (!raw) {
    outputBox.textContent = "Lütfen önce bir cümle yazın.";
    statusText.textContent = "";
    return;
  }

  let matchCount = 0;
  const words = raw.split(/(\s+)/);

  const converted = words.map((part) => {
    if (/^\s+$/.test(part)) return part;

    const clean = normalize(part);
    const matchedKey = findMatch(clean);

    if (matchedKey) {
      matchCount++;
      return pickRandom(sozluk[matchedKey][activeMode]);
    }
    return part;
  });

  outputBox.textContent = converted.join("");
  statusText.textContent =
    matchCount > 0
      ? `${matchCount} ifade ${
          activeMode === "osmanlica"
            ? "Osmanlı Türkçesi"
            : activeMode === "edebi"
            ? "Edebi Türkçe"
            : "Kurumsal"
        } üsluba dönüştürüldü.`
      : "Sözlükte eşleşen kaba ifade bulunamadı; cümle zaten yeterince kibar görünüyor.";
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

document.getElementById("convertBtn").addEventListener("click", convertText);

document.getElementById("copyBtn").addEventListener("click", () => {
  const text = document.getElementById("outputText").textContent;
  navigator.clipboard.writeText(text).then(() => {
    document.getElementById("statusText").textContent = "Sonuç panoya kopyalandı.";
  });
});
