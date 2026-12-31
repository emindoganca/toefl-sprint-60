// 2026 TOEFL iBT 60-Day Sprint — Complete Data (Turkish UI + Authentic 2026 English Drills)

const START_DATE_ISO = "2026-12-30";
const EXAM_DATE_ISO = "2027-02-28";

const PHASES = [
  {
    id: 1,
    name: "Faz 1: Kulak Açma & Temel Refleks",
    days: "Ders 1 – 15",
    goal: "A2/B1- → B1+ | İngilizce sesleri yakalama, temel gramer oturtma ve ilk kez akıcı ses çıkarma",
    hours: "Esnek tempo • parça parça yapılabilir"
  },
  {
    id: 2,
    name: "Faz 2: 2026 Format & Şablon Ezberi",
    days: "Ders 16 – 30",
    goal: "B1+ → B2 | Complete the Words, Build a Sentence, Email, Discussion & Interview şablonlarını mekanikleştirme",
    hours: "Esnek tempo • parça parça yapılabilir"
  },
  {
    id: 3,
    name: "Faz 3: Hız, Adaptif Üst Modül & C1",
    days: "Ders 31 – 48",
    goal: "B2 → C1 | Module 1'de %85+ isabet, farklı aksanlar (US/UK/AU), 45 sn akıcı mülakat ve zaman baskısı",
    hours: "Esnek tempo • parça parça yapılabilir"
  },
  {
    id: 4,
    name: "Faz 4: Tam Denemeler & Sınav Zirvesi",
    days: "Ders 49 – 60",
    goal: "Zirve Performans | 90 dakikalık gerçek zamanlı denemeler, hata analiz defteri ve sınava hazır zihin",
    hours: "Esnek tempo • sınava göre ayarla"
  }
];

function formatTurkishDate(offsetDays) {
  const base = new Date(2026, 11, 30); // Dec 30, 2026
  base.setDate(base.getDate() + offsetDays);
  const months = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
  const weekdays = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
  return `${base.getDate()} ${months[base.getMonth()]} ${base.getFullYear()} (${weekdays[base.getDay()]})`;
}

