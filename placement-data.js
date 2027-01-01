// 2026 TOEFL iBT — 5-Tier Progressive Placement Test Bank (60 Questions)
// Each test stays active until completed; finishing Tier N unlocks Tier N+1.
// Mistakes automatically feed targeted remediation tasks into upcoming lessons!

const SKILL_REMEDIATIONS = {
  reading_ctest: {
    label: "Complete the Words (Kök-Ek & Bağlam)",
    section: "Reading",
    drillTarget: "complete-words",
    taskText: "Telafi (Reading • Kök-Ek): 'Complete the Words' bölümünden 1 akademik paragrafı boşluk öncesi ipuçlarına (a/the/to/has) bakarak tamamla",
    mins: "15 dk"
  },
  reading_comprehension: {
    label: "Akademik Okuma & Çıkarım (Inference)",
    section: "Reading",
    drillTarget: "complete-words",
    taskText: "Telafi (Reading • Çıkarım): Kısa akademik metinlerde aşırı uç kelimeleri (always/never/only) eleyerek 1 metin analiz et",
    mins: "20 dk"
  },
  reading_vocab: {
    label: "Bağlamda Akademik Kelime & Eşdizim",
    section: "Reading",
    drillTarget: "vocab",
    taskText: "Telafi (Kelime • Akademik): Kelime & Kalıp sekmesinden 8 akademik kelimeyi örnek cümlesiyle sesli tekrar et",
    mins: "15 dk"
  },
  listening_response: {
    label: "Dinlemede Dolaylı Yanıt & Günlük Deyimler",
    section: "Listening",
    drillTarget: "listening",
    taskText: "Telafi (Listening • En İyi Yanıt): Sesli Listening > En İyi Yanıt'tan 4 soru çöz, kelime eşleşen tuzak şıkları ele",
    mins: "15 dk"
  },
  listening_detail: {
    label: "Duyuru & Diyaloglarda Detay / İstisna Takibi",
    section: "Listening",
    drillTarget: "listening",
    taskText: "Telafi (Listening • Detay): 1 Kampüs Diyaloğu veya Duyuruyu 0.95x hızda not sembolleriyle (↑ ↓ → ≠) dinle ve çöz",
    mins: "20 dk"
  },
  listening_academic: {
    label: "Akademik Konuşmada Ana Fikir & Bağlaç Sinyalleri",
    section: "Listening",
    drillTarget: "listening",
    taskText: "Telafi (Listening • Akademik): 1 Akademik Konuşmayı dinle, sonra transkripti açıp kaçırdığın 3 cümleyi sesli gölgele",
    mins: "20 dk"
  },
  writing_tenses: {
    label: "Fiil Zamanları & Özne-Fiil Uyumu",
    section: "Writing",
    drillTarget: "build-sentence",
    taskText: "Telafi (Writing • Zaman/Uyum): 'Build a Sentence' pratiğinden 5 soru çöz ve her soruda önce zaman çeldiricisini ele",
    mins: "15 dk"
  },
  writing_syntax: {
    label: "Cümle Dizimi, Dolaylı Soru & Yan Cümleler",
    section: "Writing",
    drillTarget: "build-sentence",
    taskText: "Telafi (Writing • Cümle Sırası): 'Build a Sentence' pratiğinde 41 sn sayaçla 6 soru çöz (özellikle dolaylı soru sırasına dikkat)",
    mins: "15 dk"
  },
  writing_connectors: {
    label: "C1 Bağlaçlar & Akademik Email/Tartışma Tonu",
    section: "Writing",
    drillTarget: "writing-lab",
    taskText: "Telafi (Writing • Bağlaç & Ton): Writing Lab'de 7 dk Email veya 10 dk Discussion yaz, en az 2 C1 bağlaç (however/consequently) kullan",
    mins: "20 dk"
  },
  speaking_articles: {
    label: "Listen & Repeat — Küçük Kelime (a/an/the) & Ek Hassasiyeti",
    section: "Speaking",
    drillTarget: "listen-repeat",
    taskText: "Telafi (Speaking • Birebir Tekrar): 'Listen & Repeat'ten 6 cümleyi metni görmeden tekrar et; a/an/the ve -s/-ed seslerini kontrol et",
    mins: "15 dk"
  },
  speaking_fluency: {
    label: "Mülakatta 45 sn Akıcı PREP Yapısı & C1 İfade",
    section: "Speaking",
    drillTarget: "interview",
    taskText: "Telafi (Speaking • Interview): 2 mülakat sorusuna 45 sn sayaçla PREP kalıbıyla cevap kaydet ve kendi sesini dinle",
    mins: "15 dk"
  }
};

