// 2026 TOEFL iBT Authentic Listening Test Bank
// All 4 official 2026 task types:
// 1. Listen and Choose a Response (8 items)
// 2. Listen to a Conversation (3 multi-speaker sets × 3 questions = 9 items)
// 3. Listen to an Announcement (3 campus sets × 3 questions = 9 items)
// 4. Listen to an Academic Talk (3 academic lectures × 4 questions = 12 items)

const LISTENING_BANK = {
  responses: [
    {
      id: "lr_q1",
      level: "Temel",
      accent: "en-US",
      speaker: "Student",
      script: "Did you already hand in your psychology paper, or are you still editing the conclusion?",
      options: [
        "I turned it in online about ten minutes ago.",
        "Yes, the psychology building is near the library.",
        "I prefer reading papers on my tablet.",
        "The professor gave us a very interesting lecture."
      ],
      answer: 0,
      explanation: "'hand in' = teslim etmek ('turn in' ile eş anlamlı). B şıkkı sadece 'psychology' kelimesini tekrarlayan klasik TOEFL kelime tuzağıdır."
    },
    {
      id: "lr_q2",
      level: "Temel",
      accent: "en-US",
      speaker: "Librarian",
      script: "I'm afraid all the quiet study rooms on the third floor are booked until five o'clock.",
      options: [
        "Great, I'll reserve room three for two o'clock then.",
        "Oh, no problem—is there an open table in the basement area?",
        "Yes, I already returned those five books yesterday.",
        "No, I don't think the library closes on Sundays."
      ],
      answer: 1,
      explanation: "Görevli 3. kattaki odaların saat 5'e kadar dolu olduğunu söylüyor. En doğal yanıt alternatif bir yer sormaktır. C şıkkı 'booked (rezerve)' ile 'books (kitaplar)' ses benzerliği tuzağıdır!"
    },
    {
      id: "lr_q3",
      level: "Orta",
      accent: "en-GB",
      speaker: "Colleague",
      script: "Would you mind if we pushed tomorrow's presentation back by an hour so I can double-check the slides?",
      options: [
        "Actually, I'm completely free until noon, so that works fine.",
        "Please don't push the desk back against the wall.",
        "Yes, the presentation lasted almost two hours.",
        "I already checked the slides last semester."
      ],
      answer: 0,
      explanation: "'push back by an hour' = 1 saat ertelemek. B şıkkı 'push back' ifadesini gerçek anlamıyla (itmek) kullanan tuzaktır."
    },
    {
      id: "lr_q4",
      level: "Orta",
      accent: "en-US",
      speaker: "Professor",
      script: "You don't happen to have an extra copy of the lab schedule on you, do you?",
      options: [
        "No, the chemistry lab wasn't scheduled to happen today.",
        "Let me check my backpack—I think I printed two this morning.",
        "Yes, I copied my notes from the whiteboard.",
        "The extra credit assignment is due on Friday."
      ],
      answer: 1,
      explanation: "'Do you happen to have X on you?' = 'Üzerinde/yanında X var mı acaba?' diye kibarca sormaktır. En doğal cevap çantasına bakacağını söylemektir."
    },
    {
      id: "lr_q5",
      level: "Orta",
      accent: "en-AU",
      speaker: "Friend",
      script: "How come the campus coffee shop is closed in the middle of the afternoon?",
      options: [
        "I usually take the bus to come to campus.",
        "I'd love a medium iced coffee, thanks.",
        "They put a sign up saying the espresso machine broke down.",
        "It's located right across from the bookstore."
      ],
      answer: 2,
      explanation: "'How come...?' = 'Neden / Nasıl oluyor da...?' demektir. Doğru yanıt kapanma sebebini açıklar."
    },
    {
      id: "lr_q6",
      level: "İleri",
      accent: "en-US",
      speaker: "Advisor",
      script: "I wouldn't wait until the last week of the term to apply for the summer internship, if I were you.",
      options: [
        "You're right—I'll gather my references and submit it this week.",
        "Actually, I waited nearly twenty minutes outside your office.",
        "No, I haven't decided where to go on summer vacation yet.",
        "I think the term ends sometime in late May."
      ],
      answer: 0,
      explanation: "'I wouldn't wait..., if I were you' = 'Senin yerinde olsam son haftaya bırakmam' (tavsiye/uyarı). Doğru yanıt tavsiyeyi kabul edip erken başvuracağını söylemektir."
    },
    {
      id: "lr_q7",
      level: "İleri",
      accent: "en-GB",
      speaker: "Classmate",
      script: "Honestly, I had a hard time following the second half of today's economics lecture.",
      options: [
        "Me too—want to compare our notes at the cafe and figure it out together?",
        "Yes, the lecture hall is on the second floor of the east wing.",
        "I followed the professor to the parking lot after class.",
        "Economics is definitely a required course for first-year students."
      ],
      answer: 0,
      explanation: "'have a hard time following' = anlamakta/takip etmekte zorlanmak. C şıkkı 'follow' fiilini fiziksel olarak takip etmek anlamında kullanan tuzaktır."
    },
    {
      id: "lr_q8",
      level: "İleri",
      accent: "en-US",
      speaker: "Desk Clerk",
      script: "Your replacement student ID is ready, though you'll need to show a government-issued photo ID to pick it up.",
      options: [
        "No problem, I brought my passport with me just in case.",
        "Sure, I can take a photo of the campus map right now.",
        "Thanks, I'll replace the battery in my phone later.",
        "Actually, I'm studying political science and government."
      ],
      answer: 0,
      explanation: "'government-issued photo ID' = resmi fotoğraflı kimlik (pasaport/ehliyet/kimlik kartı). Pasaportunu yanında getirdiğini söylemek tek mantıklı cevaptır."
    }
  ],

  conversations: [
    {
      id: "conv_1",
      title: "Diyalog 1: Kütüphane Gecikme Ücreti ve Kitap Uzatma",
      level: "Temel–Orta",
      accent: "en-US",
      lines: [
        { speaker: "Student", voiceRole: "A", text: "Hi, I received an email saying I owe a late fee on a history textbook, but I thought I renewed it online last Tuesday." },
        { speaker: "Librarian", voiceRole: "B", text: "Let me pull up your account. Hmm, I see the book here—Modern European Trade. It looks like another student placed a hold on it on Monday." },
        { speaker: "Student", voiceRole: "A", text: "Oh, I didn't realize that! So the online renewal didn't go through?" },
        { speaker: "Librarian", voiceRole: "B", text: "Exactly. Whenever another borrower requests a book, the system blocks renewals automatically. Normally it sends a warning popup, though sometimes people miss it on mobile." },
        { speaker: "Student", voiceRole: "A", text: "That makes sense, I was using my phone. I brought the book with me right now. Do I have to pay the full twenty-dollar fine?" },
        { speaker: "Librarian", voiceRole: "B", text: "Since this is your first overdue item this semester and you returned it within forty-eight hours, I can waive half the fee. You'll just owe ten dollars, which you can pay online before finals." },
        { speaker: "Student", voiceRole: "A", text: "Thank you so much. Also, is there any chance there's a digital copy I can use for my essay this weekend?" },
        { speaker: "Librarian", voiceRole: "B", text: "Good news—we actually keep a scanned chapter archive on the reserve portal. You can't download the entire book, but you can read up to two chapters at a time." }
      ],
      questions: [
        {
          q: "Why did the student's online renewal fail?",
          options: [
            "The library website was down for maintenance on Tuesday.",
            "Another student had already requested the same book.",
            "The student tried to renew the book after the semester ended.",
            "The student owed an unpaid fine from a previous semester."
          ],
          answer: 1,
          explanation: "Görevli açıkça 'another student placed a hold on it on Monday... the system blocks renewals automatically' diyor."
        },
        {
          q: "What does the librarian agree to do about the fine?",
          options: [
            "Cancel the entire fee because the mobile app had a bug.",
            "Reduce the fine by half because it is the student's first late return.",
            "Transfer the fee to the student's tuition bill next year.",
            "Ask the student to pay twenty dollars in cash immediately."
          ],
          answer: 1,
          explanation: "'waive half the fee' = ücretin yarısını silmek (20 dolar yerine 10 dolar). Sebebi: bu dönemki ilk gecikmesi olması."
        },
        {
          q: "How can the student still finish the weekend essay without the physical book?",
          options: [
            "By borrowing a spare copy from the history department.",
            "By downloading the full PDF from the library homepage.",
            "By reading limited chapters through the online reserve portal.",
            "By asking the professor for a one-week extension."
          ],
          answer: 2,
          explanation: "Görevli tüm kitabın indirilemeyeceğini ('can't download the entire book') ama 'reserve portal' üzerinden aynı anda en fazla 2 bölüm okunabileceğini söylüyor."
        }
      ]
    },
    {
      id: "conv_2",
      title: "Diyalog 2: Akademik Danışmanla Ders Değişikliği",
      level: "Orta",
      accent: "en-US",
      lines: [
        { speaker: "Student", voiceRole: "A", text: "Professor Grant, do you have a minute? I'm thinking about dropping Advanced Statistics and taking Data Visualization instead." },
        { speaker: "Advisor", voiceRole: "B", text: "Sure, come on in. Wait—before you make any changes, why are you looking to drop Statistics? Are you struggling with the workload?" },
        { speaker: "Student", voiceRole: "A", text: "Not really the difficulty, actually. It's just that the lab session overlaps with my part-time internship at a design studio, and I really don't want to give up the internship." },
        { speaker: "Advisor", voiceRole: "B", text: "I completely understand, practical experience matters a lot. However, Advanced Statistics is a core prerequisite for the senior research seminar next fall." },
        { speaker: "Student", voiceRole: "A", text: "Oh no, I forgot about the prerequisite! If I drop it now, does that mean my graduation gets delayed?" },
        { speaker: "Advisor", voiceRole: "B", text: "Not necessarily. The math department offers an accelerated six-week version of Statistics every summer, and the evening section won't clash with daytime work." },
        { speaker: "Student", voiceRole: "A", text: "Wait, that solves everything! So I can take Data Visualization this spring and finish Statistics over the summer?" },
        { speaker: "Advisor", voiceRole: "B", text: "Yes—just make sure you submit the add-drop form by Friday at four, otherwise you'll need the dean's signature." }
      ],
      questions: [
        {
          q: "Why does the student want to drop Advanced Statistics?",
          options: [
            "The math concepts in the course are too difficult.",
            "The lab hours conflict with a part-time internship.",
            "The professor recommended taking Data Visualization first.",
            "The student already completed a similar course in high school."
          ],
          answer: 1,
          explanation: "Öğrenci zorluktan değil ('Not really the difficulty'), laboratuvar saatinin tasarım stüdyosundaki stajıyla çakışmasından ('overlaps with my part-time internship') dolayı bırakmak istiyor."
        },
        {
          q: "What potential problem does the advisor warn the student about?",
          options: [
            "Data Visualization has no open seats left.",
            "Dropping a course reduces financial aid automatically.",
            "Advanced Statistics is required before taking next fall's research seminar.",
            "The design studio internship does not count for academic credit."
          ],
          answer: 2,
          explanation: "'core prerequisite for the senior research seminar next fall' = gelecek güz dönemindeki araştırma semineri için ön koşul."
        },
        {
          q: "What must the student do before Friday at four o'clock?",
          options: [
            "Get the dean's signature on a summer registration form.",
            "Turn in the add-drop course form.",
            "Email the math department about evening lab hours.",
            "Notify the internship manager about a schedule change."
          ],
          answer: 1,
          explanation: "Danışman Cuma saat 4'e kadar 'add-drop form' teslim edilmezse dekan imzası gerekeceğini belirtiyor."
        }
      ]
    },
    {
      id: "conv_3",
      title: "Diyalog 3: Çevre Kulübü Etkinliği İçin Bütçe Görüşmesi",
      level: "Orta–İleri",
      accent: "en-GB",
      lines: [
        { speaker: "Student", voiceRole: "A", text: "Good afternoon, Ms. Patel. I'm here on behalf of the Campus Sustainability Club to check on our funding request for the Zero-Waste Fair." },
        { speaker: "Coordinator", voiceRole: "B", text: "Hi Liam! Yes, the committee reviewed your proposal yesterday. Overall, everyone loved the idea of bringing local repair workshops onto the quad." },
        { speaker: "Student", voiceRole: "A", text: "That's great to hear! So was the full fifteen hundred dollars approved?" },
        { speaker: "Coordinator", voiceRole: "B", text: "Almost. We approved eleven hundred dollars. The committee trimmed the four hundred dollars you budgeted for printed flyers and vinyl banners." },
        { speaker: "Student", voiceRole: "A", text: "Oh, I see—wait, why did they cut the publicity budget? We still need students to know the event is happening." },
        { speaker: "Coordinator", voiceRole: "B", text: "Well, partly because printing hundreds of flyers seemed a bit contradictory for a Zero-Waste Fair! Instead, the university communications office is offering free promotion on all campus digital screens and the student newsletter." },
        { speaker: "Student", voiceRole: "A", text: "Honestly, that's a very fair point—and free digital screens will probably reach way more students anyway." },
        { speaker: "Coordinator", voiceRole: "B", text: "Exactly. Just send your digital poster design to communications by next Wednesday so they can schedule it." }
      ],
      questions: [
        {
          q: "Why did the committee reduce the club's requested funding?",
          options: [
            "The club submitted the budget request after the deadline.",
            "The committee felt printed flyers did not fit a zero-waste theme.",
            "The repair workshops were already funded by another department.",
            "The university ran out of student event funds for the semester."
          ],
          answer: 1,
          explanation: "Koordinatör sıfır atık fuarı için yüzlerce kağıt broşür basmanın çelişkili ('contradictory') göründüğünü söylüyor."
        },
        {
          q: "How will the club promote the event instead?",
          options: [
            "By using campus digital displays and the student newsletter at no cost.",
            "By asking professors to announce it in every lecture.",
            "By paying a student designer out of the eleven-hundred-dollar budget.",
            "By reusing banners left over from last year's fair."
          ],
          answer: 0,
          explanation: "'free promotion on all campus digital screens and the student newsletter' = ücretsiz dijital ekranlar ve öğrenci bülteni."
        },
        {
          q: "What is the student's reaction to the committee's decision?",
          options: [
            "He is frustrated and asks to appeal the decision.",
            "He agrees that the reasoning makes sense and sees an advantage.",
            "He decides to postpone the fair until next month.",
            "He worries that digital screens will cost extra money."
          ],
          answer: 1,
          explanation: "Öğrenci 'Honestly, that's a very fair point—and free digital screens will probably reach way more students anyway' diyerek mantıklı bulduğunu ve avantajlı olduğunu kabul ediyor."
        }
      ]
    }
  ],

  announcements: [
    {
      id: "ann_1",
      title: "Duyuru 1: Kampüs Ring Otobüsü (Shuttle) Güzergah Değişikliği",
      level: "Temel–Orta",
      accent: "en-US",
      lines: [
        { speaker: "Announcer", voiceRole: "B", text: "Attention students and staff: starting Monday morning, the Blue Line campus shuttle will follow a temporary detour due to water-pipe repairs along Oak Avenue." },
        { speaker: "Announcer", voiceRole: "B", text: "For the next two weeks, buses will skip the Science Hall stop completely. Instead, passengers should use the temporary pickup sign located outside the North Gymnasium, about a three-minute walk away." },
        { speaker: "Announcer", voiceRole: "B", text: "Because of the detour, please allow an extra five to seven minutes when heading to early morning classes. However, the Evening Express shuttle that runs after six PM will not be affected, since construction crews clear the road by five-thirty." },
        { speaker: "Announcer", voiceRole: "B", text: "Real-time bus locations remain available on the Campus Transit app. Thank you for your patience while we upgrade the campus infrastructure." }
      ],
      questions: [
        {
          q: "What is causing the temporary change to the Blue Line shuttle?",
          options: [
            "A shortage of campus bus drivers.",
            "Water-pipe repairs on Oak Avenue.",
            "Construction of a new gymnasium entrance.",
            "Heavy winter weather along the main road."
          ],
          answer: 1,
          explanation: "İlk cümlede 'due to water-pipe repairs along Oak Avenue' (su borusu onarımı) net biçimde belirtiliyor."
        },
        {
          q: "Where should riders who normally wait at Science Hall go instead?",
          options: [
            "To the South Parking Garage.",
            "To the temporary stop outside the North Gymnasium.",
            "To the main library entrance.",
            "They should wait for the Evening Express at five-thirty."
          ],
          answer: 1,
          explanation: "Science Hall durağı atlanacak; yerine 3 dakikalık yürüme mesafesindeki North Gymnasium önündeki geçici durak kullanılacak."
        },
        {
          q: "Why is the Evening Express shuttle unaffected by the detour?",
          options: [
            "It uses a different street that does not cross Oak Avenue.",
            "Repair crews finish and clear the road before six PM.",
            "The Evening Express does not stop at Science Hall anyway.",
            "It only operates on weekends when construction pauses."
          ],
          answer: 1,
          explanation: "Sinyal kelime 'However' sonrası dikkat: 'construction crews clear the road by five-thirty' (ekipler 17:30'da yolu açtığı için 18:00 sonrası etkilenmiyor)."
        }
      ]
    },
    {
      id: "ann_2",
      title: "Duyuru 2: Tarih Bölümü Vize Sınavı Odası & Kural Güncellemesi",
      level: "Orta",
      accent: "en-US",
      lines: [
        { speaker: "Professor", voiceRole: "A", text: "Before you pack up your bags, I have an important announcement regarding Thursday's midterm exam." },
        { speaker: "Professor", voiceRole: "A", text: "Because the heating system in Auditorium B is being serviced this week, our exam has been moved to Room 210 in the Humanities Building. The start time remains exactly the same: nine o'clock sharp." },
        { speaker: "Professor", voiceRole: "A", text: "Please note one small change to the permitted materials. As promised, you may bring a single handwritten index card with dates and key terms. However, printed or typed cards will not be allowed—everything on the card must be in your own handwriting." },
        { speaker: "Professor", voiceRole: "A", text: "Finally, I will hold an extra review session tomorrow afternoon from two to three-thirty in my office. Bring specific questions rather than asking me to summarize the entire textbook!" }
      ],
      questions: [
        {
          q: "Why was the midterm exam moved to a different building?",
          options: [
            "Auditorium B was too small for all registered students.",
            "Another department accidentally booked Auditorium B.",
            "The heating system in Auditorium B is undergoing maintenance.",
            "The projector in Auditorium B stopped working."
          ],
          answer: 2,
          explanation: "'heating system in Auditorium B is being serviced' = ısıtma sistemi bakımda."
        },
        {
          q: "What rule applies to the index card students may bring to the exam?",
          options: [
            "It must be typed in a standard font size.",
            "It must be handwritten by the student.",
            "Students may bring up to three cards with essay outlines.",
            "Index cards are no longer permitted this semester."
          ],
          answer: 1,
          explanation: "'However, printed or typed cards will not be allowed—everything on the card must be in your own handwriting.' (Sadece el yazısı serbest)."
        },
        {
          q: "What does the professor ask students to do before attending tomorrow's review session?",
          options: [
            "Submit their index cards for approval.",
            "Prepare specific questions in advance.",
            "Finish reading two additional chapters.",
            "Sign up for a fifteen-minute individual time slot."
          ],
          answer: 1,
          explanation: "Son cümlede tüm kitabı özetletmek yerine 'Bring specific questions' (spesifik sorularla gelin) diyor."
        }
      ]
    },
    {
      id: "ann_3",
      title: "Duyuru 3: Uluslararası Öğrenci Kariyer Fuarı Kayıt Bilgisi",
      level: "Orta–İleri",
      accent: "en-AU",
      lines: [
        { speaker: "Announcer", voiceRole: "B", text: "Hello everyone from the Career Development Center! Our annual Spring Employer Fair is taking place next Friday in the Student Union Ballroom from ten AM to three PM." },
        { speaker: "Announcer", voiceRole: "B", text: "Over forty-five companies from engineering, healthcare, finance, and media will be recruiting for both summer internships and full-time graduate roles." },
        { speaker: "Announcer", voiceRole: "B", text: "Unlike last year, walk-in registration at the door will not be available during the first two hours. Students who want early entry between ten and twelve must upload their resume to the Career Portal by Wednesday midnight." },
        { speaker: "Announcer", voiceRole: "B", text: "Don't worry if your resume isn't polished yet—we're hosting free ten-minute drop-in resume critiques in the Career Center lounge all day Tuesday and Wednesday. Also, remember that business casual attire is required for entry." }
      ],
      questions: [
        {
          q: "What is different about this year's Spring Employer Fair compared to last year?",
          options: [
            "Fewer companies are offering summer internships.",
            "Walk-in entry is restricted during the first two hours.",
            "The event has moved from the Student Union to an online platform.",
            "Students must pay a small fee to upload their resumes."
          ],
          answer: 1,
          explanation: "'Unlike last year' (geçen yıldan farklı olarak) sinyal kelimesi! İlk 2 saatte (10:00-12:00) kapıdan kayıtsız giriş ('walk-in registration') yok."
        },
        {
          q: "What must a student do to enter the fair at ten AM?",
          options: [
            "Attend a mandatory one-hour workshop on Tuesday.",
            "Upload a resume to the Career Portal before Wednesday midnight.",
            "Bring at least ten printed copies of their transcript.",
            "Email three employers directly before Friday."
          ],
          answer: 1,
          explanation: "10:00–12:00 erken girişi için Çarşamba gece yarısına kadar özgeçmişin (resume) Career Portal'a yüklenmesi şart."
        },
        {
          q: "How can students improve their resumes before the deadline?",
          options: [
            "By visiting the Career Center lounge for brief free reviews on Tuesday or Wednesday.",
            "By submitting drafts to their academic professors.",
            "By downloading paid templates from the Student Union website.",
            "By scheduling a private session during the fair on Friday."
          ],
          answer: 0,
          explanation: "Salı ve Çarşamba tüm gün ücretsiz 10 dakikalık 'drop-in resume critiques' (özgeçmiş incelemesi) yapılacak."
        }
      ]
    }
  ],

  talks: [
    {
      id: "talk_1",
      title: "Akademik Konuşma 1: Deniz Biyolojisi — Derin Denizde Biyolüminesans",
      level: "Orta–İleri",
      accent: "en-US",
      lines: [
        { speaker: "Lecturer", voiceRole: "B", text: "Today we're diving—figuratively—into the midnight zone of the ocean, roughly one thousand meters below the surface, where sunlight completely disappears." },
        { speaker: "Lecturer", voiceRole: "B", text: "You might assume that total darkness makes vision useless down there. Surprisingly, however, nearly eighty percent of deep-sea animals produce their own light through a chemical reaction called bioluminescence." },
        { speaker: "Lecturer", voiceRole: "B", text: "This light isn't just for decoration—it serves three vital survival strategies. First, hunting: the famous anglerfish dangles a glowing lure in front of its jaws, attracting curious prey straight toward its mouth." },
        { speaker: "Lecturer", voiceRole: "B", text: "Second, defense—and this one is clever. Some deep-sea squid release a glowing cloud of mucus when threatened, blinding predators momentarily so the squid can escape. Even more fascinating is a camouflage trick called counter-illumination." },
        { speaker: "Lecturer", voiceRole: "B", text: "Fish like the hatchetfish live slightly higher up, where faint blue light still filters down from above. Predators looking upward would normally spot a dark silhouette. To hide, the hatchetfish emits soft blue light from its belly that matches the exact brightness of the water above, effectively erasing its own shadow." },
        { speaker: "Lecturer", voiceRole: "B", text: "Finally, bioluminescence operates as a private messaging system. Because blue light travels farthest underwater, most species flash in blue—except one rare dragonfish that produces red light. Since almost no other deep-sea creature can see red, the dragonfish essentially owns a secret night-vision flashlight!" }
      ],
      questions: [
        {
          q: "What is the main topic of the talk?",
          options: [
            "How sunlight penetrates different ocean depths.",
            "The chemical ingredients required to create artificial light in laboratories.",
            "Ways deep-sea organisms use self-produced light to survive.",
            "Why deep-sea predators have lost their sense of sight."
          ],
          answer: 2,
          explanation: "Konuşma boyunca derin deniz canlılarının kendi ışığını (biyolüminesans) avlanma, savunma ve iletişim için nasıl kullandığı anlatılıyor."
        },
        {
          q: "How does counter-illumination protect the hatchetfish?",
          options: [
            "By releasing a bright cloud that blinds approaching predators.",
            "By matching the dim light from above so its dark shadow disappears.",
            "By flashing rapid red pulses that frighten larger fish away.",
            "By attracting smaller prey toward its belly."
          ],
          answer: 1,
          explanation: "Hatchetfish karnından yukarıdaki suyun parlaklığıyla aynı tonda yumuşak mavi ışık yayarak gölgesini ('erasing its own shadow') yok eder."
        },
        {
          q: "Why does the speaker mention the dragonfish at the end of the talk?",
          options: [
            "To give an example of a species that cannot produce light at all.",
            "To illustrate an unusual exception that uses red light unseen by other species.",
            "To explain why red light travels farther underwater than blue light.",
            "To show that anglerfish and dragonfish hunt in the exact same way."
          ],
          answer: 1,
          explanation: "Diğer canlılar mavi ışık kullanırken dragonfish nadir bir istisna olarak kırmızı ışık üretir; diğerleri kırmızıyı göremediği için bunu gizli fener gibi kullanır."
        },
        {
          q: "What does the speaker imply about the common assumption regarding darkness in the deep ocean?",
          options: [
            "People mistakenly expect vision to be unimportant in the midnight zone.",
            "Most scientists underestimated how cold the ocean floor actually is.",
            "Light travels farther in muddy coastal water than in the deep sea.",
            "Only fish, not squid, can adapt to complete darkness."
          ],
          answer: 0,
          explanation: "Başta 'You might assume that total darkness makes vision useless... Surprisingly, however, nearly eighty percent...' diyerek bu varsayımın yanlış olduğunu vurguluyor."
        }
      ]
    },
    {
      id: "talk_2",
      title: "Akademik Konuşma 2: Çevre Mimarisi — Eski ve Modern Pasif Soğutma",
      level: "İleri",
      accent: "en-GB",
      lines: [
        { speaker: "Lecturer", voiceRole: "A", text: "As global temperatures rise, air conditioning accounts for a rapidly growing share of urban electricity demand. Yet for thousands of years, architects in arid regions kept buildings remarkably cool without a single watt of electricity." },
        { speaker: "Lecturer", voiceRole: "A", text: "This approach is known as passive cooling, and modern sustainable designers are rediscovering its principles. A classic example is the windcatcher—a tall chimney-like tower built atop traditional homes across Iran and the Middle East." },
        { speaker: "Lecturer", voiceRole: "A", text: "Windcatchers work by capturing cooler breezes several meters above dusty street level and channeling that air downward into living spaces. At the same time, warmer indoor air rises naturally and escapes through vents on the opposite side of the tower." },
        { speaker: "Lecturer", voiceRole: "A", text: "In some cities, builders enhanced this effect by directing the incoming airflow across an underground water channel before it entered the house. As water evaporated, it absorbed heat—dropping indoor temperatures by as much as ten degrees Celsius." },
        { speaker: "Lecturer", voiceRole: "A", text: "Today, architects are blending these ancient insights with modern materials. For instance, the Eastgate Centre in Zimbabwe—inspired partly by termite mounds—uses thick concrete slabs that absorb daytime heat and release it at night, consuming thirty-five percent less energy than comparable air-conditioned office blocks." },
        { speaker: "Lecturer", voiceRole: "A", text: "Of course, passive cooling isn't a magic replacement in extremely humid climates where evaporation slows down. Nevertheless, combining smart airflow with conventional systems can dramatically shrink a city's carbon footprint." }
      ],
      questions: [
        {
          q: "How does a traditional windcatcher cool the interior of a home?",
          options: [
            "By using solar-powered fans hidden inside the roof.",
            "By pulling higher, cooler breezes down while letting warm air escape.",
            "By sealing all windows completely so outside air never enters.",
            "By storing ice blocks inside chimney towers during winter."
          ],
          answer: 1,
          explanation: "Rüzgar yakalayıcı (windcatcher) sokak seviyesinin birkaç metre üstündeki serin esintiyi içeri çekerken sıcak iç havanın karşı menfezden çıkmasını sağlar."
        },
        {
          q: "What role did underground water channels play in some traditional designs?",
          options: [
            "They supplied drinking water directly to rooftop towers.",
            "They lowered air temperatures further through evaporation.",
            "They prevented dust storms from damaging the building walls.",
            "They generated small amounts of hydroelectric power."
          ],
          answer: 1,
          explanation: "Hava yeraltı su kanalından geçerken buharlaşma ısıyı emer ('As water evaporated, it absorbed heat') ve sıcaklığı 10 dereceye kadar düşürür."
        },
        {
          q: "Why does the lecturer mention the Eastgate Centre in Zimbabwe?",
          options: [
            "To prove that traditional concrete buildings are too expensive to build.",
            "To give a modern example of passive cooling cutting energy consumption significantly.",
            "To argue that termite mounds should be protected in urban areas.",
            "To show why passive cooling fails in office buildings."
          ],
          answer: 1,
          explanation: "Modern mimarinin antik prensipleri uygulayarak klima kullanan benzer binalara göre %35 daha az enerji harcadığına somut örnek veriliyor."
        },
        {
          q: "According to the lecturer, what is a limitation of passive cooling?",
          options: [
            "It only works in small residential houses, not large offices.",
            "It is less effective in very humid climates where evaporation is slower.",
            "It requires constant electricity during nighttime hours.",
            "Modern concrete cannot absorb daytime heat as well as clay."
          ],
          answer: 1,
          explanation: "Son paragrafta aşırı nemli iklimlerde ('extremely humid climates') buharlaşma yavaşladığı için tek başına mucizevi çözüm olmadığı vurgulanıyor."
        }
      ]
    },
    {
      id: "talk_3",
      title: "Akademik Konuşma 3: Bilişsel Psikoloji — Aralıklı Tekrar (Spacing Effect)",
      level: "İleri",
      accent: "en-US",
      lines: [
        { speaker: "Lecturer", voiceRole: "B", text: "Think back to the last time you prepared for a major exam. Did you study a little bit every day for two weeks, or did you cram for eight straight hours the night before?" },
        { speaker: "Lecturer", voiceRole: "B", text: "If you crammed, you're not alone—and here is the psychological trap: cramming actually feels effective in the moment. Because the material stays fresh in short-term memory, you recognize every page and mistake familiarity for true mastery." },
        { speaker: "Lecturer", voiceRole: "B", text: "Yet over a century of memory research reveals a clear winner called the spacing effect. Students who distribute the exact same total study hours across multiple days remember far more a month later than students who mass their study into one marathon session." },
        { speaker: "Lecturer", voiceRole: "B", text: "Why does spacing work so well? Surprisingly, a little bit of forgetting is actually helpful. When you wait a day or two before reviewing vocabulary, your brain has to work harder to retrieve that memory. That effortful retrieval acts like a biological signal telling your brain, 'This information matters—strengthen the neural pathway.'" },
        { speaker: "Lecturer", voiceRole: "B", text: "Moreover, sleep between study sessions plays a crucial role. During deep sleep, the hippocampus replays newly learned patterns and transfers them into long-term storage." },
        { speaker: "Lecturer", voiceRole: "B", text: "So while massed cramming might barely get you through a quiz tomorrow morning, spaced retrieval—especially testing yourself rather than passively rereading—is the fastest route to lasting fluency." }
      ],
      questions: [
        {
          q: "Why do students often mistakenly believe that cramming works well?",
          options: [
            "Because professors usually test only the material studied the night before.",
            "Because short-term familiarity creates a false sense of mastery.",
            "Because long marathon sessions require less mental effort.",
            "Because cramming improves deep sleep quality."
          ],
          answer: 1,
          explanation: "Kısa süreli bellekte taze kaldığı için öğrenci sayfaları tanır ve bu aşinalığı ('familiarity') gerçek öğrenme sanır."
        },
        {
          q: "According to the lecturer, why is slight forgetting between study sessions beneficial?",
          options: [
            "It clears out irrelevant childhood memories to save space.",
            "It forces effortful retrieval, which strengthens the memory pathway.",
            "It reduces exam anxiety during marathon study nights.",
            "It allows students to read textbooks twice as fast."
          ],
          answer: 1,
          explanation: "Biraz unuttuktan sonra bilgiyi hatırlamak için çaba göstermek ('effortful retrieval') beyne bu bilginin önemli olduğu sinyalini verir ve sinir yolunu güçlendirir."
        },
        {
          q: "What happens during deep sleep between spaced study sessions?",
          options: [
            "Short-term vocabulary is erased unless reviewed at dawn.",
            "The brain replays new patterns and consolidates them into long-term memory.",
            "The hippocampus slows down to conserve physical energy.",
            "Students dream specifically about upcoming exam questions."
          ],
          answer: 1,
          explanation: "'During deep sleep, the hippocampus replays newly learned patterns and transfers them into long-term storage.'"
        },
        {
          q: "Which study habit does the lecturer recommend at the end of the talk?",
          options: [
            "Passively rereading highlighted textbook notes every evening.",
            "Combining spaced review with active self-testing.",
            "Studying for eight straight hours only when preparing for a short quiz.",
            "Avoiding vocabulary review for at least one full month."
          ],
          answer: 1,
          explanation: "Son cümlede pasif tekrar okumak yerine 'spaced retrieval—especially testing yourself' (aralıklı olarak kendini test etme) öneriliyor."
        }
      ]
    }
  ]
};