// Specific daily focuses so all 60 days feel structured, progressive, and zero-fluff
const DAY_BLUEPRINTS = [
  // FAZ 1 (Days 1-15)
  { focus: "Başlangıç Testi & 2026 Formatını Tanıma", tip: "Bugün mükemmel olmaya çalışma; seviyeni dürüstçe gör ve ETS resmi ücretsiz örnek sorularını incele." },
  { focus: "Kulak Açma Günü 1: Yavaş Dinleme + Altyazı", tip: "Bir sesi 3 kez dinle: 1) Altyazısız 2) İngilizce altyazılı 3) Altyazısız + sesli tekrar (Shadowing)." },
  { focus: "Çekirdek Gramer: Zamanlar (Simple / Continuous / Perfect)", tip: "TOEFL'ın 'Build a Sentence' ve 'Complete the Words' kısımlarında en çok fiil zamanı tuzağı çıkar." },
  { focus: "İlk Konuşma Refleksi: Listen & Repeat (Kısa Cümleler)", tip: "Konuşma deneyimin yok; utanmadan yüksek sesle kendi kendine konuşarak ağız kaslarını alıştır." },
  { focus: "Günlük Metin Okuma & Hızlı Bilgi Tarama (Skimming)", tip: "Her kelimeyi çevirme! Önce soruyu oku, sonra metinde anahtar kelimeyi (tarih, ücret, neden) avla." },
  { focus: "Cümle Kurma Mantığı: Özne-Fiil-Nesne + Bağlaçlar", tip: "Türkçe devrik/sondan eklemelidir; İngilizcede önce KİM + NE YAPTI söyle, detayları sona ekle." },
  { focus: "1. Hafta Mini Değerlendirme & Hata Defteri", tip: "Hafta boyunca yanlış yaptığın her kelime ve gramer kuralını tek bir listeye topla; altın madeni orasıdır." },
  { focus: "Kulak Açma: Kampüs Diyalogları & Tonlama İpuçları", tip: "Konuşmacının ses tonu yükseldiğinde veya 'actually / however' dediğinde soru cevabı hemen oradadır!" },
  { focus: "Kelime Aileleri: Ekler (-tion, -ment, -ive, -ly, -ize)", tip: "1 kök kelime öğrenmek yerine ekleriyle 4 halini öğren; Complete the Words bölümünde puanını uçurur." },
  { focus: "İlk Email Yazımı: Kibar İstek ve Şikayet Kalıpları", tip: "Email görevinde süslü edebiyat değil; 3 maddeyi eksiksiz, net ve kibar şekilde yanıtlamak tam puan verir." },
  { focus: "Shadowing Günü: 0.9x Hızda 20 Dakika Kesintisiz Tekrar", tip: "Karşıyı anlamakta zorlanıyorsan sebebi 'bağlı okuma'dır (going to → gonna, want to → wanna). Gölgeleme bunu çözer." },
  { focus: "Akademik Paragraf Yapısı: Ana Fikir (Topic Sentence) Avı", tip: "200 kelimelik akademik parçada 1. cümle konuyu, 'however/therefore' sonrası ise yazarın asıl mesajını verir." },
  { focus: "Edilgen Çatı (Passive) & Relative Clauses (which/that/who)", tip: "C1 puanı için uzun ama temiz cümleler gerekir. 'which' ve 'that' ile iki kısa cümleyi birleştirmeyi öğren." },
  { focus: "2. Hafta Kapanış: İlk Ses Kaydı Analizi", tip: "45 saniyelik 3 soruya ses kaydı al ve dinle. Duraklamaların ('ııı', 'eee') yerine 'Actually / Well' koy." },
  { focus: "Faz 1 Finali: B1+ Kontrol & Faz 2 Geçişi", tip: "İlk 15 dersi bitirerek kulak ve ağız bariyerini kırdın! Bir sonraki dersten itibaren 2026 TOEFL taktik ve şablonlarına geçiyoruz." },

  // FAZ 2 (Days 16-30)
  { focus: "Complete the Words (C-Test) Ustalaşma Günü", tip: "Boşluktan önceki 'a/an/the', 'to', 'has/have' kelimelerine bak; gelecek kelimenin türünü anında belli eder." },
  { focus: "Build a Sentence: 10 Soruyu 6 Dakikada Çözme", tip: "Çeldirici (fazla) kelimeyi ilk 5 saniyede bulup ele. Genellikle yanlış zaman eki veya fazla edattır." },
  { focus: "Write an Email: 7 Dakika Şablon Refleksi", tip: "Selamlama + Amaç + 3 İstenen Detay + Kapanış. 110–130 kelime arası ideal ve güvenlidir." },
  { focus: "Academic Discussion: 10 Dakikada C1 Paragrafı", tip: "1) Pozisyonunu net seç 2) Öğrencilerden birine atıf yap 3) Kendi özgün neden + somut örneğini ekle." },
  { focus: "Listen & Repeat: 3'lü Öbek (Chunking) Hafıza Tekniği", tip: "14 kelimelik cümleyi tek tek değil, 3 anlamlı parça halinde kafanda tut. Küçük 'a/the' kelimelerini atlama!" },
  { focus: "Take an Interview: 45 Saniye PREP Akış Şablonu", tip: "Hazırlık süresi yok! İlk 3 saniyede 'That's an interesting question, I believe...' diyerek beynine zaman kazandır." },
  { focus: "Listening: Listen & Choose a Response (Hızlı Tepki)", tip: "Bu bölümde günlük deyimler ve dolaylı yanıtlar çıkar. Kelime birebir eşleşen tuzak şıkları ele!" },
  { focus: "3. Hafta Mini Deneme (Reading + Listening)", tip: "Adaptif sınavda Module 1 hayati önem taşır! İlk modülde hızdan çok %90 doğruluğa odaklan." },
  { focus: "Listening: Duyurular (Announcements) & Tarih/Kural Takibi", tip: "Duyurularda 3 şeyi mutlaka yakala: Ne değişti? Neden değişti? Öğrencinin ne yapması gerekiyor?" },
  { focus: "Akademik Konuşma (Academic Talks) Not Alma Sembolleri", tip: "Tam cümle yazma! Sadece sembol kullan: ↑ (artış), ↓ (azalış), → (sonuç), ≠ (zıtlık), ex: (örnek)." },
  { focus: "Writing Gramer Kalitesi: C1 Bağlaç & Devrik/Koşul Yapıları", tip: "Her yazıda en az 1 koşul cümlesi ('If..., would...') ve 2 güçlü bağlaç ('Nevertheless', 'Consequently') kullan." },
  { focus: "Speaking Akıcılık: Duraksamadan 45 Saniye Konuşma", tip: "Mükemmel kelime ararken 4 saniye susmak puanı çok düşürür. Basit ama akıcı + doğru cümle her zaman kazanır." },
  { focus: "Reading: Çıkarım (Inference) & Yazar Amacı Soruları", tip: "Metinde açıkça geçmeyen aşırı iddialı kelimeleri ('always, never, only, completely') içeren şıkları genelde ele." },
  { focus: "4. Hafta Tam 90 Dakika Deneme #1", tip: "İlk tam denemeni kronometreyle, molasız çöz. Puanını 'Puan & Senkron' sekmesine kaydet!" },
  { focus: "Faz 2 Finali: Yarı Yol Analizi & Zayıf Halka Planı", tip: "30 dersi devirdin! En düşük 2 bölümünü belirle; Faz 3'te zamanının %60'ını o iki bölüme vereceğiz." },

  // FAZ 3 (Days 31-48)
  { focus: "Farklı Aksanlar: İngiliz (UK) & Avustralya (AU) Dinleme", tip: "2026 TOEFL artık sadece Amerikan aksanı sormuyor! Pratik Stüdyosu'ndan UK/AU aksanıyla dinleme yap." },
  { focus: "Adaptif Üst Modül (Hard Module) Reading Hız Antrenmanı", tip: "Üst modülde kelimeler soyutlaşır. Paragrafın ilk ve son cümlesiyle büyük resmi koru, kaybolma." },
  { focus: "Complete the Words: İleri Akademik Kelime Tamamlama", tip: "Sık çıkan akademik kökler: signif(icant), enviro(nment), evide(nce), deve(lopment), resu(lt), tech(nology)." },
  { focus: "Listening: 1.1x Hızda Akademik Konuşma & Özetleme", tip: "1.1x hızda çalışırsan sınavdaki 1.0x hız sana yavaş ve net gelir — sporcuların ağırlıkla koşması gibi!" },
  { focus: "Build a Sentence: Karmaşık Yan Cümleler & Devrik Sorular", tip: "Dolaylı sorulara dikkat: 'Do you know where IS the library?' YANLIŞ → 'Do you know where the library IS?' DOĞRU!" },
  { focus: "Speaking: 12–18 Kelimelik Zor Listen & Repeat Cümleleri", tip: "Uzun cümlede başını ve sonunu mutlaka doğru söyle; ritmi (vurguyu) taklit etmek kelimeleri hatırlatır." },
  { focus: "5. Hafta Tam 90 Dakika Deneme #2", tip: "Bu denemede zaman yönetimini test et: Reading'de tek soruda 60 saniyeden fazla takılırsan işaretleyip geç." },
  { focus: "Deneme #2 Derin Hata Analizi & Telafi", tip: "Yanlış yaptığın her sorunun yanına nedenini yaz: Kelime mi, dikkat mi, zaman mı, anlamama mı?" },
  { focus: "Writing: 150+ Kelime C1 Academic Discussion Hız Kampı", tip: "10 dakikanın dağılımı: 1 dk plan → 7 dk hızlı yazım → 2 dk yazım hatası (a/the, -s, çoğul, noktalama) kontrolü." },
  { focus: "Speaking Interview: Soyut & Toplumsal Sorular (Teknoloji, Eğitim)", tip: "Fikrin yoksa dürüstçe iki tarafı tart: 'While some argue X, I tend to believe Y because...' hem C1 hem akıcıdır!" },
  { focus: "Reading: Akademik Kelime (Vocabulary in Context) Taktikleri", tip: "Kelimeyi bilmesen bile cümledeki zıtlık ('unlike, whereas') veya örnek ('such as') kelimenin anlamını verir." },
  { focus: "Listening: Detay & Çıkarım Sorularında Tuzak Şık Eleme", tip: "Duyduğun tek bir kelimeyi alıp anlamı ters çeviren şıklara dikkat; ses kaydının bütününe sadık kal." },
  { focus: "Email Yazımı: Ton Ayarı (Profesör vs. Müşteri Hizmetleri)", tip: "Profesöre 'Dear Professor X / I am writing to inquire...'; arkadaşa/kulübe yarı-resmi net ve kibar ton kullan." },
  { focus: "6. Hafta Tam 90 Dakika Deneme #3", tip: "Puan sıçramanı kaydet! Hedef: Reading ve Writing'i 4.5–5.0+ bandına yaklaştırmak." },
  { focus: "Deneme #3 Hata Analizi + Zayıf Bölüm Yoğunlaştırma", tip: "En kolay puan artan alanlar: Build a Sentence, Complete the Words, Email ve Listen & Repeat!" },
  { focus: "C1 Kelime & Collocation (Eşdizim) Cilası", tip: "'make a decision', 'conduct research', 'address an issue', 'play a crucial role' gibi hazır ikililer C1 sinyali verir." },
  { focus: "Speaking Maratonu: Aralıksız 12 Interview + 15 Repeat", tip: "Sınav sonunda Speaking gelir (yorgunken!). Bugün özellikle çalışma sonunda yorgunken konuşma pratiği yap." },
  { focus: "Faz 3 Finali: B2+ → C1 Hazırlık Kontrolü", tip: "Son 12 derse giriyoruz! Artık yeni konu değil, hız, tutarlılık ve sınav kondisyonu zamanı." },

  // FAZ 4 (Days 49-60)
  { focus: "Tam Deneme #4 (Gerçek Sınav Saati Simülasyonu)", tip: "Sınavın hangi saatteyse denemeyi tam o saatte, telefon uçak modunda, sessiz odada çöz." },
  { focus: "Deneme #4 Analiz + Kişisel Hata Defteri Tekrarı", tip: "Aynı hatayı 2. kez yapmıyorsan puanın kendiliğinden 10-15 puan yukarı sıçrar." },
  { focus: "Reading & Listening Adaptif Hız Zirvesi", tip: "Module 1'de acele etmeden yüksek doğruluk; Module 2'de tempoyu koruyarak bitiş." },
  { focus: "Tam Deneme #5 + Kendi Sesini Puanlama", tip: "Speaking cevaplarını kaydet, 1 saat sonra bir jüri gibi dinle: Akıcılık, telaffuz ve soruyla alaka 1-6 kaç?" },
  { focus: "Writing Kusursuzluk Günü: Sıfır Basit Hata (Proofreading)", tip: "En sık puan kıran 4 hata: 3. tekil şahıs '-s', 'a/the' eksikliği, yazım hatası, eksik soru maddesi." },
  { focus: "Tam Deneme #6 (Zirve Kondisyon)", tip: "90 dakika boyunca konsantrasyonunu hiç düşürmeden bitirmeye odaklan." },
  { focus: "Hata Defteri Temizliği & En Sık 50 Kalıp Tekrarı", tip: "Bilmediğin yeni ağır kelimeler ezberleme; bildiğin C1 kalıpları hatasız kullanmayı garantile." },
  { focus: "Tam Deneme #7 (Son Büyük Prova)", tip: "Son tam provanı yap. Şablonların artık düşünmeden parmaklarından ve dilinden dökülmeli." },
  { focus: "Sadece Zayıf 2 Soru Tipine Nokta Atışı (Hafif Tempo)", tip: "Beyni yormadan sadece en çok zorlandığın 2 soru tipinden 20'şer dakikalık temiz tekrar yap." },
  { focus: "Şablonlar + Bağlaçlar + Listen & Repeat Isınma", tip: "Email, Academic Discussion ve Interview giriş kalıplarını 3 kez yüksek sesle oku." },
  { focus: "Hafif Tekrar & Sınav Lojistiği Kontrolü", tip: "Pasaport/Kimlik geçerliliği, ETS onay belgesi, sınav merkezi yolu (veya Home Edition sistem testi) kontrol!" },
  { focus: "Sınav Öncesi Son Ders: Zihin Dinlendirme & Kontrol Listesi", tip: "Ağır çalışma YOK! Sadece 15 dk keyifli İngilizce dinle, 20 dk yürüyüş yap ve erken uyu. Hazırsın!" }
];