const PLACEMENT_TIERS = [
  // ================= TIER 1: A2 / B1 BAŞLANGIÇ TEŞHİSİ =================
  {
    tier: 1,
    code: "Seviye Testi 1",
    levelLabel: "A2 – B1 Başlangıç Teşhisi",
    targetBand: "Hedef Eşik: Band 3.0 – 3.5",
    description: "Temel dinleme, günlük okuma, çekirdek gramer ve konuşma doğruluğunu ölçer. Bu testi bitirdiğinde 2. Seviye (B1+ Orta) testi açılır ve eksiklerin derslerine otomatik eklenir.",
    questions: [
      {
        id: "t1_1", section: "Reading", skillTag: "reading_ctest",
        prompt: "Complete the Word: 'Many students prefer studying in the lib____ because it is quiet.' Eksik harfler hangisidir?",
        options: ["rary", "raries", "ral", "rarian"], answer: 0,
        explanation: "'the' artikeli ve tekil yer bağlamı isim gerektirir: 'library' (lib + rary)."
      },
      {
        id: "t1_2", section: "Reading", skillTag: "reading_comprehension",
        prompt: "Kısa Duyuru: 'The campus bookstore will close at 4:00 PM on Friday for inventory. Online orders will still ship on Monday.' Bu duyuruya göre hangisi doğrudur?",
        options: [
          "Bookstore is closed all day on Monday.",
          "Online orders are canceled because of inventory.",
          "Students cannot visit the physical store after 4:00 PM on Friday.",
          "Inventory takes place every morning at 4:00 AM."
        ], answer: 2,
        explanation: "Mağaza Cuma 16:00'da kapanıyor; online siparişler Pazartesi gönderilmeye devam ediyor."
      },
      {
        id: "t1_3", section: "Reading", skillTag: "reading_vocab",
        prompt: "'Regular sleep plays a crucial role in improving memory.' Cümlede 'crucial' kelimesinin en yakın anlamı nedir?",
        options: ["expensive", "extremely important", "temporary", "confusing"], answer: 1,
        explanation: "'crucial' = hayati / son derece önemli ('extremely important'). TOEFL'da en sık çıkan akademik sıfatlardandır."
      },
      {
        id: "t1_4", section: "Listening", skillTag: "listening_response",
        audio: "Excuse me, do you know when the next campus bus arrives?",
        accent: "en-US",
        prompt: "Sesi dinle. Bu soruya en doğal yanıt hangisidir?",
        options: [
          "I think one comes every fifteen minutes.",
          "Yes, the bus is painted blue and white.",
          "No, I haven't bought my textbook yet.",
          "The driver lives near the university."
        ], answer: 0,
        explanation: "Otobüsün ne zaman geldiği soruluyor; 'her 15 dakikada bir geliyor' tek doğal cevaptır."
      },
      {
        id: "t1_5", section: "Listening", skillTag: "listening_detail",
        audio: "Attention students: today's biology lab has been moved from Room 104 to Room 212 because the sink in 104 is leaking. Please bring your lab coats as usual.",
        accent: "en-US",
        prompt: "Sesi dinle. Biyoloji laboratuvarı neden taşındı?",
        options: [
          "Room 104 was too small for the class.",
          "There is a water leak in Room 104.",
          "Students forgot to bring their lab coats.",
          "The professor preferred Room 212's projector."
        ], answer: 1,
        explanation: "'the sink in 104 is leaking' = 104 numaralı odadaki lavabo su sızdırıyor."
      },
      {
        id: "t1_6", section: "Listening", skillTag: "listening_academic",
        audio: "Honeybees communicate the location of flowers through a movement called the waggle dance. By changing the angle and duration of the dance, a bee tells the hive both the direction and distance of the food source.",
        accent: "en-US",
        prompt: "Sesi dinle. Arılar 'waggle dance' ile neyi bildirir?",
        options: [
          "When winter weather will begin.",
          "How many predators are near the hive.",
          "The direction and distance of food.",
          "Which flowers are poisonous."
        ], answer: 2,
        explanation: "'tells the hive both the direction and distance of the food source' açıkça cevabı veriyor."
      },
      {
        id: "t1_7", section: "Writing", skillTag: "writing_tenses",
        prompt: "Doğru cümleyi seç (Build a Sentence mantığı):",
        options: [
          "Everyone in our class are studying for the exam.",
          "Everyone in our class is studying for the exam.",
          "Everyone in our class studying for the exam.",
          "Everyone in our class have studying for the exam."
        ], answer: 1,
        explanation: "'Everyone' her zaman tekil fiil ('is') alır. 'are' en sık çıkan TOEFL çeldiricisidir."
      },
      {
        id: "t1_8", section: "Writing", skillTag: "writing_syntax",
        prompt: "A: 'I'm new here.' — B için gramer olarak doğru devam hangisidir?",
        options: [
          "Could you tell me where is the library?",
          "Could you tell me where the library is?",
          "Could you tell me where does the library?",
          "Could you tell me is where the library?"
        ], answer: 1,
        explanation: "Dolaylı sorularda ('Could you tell me where...') düz cümle sırası kullanılır: 'where the library is'."
      },
      {
        id: "t1_9", section: "Writing", skillTag: "writing_connectors",
        prompt: "Profesöre kibar bir e-posta yazarken hangi giriş cümlesi en uygundur?",
        options: [
          "Hey prof, give me more time for my homework.",
          "I am writing to respectfully request a short extension on Friday's essay.",
          "Why did you make the deadline so early?",
          "Write back fast because I need help."
        ], answer: 1,
        explanation: "TOEFL Email görevinde kibar ve net amaç cümlesi ('I am writing to...') yüksek puan getirir."
      },
      {
        id: "t1_10", section: "Speaking", skillTag: "speaking_articles",
        audio: "Please leave your backpack near the front desk before entering.",
        accent: "en-US",
        prompt: "Listen & Repeat doğruluğu: Sesi dinle ve duyduğun cümlenin BİREBİR doğru halini seç.",
        options: [
          "Please leave backpack near front desk before entering.",
          "Please leave your backpack near the front desk before entering.",
          "Please leaving your backpack near a front desk before enter.",
          "Please leave your backpacks near the front desk before entered."
        ], answer: 1,
        explanation: "Listen & Repeat görevinde 'your', 'the' gibi küçük kelimeleri ve '-ing' eklerini atlamamak hayati önem taşır."
      },
      {
        id: "t1_11", section: "Speaking", skillTag: "speaking_fluency",
        prompt: "Interview sorusu: 'Do you prefer studying alone or with friends?' Hazırlık süresi yokken en güçlü ilk 5 saniye açılışı hangisidir?",
        options: [
          "Uhh... wait... I don't know... maybe alone.",
          "Alone. Because quiet.",
          "To be honest, I definitely prefer studying alone because it helps me stay focused.",
          "Friends are good and alone is also good, both are same."
        ], answer: 2,
        explanation: "Otomatik C1 giriş kalıbı ('To be honest, I definitely prefer...') + net sebep hem akıcılık hem puan kazandırır."
      },
      {
        id: "t1_12", section: "Speaking", skillTag: "speaking_articles",
        prompt: "Aşağıdaki konuşma cümlelerinden hangisinde dilbilgisi ve tekil/çoğul hatası YOKTUR?",
        options: [
          "She go to the gym three time a week.",
          "She goes to the gym three times a week.",
          "She going to gym three times in week.",
          "She goes to a gym three time every weeks."
        ], answer: 1,
        explanation: "3. tekil şahıs '-s' ('goes') ve çoğul '-s' ('three times') konuşmada en çok puan kıran temel hatalardır."
      }
    ]
  },

  // ================= TIER 2: B1+ ORTA SEVİYE TESTİ =================
  {
    tier: 2,
    code: "Seviye Testi 2",
    levelLabel: "B1+ Orta Geçiş Testi",
    targetBand: "Hedef Eşik: Band 4.0",
    description: "Birinci testi geçtin! Bu aşamada daha hızlı dinleme, bağlaç mantığı, yarı-kelime tamamlama ve kampüs konuşma tuzakları devreye giriyor.",
    questions: [
      {
        id: "t2_1", section: "Reading", skillTag: "reading_ctest",
        prompt: "Complete the Word: 'The city invested heavily in public transit to redu__ traffic congestion.' Doğru tamamlama hangisidir?",
        options: ["ce", "ced", "cing", "ction"], answer: 0,
        explanation: "'to' + yalın fiil gelir: 'to reduce' (redu + ce)."
      },
      {
        id: "t2_2", section: "Reading", skillTag: "reading_comprehension",
        prompt: "Metin: 'Although vertical farms use 90% less water than open fields, their high electricity bills for LED lighting still limit what crops can be grown profitably.' Yazarın asıl vurgusu nedir?",
        options: [
          "Vertical farms waste too much water.",
          "LED lighting makes vertical farming completely impossible.",
          "Vertical farms save water, yet energy costs still restrict crop choices.",
          "Open fields are no longer needed for agriculture."
        ], answer: 2,
        explanation: "'Although' ile zıtlık kuruluyor: su tasarrufu büyük avantaj, ancak elektrik maliyeti ürün çeşitliliğini hâlâ sınırlıyor."
      },
      {
        id: "t2_3", section: "Reading", skillTag: "reading_vocab",
        prompt: "'Without regular maintenance, historic bridges deteriorate rapidly.' Burada 'deteriorate' ne anlama gelir?",
        options: ["become worse in quality", "grow taller", "attract more tourists", "cost less to insure"], answer: 0,
        explanation: "'deteriorate' = zamanla bozulmak / kötüleşmek."
      },
      {
        id: "t2_4", section: "Listening", skillTag: "listening_response",
        audio: "Would you mind if we pushed our study session back by thirty minutes?",
        accent: "en-GB",
        prompt: "Sesi dinle (UK aksanı). En doğal yanıt hangisidir?",
        options: [
          "No problem at all—starting at four-thirty actually suits me better.",
          "Please do not push the chairs back.",
          "Yes, thirty minutes is too short to walk home.",
          "I already studied thirty pages last night."
        ], answer: 0,
        explanation: "'push back by 30 minutes' = 30 dakika ertelemek. B şıkkı 'push' kelime tuzağıdır."
      },
      {
        id: "t2_5", section: "Listening", skillTag: "listening_detail",
        audio: "Good news, everyone. The deadline for the photography contest has been extended until Wednesday at noon. However, each student may still submit only two photographs, and edited AI images will not be accepted.",
        accent: "en-US",
        prompt: "Sesi dinle. Değişmeyen kural hangisidir?",
        options: [
          "The final submission deadline.",
          "The maximum number of photos each student can enter.",
          "The prize awarded to the first-place winner.",
          "The acceptance of AI-edited photos."
        ], answer: 1,
        explanation: "'However, each student may still submit only two photographs' — süre uzadı ama kişi başı 2 fotoğraf sınırı değişmedi."
      },
      {
        id: "t2_6", section: "Listening", skillTag: "listening_academic",
        audio: "Unlike most mammals, dolphins do not sleep with their entire brain shut down. Instead, they rest one half of the brain at a time while the other half stays awake to watch for predators and remind them to surface for air.",
        accent: "en-US",
        prompt: "Sesi dinle. Yunuslar neden beyinlerinin sadece yarısını uyutur?",
        options: [
          "Because ocean water is too noisy for deep sleep.",
          "So they can stay alert for danger and keep breathing at the surface.",
          "Because they only need ten minutes of rest per week.",
          "So they can hunt faster in total darkness."
        ], answer: 1,
        explanation: "'watch for predators and remind them to surface for air' = avcılara karşı tetikte kalmak ve nefes almak için yüzeye çıkmak."
      },
      {
        id: "t2_7", section: "Writing", skillTag: "writing_tenses",
        prompt: "Boşluğa doğru fiil kalıbını seç: 'By the time we arrived at the auditorium, the guest speaker ____ already ____.'",
        options: ["has / start", "had / started", "was / start", "did / started"], answer: 1,
        explanation: "Geçmişteki bir olaydan ('arrived') daha önce tamamlanmış eylem için Past Perfect ('had started') kullanılır."
      },
      {
        id: "t2_8", section: "Writing", skillTag: "writing_syntax",
        prompt: "Çeldirici olmadan gramerce kusursuz olan cümle hangisidir?",
        options: [
          "Taking the train would be more better than driving.",
          "Taking the train would be much better than driving.",
          "Take the train would be much better than drive.",
          "Taking the train would much better than driving."
        ], answer: 1,
        explanation: "'better' önüne 'more' gelmez; 'much better' ile pekiştirilir ve özne konumunda gerund ('Taking') kullanılır."
      },
      {
        id: "t2_9", section: "Writing", skillTag: "writing_connectors",
        prompt: "Boşluğa en doğru bağlacı seç: '____ the high cost of solar panels initially, they lower electricity bills significantly over ten years.'",
        options: ["Although", "Because", "Despite", "However"], answer: 2,
        explanation: "Boşluktan sonra tam cümle değil isim tamlaması ('the high cost...') geldiği için 'Despite' kullanılır ('Although' tam cümle ister!)."
      },
      {
        id: "t2_10", section: "Speaking", skillTag: "speaking_articles",
        audio: "All first-year students must register for the workshop before Friday afternoon.",
        accent: "en-US",
        prompt: "Listen & Repeat kontrolü: Hangi seçenek duyduğunla %100 aynıdır?",
        options: [
          "All first-year student must register for workshop before Friday afternoon.",
          "All first-year students must register for the workshop before Friday afternoon.",
          "All first-year students must registered for the workshop before Friday afternoon.",
          "All first-years students must register to the workshop before Friday."
        ], answer: 1,
        explanation: "Çoğul '-s' ('students'), yalın modal ('must register') ve 'for the workshop' birebir korunmalıdır."
      },
      {
        id: "t2_11", section: "Speaking", skillTag: "speaking_fluency",
        prompt: "Interview'da 45 saniyeyi akıcı doldurmak için PREP formülünün 3. adımı (E) ne olmalıdır?",
        options: [
          "Aşırı uzun ve ezberlenmiş felsefi tanımlar yapmak",
          "Fikrini destekleyen 2 cümlelik somut, kişisel bir örnek (Example) vermek",
          "Aynı cümleyi 3 kez farklı ses tonuyla tekrar etmek",
          "Süre dolsun diye 10 saniye bekleyip tek kelime söylemek"
        ], answer: 1,
        explanation: "PREP: Point (Fikir) → Reason (Neden) → Example (Somut Örnek, ~20 sn) → Point (Kapanış)."
      },
      {
        id: "t2_12", section: "Writing", skillTag: "writing_connectors",
        prompt: "Academic Discussion görevinde 10 dakikada yüksek puan almak için hangisi EN DOĞRU stratejidir?",
        options: [
          "Sadece profesörün sorusunu kelimesi kelimesine kopyalamak",
          "Net bir pozisyon seçip bir öğrencinin fikrine atıf yaparak kendi özgün neden + örneğini eklemek",
          "50 kelimelik tek bir kısa cümle yazıp çıkmak",
          "Konudan bağımsız ezber bir paragraf yapıştırmak"
        ], answer: 1,
        explanation: "Sınıf tartışmasına aktif katılım (öğrenciye atıf + yeni argüman + somut örnek) C1 puanının anahtarıdır."
      }
    ]
  },

  // ================= TIER 3: B2 SINAV STANDARDI TESTİ =================
  {
    tier: 3,
    code: "Seviye Testi 3",
    levelLabel: "B2 Sınav Standardı Testi",
    targetBand: "Hedef Eşik: Band 4.5",
    description: "Gerçek 2026 TOEFL iBT zorluğuna geçtin. Bu test farklı aksanları (US/UK/AU), dolaylı çıkarımları ve karmaşık cümle yapılarını ölçer.",
    questions: [
      {
        id: "t3_1", section: "Reading", skillTag: "reading_ctest",
        prompt: "Complete the Word: 'This adaptation helps songbirds cut through traffic noise, allow___ them to attract mates.' Doğru ek hangisidir?",
        options: ["ed", "ing", "s", "ance"], answer: 1,
        explanation: "Virgülden sonra gelen kısaltılmış sonuç yan cümlesi (participle clause) V-ing alır: 'allowing them to...'."
      },
      {
        id: "t3_2", section: "Reading", skillTag: "reading_comprehension",
        prompt: "Metin: 'Early historians assumed ancient trade routes existed solely for luxury goods like silk. Recent excavations of everyday pottery and salt containers, however, tell a far broader economic story.' Yazar 'everyday pottery' örneğini neden veriyor?",
        options: [
          "To prove silk was never traded in ancient times.",
          "To challenge the narrow view that ancient trade only involved luxury items.",
          "To show that ancient pottery was more expensive than silk.",
          "To argue that historians no longer trust archaeological excavations."
        ], answer: 1,
        explanation: "Sinyal kelime 'however': günlük çömlek ve tuz kapları, eski ticaretin sadece lüks mallarla sınırlı olmadığını kanıtlamak için veriliyor."
      },
      {
        id: "t3_3", section: "Reading", skillTag: "reading_vocab",
        prompt: "'The proposal overlooks a substantial hidden cost for rural clinics.' 'overlooks' ve 'substantial' ikilisinin en doğru karşılığı nedir?",
        options: [
          "carefully measures / tiny",
          "fails to notice / large and significant",
          "successfully eliminates / temporary",
          "publicly criticizes / fictional"
        ], answer: 1,
        explanation: "'overlook' = gözden kaçırmak, 'substantial' = hatırı sayılır / büyük."
      },
      {
        id: "t3_4", section: "Listening", skillTag: "listening_response",
        audio: "I wouldn't leave the visa paperwork until the last minute, if I were you—processing times have doubled this spring.",
        accent: "en-AU",
        prompt: "Sesi dinle (AU aksanı). Konuşmacının niyetine en uygun yanıt hangisidir?",
        options: [
          "Good point—I'll gather my documents and apply first thing tomorrow.",
          "Actually, I only waited one minute at the office.",
          "Yes, spring weather is usually warmer than winter.",
          "No, I haven't double-checked my paper yet."
        ], answer: 0,
        explanation: "Konuşmacı vize işlemlerini son dakikaya bırakmaması için uyarıyor; bunu dikkate alıp hemen başvuracağını söylemek doğru yanıttır."
      },
      {
        id: "t3_5", section: "Listening", skillTag: "listening_detail",
        audio: "Just a quick reminder about tomorrow's museum trip: the bus leaves the south gate at eight-fifteen sharp. Admission is covered by the department, though lunch is not included, so either pack food or bring cash since the museum cafe doesn't take student meal cards.",
        accent: "en-US",
        prompt: "Sesi dinle. Öğrencilerin neden yanlarında yiyecek veya nakit getirmesi gerekiyor?",
        options: [
          "The museum charges an extra admission fee at the door.",
          "The department does not pay for lunch and the cafe does not accept meal cards.",
          "The museum cafe is closed for renovation tomorrow.",
          "The bus does not stop until eight-fifteen in the evening."
        ], answer: 1,
        explanation: "Bilet ücreti bölümce karşılanıyor ama öğle yemeği dahil değil ve kafe öğrenci yemek kartını kabul etmiyor."
      },
      {
        id: "t3_6", section: "Listening", skillTag: "listening_academic",
        audio: "Many people believe that multitasking boosts efficiency. Yet cognitive studies show the human brain cannot truly focus on two demanding tasks simultaneously. Instead, it rapidly switches attention back and forth, and every switch carries a hidden time penalty called a switch cost.",
        accent: "en-GB",
        prompt: "Sesi dinle. Konuşmacıya göre 'switch cost' nedir?",
        options: [
          "The price of buying faster computers for office workers.",
          "The lost time and efficiency caused by rapidly shifting attention between tasks.",
          "A bonus gained when doing two complex tasks at once.",
          "A sleep disorder caused by working late."
        ], answer: 1,
        explanation: "Beyin iki zor işi aynı anda yapamaz; hızla geçiş yapar ve her geçişin gizli bir zaman maliyeti ('switch cost') vardır."
      },
      {
        id: "t3_7", section: "Writing", skillTag: "writing_tenses",
        prompt: "Koşul cümlesini (2nd Conditional) doğru tamamla: 'If cities ____ more in bike lanes, air pollution ____ noticeably.'",
        options: [
          "invest / would dropped",
          "invested / would decrease",
          "will invest / decreased",
          "investing / will decreases"
        ], answer: 1,
        explanation: "Varsayımsal durum (Type 2 Conditional): If + Past Simple ('invested'), ... would + V1 ('would decrease'). C1 Writing için altın kalıptır."
      },
      {
        id: "t3_8", section: "Writing", skillTag: "writing_syntax",
        prompt: "İki cümleyi C1 düzeyinde doğru birleştiren seçenek hangisidir?",
        options: [
          "The library, that was built in 1920, is closing for repairs.",
          "The library, which was built in 1920, is closing for repairs.",
          "The library, which built in 1920, is closing for repairs.",
          "The library what was built in 1920 is closing for repairs."
        ], answer: 1,
        explanation: "Virgüller arasındaki (non-defining) yan cümlede 'that' kullanılmaz, 'which' + edilgen ('was built') kullanılır."
      },
      {
        id: "t3_9", section: "Writing", skillTag: "writing_connectors",
        prompt: "İki cümle arasındaki sebep-sonuç ilişkisini en akademik şekilde kuran bağlaç hangisidir? 'Enrollment rose sharply this autumn; ____, the university hired four additional instructors.'",
        options: ["consequently", "whereas", "nevertheless", "despite"], answer: 0,
        explanation: "'consequently' = sonuç olarak / bu nedenle (sebep → sonuç). 'nevertheless' ve 'whereas' zıtlık bildirir."
      },
      {
        id: "t3_10", section: "Speaking", skillTag: "speaking_articles",
        audio: "Participants who registered online should collect their printed schedules at the front desk.",
        accent: "en-US",
        prompt: "Listen & Repeat (13 kelime): Duyduğun cümlenin eksiksiz halini seç.",
        options: [
          "Participants who register online should collect printed schedules at front desk.",
          "Participants who registered online should collect their printed schedules at the front desk.",
          "Participant who registered online should collected their printed schedule at the front desk.",
          "Participants who registered online should collect their printing schedules on the front desk."
        ], answer: 1,
        explanation: "Past '-ed' ('registered', 'printed'), iyelik ('their') ve 'at the front desk' birebir korunmalıdır."
      },
      {
        id: "t3_11", section: "Speaking", skillTag: "speaking_fluency",
        prompt: "Mülakatta zor ve soyut bir soru geldiğinde (ör. 'Should governments fund space exploration?') anında C1 dengeli giriş hangisidir?",
        options: [
          "Space is very big and rockets are fast, I like stars.",
          "While some argue that money should stay on Earth, I tend to believe space research brings vital technological benefits.",
          "I don't have any opinion about space, next question please.",
          "Governments maybe yes or maybe no, it is difficult."
        ], answer: 1,
        explanation: "'While some argue X, I tend to believe Y...' kalıbı hem soyut sorularda zaman kazandırır hem C1 yapı puanı verir."
      },
      {
        id: "t3_12", section: "Listening", skillTag: "listening_academic",
        audio: "Interestingly, urban heat islands are not caused solely by car exhaust. Dark asphalt roads and rooftops absorb solar radiation all afternoon and release it slowly after sunset, keeping downtown nights up to four degrees warmer than surrounding suburbs.",
        accent: "en-US",
        prompt: "Sesi dinle. Şehir merkezlerinin geceleri neden banliyölerden daha sıcak kaldığı açıklanıyor?",
        options: [
          "Because cars only drive downtown after sunset.",
          "Because dark surfaces absorb daytime heat and release it slowly at night.",
          "Because suburbs have more asphalt roads than city centers.",
          "Because solar radiation is stronger at midnight."
        ], answer: 1,
        explanation: "Koyu asfalt ve çatılar gün boyu güneş ısısını emer ve gün batımından sonra yavaşça geri salar."
      }
    ]
  },

  // ================= TIER 4: B2+ / C1 ADAPTİF ÜST MODÜL TESTİ =================
  {
    tier: 4,
    code: "Seviye Testi 4",
    levelLabel: "B2+ / C1 Adaptif Üst Modül Testi",
    targetBand: "Hedef Eşik: Band 5.0 (95–105)",
    description: "Burada 2026 TOEFL'ın zor 2. Modül (Hard Module) soruları düzeyinde ince anlam farkları, hızlı akademik dinleme ve C1 yazım kuralları ölçülür.",
    questions: [
      {
        id: "t4_1", section: "Reading", skillTag: "reading_ctest",
        prompt: "Complete the Word: 'Instant feedback enables learners to detect errors before they become perm_____ habits.' Doğru ek hangisidir?",
        options: ["anent", "ission", "itted", "anently"], answer: 0,
        explanation: "'habits' (isim) önünde sıfat gerekir: 'permanent' (perm + anent). '-anently' zarf olduğu için uymaz."
      },
      {
        id: "t4_2", section: "Reading", skillTag: "reading_comprehension",
        prompt: "Metin: 'Proponents of four-day workweeks cite pilot trials where output rose by 15%. Critics caution, however, that these voluntary trials overwhelmingly involved tech and consulting firms—sectors far easier to compress than emergency healthcare or retail.' Eleştirmenlerin temel itirazı nedir?",
        options: [
          "Output actually dropped by 15% in tech companies.",
          "Pilot studies may not generalize to industries requiring constant staffing.",
          "Healthcare workers already work four days a week.",
          "Tech companies should not be allowed to join pilot trials."
        ], answer: 1,
        explanation: "Denemeler çoğunlukla teknoloji/danışmanlık firmalarında yapıldı; sağlık ve perakende gibi sürekli personel gerektiren sektörlere genellenemeyebilir."
      },
      {
        id: "t4_3", section: "Reading", skillTag: "reading_vocab",
        prompt: "'The committee concluded that the policy's long-term benefits clearly outweigh its initial administrative hurdles.' Bu cümle ne ifade eder?",
        options: [
          "Administrative costs make the policy too risky to pass.",
          "Long-term advantages are greater than the early operational difficulties.",
          "Initial hurdles were completely ignored by the committee.",
          "The policy has no administrative requirements at all."
        ], answer: 1,
        explanation: "'outweigh' = ağır basmak; 'hurdles' = engeller/zorluklar."
      },
      {
        id: "t4_4", section: "Listening", skillTag: "listening_response",
        audio: "Did you catch the subtle shift in Dr. Lin's argument during the Q&A? She basically walked back her earlier claim about battery lifespan.",
        accent: "en-US",
        prompt: "Sesi dinle. 'walked back her earlier claim' ifadesine en doğru tepki hangisidir?",
        options: [
          "Yeah, I noticed she softened her position once someone asked about cold climates.",
          "Yes, she walked back to her office right after the lecture.",
          "No, my phone battery lasted through the whole session.",
          "I didn't know Dr. Lin runs marathons."
        ], answer: 0,
        explanation: "'walk back a claim' = önceki iddiasından geri adım atmak / yumuşatmak. B şıkkı 'walk back' kelime tuzağıdır."
      },
      {
        id: "t4_5", section: "Listening", skillTag: "listening_detail",
        audio: "A quick update for research assistants: starting next month, reimbursement claims over two hundred dollars require pre-approval from the lab director—not just a receipt after the purchase. Smaller supply purchases under two hundred can still be filed with standard receipts.",
        accent: "en-GB",
        prompt: "Sesi dinle. 250 dolarlık bir laboratuvar ekipmanı alacak bir asistan ne yapmalıdır?",
        options: [
          "Buy it first and submit the standard receipt afterward.",
          "Obtain prior approval from the lab director before buying it.",
          "Split the purchase into two separate receipts without asking.",
          "Wait until the end of the semester for reimbursement."
        ], answer: 1,
        explanation: "200 dolar üzeri harcamalar artık satın almadan ÖNCE laboratuvar müdürünün ön onayını ('pre-approval') gerektiriyor."
      },
      {
        id: "t4_6", section: "Listening", skillTag: "listening_academic",
        audio: "When biologists reintroduced wolves to Yellowstone in 1995, they expected elk numbers to drop. What stunned researchers was a cascading chain reaction: with elk avoiding open riverbanks, willow trees regrew, beavers returned to build dams, and even the physical course of rivers stabilized—a phenomenon known as a trophic cascade.",
        accent: "en-US",
        prompt: "Sesi dinle. Araştırmacıları en çok şaşırtan bulgu neydi?",
        options: [
          "Wolves refused to hunt elk near riverbanks.",
          "A single top predator triggered indirect changes all the way down to plant growth and river shape.",
          "Beavers forced wolves out of the park within two years.",
          "Willow trees died out after elk populations declined."
        ], answer: 1,
        explanation: "'cascading chain reaction' (trophic cascade): tek bir avcının geri dönüşü geyik davranışını, bitki örtüsünü, kunduzları ve hatta nehir yatağını zincirleme değiştirdi."
      },
      {
        id: "t4_7", section: "Writing", skillTag: "writing_tenses",
        prompt: "Hatasız akademik cümleyi seç:",
        options: [
          "The number of remote workers have risen sharply since 2020.",
          "The number of remote workers has risen sharply since 2020.",
          "A number of remote workers has been rise sharply since 2020.",
          "The number of remote worker has risen sharply since 2020."
        ], answer: 1,
        explanation: "'The number of + çoğul isim' her zaman TEKİL fiil ('has risen') alır! ('A number of' ise çoğul alır — klasik C1 gramer tuzağı)."
      },
      {
        id: "t4_8", section: "Writing", skillTag: "writing_syntax",
        prompt: "C1 düzeyinde devrik (inversion) vurgu yapısını doğru kullanan cümle hangisidir?",
        options: [
          "Not only the policy reduces waste, but it also cuts costs.",
          "Not only does the policy reduce waste, but it also cuts costs.",
          "Not only reduces the policy waste, but also cuts costs.",
          "Not only did the policy reduces waste, but it also cuts costs."
        ], answer: 1,
        explanation: "'Not only' cümle başına gelince yardımcı fiil başa çekilir: 'Not only does the policy reduce...'."
      },
      {
        id: "t4_9", section: "Writing", skillTag: "writing_connectors",
        prompt: "Resmi bir e-postada 'ek bilgi gerekirse haber verin' anlamını en doğal C1 İngilizcesiyle veren ifade hangisidir?",
        options: [
          "Tell me if you want more infos.",
          "Please let me know should any further details be required.",
          "Give me message for extra information please.",
          "Ask me again if not enough."
        ], answer: 1,
        explanation: "'information' sayılamaz ('infos' yanlıştır!). 'Please let me know should any further details be required' kusursuz C1 resmi tondur."
      },
      {
        id: "t4_10", section: "Speaking", skillTag: "speaking_articles",
        audio: "Because the main auditorium is under repair, tonight's concert will take place in the courtyard.",
        accent: "en-US",
        prompt: "Listen & Repeat (15 kelime): Birebir doğru olan seçeneği bul.",
        options: [
          "Because main auditorium is under repairs, tonight concert will take place in courtyard.",
          "Because the main auditorium is under repair, tonight's concert will take place in the courtyard.",
          "Because the main auditorium was under repair, tonight's concert would take place at the courtyard.",
          "Because a main auditorium is under repair, tonight's concerts will take place in the courtyard."
        ], answer: 1,
        explanation: "'under repair' (tekil), 'tonight's concert' (iyelik -s) ve 'in the courtyard' detayları tam eşleşmelidir."
      },
      {
        id: "t4_11", section: "Speaking", skillTag: "speaking_fluency",
        prompt: "Konuşma sırasında aradığın bir İngilizce kelimeyi anlık unutursan (ör. 'biodegradable'), Band 5.5 için en doğru hamle nedir?",
        options: [
          "5 saniye susup o kelimeyi hatırlamaya çalışmak",
          "Türkçesini söyleyip geçmek",
          "Duraklamadan basit kelimelerle tarif edip akışı sürdürmek ('materials that break down naturally in soil')",
          "Cümleyi yarım bırakıp konuyu tamamen değiştirmek"
        ], answer: 2,
        explanation: "Paraphrasing (başka kelimelerle akıcı tarif) C1/C2 konuşmacı özelliğidir; uzun sessizlik ise puanı sert düşürür."
      },
      {
        id: "t4_12", section: "Reading", skillTag: "reading_vocab",
        prompt: "'Although the preliminary results appear promising, researchers emphasize that the sample size remains too modest to draw definitive conclusions.' Burada 'preliminary' ve 'modest' sırasıyla ne demektir?",
        options: [
          "final / enormous",
          "early-stage / relatively small",
          "incorrect / expensive",
          "secret / famous"
        ], answer: 1,
        explanation: "'preliminary' = ön / ilk aşama; 'modest' (örneklem bağlamında) = mütevazı / nispeten küçük."
      }
    ]
  },

  // ================= TIER 5: C1+ / BAND 5.5–6.0 HEDEF FİNAL TEŞHİSİ =================
  {
    tier: 5,
    code: "Seviye Testi 5 (Final)",
    levelLabel: "C1+ / Band 5.5–6.0 Hedef Testi",
    targetBand: "Hedef Eşik: Band 5.5+ (106–120)",
    description: "Zirve seviyesi! Bu testte %85+ (10–12 doğru) yapabiliyorsan 110 / Band 5.5 hedefine gerçekten yaklaştın demektir.",
    questions: [
      {
        id: "t5_1", section: "Reading", skillTag: "reading_ctest",
        prompt: "Complete the Word: 'Archaeologists found compelling evid____ that coastal trade networks were far more resilient than previously thought.'",
        options: ["ence", "ences", "ent", "ently"], answer: 0,
        explanation: "'evidence' sayılamayan isimdir ('evidences' YANLIŞ!) — 'compelling evidence' C1 akademik eşdizimidir."
      },
      {
        id: "t5_2", section: "Reading", skillTag: "reading_comprehension",
        prompt: "Metin: 'While desalination plants reliably turn seawater into drinking water, critics point to concentrated brine discharge that can suffocate seabed ecosystems. Newer zero-liquid-discharge prototypes recover commercial minerals like magnesium from that brine—potentially turning an ecological liability into an industrial asset.' Yazarın yeni prototiplere yaklaşımı nasıldır?",
        options: [
          "Cautiously optimistic about converting waste into value.",
          "Completely dismissive because mineral recovery is impossible.",
          "Convinced that seabed ecosystems are unaffected by brine.",
          "Opposed to all forms of seawater desalination."
        ], answer: 0,
        explanation: "'potentially turning an ecological liability into an industrial asset' — 'potentially' temkinli ama olumlu (cautiously optimistic) bir ton gösterir."
      },
      {
        id: "t5_3", section: "Reading", skillTag: "reading_vocab",
        prompt: "'The museum's decision to digitize fragile manuscripts was hailed as a pragmatic compromise between preservation and public access.' 'pragmatic' kelimesinin bağlamdaki anlamı nedir?",
        options: ["unrealistic and idealistic", "practical and realistic", "controversial and illegal", "slow and outdated"], answer: 1,
        explanation: "'pragmatic' = pratik, gerçekçi ve çözüm odaklı."
      },
      {
        id: "t5_4", section: "Listening", skillTag: "listening_response",
        audio: "I hate to rain on your parade, Sam, but if we don't trim at least four slides, we'll definitely run over the twelve-minute cap.",
        accent: "en-US",
        prompt: "Sesi dinle. 'hate to rain on your parade' deyimine en doğal C1 yanıtı hangisidir?",
        options: [
          "Fair enough—let's cut the redundant background charts and keep the core findings.",
          "Don't worry, I brought an umbrella in case it rains during the parade.",
          "Actually, twelve hats should be plenty for the team.",
          "Yes, I love running outside for twelve minutes."
        ], answer: 0,
        explanation: "'rain on someone's parade' = hevesini kırmak / keyifli plana gerçekçi bir engel hatırlatmak. B şıkkı kelime tuzağıdır."
      },
      {
        id: "t5_5", section: "Listening", skillTag: "listening_detail",
        audio: "Please note that while the grant covers round-trip economy airfare and conference registration, lodging is capped at one hundred eighty dollars per night, and any meal receipts that include alcohol will be rejected automatically by accounting.",
        accent: "en-AU",
        prompt: "Sesi dinle. Hangi harcama muhasebe tarafından OTOMATİK reddedilir?",
        options: [
          "An economy round-trip flight booked three weeks early.",
          "A hotel room costing one hundred sixty dollars per night.",
          "A dinner receipt that includes a glass of wine.",
          "Conference registration paid by personal credit card."
        ], answer: 2,
        explanation: "Alkol içeren yemek fişleri ('any meal receipts that include alcohol') muhasebe tarafından otomatik reddedilir."
      },
      {
        id: "t5_6", section: "Listening", skillTag: "listening_academic",
        audio: "Behavioral economists use the term 'status quo bias' to describe our strong preference for keeping things as they currently are, even when switching clearly benefits us. A famous illustration comes from organ donation: countries where citizens are automatically enrolled unless they opt out achieve donation rates above ninety percent, whereas otherwise similar nations requiring active opt-in often hover below thirty percent.",
        accent: "en-GB",
        prompt: "Sesi dinle. Organ bağışı örneği hangi psikolojik kavramı kanıtlamak için veriliyor?",
        options: [
          "People strongly resist default policies even when they are beneficial.",
          "Default settings exert enormous influence because people tend to stick with the status quo.",
          "Citizens in opt-in countries care less about healthcare than others.",
          "Financial rewards are the only way to increase donation rates."
        ], answer: 1,
        explanation: "'status quo bias' = mevcut varsayılan durumu değiştirmeme eğilimi; bu yüzden varsayılan katılım (opt-out) oranları %90 üzerine çıkarıyor."
      },
      {
        id: "t5_7", section: "Writing", skillTag: "writing_tenses",
        prompt: "Karışık/Geçmiş Koşul (3rd Conditional) cümlesini doğru tamamla: 'Had the team tested the sensors earlier, they ____ the calibration flaw before launch.'",
        options: [
          "would have detected",
          "will detect",
          "would detected",
          "had detect"
        ], answer: 0,
        explanation: "Devrik 3. tip koşul ('Had the team tested...') devamında 'would have + V3' ('would have detected') alır — tam C1/C2 yapısı!"
      },
      {
        id: "t5_8", section: "Writing", skillTag: "writing_syntax",
        prompt: "Aşağıdakilerden hangisi 'dangling modifier' (özne uyuşmazlığı) hatası İÇERMEZ?",
        options: [
          "Walking through the archive, several rare maps caught my eye.",
          "Walking through the archive, I noticed several rare maps.",
          "After finishing the experiment, the lab bench was cleaned immediately.",
          "Exhausted from the long lecture, the bus finally arrived."
        ], answer: 1,
        explanation: "Virgülden hemen sonra gelen özne, baştaki eylemi yapan kişi olmalıdır ('Walking..., I noticed...'). Haritalar veya otobüs yürüyemez/yorulamaz!"
      },
      {
        id: "t5_9", section: "Writing", skillTag: "writing_connectors",
        prompt: "Academic Discussion'da karşıt görüşü zarifçe teslim edip kendi argümanına dönmek için en güçlü C1 yapı hangisidir?",
        options: [
          "Alex is totally wrong and doesn't understand anything.",
          "Granted, Alex highlights a legitimate short-term concern; nonetheless, the structural benefits in the long run are far more compelling.",
          "Alex said something good and I also think another thing.",
          "Because Alex is right, therefore I disagree completely."
        ], answer: 1,
        explanation: "'Granted, ...; nonetheless, ...' kalıbı hem akademik olgunluk hem C1 söylem akışı (discourse cohesion) puanı getirir."
      },
      {
        id: "t5_10", section: "Speaking", skillTag: "speaking_articles",
        audio: "Although the initial experiment produced unexpected results, the team decided to repeat it with better sensors.",
        accent: "en-US",
        prompt: "Listen & Repeat (16 kelime • İleri): Birebir doğru olan seçeneği seç.",
        options: [
          "Although initial experiment produced unexpected result, team decided to repeat with better sensors.",
          "Although the initial experiment produced unexpected results, the team decided to repeat it with better sensors.",
          "Although the initial experiments produce unexpected results, the team decides to repeat it with best sensors.",
          "Although the initial experiment produced unexpected results, the team decided repeating it with better sensors."
        ], answer: 1,
        explanation: "'the initial experiment', 'results' (çoğul), 'decided to repeat it' ve 'better sensors' eksiksiz olmalıdır."
      },
      {
        id: "t5_11", section: "Speaking", skillTag: "speaking_fluency",
        prompt: "Band 5.5–6.0 Speaking için aşağıdaki alışkanlıklardan hangisi EN KRİTİKTİR?",
        options: [
          "Amerikan aksanını kusursuz taklit etmek için her kelimede yavaşlamak",
          "Doğal hız, net vurgu/tonlama, sıfır uzun duraklama ve somut örnekle desteklenmiş tutarlı fikir akışı",
          "Anlamını tam bilmediğin 10 nadir akademik kelimeyi rastgele cümleye sokmak",
          "Her soruya 15 saniye konuşup sessizce beklemek"
        ], answer: 1,
        explanation: "ETS puanlaması aksan değil; anlaşılırlık (intelligibility), doğal akıcılık, doğru dilbilgisi ve soruyla alakalı gelişmiş içerik arar."
      },
      {
        id: "t5_12", section: "Listening", skillTag: "listening_academic",
        audio: "We often picture medieval guilds as conservative groups that blocked innovation. Yet recent economic histories suggest that by standardizing apprenticeships and sharing technical secrets across cities, many guilds actually accelerated the spread of complex craftsmanship.",
        accent: "en-US",
        prompt: "Sesi dinle. Yeni ekonomi tarihçileri ortaçağ loncaları (guilds) hakkında ne öne sürüyor?",
        options: [
          "They completely prevented skilled crafts from spreading between cities.",
          "Contrary to stereotype, they often helped spread technical skills through structured apprenticeships.",
          "They refused to train apprentices outside major capital cities.",
          "They abolished all craftsmanship standards to lower prices."
        ], answer: 1,
        explanation: "Klişenin aksine ('We often picture... Yet recent histories suggest...'), çıraklık standartları ve bilgi paylaşımı sayesinde teknik becerilerin yayılmasını hızlandırdılar."
      }
    ]
  }
];