function build60DayPlan() {
  return DAY_BLUEPRINTS.map((bp, idx) => {
    const dayNum = idx + 1;
    let phase = 1;
    if (dayNum >= 16 && dayNum <= 30) phase = 2;
    else if (dayNum >= 31 && dayNum <= 48) phase = 3;
    else if (dayNum >= 49) phase = 4;

    let tasks = [];
    if (phase === 1) {
      tasks = [
        { tag: "Listening", text: "45 dk kulak açma: Kısa İngilizce video/podcast (0.85x → altyazılı → altyazısız + 15 dk sesli gölgeleme)", mins: "60 dk" },
        { tag: "Reading", text: "2 kısa günlük metin + 1 kısa akademik paragraf (200 kelime) oku, bilmediğin 15 kelimeyi not al", mins: "50 dk" },
        { tag: "Gramer & Writing", text: "Günün gramer konusu + 5 adet 'Build a Sentence' + 100 kelimelik kısa paragraf/email yaz", mins: "60 dk" },
        { tag: "Speaking", text: "Pratik Stüdyosu'ndan 10 'Listen & Repeat' cümlesi + 2 basit soruya 45 sn sesli cevap (kaydet & dinle)", mins: "45 dk" },
        { tag: "Kelime", text: "Kelime & Kalıplar sekmesinden 10 yeni kart öğren + dünün kartlarını sesli tekrar et", mins: "35 dk" }
      ];
    } else if (phase === 2) {
      tasks = [
        { tag: "Reading", text: "2 adet 'Complete the Words' paragrafı + 2 akademik kısa metin (süre tutarak, 25 dk)", mins: "55 dk" },
        { tag: "Listening", text: "10 'Choose a Response' + 2 kampüs diyaloğu + 1 akademik konuşma (sembollerle not al)", mins: "60 dk" },
        { tag: "Writing", text: "10 'Build a Sentence' (6:50 dk) + 1 'Write an Email' (7 dk) + 1 'Academic Discussion' (10 dk) şablonla", mins: "70 dk" },
        { tag: "Speaking", text: "10 orta/uzun 'Listen & Repeat' + 4 'Take an Interview' sorusu (PREP şablonuyla, ses kaydı analizi)", mins: "55 dk" },
        { tag: "Kelime & Analiz", text: "C1 bağlaç ve eşdizim tekrarı + günün tüm hatalarını Hata Defterine işle", mins: "40 dk" }
      ];
    } else if (phase === 3) {
      tasks = [
        { tag: "Reading", text: "Tam 30 dk Reading seti (Complete the Words + Daily + Academic) — hedef Module 1'de %85+ isabet", mins: "60 dk" },
        { tag: "Listening", text: "US/UK/AU aksanlarıyla 1.1x hızda 30 dk dinleme + anlamadığın cümleleri 3 kez gölgeleme", mins: "65 dk" },
        { tag: "Writing", text: "Zaman baskılı tam 23 dk Writing simülasyonu + son 2 dk proofreading (a/the, -s, zaman) denetimi", mins: "60 dk" },
        { tag: "Speaking", text: "Yorgunken 8 dk tam Speaking simülasyonu (7 Repeat + 4 Interview) + akıcılık & telaffuz eleştirisi", mins: "50 dk" },
        { tag: "Hata & C1", text: "Hata defterinden en zayıf soru tipine 30 dk ek çalışma + 15 C1 kalıp tekrarı", mins: "45 dk" }
      ];
    } else {
      const isMockDay = [49, 52, 54, 56].includes(dayNum);
      const isRestDay = dayNum === 60;
      if (isRestDay) {
        tasks = [
          { tag: "Dinlenme", text: "Ağır test çözme! Sadece 15 dk rahat bir İngilizce podcast/video dinle", mins: "15 dk" },
          { tag: "Şablon", text: "Email, Academic Discussion ve Interview giriş kalıplarına 10 dk göz gezdir", mins: "10 dk" },
          { tag: "Hazırlık", text: "Kimlik/Pasaport, sınav giriş belgesi, yol planı / bilgisayar kamera-mikrofon kontrolünü bitir", mins: "20 dk" },
          { tag: "Uyku", text: "Telefonu erken bırak, zihnini sakinleştir ve 22:30'da uyu. 28 Şubat senin günün!", mins: "8 saat" }
        ];
      } else if (isMockDay) {
        tasks = [
          { tag: "Tam Deneme", text: "90 dk aralıksız tam 2026 TOEFL iBT denemesi (Reading → Listening → Writing → Speaking)", mins: "95 dk" },
          { tag: "Skor Kaydı", text: "Bölüm puanlarını 'Puan & Senkron' sekmesine kaydet, hedefe kalan farkı gör", mins: "15 dk" },
          { tag: "Derin Analiz", text: "Yanlış yapılan HER sorunun kök nedenini analiz et ve tekrar çöz", mins: "75 dk" },
          { tag: "Speaking Revize", text: "Denemede zorlandığın 2 Interview sorusunu daha güçlü C1 kalıpla yeniden kaydet", mins: "30 dk" }
        ];
      } else {
        tasks = [
          { tag: "Nokta Atışı", text: "Son denemedeki en düşük bölümünden 2 yoğun zamanlı set çöz", mins: "70 dk" },
          { tag: "Hızlı Puan", text: "Complete the Words + Build a Sentence hız turu (hedef %90+ doğruluk)", mins: "45 dk" },
          { tag: "Speaking", text: "10 zor Listen & Repeat + 4 spontane Interview (0 saniye bekleme, akıcı başlangıç)", mins: "40 dk" },
          { tag: "Writing & Kalıp", text: "1 Email + 1 Academic Discussion yaz, 0 yazım hatası kontrolü yap + Hata Defteri tekrarı", mins: "55 dk" }
        ];
      }
    }

    return {
      day: dayNum,
      date: `Faz ${phase} • Modül ${dayNum} / 60`,
      phase,
      focus: bp.focus,
      tip: bp.tip,
      tasks
    };
  });
}

const PLAN_60_DAYS = build60DayPlan();

const HACKS_DATA = [
  {
    category: "general",
    badge: "EN KRİTİK 2026 SIRRI",
    title: "Adaptif Sınav (Module 1) Altın Kuralı",
    points: [
      "2026 TOEFL'da Reading ve Listening 2 aşamalı adaptiftir. 1. Modüldeki (Routing Module) performansın, 2. Modülde 'Kolay' mı yoksa 'Zor' mu soruları göreceğini belirler.",
      "Eğer 1. Modülde dikkatsiz hata yapıp Kolay 2. Modüle düşersen, 2. Modülü fullesen bile Band 5.5 (110) tavanına çıkamazsın!",
      "STRATEJİ: 1. Modülde çok dikkatli ve yüksek doğrulukla git. Hiçbir soruyu boş bırakma (yanlış doğruyu götürmez).",
      "Puanın artık 4 bölümün ortalamasıdır (1–6 Band). Bu harika bir haber: Örneğin Reading 5.5 + Writing 5.5 + Listening 5.0 + Speaking 5.0 = ortalama 5.25 → resmi yuvarlama ile **5.5 Band (106–113 puan)** demektir!"
    ]
  },
  {
    category: "reading",
    badge: "READING (~30 dk)",
    title: "Complete the Words (C-Test) & Kısa Metin Kısayolları",
    points: [
      "Complete the Words (yarı kelime tamamlama) puan toplamak için en hızlı bölümdür! İlk cümleyi mutlaka tam oku — konuyu o verir.",
      "Boşluktan önceki kelimeye bak: 'a / an / the' varsa isim gelir; 'to' varsa yalın fiil gelir; 'has / have / was / were' varsa -ed / V3 gelir; 'very / more' varsa sıfat/zarf gelir.",
      "Eksik kelimenin ilk yarısı verildiğinde sıklıkla şu son ekler çıkar: -tion, -ment, -ing, -ed, -ly, -al, -ive, -ity, -s/-es.",
      "Read in Daily Life (menü, e-posta, duyuru): Metni baştan sona çevirme! Önce sorudaki isim/tarih/ücret kelimesini bul, metinde gözünle tara.",
      "Read an Academic Passage (~200 kelime): Eski 700 kelimelik metinler yok! Aşırı uç kelimeler ('always, never, only, proves completely') içeren şıkların %85'i tuzaktır."
    ]
  },
  {
    category: "listening",
    badge: "LISTENING (~29 dk)",
    title: "Karşıyı Anlamakta Zorlananlar İçin 3 Aşamalı Kulak Açma + Sınav Taktikleri",
    points: [
      "KULAK AÇMA KISAYOLU (Her gün 30 dk): 1) 2 dakikalık sesi altyazısız dinle (ne kadar anlarsan). 2) İngilizce altyazıyı açıp tekrar dinle — kulağının yakalamadığı bağlantıları ('want to→wanna', 'did you→didja') gör. 3) Altyazıyı kapatıp konuşmacının yarım saniye arkasından sesli tekrar et (Shadowing). 2 haftada anlaman dramatik biçimde açılır!",
      "Listen & Choose a Response: Konuşmacı ne demek istiyor (niyet/ton)? Kayıtta geçen aynı kelimeleri birebir tekrarlayan şıklar genelde tuzaktır; doğru yanıt doğal bir tepkidir.",
      "Academic Talks & Announcements: Her kelimeyi yazmaya çalışma! Dinlemeyi kaçırırsın. Sadece kısaltma/sembol kullan: ↑ artar, ↓ azalır, → sebep-sonuç, ! önemli vurgu, ≠ zıtlık.",
      "Sinyal kelimelerini duyduğunda kalemini hazırla: 'However / Actually / The problem is / Surprisingly / What matters most is...' — soruların %80'i bu kelimelerden sonraki 10 saniyeden gelir!"
    ]
  },
  {
    category: "writing",
    badge: "WRITING (~23 dk)",
    title: "Build a Sentence, Email & Academic Discussion Şablonları",
    points: [
      "Build a Sentence (10 soru, ~6:50 dk): Her soruda 1 ekstra ÇELDİRİCİ kelime olur! Önce Özne + Ana Fiili eşleştir, sonra zaman/yer zarfını sona koy. Dolaylı soruda ('Could you tell me where the office IS?') düz cümle sırası kullanılır!",
      "Write an Email (7 dk): 90–130 kelime yeterlidir. Prompt'ta senden istenen 3 maddeyi mutlaka sırayla karşıla. Son 60 saniyeyi mutlaka 'a/the', tekil/çoğul '-s' ve yazım kontrolüne ayır.",
      "Academic Discussion (10 dk): 120–160 kelime hedefle. Tek bir net fikir savun, sınıftaki öğrencilerden birinin adını geçirip görüşüne ekleme/karşı çıkış yap, 1 somut örnek ver."
    ],
    templates: [
      {
        title: "Şablon 1: Write an Email (C1 Kibar & Net)",
        code: `Dear [Name / Sir or Madam / Professor LastName],

I hope this email finds you well. I am writing to [inquire about / request assistance with / inform you about] [konuyu 1 kısa cümlede özetle].

[1. İstenen Madde — Durum/Arka Plan]: Currently, [kısa detay ve tarih/bilgi ver].
[2. İstenen Madde — Asıl İstek veya Sorun]: Therefore, I would greatly appreciate it if you could [isteğini net belirt].
[3. İstenen Madde — Ek Soru veya Çözüm Önerisi]: Additionally, could you please confirm whether [ek soru veya alternatif seçenek]?

Thank you very much for your time and support. I look forward to hearing from you at your earliest convenience.

Best regards,
[Your Name]`
      },
      {
        title: "Şablon 2: Write for an Academic Discussion (140+ Kelime C1)",
        code: `In my view, [konu hakkındaki net duruşun] is significantly more beneficial in the long run. While [Öğrenci A'nın adı] raises a valid point regarding [A'nın fikri kısaca], this perspective overlooks a crucial factor: [senin asıl argümanın].

To illustrate this, [günlük hayattan veya mantıklı somut 1 örnek — 2 cümle]. If [kurumlar/insanlar] fail to prioritize [senin savunduğun şey], they may eventually face [olumsuz sonuç].

Furthermore, building on [Öğrenci B'nin adı]'s point, [destekleyici kısa ek avantaj]. Consequently, although there are minor drawbacks, the overall advantages clearly outweigh them.`
      }
    ]
  },
  {
    category: "speaking",
    badge: "SPEAKING (~8 dk)",
    title: "Hiç Konuşma Deneyimi Olmayanlar İçin 2026 Speaking Kısayolları",
    points: [
      "BÜYÜK AVANTAJ: 2026'da eski karmaşık okuma+dinleme+özet konuşma görevleri kalktı! Sadece 'Listen & Repeat' ve 'Take an Interview' var.",
      "Listen & Repeat Hilesi: Cümleyi tek tek kelimeler gibi değil, 3 anlamlı parça (chunk) gibi dinle. En çok puan kıran hata küçük kelimeleri ('a, an, the, in, on') veya sonundaki '-s / -ed' seslerini yutmaktır.",
      "Take an Interview (4 soru, hazırlık süresi YOK, her biri ~45 sn): İlk 2 saniyede panikleyip susma! Otomatik bir giriş kalıbı ezberle ('To be honest, I firmly believe that...'). Bu sana düşünmek için 3 saniye kazandırır.",
      "PREP Formülü ile 45 saniyeyi zahmetsiz doldur: P (Point - Fikir: 7 sn) → R (Reason - Neden: 12 sn) → E (Example - Somut/uydurma kişisel örnek: 20 sn) → P (Point - Kısa kapanış: 6 sn).",
      "Kendi kendine her gün 10 dakika ayna karşısında veya telefona kayıt alarak konuş. Hata yapmaktan korkma — TOEFL mükemmel aksan değil, ANLAŞILIRLIK ve AKICILIK puanlar!"
    ],
    templates: [
      {
        title: "Şablon 3: Take an Interview (45 sn PREP Akışı)",
        code: `[0-8 sn | Fikir + Zaman Kazandırıcı Giriş]
"To be honest, I definitely prefer / firmly believe that [cevap]."

[8-20 sn | Ana Neden]
"The primary reason is that [ana neden], which allows people to [fayda/sonuç]."

[20-38 sn | Somut Örnek — Gerçek olması şart değil!]
"For instance, just last month I experienced this myself when [kısa 2 cümlelik hikaye]. As a result, [ne oldu]."

[38-45 sn | Temiz Kapanış]
"So overall, that is why I think [fikri kısaca tekrar et]."`
      }
    ]
  }
];

// DRILL 1: Complete the Words (2026 Reading C-Test style)
// Each item has intro sentence + parts array where {pre, ans} is a gapped word
const COMPLETE_WORDS_DRILLS = [
  {
    topic: "Biyoloji — Şehirlerde Kuşların Şarkı Değişimi",
    intro: "Urban noise has dramatically altered the way many songbirds communicate in large cities.",
    tokens: [
      "Researchers ", { pre: "ha", ans: "ve" }, " discovered ", { pre: "th", ans: "at" },
      " birds living ", { pre: "ne", ans: "ar" }, " busy highways ", { pre: "si", ans: "ng" },
      " at higher pitches ", { pre: "th", ans: "an" }, " their rural ", { pre: "relat", ans: "ives" },
      ". This ", { pre: "adapta", ans: "tion" }, " helps their ", { pre: "voi", ans: "ces" },
      " cut through low-frequency ", { pre: "traf", ans: "fic" }, " sounds, ", { pre: "allow", ans: "ing" },
      " them to attract mates and defend territory."
    ]
  },
  {
    topic: "Psikoloji — Uyku ve Hafıza İlişkisi",
    intro: "Getting enough sleep is essential for converting short-term experiences into lasting memories.",
    tokens: [
      "During deep ", { pre: "sl", ans: "eep" }, ", the human ", { pre: "br", ans: "ain" },
      " replays neural ", { pre: "patt", ans: "erns" }, " recorded ", { pre: "thro", ans: "ughout" },
      " the day. ", { pre: "Stu", ans: "dents" }, " who rest ", { pre: "we", ans: "ll" },
      " after learning ", { pre: "n", ans: "ew" }, " material consistently ", { pre: "perf", ans: "orm" },
      " better on ", { pre: "ex", ans: "ams" }, " than those ", { pre: "w", ans: "ho" },
      " stay awake all night."
    ]
  },
  {
    topic: "Çevre Bilimi — Dikey Tarım (Vertical Farming)",
    intro: "As global urban populations expand, traditional agriculture faces severe land and water shortages.",
    tokens: [
      "Vertical farming ", { pre: "off", ans: "ers" }, " a promising ", { pre: "solu", ans: "tion" },
      " by growing ", { pre: "cr", ans: "ops" }, " indoors in ", { pre: "stac", ans: "ked" },
      " layers. Because ", { pre: "wa", ans: "ter" }, " is recycled ", { pre: "with", ans: "in" },
      " closed systems, ", { pre: "th", ans: "is" }, " method uses ", { pre: "sig", ans: "nificantly" },
      " less liquid ", { pre: "a", ans: "nd" }, " eliminates the ", { pre: "ne", ans: "ed" },
      " for chemical pesticides."
    ]
  },
  {
    topic: "Tarih — İlk Kütüphaneler",
    intro: "Long before the invention of the printing press, ancient civilizations collected written knowledge.",
    tokens: [
      "The famous ", { pre: "Lib", ans: "rary" }, " of Alexandria ", { pre: "st", ans: "ored" },
      " hundreds of ", { pre: "thou", ans: "sands" }, " of papyrus ", { pre: "scr", ans: "olls" },
      " covering science, ", { pre: "med", ans: "icine" }, ", and philosophy. ", { pre: "Schol", ans: "ars" },
      " traveled from ", { pre: "dis", ans: "tant" }, " regions to ", { pre: "st", ans: "udy" },
      " these rare ", { pre: "docu", ans: "ments" }, " and share ", { pre: "id", ans: "eas" },
      " across cultures."
    ]
  },
  {
    topic: "Teknoloji — Yapay Zeka ve Dil Öğrenimi",
    intro: "Modern speech recognition tools have transformed how learners practice foreign languages independently.",
    tokens: [
      "Instant feedback ", { pre: "ena", ans: "bles" }, " users to ", { pre: "iden", ans: "tify" },
      " pronunciation errors ", { pre: "bef", ans: "ore" }, " they become ", { pre: "perma", ans: "nent" },
      " habits. ", { pre: "Howe", ans: "ver" }, ", experts ", { pre: "empha", ans: "size" },
      " that daily ", { pre: "prac", ans: "tice" }, " and real ", { pre: "commun", ans: "ication" },
      " remain the ", { pre: "mo", ans: "st" }, " effective ", { pre: "wa", ans: "ys" },
      " to achieve true fluency."
    ]
  }
];

// DRILL 2: Build a Sentence (2026 Writing Task 1 — includes 1 distractor!)
const BUILD_SENTENCE_DRILLS = [
  {
    speakerA: "A: Are you coming to the study group this evening?",
    prefix: "B: I'm sorry, ",
    correct: ["I", "have", "to", "finish", "my", "project", "first"],
    distractor: "finishing",
    explanation: "'have to' kalıbından sonra fiil yalın (finish) gelir. 'finishing' çeldiricidir."
  },
  {
    speakerA: "A: Excuse me, I'm new on campus.",
    prefix: "A: Could you tell me ",
    correct: ["where", "the", "main", "library", "is", "located"],
    distractor: "does",
    explanation: "Dolaylı sorularda ('Could you tell me where...') soru devrik olmaz; özne + fiil sırası (the main library is) korunur."
  },
  {
    speakerA: "A: Why did Professor Adams cancel Friday's lecture?",
    prefix: "B: Because ",
    correct: ["she", "is", "attending", "a", "conference", "abroad"],
    distractor: "attended",
    explanation: "Yakın gelecek planı için Present Continuous ('is attending') kullanılır; 'attended' geçmiş zaman çeldiricisidir."
  },
  {
    speakerA: "A: How long have you been preparing for the exam?",
    prefix: "B: Actually, ",
    correct: ["I", "started", "studying", "two", "months", "ago"],
    distractor: "since",
    explanation: "'ago' geçmişte bitmiş bir başlangıç noktasını belirtir ('two months ago'). 'since' bu yapıda fazlalıktır."
  },
  {
    speakerA: "A: Do you think we should take the bus or walk?",
    prefix: "B: Since it's raining, ",
    correct: ["taking", "the", "bus", "would", "be", "much", "better"],
    distractor: "more",
    explanation: "'better' zaten karşılaştırmadır; önüne 'more' gelmez, 'much better' şeklinde güçlendirilir!"
  },
  {
    speakerA: "A: Did you receive my email about the deadline?",
    prefix: "B: Yes, ",
    correct: ["I", "will", "send", "you", "the", "report", "tomorrow"],
    distractor: "to",
    explanation: "'send someone something' yapısında 'you' önce geliyorsa 'to' kullanılmaz ('send you the report')."
  },
  {
    speakerA: "A: Why is the computer lab so crowded today?",
    prefix: "B: Everyone ",
    correct: ["is", "trying", "to", "submit", "their", "final", "essays"],
    distractor: "are",
    explanation: "'Everyone' her zaman tekil fiil ('is') alır; 'are' klasik TOEFL çeldiricisidir!"
  },
  {
    speakerA: "A: Would you recommend this history course?",
    prefix: "B: Definitely, ",
    correct: ["it", "is", "the", "most", "interesting", "class", "here"],
    distractor: "more",
    explanation: "'the' ile birlikte en üstünlük (superlative) için 'most interesting' kullanılır."
  },
  {
    speakerA: "A: I forgot to bring my student ID card.",
    prefix: "B: Without it, ",
    correct: ["you", "cannot", "borrow", "books", "from", "the", "desk"],
    distractor: "borrowing",
    explanation: "Modal fiillerden ('cannot') sonra fiil her zaman yalın ('borrow') gelir."
  },
  {
    speakerA: "A: When will the cafeteria renovation be completed?",
    prefix: "B: The manager said ",
    correct: ["that", "it", "should", "reopen", "next", "Monday"],
    distractor: "reopening",
    explanation: "'should' modal fiilinden sonra yalın fiil ('reopen') gelir."
  },
  {
    speakerA: "A: Why didn't Mark join us for lunch?",
    prefix: "B: He told me ",
    correct: ["he", "had", "already", "eaten", "an", "hour", "earlier"],
    distractor: "ate",
    explanation: "Past Perfect yapısında 'had' + V3 ('eaten') kullanılır; 'ate' V2 olduğu için yanlıştır."
  },
  {
    speakerA: "A: Is this seat taken?",
    prefix: "B: No, ",
    correct: ["please", "feel", "free", "to", "sit", "right", "here"],
    distractor: "sitting",
    explanation: "'feel free to + V1' kalıbı TOEFL günlük İngilizcesinde çok sık çıkar."
  }
];

// DRILL 3: Listen & Repeat (15 graded sentences)
const LISTEN_REPEAT_DRILLS = [
  { level: "Kolay (6 kelime)", context: "Kütüphane girişi", text: "The library closes at eight tonight.", chunks: "The library / closes / at eight tonight." },
  { level: "Kolay (7 kelime)", context: "Kafeterya duyurusu", text: "Please leave your tray near the exit.", chunks: "Please leave / your tray / near the exit." },
  { level: "Kolay (8 kelime)", context: "Ders programı", text: "Our biology lecture has been moved to room four.", chunks: "Our biology lecture / has been moved / to room four." },
  { level: "Kolay (8 kelime)", context: "Kampüs rehberi", text: "You can pick up your badge at reception.", chunks: "You can pick up / your badge / at reception." },
  { level: "Orta (9 kelime)", context: "Öğrenci işleri", text: "All first-year students must register before Friday afternoon.", chunks: "All first-year students / must register / before Friday afternoon." },
  { level: "Orta (10 kelime)", context: "Müze turu", text: "Photographs are allowed inside the gallery without using a flash.", chunks: "Photographs are allowed / inside the gallery / without using a flash." },
  { level: "Orta (10 kelime)", context: "Laboratuvar kuralı", text: "Make sure you wash your hands before touching the equipment.", chunks: "Make sure / you wash your hands / before touching the equipment." },
  { level: "Orta (11 kelime)", context: "Kariyer merkezi", text: "The workshop on writing resumes will start in ten minutes.", chunks: "The workshop / on writing resumes / will start in ten minutes." },
  { level: "Orta (11 kelime)", context: "Ulaşım bilgisi", text: "The campus shuttle bus arrives every twenty minutes near the gate.", chunks: "The campus shuttle bus / arrives every twenty minutes / near the gate." },
  { level: "Orta-Zor (12 kelime)", context: "Akademik danışman", text: "If you need extra time for the assignment, email your professor early.", chunks: "If you need extra time / for the assignment, / email your professor early." },
  { level: "Zor (13 kelime)", context: "Konferans salonu", text: "Participants who registered online should collect their printed schedules at the front desk.", chunks: "Participants who registered online / should collect their printed schedules / at the front desk." },
  { level: "Zor (14 kelime)", context: "Bilim müzesi", text: "The temporary exhibition on renewable energy will remain open until the end of March.", chunks: "The temporary exhibition / on renewable energy / will remain open / until the end of March." },
  { level: "Zor (15 kelime)", context: "Üniversite duyurusu", text: "Because the main auditorium is under repair, tonight's concert will take place in the courtyard.", chunks: "Because the main auditorium / is under repair, / tonight's concert / will take place in the courtyard." },
  { level: "İleri (16 kelime)", context: "Araştırma semineri", text: "Although the initial experiment produced unexpected results, the team decided to repeat it with better sensors.", chunks: "Although the initial experiment / produced unexpected results, / the team decided to repeat it / with better sensors." },
  { level: "İleri (17 kelime)", context: "Kütüphane arşivi", text: "Students who wish to access the rare manuscript collection must submit a written request at least two days ahead.", chunks: "Students who wish to access / the rare manuscript collection / must submit a written request / at least two days ahead." }
];

// DRILL 4: Speaking Interview (12 questions, 45s)
const INTERVIEW_DRILLS = [
  {
    category: "Günlük Yaşam",
    q: "Do you prefer studying alone in a quiet room or studying with a group of friends? Why?",
    tr: "Sessiz bir odada tek başına mı yoksa arkadaş grubuyla mı çalışmayı tercih edersin? Neden?",
    sample: "To be honest, I definitely prefer studying alone in a quiet environment. The primary reason is that it helps me concentrate deeply without unnecessary distractions, which allows me to absorb complex information much faster. For example, while preparing for my English exam recently, I tried studying with friends, and we ended up chatting for half the time. When I switched to studying solo with a timer, my productivity doubled. So overall, studying independently works far better for me."
  },
  {
    category: "Teknoloji",
    q: "How has your smartphone changed the way you learn new things in your daily life?",
    tr: "Akıllı telefonun günlük hayatında yeni şeyler öğrenme şeklini nasıl değiştirdi?",
    sample: "Actually, my smartphone has completely transformed how I learn every day. The main advantage is instant access to audio lessons, podcasts, and flashcards whenever I have a spare minute. For instance, instead of wasting thirty minutes on public transport, I now listen to English talks and practice repeating sentences right from my phone. Consequently, learning has become a continuous daily habit rather than something limited to a desk."
  },
  {
    category: "Eğitim",
    q: "What is one skill you wish schools taught more effectively, and why is it important?",
    tr: "Okulların daha etkili öğretmesini dilediğin bir beceri nedir ve neden önemlidir?",
    sample: "I firmly believe that schools should teach practical communication and speaking skills much more effectively. The main reason is that many students spend years memorizing grammar rules, yet they still freeze when they have to speak in real life. For example, I learned most of my English online on my own because traditional classes rarely focus on real conversation. Therefore, emphasizing active speaking early on would prepare students far better for global careers."
  },
  {
    category: "İş & Kariyer",
    q: "Would you rather have a job with a flexible schedule or a job with fixed hours and higher stability?",
    tr: "Esnek saatli bir işi mi yoksa sabit saatli ve daha istikrarlı bir işi mi tercih edersin?",
    sample: "Personally, I would choose a job with a flexible schedule over fixed hours. The key reason is that flexibility lets me work during my most productive hours and maintain a healthy work-life balance. For instance, I am much more focused early in the morning than late in the afternoon, so being able to structure my own day directly improves the quality of my work. Overall, autonomy makes me both happier and more efficient."
  },
  {
    category: "Şehir & Yaşam",
    q: "Do you think living in a big city offers more advantages than living in a small town?",
    tr: "Büyük bir şehirde yaşamanın küçük bir kasabaya göre daha fazla avantaj sunduğunu düşünüyor musun?",
    sample: "While small towns are certainly peaceful, I tend to believe that big cities offer far greater advantages, especially for young people. The primary reason is access to diverse career opportunities, libraries, cultural events, and modern infrastructure. For example, in a major city you can easily attend international workshops or network with professionals in your field, which is rarely possible in a small town. Thus, despite the traffic, big cities provide more room for growth."
  },
  {
    category: "Alışkanlıklar",
    q: "How do you usually stay motivated when you are working toward a difficult deadline?",
    tr: "Zor bir son teslim tarihine çalışırken motivasyonunu genellikle nasıl korursun?",
    sample: "Whenever I face a tough deadline, my favorite strategy is breaking the huge goal into small daily checklists. The reason this works is that looking at a massive target feels overwhelming, whereas checking off five small tasks every day creates steady momentum. For instance, right now I am following a structured sixty-day study schedule and tracking my streak every evening. Seeing visible progress keeps me disciplined even on tiring days."
  },
  {
    category: "Seyahat & Kültür",
    q: "If you could visit any country for a month to improve your English, where would you go and why?",
    tr: "İngilizceni geliştirmek için bir aylığına herhangi bir ülkeye gidebilseydin nereye giderdin ve neden?",
    sample: "If I had the chance, I would love to spend a month in Canada, particularly in Toronto. The main reason is that Canada is extremely multicultural, so I would hear clear North American English while also meeting friendly people from all around the world. For example, staying with a local host family and ordering coffee or asking for directions daily would force me to speak naturally. That kind of immersion would boost my confidence enormously."
  },
  {
    category: "Sosyal Medya",
    q: "Do you think short-form videos are helpful or harmful for people's attention spans?",
    tr: "Kısa videoların insanların odaklanma süresi için faydalı mı yoksa zararlı mı olduğunu düşünüyorsun?",
    sample: "In my opinion, short-form videos are mostly harmful to our attention spans if we consume them without limits. The primary reason is that they train the brain to expect constant entertainment every few seconds, making it harder to read long articles or listen to academic lectures. For example, whenever I scroll through short clips before studying, I find it much harder to focus for fifty minutes straight. So I try to avoid them until my daily tasks are finished."
  },
  {
    category: "Sağlık & Denge",
    q: "What do you do to relax and recharge after a very intense day of studying or working?",
    tr: "Çok yoğun bir çalışma gününün ardından dinlenmek ve yenilenmek için ne yaparsın?",
    sample: "After an intense day of studying, the best way for me to recharge is going for a brisk thirty-minute walk without looking at screens. The reason is that physical movement clears mental fatigue far better than just lying on the couch scrolling on my phone. For instance, last week I felt completely burned out in the evening, took a short walk in the fresh air, and came back feeling calm and ready to sleep well. Simple physical breaks truly reset my mind."
  },
  {
    category: "Karar Verme",
    q: "When making an important decision, do you rely more on advice from others or your own research?",
    tr: "Önemli bir karar verirken başkalarının tavsiyesine mi yoksa kendi araştırmana mı daha çok güvenirsin?",
    sample: "I usually combine both, though I rely slightly more on my own research before making the final call. The reason is that other people's advice is often shaped by their own fears or past experiences, which may not fit my exact situation. For example, before choosing my study plan, I listened to a couple of friends, then verified the official exam rules myself online. Gathering objective facts first gives me confidence in my choice."
  },
  {
    category: "Yapay Zeka",
    q: "Do you think AI tools will replace language teachers in the future, or just assist them?",
    tr: "Yapay zeka araçlarının gelecekte dil öğretmenlerinin yerini alacağını mı yoksa sadece onlara yardımcı olacağını mı düşünüyorsun?",
    sample: "I believe AI tools will assist language teachers rather than completely replace them. The main reason is that AI is fantastic for 24/7 practice, instant grammar checks, and pronunciation drills, yet human teachers provide empathy, accountability, and real emotional encouragement. For example, an app can correct my sentence structure in one second, while a human mentor notices when I am losing confidence. Therefore, combining both creates the strongest learning experience."
  },
  {
    category: "Hedefler",
    q: "Describe a recent challenge you faced and what you learned from handling it.",
    tr: "Yakın zamanda karşılaştığın bir zorluğu ve bununla başa çıkarken ne öğrendiğini anlat.",
    sample: "A major challenge I am currently facing is preparing for an advanced English exam in a very short timeframe without prior speaking experience. At first, I felt intimidated because listening to fast native speakers seemed overwhelming. However, I learned that breaking the challenge into a daily system—shadowing audio, using structured templates, and recording myself—turns fear into measurable progress. It taught me that consistent daily effort beats waiting for perfection."
  }
];

// DRILL 5: Writing Lab Prompts
const WRITING_PROMPTS = {
  email: [
    {
      title: "Email 1: Kütüphane Oda Rezervasyonu Değişikliği",
      prompt: "You reserved a group study room at the university library for Thursday at 3:00 PM, but two group members cannot attend at that time. Write an email to the library coordinator (Ms. Carter). In your email:\n• Explain why you need to change the reservation\n• Request a new time slot on Friday afternoon\n• Ask whether a whiteboard and projector are available in the new room."
    },
    {
      title: "Email 2: Profesörden Ek Süre Talebi",
      prompt: "You have a major research paper due next Monday for Professor Miller's sociology course, but you have been sick with the flu for the past three days. Write an email to Professor Miller. In your email:\n• Briefly explain your situation\n• Describe the progress you have already made on the paper\n• Politely request a 48-hour extension and confirm how you will submit it."
    },
    {
      title: "Email 3: Online Kurs Teknik Sorunu",
      prompt: "You recently paid for an online English preparation course, but the audio recordings in Module 2 do not load on your tablet. Write an email to Customer Support. In your email:\n• Describe the technical issue and which device you are using\n• Mention what steps you already tried to fix it\n• Request technical assistance or temporary access to downloadable audio files."
    },
    {
      title: "Email 4: Öğrenci Kulübü Etkinliği İçin Salon Talebi",
      prompt: "You are organizing a free weekend photography workshop for students. Write an email to the Campus Events Office. In your email:\n• Introduce the event and expected number of attendees\n• Request a suitable classroom for Saturday morning\n• Ask about any registration forms or rules you need to follow."
    },
    {
      title: "Email 5: Staj Başvurusu Takip E-postası",
      prompt: "Two weeks ago, you interviewed for a summer internship at a design company, and the interviewer (Mr. Brooks) said you would hear back within ten days. Write a polite follow-up email. In your email:\n• Thank him again for the interview\n• Reaffirm your strong interest in the position\n• Politely ask about the current timeline for the hiring decision."
    },
    {
      title: "Email 6: Kiralık Dairede Arıza Bildirimi",
      prompt: "The heating system in your student apartment stopped working properly last night, and the weather is very cold. Write an email to your building manager (Mr. Davis). In your email:\n• Clearly describe the problem and your apartment number\n• Explain when you are available to let a technician in\n• Ask when the repair can realistically be scheduled."
    }
  ],
  discussion: [
    {
      title: "Discussion 1: Üniversite Derslerinde Yapay Zeka Kullanımı",
      prompt: "Professor: Some universities strictly ban AI writing tools, while others encourage students to use them ethically as brainstorming aids. Should universities allow students to use AI tools for assignments?\n\n• Alex: AI should be banned because students stop learning how to think critically and write clearly on their own.\n• Maya: Completely banning AI is unrealistic since workplaces expect employees to use it; universities should teach responsible use instead."
    },
    {
      title: "Discussion 2: Haftada 4 Gün Çalışma Sistemi",
      prompt: "Professor: More companies are testing a four-day workweek with the same salary. Do you think moving to a four-day workweek is a positive change for society?\n\n• Liam: Yes, rested employees are far more focused and productive, and people get more time for family and health.\n• Sofia: Not every industry can afford it—hospitals, retail, and small businesses might struggle with higher staffing costs."
    },
    {
      title: "Discussion 3: Şehir Merkezinde Otomobil Yasağı",
      prompt: "Professor: To reduce pollution and traffic congestion, several cities are considering banning private cars from downtown areas. Do you support this policy?\n\n• Daniel: Definitely. Cleaner air, safer streets for pedestrians, and stronger public transit make cities much more livable.\n• Chloe: It could hurt local shops and create huge difficulties for elderly residents or people carrying heavy items."
    },
    {
      title: "Discussion 4: Online Eğitim vs. Yüz Yüze Eğitim",
      prompt: "Professor: Online university degrees have grown rapidly. Do you think online courses can be just as effective as traditional in-person classes?\n\n• Noah: Yes, online classes save commuting time, allow students to replay recorded lectures, and widen access globally.\n• Emma: In-person classrooms build real mentorship, spontaneous discussion, and discipline that screens simply cannot replace."
    },
    {
      title: "Discussion 5: Zorunlu Toplum Hizmeti",
      prompt: "Professor: Some high schools require students to complete 40 hours of unpaid community service before graduating. Should community service be mandatory?\n\n• Lucas: Yes, volunteering builds empathy and teaches teenagers real-world responsibility outside textbooks.\n• Mia: True volunteering should come from personal choice; forcing busy students who also work part-time can cause unnecessary stress."
    },
    {
      title: "Discussion 6: Uzay Araştırmalarına Bütçe Ayırmak",
      prompt: "Professor: Governments spend billions on space exploration while facing urgent environmental and healthcare needs on Earth. Is heavy investment in space justified?\n\n• Ethan: Absolutely—space research drives breakthroughs in satellites, weather forecasting, medicine, and clean energy.\n• Olivia: Fixing climate change, education, and poverty on Earth should take top priority before funding distant space missions."
    }
  ]
};

// VOCAB & C1 PHRASES (48 high-impact cards)
const VOCAB_CARDS = [
  // C1 Connectors
  { id: "v1", cat: "connector", en: "Consequently", tr: "Sonuç olarak / Dolayısıyla", ex: "Traffic increased sharply; consequently, air quality declined." },
  { id: "v2", cat: "connector", en: "Nevertheless", tr: "Buna rağmen / Yine de", ex: "The plan is costly; nevertheless, it offers long-term benefits." },
  { id: "v3", cat: "connector", en: "Furthermore", tr: "Bunun yanı sıra / Dahası", ex: "Furthermore, daily practice builds automatic speaking habits." },
  { id: "v4", cat: "connector", en: "Whereas", tr: "Oysa / Halbuki (karşılaştırma)", ex: "Urban areas offer more jobs, whereas small towns are quieter." },
  { id: "v5", cat: "connector", en: "Despite + Noun/V-ing", tr: "...-e rağmen", ex: "Despite having limited time, she achieved a remarkable score." },
  { id: "v6", cat: "connector", en: "In contrast", tr: "Bunun aksine", ex: "In contrast, traditional methods rely heavily on memorization." },
  { id: "v7", cat: "connector", en: "Therefore", tr: "Bu nedenle / Bundan dolayı", ex: "Therefore, investing in public transit is the smartest option." },
  { id: "v8", cat: "connector", en: "Although / Even though", tr: "...-e rağmen (+ tam cümle)", ex: "Although the test is adaptive, careful pacing keeps you calm." },
  { id: "v9", cat: "connector", en: "In addition to", tr: "...-e ek olarak", ex: "In addition to saving money, remote work reduces stress." },
  { id: "v10", cat: "connector", en: "Ultimately", tr: "Nihayetinde / Son tahlilde", ex: "Ultimately, consistent habits matter more than talent." },
  { id: "v11", cat: "connector", en: "Provided that", tr: "... şartıyla", ex: "AI helps learners, provided that they still think critically." },
  { id: "v12", cat: "connector", en: "Outweigh", tr: "Ağır basmak (avantaj/dezavantaj)", ex: "The long-term advantages clearly outweigh the minor drawbacks." },

  // Speaking Frames
  { id: "v13", cat: "speaking", en: "To be honest, I firmly believe that...", tr: "Dürüst olmak gerekirse ... olduğuna kesinlikle inanıyorum", ex: "To be honest, I firmly believe that daily shadowing works." },
  { id: "v14", cat: "speaking", en: "The primary reason is that...", tr: "Temel sebep şu ki...", ex: "The primary reason is that quiet rooms prevent distractions." },
  { id: "v15", cat: "speaking", en: "For instance, just last month...", tr: "Örneğin, daha geçen ay...", ex: "For instance, just last month I switched my study routine." },
  { id: "v16", cat: "speaking", en: "While some argue X, I tend to think Y", tr: "Bazıları X'i savunsa da ben Y diye düşünme eğilimindeyim", ex: "While some argue cities are stressful, I tend to think they offer more growth." },
  { id: "v17", cat: "speaking", en: "What matters most to me is...", tr: "Benim için en önemli olan şey...", ex: "What matters most to me is steady daily improvement." },
  { id: "v18", cat: "speaking", en: "As a result, ...", tr: "Sonuç olarak...", ex: "As a result, my listening comprehension improved noticeably." },
  { id: "v19", cat: "speaking", en: "So overall, that's why I feel...", tr: "Yani genel olarak bu yüzden ... hissediyorum", ex: "So overall, that's why I feel flexible hours are superior." },
  { id: "v20", cat: "speaking", en: "From my perspective...", tr: "Benim bakış açıma göre...", ex: "From my perspective, practical skills deserve more class time." },
  { id: "v21", cat: "speaking", en: "It enables people to...", tr: "İnsanların ... yapmasını mümkün kılar", ex: "It enables people to learn anywhere on their phones." },
  { id: "v22", cat: "speaking", en: "I'd much rather ... than ...", tr: "... yapmaktansa ... yapmayı çok daha fazla tercih ederim", ex: "I'd much rather study alone than sit in a noisy cafe." },
  { id: "v23", cat: "speaking", en: "On top of that, ...", tr: "Üstüne üstlük / Buna ek olarak...", ex: "On top of that, walking clears my head after studying." },
  { id: "v24", cat: "speaking", en: "Looking back, it taught me that...", tr: "Geriye dönüp baktığımda bana ... öğretti", ex: "Looking back, it taught me that small steps beat panic." },

  // High-Frequency Academic Words (Reading / C-Test / Listening)
  { id: "v25", cat: "academic", en: "Significant / Significantly", tr: "Önemli / Önemli ölçüde", ex: "Sleep significantly improves memory retention." },
  { id: "v26", cat: "academic", en: "Evidence", tr: "Kanıt / Bulgu (sayılamaz!)", ex: "Scientists found strong evidence supporting the theory." },
  { id: "v27", cat: "academic", en: "Crucial", tr: "Hayati / Çok kritik", ex: "Module 1 accuracy plays a crucial role in adaptive tests." },
  { id: "v28", cat: "academic", en: "Implement", tr: "Uygulamak / Hayata geçirmek", ex: "The city decided to implement a new recycling policy." },
  { id: "v29", cat: "academic", en: "Deteriorate", tr: "Kötüleşmek / Bozulmak", ex: "Without maintenance, old buildings deteriorate rapidly." },
  { id: "v30", cat: "academic", en: "Sustainable", tr: "Sürdürülebilir", ex: "Vertical farming offers a more sustainable food supply." },
  { id: "v31", cat: "academic", en: "Substantial", tr: "Hatırı sayılır / Büyük miktarda", ex: "The project required a substantial financial investment." },
  { id: "v32", cat: "academic", en: "Overlook", tr: "Gözden kaçırmak / İhmal etmek", ex: "This argument overlooks the hidden cost for small firms." },
  { id: "v33", cat: "academic", en: "Adapt / Adaptation", tr: "Uyum sağlamak / Uyarlama", ex: "Birds adapted their songs to noisy urban environments." },
  { id: "v34", cat: "academic", en: "Eliminate", tr: "Ortadan kaldırmak / Elemek", ex: "First, eliminate the distractor word in Build a Sentence." },
  { id: "v35", cat: "academic", en: "Emphasize", tr: "Vurgulamak", ex: "The professor emphasized the impact of climate shifts." },
  { id: "v36", cat: "academic", en: "Inevitable", tr: "Kaçınılmaz", ex: "Some degree of automation in offices is inevitable." },

  // Email Phrases
  { id: "v37", cat: "email", en: "I am writing to inquire about...", tr: "... hakkında bilgi almak için yazıyorum", ex: "I am writing to inquire about the Friday study room." },
  { id: "v38", cat: "email", en: "I would greatly appreciate it if you could...", tr: "... yapabilirseniz çok minnettar olurum", ex: "I would greatly appreciate it if you could grant a short extension." },
  { id: "v39", cat: "email", en: "Could you please confirm whether...", tr: "... olup olmadığını teyit edebilir misiniz?", ex: "Could you please confirm whether a projector is available?" },
  { id: "v40", cat: "email", en: "At your earliest convenience", tr: "Sizin için en uygun olan ilk zamanda", ex: "Please let me know at your earliest convenience." },
  { id: "v41", cat: "email", en: "I apologize for any inconvenience caused", tr: "Verdiğim rahatsızlık için özür dilerim", ex: "I apologize for any inconvenience caused by this change." },
  { id: "v42", cat: "email", en: "Thank you in advance for your assistance", tr: "Yardımınız için şimdiden teşekkür ederim", ex: "Thank you in advance for your time and assistance." },
  { id: "v43", cat: "email", en: "I am writing to bring to your attention...", tr: "Dikkatinize ... konusunu sunmak için yazıyorum", ex: "I am writing to bring to your attention a heating issue." },
  { id: "v44", cat: "email", en: "Please let me know if any further details are needed", tr: "Ek bilgi gerekirse lütfen bana bildirin", ex: "Please let me know if any further details are needed." },
  { id: "v45", cat: "email", en: "I look forward to hearing from you", tr: "Sizden haber bekliyorum", ex: "I look forward to hearing from you soon." },
  { id: "v46", cat: "email", en: "Due to unforeseen circumstances...", tr: "Öngörülemeyen koşullar nedeniyle...", ex: "Due to unforeseen circumstances, two teammates cannot attend." },
  { id: "v47", cat: "email", en: "Would it be possible to reschedule...", tr: "... tarihini yeniden planlamak mümkün müdür?", ex: "Would it be possible to reschedule our meeting to Friday?" },
  { id: "v48", cat: "email", en: "Best regards / Sincerely", tr: "Saygılarımla (kapanış)", ex: "Best regards, Emin" }
];
