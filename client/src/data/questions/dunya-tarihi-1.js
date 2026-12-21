const dunyaTarihi1 = [
  {
    id: 1,
    question: "Tarihte yazıyı icat ederek tarih çağlarını başlatan ilk uygarlık hangisidir?",
    options: ["Sümerler", "Mısırlılar", "Babiller", "Hititler"],
    answer: "Sümerler",
    difficulty: "easy",
    points: 10
  },
  {
    id: 2,
    question: "Avrupa'da derebeylik sistemini bitiren, feodal kaleleri yıkabilecek ateşli silah gücünü ortaya çıkaran teknolojik gelişme hangisidir?",
    options: ["Barutun ateşli silahlarda kullanılması", "Matbaanın icadı", "Pusulanın geliştirilmesi", "Buhar makinesinin icadı"],
    answer: "Barutun ateşli silahlarda kullanılması",
    difficulty: "medium",
    points: 20
  },
  {
    id: 3,
    question: "İngiltere'de 1215 yılında imzalanan, kralın yetkilerini ilk kez kısıtlayarak Avrupa'da demokrasi tarihinin başlangıcı sayılan belge hangisidir?",
    options: ["Magna Carta", "İnsan Hakları Beyannamesi", "Versay Antlaşması", "Bill of Rights"],
    answer: "Magna Carta",
    difficulty: "hard",
    points: 30
  },
  {
    id: 4,
    question: "Giza Piramitleri, sfenksleri ve hiyeroglif yazısıyla ünlü antik çağ medeniyeti hangisidir?",
    options: ["Mısır Medeniyeti", "Mezopotamya Medeniyeti", "İnka Medeniyeti", "Yunan Medeniyeti"],
    answer: "Mısır Medeniyeti",
    difficulty: "easy",
    points: 10
  },
  {
    id: 5,
    question: "Avrupa'da insan gücünden makine gücüne geçişi sağlayan Sanayi Devrimi ilk olarak hangi ülkede başlamıştır?",
    options: ["İngiltere", "Fransa", "Almanya", "İtalya"],
    answer: "İngiltere",
    difficulty: "medium",
    points: 20
  },
  {
    id: 6,
    question: "MÖ 490 yılında Persler ile Atinalılar arasında yapılan ve günümüzdeki uzun mesafe koşusuna adını veren ünlü antik savaş hangisidir?",
    options: ["Maraton Savaşı", "Termofil Savaşı", "Salamis Savaşı", "Platea Savaşı"],
    answer: "Maraton Savaşı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 7,
    question: "Orta Çağ'da Avrupalı Hıristiyanların, Müslümanların elindeki kutsal toprakları geri almak amacıyla düzenlediği askeri seferlere ne ad verilir?",
    options: ["Haçlı Seferleri", "Coğrafi Keşifler", "Yüzyıl Savaşları", "Kavimler Göçü"],
    answer: "Haçlı Seferleri",
    difficulty: "easy",
    points: 10
  },
  {
    id: 8,
    question: "Japonya'da yüzlerce yıl boyunca imparatorun arkasında ülkeyi askeri olarak yöneten feodal diktatörlere verilen unvan hangisidir?",
    options: ["Şogun", "Samuray", "Kamikaze", "Daimyo"],
    answer: "Şogun",
    difficulty: "medium",
    points: 20
  },
  {
    id: 9,
    question: "14. yüzyılda Avrupa nüfusunun neredeyse üçte birinin ölümüne neden olan, feodalizmin çöküşünü hızlandıran 'Kara Ölüm' lakaplı salgın hastalık hangisidir?",
    options: ["Veba", "Kolera", "Çiçek Hastalığı", "Sıtma"],
    answer: "Veba",
    difficulty: "hard",
    points: 30
  },
  {
    id: 10,
    question: "Soğuk Savaş döneminde Berlin'i ikiye bölen, Doğu ve Batı blokları arasındaki ayrılığın sembolü olan Berlin Duvarı hangi yıl yıkılmıştır?",
    options: ["1989", "1945", "1961", "1991"],
    answer: "1989",
    difficulty: "easy",
    points: 10
  },
  {
    id: 11,
    question: "Tarihte ilk atom bombası İkinci Dünya Savaşı'nın sonlarında, Amerika Birleşik Devletleri tarafından hangi ülkeye atılmıştır?",
    options: ["Japonya", "Almanya", "Rusya", "Vietnam"],
    answer: "Japonya",
    difficulty: "medium",
    points: 20
  },
  {
    id: 12,
    question: "Hindistan'da İngiliz sömürge yönetimine karşı pasif direniş, açlık grevleri ve sivil itaatsizlik hareketini başlatan efsanevi ruhani lider kimdir?",
    options: ["Mahatma Gandi", "Cevahirlal Nehru", "Subhas Chandra Bose", "Rabindranath Tagore"],
    answer: "Mahatma Gandi",
    difficulty: "hard",
    points: 30
  },
  {
    id: 13,
    question: "Hıristiyanlık dinini resmi olarak kabul eden ve Akdeniz havzasına yüzlerce yıl hükmeden ilk büyük Avrupa imparatorluğu hangisidir?",
    options: ["Roma İmparatorluğu", "Kutsal Roma Cermen İmparatorluğu", "İngiliz İmparatorluğu", "Frank Krallığı"],
    answer: "Roma İmparatorluğu",
    difficulty: "easy",
    points: 10
  },
  {
    id: 14,
    question: "Fransız İhtilali'nin ardından yayılan milliyetçilik akımı dünyada en çok hangi devlet yapısını olumsuz etkilemiştir?",
    options: ["Çok uluslu imparatorlukları", "Tek uluslu krallıkları", "Şehir devletlerini", "Sömürge kolonilerini"],
    answer: "Çok uluslu imparatorlukları",
    difficulty: "medium",
    points: 20
  },
  {
    id: 15,
    question: "I. Dünya Savaşı'nı İttifak Devletleri adına resmi olarak bitiren, Almanya'ya çok ağır askeri ve ekonomik yaptırımlar getiren ünlü antlaşma hangisidir?",
    options: ["Versay Antlaşması", "Triyanon Antlaşması", "Saint-Germain Antlaşması", "Nöyyi Antlaşması"],
    answer: "Versay Antlaşması",
    difficulty: "hard",
    points: 30
  },
  {
    id: 16,
    question: "Tarihte parayı ilk kez basıp ticari hayatta takas usulüne son veren Anadolu antik çağ uygarlığı hangisidir?",
    options: ["Lidyalılar", "Frigler", "Urartular", "İyonlar"],
    answer: "Lidyalılar",
    difficulty: "easy",
    points: 10
  },
  {
    id: 17,
    question: "Modern matbaayı icat ederek Avrupa'da kitapların hızla basılmasını, Rönesans ve Reform hareketlerinin yayılmasını sağlayan Alman mucit kimdir?",
    options: ["Johannes Gutenberg", "Galileo Galilei", "Isaac Newton", "Albert Einstein"],
    answer: "Johannes Gutenberg",
    difficulty: "medium",
    points: 20
  },
  {
    id: 18,
    question: "Tarihteki en büyük yüzölçümüne sahip, kesintisiz kara sınırlarına ulaşmış imparatorluk hangisidir?",
    options: ["Moğol İmparatorluğu", "Roma İmparatorluğu", "Britanya İmparatorluğu", "Rus İmparatorluğu"],
    answer: "Moğol İmparatorluğu",
    difficulty: "hard",
    points: 30
  },
  {
    id: 19,
    question: "Amerika Birleşik Devletleri, hangi Avrupa devletinin 13 kolonisine karşı verdiği bağımsızlık savaşı sonucunda kurulmuştur?",
    options: ["İngiltere", "Fransa", "İspanya", "Portekiz"],
    answer: "İngiltere",
    difficulty: "easy",
    points: 10
  },
  {
    id: 20,
    question: "1789 yılında halkın krallık yönetimine karşı isyan ederek Bastille Hapishanesi'ni basmasıyla başlayan küresel olay hangisidir?",
    options: ["Fransız İhtilali", "Sanayi Devrimi", "Amerikan Bağımsızlık Savaşı", "Yüzyıl Savaşları"],
    answer: "Fransız İhtilali",
    difficulty: "medium",
    points: 20
  },
  {
    id: 21,
    question: "Tarihte ilk yazılı hukuk kuralları olarak bilinen, 'Göze göz, dişe diş' esasına dayanan sert kanunlar hangi Babil kralına aittir?",
    options: ["Hammurabi", "Nebukadnezar", "Sargon", "Urnammu"],
    answer: "Hammurabi",
    difficulty: "hard",
    points: 30
  },
  {
    id: 22,
    question: "Dünya tarihinde I. Dünya Savaşı'nın patlak vermesine neden olan kıvılcım, hangi ülkenin veliahdının Saraybosna'da suikasta uğramasıdır?",
    options: ["Avusturya-Macaristan İmparatorluğu", "Almanya", "Rusya", "İngiltere"],
    answer: "Avusturya-Macaristan İmparatorluğu",
    difficulty: "easy",
    points: 10
  },
  {
    id: 23,
    question: "1492 yılında İspanya kralının desteğiyle atlas okyanusunu aşan, ancak ulaştığı Amerika kıtasını Hindistan zanneden denizci kimdir?",
    options: ["Kristof Kolomb", "Amerigo Vespucci", "Macellan", "Vasco da Gama"],
    answer: "Kristof Kolomb",
    difficulty: "medium",
    points: 20
  },
  {
    id: 24,
    question: "Dünya turuna çıkarak dünyanın yuvarlak olduğunu bilimsel ve fiziki olarak kanıtlayan ancak sefer sırasında Filipinler'de ölen denizci kimdir?",
    options: ["Ferdinand Macellan", "Kristof Kolomb", "Bartolomeu Dias", "Vasco da Gama"],
    answer: "Ferdinand Macellan",
    difficulty: "hard",
    points: 30
  },
  {
    id: 25,
    question: "İkinci Dünya Savaşı sırasında Adolf Hitler liderliğindeki Nazi Almanyası'nın ideolojik ve askeri ittifak kurduğu blok hangisidir?",
    options: ["Mihver Devletler", "Müttefik Devletler", "İtilaf Devletleri", "NATO Bloku"],
    answer: "Mihver Devletler",
    difficulty: "easy",
    points: 10
  },
  {
    id: 26,
    question: "Orta Çağ Avrupa'sında kilisenin bilimsel düşünceyi reddeden, her şeyi İncil'e dayandıran dogmatik ve baskıcı düşünce sistemine ne ad verilir?",
    options: ["Skolastik Düşünce", "Hümanizm", "Rasyonalizm", "Pozitivizm"],
    answer: "Skolastik Düşünce",
    difficulty: "medium",
    points: 20
  },
  {
    id: 27,
    question: "Antik Yunanistan'da, Pers istilasına karşı 300 Spartalı askerin Kral Leonidas komutasında dar bir geçitte kahramanca direndiği ünlü savaş hangisidir?",
    options: ["Termofil Savaşı", "Maraton Savaşı", "Salamis Deniz Savaşı", "Platea Savaşı"],
    answer: "Termofil Savaşı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 28,
    question: "1917 yılında Rusya'da gerçekleşen, Çarlık rejimini yıkarak Sovyetler Birliği'nin kurulmasına yol açan tarihi devrim hangisidir?",
    options: ["Bolşevik Devrimi", "Fransız Devrimi", "Kültür Devrimi", "Meiji Restorasyonu"],
    answer: "Bolşevik Devrimi",
    difficulty: "easy",
    points: 10
  },
  {
    id: 29,
    question: "Avrupa'da edebiyat, sanat ve bilim alanında 15. ve 16. yüzyıllarda İtalya merkezli başlayan 'Yeniden Doğuş' dönemine ne ad verilir?",
    options: ["Rönesans", "Reform", "Aydınlanma Çağı", "Sanayi Devrimi"],
    answer: "Rönesans",
    difficulty: "medium",
    points: 20
  },
  {
    id: 30,
    question: "Almanya'da Martin Luther'in öncülüğünde başlayan, Katolik Kilisesi'nin otoritesini sarsarak Avrupa'da Protestanlık gibi yeni mezheplerin doğmasını sağlayan hareket hangisidir?",
    options: ["Reform", "Rönesans", "Aydınlanma Çağı", "Rasyonalizm"],
    answer: "Reform",
    difficulty: "hard",
    points: 30
  },
  {
    id: 31,
    question: "İkinci Dünya Savaşı'nın ardından Batı Bloku ülkelerinin askeri savunma amacıyla kurduğu, Türkiye'nin de üye olduğu küresel örgüt hangisidir?",
    options: ["NATO", "Varşova Paktı", "Birleşmiş Milletler", "Avrupa Konseyi"],
    answer: "NATO",
    difficulty: "easy",
    points: 10
  },
  {
    id: 32,
    question: "1337-1453 yılları arasında İngiltere ile Fransa arasında topraksal egemenlik yüzünden yaşanan ve Jan Dark'ın da kahramanlaştığı savaşların genel adı nedir?",
    options: ["Yüzyıl Savaşları", "Otuz Yıl Savaşları", "Güller Savaşı", "Napolyon Savaşları"],
    answer: "Yüzyıl Savaşları",
    difficulty: "medium",
    points: 20
  },
  {
    id: 33,
    question: "Avrupa'da mezhep savaşlarını bitiren, devletlerin kendi dinini seçme ve iç işlerine karışmama esası getiren 1648 tarihli antlaşma hangisidir?",
    options: ["Vestfalya Antlaşması", "Augsburg Antlaşması", "Utrecht Antlaşması", "Nantes Fermanı"],
    answer: "Vestfalya Antlaşması",
    difficulty: "hard",
    points: 30
  },
  {
    id: 34,
    question: "Asya ve Avrupa'yı birbirine bağlayan, Çin'den başlayıp Akdeniz limanlarına kadar uzanan antik çağın en ünlü ticaret yolu hangisidir?",
    options: ["İpek Yolu", "Baharat Yolu", "Kral Yolu", "Kürk Yolu"],
    answer: "İpek Yolu",
    difficulty: "easy",
    points: 10
  },
  {
    id: 35,
    question: "Hindistan'dan başlayarak deniz yoluyla Kızıldeniz ve Mısır üzerinden Avrupa'ya ulaşan, Coğrafi Keşiflerle önemi azalan ticaret yolu hangisidir?",
    options: ["Baharat Yolu", "İpek Yolu", "Kral Yolu", "Amber Yolu"],
    answer: "Baharat Yolu",
    difficulty: "medium",
    points: 20
  },
  {
    id: 36,
    question: "Tarihte ilk yazılı antlaşma olarak bilinen, MÖ 1274'te Suriye toprakları için Hitit İmparatorluğu ile Antik Mısır arasında imzalanan antlaşma hangisidir?",
    options: ["Kadeş Antlaşması", "Babil Sözleşmesi", "Ninova Antlaşması", "Asur Barışı"],
    answer: "Kadeş Antlaşması",
    difficulty: "hard",
    points: 30
  },
  {
    id: 37,
    question: "İkinci Dünya Savaşı'nın müttefik devletlerin zaferiyle bitmesinin ardından, küresel barışı korumak amacıyla kurulan günümüzün en büyük uluslararası örgütü hangisidir?",
    options: ["Birleşmiş Milletler", "Milletler Cemiyeti", "Avrupa Birliği", "NATO"],
    answer: "Birleşmiş Milletler",
    difficulty: "easy",
    points: 10
  },
  {
    id: 38,
    question: "Tarihte 'Güneş Batmayan İmparatorluk' unvanıyla anılan, dünyanın dört bir yanında sömürgelere sahip olmuş Avrupalı devlet hangisidir?",
    options: ["Büyük Britanya", "Fransa", "İspanya", "Hollanda"],
    answer: "Büyük Britanya",
    difficulty: "medium",
    points: 20
  },
  {
    id: 39,
    question: "MÖ 3. yüzyılda Kartaca ile Roma Cumhuriyeti arasında Akdeniz ticareti ve egemenliği için yapılan, Hannibal'ın filleriyle Alp Dağları'nı aştığı savaşların adı nedir?",
    options: ["Pön Savaşları", "Peloponnes Savaşları", "Pers Savaşları", "Galya Savaşları"],
    answer: "Pön Savaşları",
    difficulty: "hard",
    points: 30
  },
  {
    id: 40,
    question: "Antik Roma'da gladyatör dövüşlerinin ve büyük halk gösterilerinin yapıldığı, günümüzde İtalya'nın sembolü olan devasa amfitiyatronun adı nedir?",
    options: ["Kolezyum", "Panteon", "Akropol", "Partenon"],
    answer: "Kolezyum",
    difficulty: "easy",
    points: 10
  },
  {
    id: 41,
    question: "Amerika Birleşik Devletleri'nde 1860'lı yıllarda köleliğin kaldırılması tartışmaları yüzünden Kuzey ve Güney eyaletleri arasında çıkan iç savaşın adı nedir?",
    options: ["Amerikan İç Savaşı", "Bağımsızlık Savaşı", "Yedi Yıl Savaşları", "Koloni Savaşı"],
    answer: "Amerikan İç Savaşı",
    difficulty: "medium",
    points: 20
  },
  {
    id: 42,
    question: "Amerikan İç Savaşı sırasında köleliği resmi olarak kaldıran, ülkenin birliğini koruyan ve suikast sonucu öldürülen ünlü ABD Başkanı kimdir?",
    options: ["Abraham Lincoln", "George Washington", "Thomas Jefferson", "Andrew Jackson"],
    answer: "Abraham Lincoln",
    difficulty: "hard",
    points: 30
  },
  {
    id: 43,
    question: "İkinci Dünya Savaşı'nın dönüm noktalarından biri olan, Müttefik ordularının Nazi işgali altındaki Fransa kıyılarına yaptığı devasa çıkarma harekatının adı nedir?",
    options: ["Normandiya Çıkarması", "Stalingrad Kuşatması", "Barbarossa Harekatı", "Pearl Harbor Baskını"],
    answer: "Normandiya Çıkarması",
    difficulty: "easy",
    points: 10
  },
  {
    id: 44,
    question: "1941 yılında Japon savaş uçaklarının büyük bir baskın düzenleyerek ABD'nin Pasifik filosunu vurduğu ve ABD'nin II. Dünya Savaşı'na girmesine neden olan askeri üssün adı nedir?",
    options: ["Pearl Harbor", "Midway", "Guam", "Okinawa"],
    answer: "Pearl Harbor",
    difficulty: "medium",
    points: 20
  },
  {
    id: 45,
    question: "Antik Yunanistan'da Atina liderliğindeki Attika-Delos Deniz Birliği ile Sparta liderliğindeki Peloponnes Birliği arasında geçen 27 yıllık iç savaşın adı nedir?",
    options: ["Peloponnes Savaşları", "Pers Savaşları", "Makedonya Savaşları", "Truva Savaşları"],
    answer: "Peloponnes Savaşları",
    difficulty: "hard",
    points: 30
  },
  {
    id: 46,
    question: "Fırtınalı denizleri aşarak Ümit Burnu'nu keşfeden, Afrika kıtasının en güney ucuna ulaşarak Hindistan deniz yolunu aralayan Avrupalı denizci kimdir?",
    options: ["Bartolomeu Dias", "Vasco da Gama", "Kristof Kolomb", "Amerigo Vespucci"],
    answer: "Bartolomeu Dias",
    difficulty: "easy",
    points: 10
  },
  {
    id: 47,
    question: "Ümit Burnu'nu geçerek Afrika'yı kıyıdan dolaşan ve 1498'de Hindistan'a doğrudan deniz yoluyla ulaşan ilk Avrupalı kaşif kimdir?",
    options: ["Vasco da Gama", "Bartolomeu Dias", "Macellan", "Kristof Kolomb"],
    answer: "Vasco da Gama",
    difficulty: "medium",
    points: 20
  },
  {
    id: 48,
    question: "I. Dünya Savaşı'ndan çekilmek zorunda kalan Sovyet Rusya'nın, İttifak Devletleri ile imzalayarak Doğu Cephesi'ni kapattığı 1918 tarihli antlaşma hangisidir?",
    options: ["Brest-Litovsk Antlaşması", "Versay Antlaşması", "Londra Antlaşması", "Mondros Antlaşması"],
    answer: "Brest-Litovsk Antlaşması",
    difficulty: "hard",
    points: 30
  },
  {
    id: 49,
    question: "Tarihte ilk demokratik anayasa kabul edilen 'On İki Levha Kanunları' hangi antik uygarlıkta patriciler ile plebler arasındaki sınıfsal çatışmayı bitirmek için hazırlanmıştır?",
    options: ["Roma Uygarlığı", "Yunan Uygarlığı", "Mısır Uygarlığı", "Babil Uygarlığı"],
    answer: "Roma Uygarlığı",
    difficulty: "easy",
    points: 10
  },
  {
    id: 50,
    question: "Adolf Hitler'in II. Dünya Savaşı sırasında Sovyetler Birliği'ni tamamen işgal etmek amacıyla başlattığı, dünya tarihinin en büyük askeri kara harekatının adı nedir?",
    options: ["Barbarossa Harekâtı", "Stalingrad Taarruzu", "Citadel Harekâtı", "Kayıp Ordu Seferi"],
    answer: "Barbarossa Harekâtı",
    difficulty: "medium",
    points: 20
  },
  {
    id: 51,
    question: "Dünyanın yedi harikasından biri olan ve günümüzde de ayakta kalmayı başaran tek yapı hangisidir?",
    options: ["Giza Piramidi", "Babil'in Asma Bahçeleri", "Artemis Tapınağı", "İskenderiye Feneri"],
    answer: "Giza Piramidi",
    difficulty: "easy",
    points: 10
  },
  {
    id: 52,
    question: "Rönesans döneminin en büyük dehalarından olan, 'Mona Lisa' ve 'Son Akşam Yemeği' tablolarıyla tanınan ünlü İtalyan ressam ve mucit kimdir?",
    options: ["Leonardo da Vinci", "Michelangelo", "Rafael", "Donatello"],
    answer: "Leonardo da Vinci",
    difficulty: "medium",
    points: 20
  },
  {
    id: 53,
    question: "1756-1763 yılları arasında Avrupa devletleri ile kolonileri arasında yaşanan ve İngiltere'nin Fransa'yı yenerek sömürge lideri olmasını sağlayan savaşların adı nedir?",
    options: ["Yedi Yıl Savaşları", "Otuz Yıl Savaşları", "Yüzyıl Savaşları", "Veraset Savaşları"],
    answer: "Yedi Yıl Savaşları",
    difficulty: "hard",
    points: 30
  },
  {
    id: 54,
    question: "Fransız İhtilali'nin ardından kurulan terör döneminin liderliğini yapan, ancak daha sonra kendisi de giyotinle idam edilen Jakoben lider kimdir?",
    options: ["Maximilien Robespierre", "Jean-Paul Marat", "Georges Danton", "Napoleon Bonaparte"],
    answer: "Maximilien Robespierre",
    difficulty: "medium",
    points: 20
  },
  {
    id: 55,
    question: "MÖ 4. yüzyılda Yunanistan'dan başlayarak Hindistan'a kadar uzanan devasa bir imparatorluk kuran ve 'Helenizm' kültürünü doğuran ünlü Makedon kral kimdir?",
    options: ["Büyük İskender", "Kral Filippos", "Julius Sezar", "Perikles"],
    answer: "Büyük İskender",
    difficulty: "easy",
    points: 10
  },
  {
    id: 56,
    question: "Aydınlanma Çağı'nın en önemli düşünürlerinden olan, güçler ayrılığı ilkesini ortaya atarak modern demokrasilerin temelini atan Fransız filozof kimdir?",
    options: ["Montesquieu", "Jean-Jacques Rousseau", "Voltaire", "John Locke"],
    answer: "Montesquieu",
    difficulty: "medium",
    points: 20
  },
  {
    id: 57,
    question: "Dünya tarihinin akışını değiştiren matbaanın geliştirilmesi, ilk olarak Asya'da hangi uygarlıkta ahşap kalıplarla uygulanmaya başlanmıştır?",
    options: ["Çin Uygarlığı", "Hint Uygarlığı", "Mısır Uygarlığı", "İnka Uygarlığı"],
    answer: "Çin Uygarlığı",
    difficulty: "easy",
    points: 10
  },
  {
    id: 58,
    question: "1618-1648 yılları arasında Avrupa'da Katolikler ve Protestanlar arasında yaşanan, Kutsal Roma İmparatorluğu'nun parçalanmasına zemin hazırlayan savaşların genel adı nedir?",
    options: ["Otuz Yıl Savaşları", "Yüzyıl Savaşları", "Güller Savaşları", "Yedi Yıl Savaşları"],
    answer: "Otuz Yıl Savaşları",
    difficulty: "hard",
    points: 30
  },
  {
    id: 59,
    question: "Soğuk Savaş döneminde, SSCB'nin 1957 yılında uzaya fırlattığı ve insanlık tarihinin ilk yapay uydusu olma unvanını kazanan uydunun adı nedir?",
    options: ["Sputnik 1", "Vostok 1", "Apollo 11", "Explorer 1"],
    answer: "Sputnik 1",
    difficulty: "medium",
    points: 20
  },
  {
    id: 60,
    question: "İkinci Dünya Savaşı'nın patlak vermesine neden olan doğrudan askeri gelişme, 1 Eylül 1939'da Almanya'nın hangi ülkeyi işgal etmesidir?",
    options: ["Polonya", "Fransa", "Çekoslovakya", "Avusturya"],
    answer: "Polonya",
    difficulty: "easy",
    points: 10
  },
  {
    id: 61,
    question: "Soğuk Savaş döneminde uzaya giden ilk insan olma unvanını, 1961 yılında Vostok 1 kapsülüyle elde eden Sovyet kozmonot kimdir?",
    options: ["Yuri Gagarin", "Neil Armstrong", "Aleksey Leonov", "John Glenn"],
    answer: "Yuri Gagarin",
    difficulty: "medium",
    points: 20
  },
  {
    id: 62,
    question: "1962 yılında ABD ve SSCB'yi nükleer bir savaşın eşiğine getiren, Soğuk Savaş'ın en sıcak diplomatik ve askeri krizi aşağıdakilerden hangisidir?",
    options: ["Küba Füze Krizi", "Berlin Ablukası", "Süveyş Krizi", "U-2 Casus Uçak Krizi"],
    answer: "Küba Füze Krizi",
    difficulty: "hard",
    points: 30
  },
  {
    id: 63,
    question: "İnsanlık tarihinde tarımsal üretime geçilen, hayvanların evcilleştirildiği ve yerleşik köy hayatının başladığı tarih öncesi çağ hangisidir?",
    options: ["Neolitik Çağ", "Paleolitik Çağ", "Mezoliter Çağ", "Kalkolitik Çağ"],
    answer: "Neolitik Çağ",
    difficulty: "easy",
    points: 10
  },
  {
    id: 64,
    question: "Sanayi Devrimi'nin temelini oluşturan buhar makinesini geliştirerek endüstriyel üretime uygun hale getiren İskoç mucit kimdir?",
    options: ["James Watt", "Thomas Newcomen", "George Stephenson", "Robert Fulton"],
    answer: "James Watt",
    difficulty: "medium",
    points: 20
  },
  {
    id: 65,
    question: "Fransa ile İngiltere arasında yapılan Yüzyıl Savaşları sırasında, Orleans kuşatmasını kırarak Fransız ordusuna ilham veren efsanevi kadın halk kahramanı kimdir?",
    options: ["Jeanne d'Arc", "Marie Antoinette", "Kraliçe Elizabeth", "Catherine de Medici"],
    answer: "Jeanne d'Arc",
    difficulty: "hard",
    points: 30
  },
  {
    id: 66,
    question: "Birinci Dünya Savaşı'nın ardından küresel barışı korumak amacıyla kurulan ancak II. Dünya Savaşı'nın çıkmasını engelleyemeyen cemiyetin adı nedir?",
    options: ["Milletler Cemiyeti", "Birleşmiş Milletler", "Varşova Paktı", "Lahey Adalet Divanı"],
    answer: "Milletler Cemiyeti",
    difficulty: "easy",
    points: 10
  },
  {
    id: 67,
    question: "15. yüzyılın sonlarında Ümit Burnu'nu aşarak Hindistan deniz yolunu bulan Portekizli kaşif aşağıdakilerden hangisidir?",
    options: ["Vasco da Gama", "Bartolomeu Dias", "Kristof Kolomb", "Amerigo Vespucci"],
    answer: "Vasco da Gama",
    difficulty: "medium",
    points: 20
  },
  {
    id: 68,
    question: "Güney Amerika'daki İnka İmparatorluğu'nu 16. yüzyılda acımasızca işgal ederek yıkan ünlü İspanyol fatih kimdir?",
    options: ["Francisco Pizarro", "Hernán Cortés", "Diego de Almagro", "Vasco Núñez de Balboa"],
    answer: "Francisco Pizarro",
    difficulty: "hard",
    points: 30
  },
  {
    id: 69,
    question: "Meksika ve Orta Amerika topraklarında büyük tapınaklar, takvimler ve gelişmiş bir yazı sistemi kuran, Coğrafi Keşifler öncesi ünlü uygarlık hangisidir?",
    options: ["Maya Uygarlığı", "İnka Uygarlığı", "Aztek Uygarlığı", "Mısır Uygarlığı"],
    answer: "Maya Uygarlığı",
    difficulty: "easy",
    points: 10
  },
  {
    id: 70,
    question: "16. yüzyılda Meksika topraklarındaki devasa Aztek İmparatorluğu'nu işgal ederek ortadan kaldıran İspanyol komutan kimdir?",
    options: ["Hernán Cortés", "Francisco Pizarro", "Pedro de Alvarado", "Juan Ponce de León"],
    answer: "Hernán Cortés",
    difficulty: "medium",
    points: 20
  },
  {
    id: 71,
    question: "19. yüzyılın başlarında Avrupa'nın altını üstüne getiren, 'Waterloo Savaşı'ndaki mağlubiyetinin ardından Saint Helena adasına sürgün edilen Fransız imparator kimdir?",
    options: ["Napoleon Bonaparte", "Kral XVI. Louis", "Kral X. Charles", "III. Napoleon"],
    answer: "Napoleon Bonaparte",
    difficulty: "hard",
    points: 30
  },
  {
    id: 72,
    question: "Antik Roma'da Cumhuriyet döneminin sonlarında diktatörlüğünü ilan eden ve meclis binasında suikasta uğrayarak 'Sen de mi Brütüs?' sözünü söyleyen lider kimdir?",
    options: ["Julius Sezar", "Sezar Augustus", "Neron", "Marcus Aurelius"],
    answer: "Julius Sezar",
    difficulty: "easy",
    points: 10
  },
  {
    id: 73,
    question: "Antik Çağ'da 'Tarihin Babası' olarak anılan, Pers Savaşları'nı anlattığı dev eseriyle modern tarih yazıcılığının temelini atan Yunan yazar kimdir?",
    options: ["Herodot", "Thukididis", "Homeros", "Aristo"],
    answer: "Herodot",
    difficulty: "medium",
    points: 20
  },
  {
    id: 74,
    question: "19. yüzyılda Almanya'nın küçük prensliklerden kurtulup tek bir büyük imparatorluk haline gelmesini sağlayan 'Demir Şansölye' lakaplı devlet adamı kimdir?",
    options: ["Otto von Bismarck", "Klemens von Metternich", "Kaiser Wilhelm", "Krupp"],
    answer: "Otto von Bismarck",
    difficulty: "hard",
    points: 30
  },
  {
    id: 75,
    question: "İkinci Dünya Savaşı sırasında faşist İtalya'nın diktatör liderliğini yapan ve 'Kara Gömlekliler' hareketiyle iktidara gelen isim kimdir?",
    options: ["Benito Mussolini", "Adolf Hitler", "Francisco Franco", "Philippe Pétain"],
    answer: "Benito Mussolini",
    difficulty: "easy",
    points: 10
  },
  {
    id: 76,
    question: "1945 yılında ABD, İngiltere ve SSCB liderlerinin katıldığı, İkinci Dünya Savaşı sonrası dünyanın yeni düzenini ve nüfuz alanlarını belirleyen ünlü konferans hangisidir?",
    options: ["Yalta Konferansı", "Tahran Konferansı", "Potsdam Konferansı", "Casablanca Konferansı"],
    answer: "Yalta Konferansı",
    difficulty: "medium",
    points: 20
  },
  {
    id: 77,
    question: "1955 yılında Soğuk Savaş döneminde NATO'ya karşı Doğu Bloku komünist ülkelerinin kurduğu askeri savunma ittifakı hangisidir?",
    options: ["Varşova Paktı", "Kominform", "Comecon", "Bağdat Paktı"],
    answer: "Varşova Paktı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 78,
    question: "19. yüzyılın ortalarında İtalya'daki küçük devletçikleri birleştirerek modern İtalya Krallığı'nın kurulmasını sağlayan halk kahramanı kimdir?",
    options: ["Giuseppe Garibaldi", "Camillo Cavour", "Mazzini", "II. Victor Emmanuel"],
    answer: "Giuseppe Garibaldi",
    difficulty: "easy",
    points: 10
  },
  {
    id: 79,
    question: "Aydınlanma Çağı'nın babalarından kabul edilen, 'Yöntem Üzerine Konuşma' adlı eseriyle 'Düşünüyorum, öyleyse varım' sözünü dünyaya kazandıran Fransız filozof kimdir?",
    options: ["René Descartes", "John Locke", "Immanuel Kant", "Baruch Spinoza"],
    answer: "René Descartes",
    difficulty: "medium",
    points: 20
  },
  {
    id: 80,
    question: "Antik Roma'da MÖ 73 yılında kölelerin ve gladyatörlerin haklarını almak amacıyla Roma Cumhuriyeti'ne karşı başlattığı dev isyanın lideri kimdir?",
    options: ["Spartaküs", "Crixus", "Gannicus", "Vercingetorix"],
    answer: "Spartaküs",
    difficulty: "hard",
    points: 30
  },
  {
    id: 81,
    question: "Orta Çağ'da feodal beylerin topraklarında karın tokluğuna çalışan, hiçbir hakkı bulunmayan ve toprağa bağlı yaşayan köylülere ne ad verilirdi?",
    options: ["Serf", "Vasal", "Süzeren", "Burjuva"],
    answer: "Serf",
    difficulty: "easy",
    points: 10
  },
  {
    id: 82,
    question: "1929 yılında ABD'de New York Borsası'nın çökmesiyle başlayan, tüm dünyayı sarsan ve işsizliğe yol açan ekonomik krizin adı nedir?",
    options: ["Büyük Buhran", "Hiperenflasyon Krizi", "Petrol Şoku", "Mali Çöküş"],
    answer: "Büyük Buhran",
    difficulty: "medium",
    points: 20
  },
  {
    id: 83,
    question: "İkinci Dünya Savaşı sırasında Nazi Almanyası'nın Yahudilere ve diğer azınlıklara yönelik uyguladığı sistemli soykırım hareketine verilen isim hangisidir?",
    options: ["Holokost", "Pogrom", "Etnik Temizlik", "Büyük Tasfiye"],
    answer: "Holokost",
    difficulty: "hard",
    points: 30
  },
  {
    id: 84,
    question: "Tarihte bilinen ilk yazılı destan olma özelliğini taşıyan ve ölümsüzlüğü arayan bir kralı anlatan Mezopotamya eseri hangisidir?",
    options: ["Gılgamış Destanı", "Yaratılış Destanı", "Odissea", "İlyada"],
    answer: "Gılgamış Destanı",
    difficulty: "easy",
    points: 10
  },
  {
    id: 85,
    question: "İkinci Dünya Savaşında Nazi Almanyası'nın yenilgiye uğratılmasında dönüm noktası sayılan, tarihin en kanlı şehir kuşatması ve savaşı hangisidir?",
    options: ["Stalingrad Savaşı", "Kursk Savaşı", "Berlin Savaşı", "Moskova Kuşatması"],
    answer: "Stalingrad Savaşı",
    difficulty: "medium",
    points: 20
  },
  {
    id: 86,
    question: "1947 yılında ABD'nin komünizm tehdidi altındaki ülkelere askeri ve ekonomik yardım yapmasını öngören doktrin hangisidir?",
    options: ["Truman Doktrini", "Marshall Planı", "Monroe Doktrini", "Eisenhower Doktrini"],
    answer: "Truman Doktrini",
    difficulty: "hard",
    points: 30
  },
  {
    id: 87,
    question: "ABD'nin İkinci Dünya Savaşı'nın ardından Avrupa ülkelerinin ekonomik olarak kalkınması ve komünizme kapılmaması amacıyla uyguladığı dev yardım planı hangisidir?",
    options: ["Marshall Planı", "Truman Doktrini", "Molotov Planı", "Schuman Bildirgesi"],
    answer: "Marshall Planı",
    difficulty: "easy",
    points: 10
  },
  {
    id: 88,
    question: "MÖ 13. yüzyılda gerçekleşen, Truva atı efsanesiyle bilinen ve Homeros'un İlyada destanına konu olan ünlü antik savaş hangisidir?",
    options: ["Truva Savaşı", "Pers Savaşı", "Peloponnes Savaşı", "Babil Savaşı"],
    answer: "Truva Savaşı",
    difficulty: "medium",
    points: 20
  },
  {
    id: 89,
    question: "1950-1953 yılları arasında yaşanan, Türkiye'nin de NATO'ya girmek amacıyla asker gönderdiği Soğuk Savaş dönemi sıcak çatışması hangisidir?",
    options: ["Kore Savaşı", "Vietnam Savaşı", "Süveyş Savaşı", "Körfez Savaşı"],
    answer: "Kore Savaşı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 90,
    question: "Soğuk Savaş'ın sembol isimlerinden olan, Güney Afrika'daki ırkçı 'Apartayd' rejimine karşı verdiği mücadele yüzünden 27 yıl hapis yatan ve ülkenin ilk siyahi devlet başkanı seçilen efsanevi lider kimdir?",
    options: ["Nelson Mandela", "Malcolm X", "Martin Luther King", "Kofi Annan"],
    answer: "Nelson Mandela",
    difficulty: "easy",
    points: 10
  },
  {
    id: 91,
    question: "1991 yılında parçalanarak Soğuk Savaş'ın resmen bitmesine ve dünyadaki iki kutuplu düzenin sona ermesine yol açan devasa komünist devlet hangisidir?",
    options: ["Sovyetler Birliği", "Yugoslavya", "Çekoslovakya", "Doğu Almanya"],
    answer: "Sovyetler Birliği",
    difficulty: "medium",
    points: 20
  },
  {
    id: 92,
    question: "1960'lı ve 70'li yıllarda ABD'nin komünist yayılmayı engellemek amacıyla asker gönderdiği, ancak ağır kayıplar vererek geri çekilmek zorunda kaldığı asya ülkesi hangisidir?",
    options: ["Vietnam", "Kore", "Kamboçya", "Laos"],
    answer: "Vietnam",
    difficulty: "hard",
    points: 30
  },
  {
    id: 93,
    question: "1453 yılında Fatih Sultan Mehmet tarafından fethedilen, Doğu Roma İmparatorluğu'nun başkenti olan tarihi şehir hangisidir?",
    options: ["İstanbul", "Roma", "Atina", "İskenderiye"],
    answer: "İstanbul",
    difficulty: "easy",
    points: 10
  },
  {
    id: 94,
    question: "Rönesans döneminde Michelangelo tarafından İtalya'da yapılan, anatomi ve estetik dehasını gösteren dünyanın en ünlü mermer heykel başyapıtı hangisidir?",
    options: ["Davud Heykeli", "Musa'nın Hükmü", "Pietà", "Düşünen Adam"],
    answer: "Davud Heykeli",
    difficulty: "medium",
    points: 20
  },
  {
    id: 95,
    question: "1914 yılında I. Dünya Savaşı başladığında, İngiltere, Fransa ve Rusya'nın oluşturduğu askeri ittifak bloğuna ne ad verilirdi?",
    options: ["İtilaf Devletleri", "İttifak Devletleri", "Mihver Devletler", "Müttefikler"],
    answer: "İtilaf Devletleri",
    difficulty: "hard",
    points: 30
  },
  {
    id: 96,
    question: "Birinci Dünya Savaşı'nda Almanya, Avusturya-Macaristan ve Osmanlı İmparatorluğu'nun yer aldığı askeri bloğa ne ad verilirdi?",
    options: ["İttifak Devletleri", "İtilaf Devletleri", "Mihver Devletler", "Müttefik Devletler"],
    answer: "İttifak Devletleri",
    difficulty: "easy",
    points: 10
  },
  {
    id: 97,
    question: "1969 yılında Apollo 11 uzay aracıyla Ay'a ayak basan ve 'İnsan için küçük, insanlık için dev bir adım' sözünü söyleyen Amerikalı astronot kimdir?",
    options: ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "Michael Collins"],
    answer: "Neil Armstrong",
    difficulty: "medium",
    points: 20
  },
  {
    id: 98,
    question: "1980'li yıllarda SSCB lideri Mihail Gorbaçov tarafından uygulanan, Sovyet sistemini dışa açmayı ve yeniden yapılandırmayı hedefleyen reform politikalarının adları nedir?",
    options: ["Glasnost ve Perestroyka", "Gomulka ve Titoizm", "Détente ve Ostpolitik", "Kominform ve Comecon"],
    answer: "Glasnost ve Perestroyka",
    difficulty: "hard",
    points: 30
  },
  {
    id: 99,
    question: "Birinci Dünya Savaşı'nın ardından ABD Başkanı Woodrow Wilson tarafından yayımlanan, sömürgeciliğe karşı çıkan ve ulusların kendi kaderini tayin etmesini öngören ilkelerin adı nedir?",
    options: ["Wilson İlkeleri", "Marshall Planı", "Balfour Deklarasyonu", "Monroe Doktrini"],
    answer: "Wilson İlkeleri",
    difficulty: "easy",
    points: 10
  },
  {
    id: 100,
    question: "Dünya tarihinin bilinen ilk kütüphanesi olan Asurbanipal Kütüphanesi hangi kadim Mezopotamya uygarlığına aittir?",
    options: ["Asurlar", "Sümerler", "Babiller", "Akadlar"],
    answer: "Asurlar",
    difficulty: "easy",
    points: 10
  },
  {
    id: 101,
    question: "Tarihte ilk düzenli ve sürekli orduyu kurarak Mezopotamya'da ilk imparatorluğu inşa eden uygarlık hangisidir?",
    options: ["Akadlar", "Elamlar", "Babiller", "Sümerler"],
    answer: "Akadlar",
    difficulty: "medium",
    points: 20
  },
  {
    id: 102,
    question: "Antik Roma'da Sezar'ın ölümünün ardından kurulan 2. Triumvirlik ittifakında Octavianus ve Lepidus ile birlikte yer alan ünlü Romalı general kimdir?",
    options: ["Marcus Antonius", "Pompeius", "Crassus", "Brutus"],
    answer: "Marcus Antonius",
    difficulty: "hard",
    points: 30
  },
  {
    id: 103,
    question: "Tarihte 'Pax Romana' olarak bilinen, imparatorluğun en istikrarlı ve geniş sınırlara ulaştığı dönemi başlatan ilk Roma imparatoru kimdir?",
    options: ["Augustus", "Julius Sezar", "Neron", "Traianus"],
    answer: "Augustus",
    difficulty: "medium",
    points: 20
  },
  {
    id: 104,
    question: "Antik Yunanistan'da felsefenin kurucularından sayılan, öğrencilerinden Platon'u yetiştiren ve düşünceleri yüzünden ölüme mahkûm edilen filozof kimdir?",
    options: ["Sokrat", "Aristo", "Epikür", "Diyojen"],
    answer: "Sokrat",
    difficulty: "easy",
    points: 10
  },
  {
    id: 105,
    question: "Aydınlanma Çağı'nda 'Toplum Sözleşmesi' adlı eseri yazarak Fransız İhtilali'nin halk egemenliği fikrine en büyük ilhamı veren filozof kimdir?",
    options: ["Jean-Jacques Rousseau", "John Locke", "Voltaire", "Thomas Hobbes"],
    answer: "Jean-Jacques Rousseau",
    difficulty: "medium",
    points: 20
  },
  {
    id: 106,
    question: "17. yüzyılda İngiltere'de krallık rejimini yıkarak kısa süreliğine cumhuriyet ilan eden ve ülkeyi 'Askeri Diktatör' olarak yöneten lider kimdir?",
    options: ["Oliver Cromwell", "I. Charles", "II. Charles", "William Orange"],
    answer: "Oliver Cromwell",
    difficulty: "hard",
    points: 30
  },
  {
    id: 107,
    question: "Rönesans'ın en parlak döneminde Sistina Şapeli'nin tavan fresklerini boyayan ve ünlü 'Adam'ın Yaratılışı' eserini üreten İtalyan sanatçı kimdir?",
    options: ["Michelangelo", "Leonardo da Vinci", "Donatello", "Sandro Botticelli"],
    answer: "Michelangelo",
    difficulty: "easy",
    points: 10
  },
  {
    id: 108,
    question: "Avrupa'da feodal beylerin gücünü kırarak mutlak krallıkların kurulmasını sağlayan, derebeylerin şatolarını yıkan askeri teknoloji hangisidir?",
    options: ["Büyük Kuşatma Topları", "Arbalet", "Zırhlı Süvariler", "Barutlu Savaş Gemileri"],
    answer: "Büyük Kuşatma Topları",
    difficulty: "medium",
    points: 20
  },
  {
    id: 109,
    question: "Coğrafi Keşifler sırasında, Amerika kıtasının yeni bir kıta olduğunu fark eden ve bu 'Yeni Dünya'ya adı verilen İtalyan denizci kimdir?",
    options: ["Amerigo Vespucci", "Kristof Kolomb", "Ferdinand Macellan", "John Cabot"],
    answer: "Amerigo Vespucci",
    difficulty: "hard",
    points: 30
  },
  {
    id: 110,
    question: "Birinci Dünya Savaşı'nı resmen başlatan veliaht suikastı, 1914 yılında hangi Balkan şehrinde gerçekleşmiştir?",
    options: ["Saraybosna", "Belgrad", "Üsküp", "Sofya"],
    answer: "Saraybosna",
    difficulty: "easy",
    points: 10
  },
  {
    id: 111,
    question: "19. yüzyılda sömürgecilik yarışının zirveye ulaşmasıyla Avrupalı devletlerin Afrika topraklarını kendi aralarında masada paylaştığı tarihi konferans hangisidir?",
    options: ["Berlin Konferansı", "Viyana Kongresi", "Paris Barış Konferansı", "Londra Konferansı"],
    answer: "Berlin Konferansı",
    difficulty: "medium",
    points: 20
  },
  {
    id: 112,
    question: "İkinci Dünya Savaşı'nın Pasifik cephesinde, ABD'nin nükleer bombaları fırlatmadan önce Japonya ile yaptığı tarihin en büyük ve kanlı ada savunma savaşı hangisidir?",
    options: ["Okinawa Savaşı", "Iwo Jima Savaşı", "Guadalcanal Savaşı", "Midway Savaşı"],
    answer: "Okinawa Savaşı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 113,
    question: "Soğuk Savaş döneminde nükleer silahların gölgesinde mücadele eden iki süper güç hangi devletlerdir?",
    options: ["ABD - SSCB", "İngiltere - Almanya", "ABD - Çin", "Fransa - Rusya"],
    answer: "ABD - SSCB",
    difficulty: "easy",
    points: 10
  },
  {
    id: 114,
    question: "1961 yılında Doğu Almanya'dan Batı'ya kaçışları engellemek amacıyla bir gecede örülmeye başlanan ve Soğuk Savaş'ın 'Utanç Duvarı' olan yapı hangisidir?",
    options: ["Berlin Duvarı", "Demir Perde Duvarı", "Avrupa Sınır Duvarı", "Gediz Duvarı"],
    answer: "Berlin Duvarı",
    difficulty: "medium",
    points: 20
  },
  {
    id: 115,
    question: "Soğuk Savaş döneminde uzay yarışını başlatan SSCB'nin uzaya gönderdiği ilk canlı olan efsanevi köpeğin adı nedir?",
    options: ["Laika", "Belka", "Strelka", "Sputnik"],
    answer: "Laika",
    difficulty: "hard",
    points: 30
  },
  {
    id: 116,
    question: "Tarihte insan haklarının ilk yazılı taslağı kabul edilen ve Babil'i fetheden Pers kralı tarafından yayımlanan silindirik belge hangisidir?",
    options: ["Cyrus Silindiri", "Hammurabi Kanunları", "Urnammu Kitabesi", "Rosetta Taşı"],
    answer: "Cyrus Silindiri",
    difficulty: "easy",
    points: 10
  },
  {
    id: 117,
    question: "Sanayi Devrimi'nin lokomotif gücü olan kömür ve demir yataklarına sahip olmak için Fransa ile Almanya arasında yüzyıllar boyu krize neden olan tarihi bölge hangisidir?",
    options: ["Alsas-Loren", "Rur Bölgesi", "Südetler", "Silezya"],
    answer: "Alsas-Loren",
    difficulty: "medium",
    points: 20
  },
  {
    id: 118,
    question: "Fransız İhtilali'nin simgesi olan ve siyasi suçluların, aydınların kapatıldığı, halk isyanıyla 14 Temmuz 1789'da yıkılan ünlü kalenin adı nedir?",
    options: ["Bastille Hapishanesi", "Versay Sarayı", "Tuileries Sarayı", "Conciergerie"],
    answer: "Bastille Hapishanesi",
    difficulty: "hard",
    points: 30
  },
  {
    id: 119,
    question: "Dünya savaşları tarihinde ilk kez tankların ve kimyasal gazların yoğun olarak kullanıldığı, siper savaşlarıyla bilinen küresel çatışma hangisidir?",
    options: ["Birinci Dünya Savaşı", "İkinci Dünya Savaşı", "Napolyon Savaşları", "Yedi Yıl Savaşları"],
    answer: "Birinci Dünya Savaşı",
    difficulty: "easy",
    points: 10
  },
  {
    id: 120,
    question: "14. yüzyılda İngiltere tahtı üzerinde hak iddia eden York ve Lancaster hanedanları arasında yaşanan, 'Güller Savaşı' olarak bilinen iç savaş hangi ülkede gerçekleşmiştir?",
    options: ["İngiltere", "Fransa", "İskoçya", "Almanya"],
    answer: "İngiltere",
    difficulty: "medium",
    points: 20
  },
  {
    id: 121,
    question: "Napolyon Savaşları'nın ardından 1815 yılında toplanan ve Avrupa'nın sınırlarını krallıkları koruyacak şekilde yeniden çizen tarihi kongre hangisidir?",
    options: ["Viyana Kongresi", "Berlin Kongresi", "Paris Konferansı", "Aachen Kongresi"],
    answer: "Viyana Kongresi",
    difficulty: "hard",
    points: 30
  },
  {
    id: 122,
    question: "İkinci Dünya Savaşı'nın Avrupa cephesini tamamen bitiren tarihi olay aşağıdakilerden hangisidir?",
    options: ["Berlin'in düşmesi ve Nazi Almanyası'nın koşulsuz teslim olması", "Normandiya Çıkarması", "Atom bombasının atılması", "Stalingrad Zaferi"],
    answer: "Berlin'in düşmesi ve Nazi Almanyası'nın koşulsuz teslim olması",
    difficulty: "easy",
    points: 10
  },
  {
    id: 123,
    question: "1919 yılında I. Dünya Savaşı'nın galip devletleri tarafından Paris Barış Konferansı'nda kurulan, sömürgeciliğin yeni adı olan sistem hangisidir?",
    options: ["Manda ve Himaye Sistemi", "Açık Kapı Politikası", "Merkantilizm", "Asimilasyon"],
    answer: "Manda ve Himaye Sistemi",
    difficulty: "medium",
    points: 20
  },
  {
    id: 124,
    question: "Coğrafi Keşifler sırasında, dünyanın çevresini dolaşan ilk seferi başlatan ancak Filipinler'de yerlilerle yaptığı savaşta ölen Macellan'ın ardından seferi tamamlayan denizci kimdir?",
    options: ["Juan Sebastián Elcano", "Vasco da Gama", "Bartolomeu Dias", "Amerigo Vespucci"],
    answer: "Juan Sebastián Elcano",
    difficulty: "hard",
    points: 30
  },
  {
    id: 125,
    question: "Antik Mısır yazısı olan hiyerogliflerin okunmasını sağlayan, Napolyon'un Mısır seferi sırasında bulunan ünlü üç dilli taş hangisidir?",
    options: ["Rosetta Taşı", "Hammurabi Steli", "Behistun Kitabesi", "Moab Taşı"],
    answer: "Rosetta Taşı",
    difficulty: "easy",
    points: 10
  },
  {
    id: 126,
    question: "19. yüzyılda İtalya'nın birliğini sağlamak amacıyla kurulan ve Avusturya işgaline karşı 'Kırmızı Gömlekliler' ordusuyla savaşan efsanevi ulusal kahraman kimdir?",
    options: ["Giuseppe Garibaldi", "Count Cavour", "Mazzini", "Victor Emmanuel"],
    answer: "Giuseppe Garibaldi",
    difficulty: "medium",
    points: 20
  },
  {
    id: 127,
    question: "1648 yılında Otuz Yıl Savaşları'nı bitiren Vestfalya Antlaşması'nın dünya siyaset tarihi açısından en önemli sonucu aşağıdakilerden hangisidir?",
    options: ["Modern ulus devletler sisteminin ve egemenlik ilkelerinin temelinin atılması", "Papalığın gücünün artması", "Sömürgeciliğin tamamen bitmesi", "Almanya'nın tek bir devlet olması"],
    answer: "Modern ulus devletler sisteminin ve egemenlik ilkelerinin temelinin atılması",
    difficulty: "hard",
    points: 30
  },
  {
    id: 128,
    question: "Orta Çağ boyunca Asya'dan gelen ipekli kumaşların ve porselenlerin Avrupa'ya taşındığı, kervanların geçtiği tarihi ticaret yolu hangisidir?",
    options: ["İpek Yolu", "Baharat Yolu", "Kral Yolu", "Kürk Yolu"],
    answer: "İpek Yolu",
    difficulty: "easy",
    points: 10
  },
  {
    id: 129,
    question: "15. yüzyılda Avrupa'da kilisenin endüljans ve aforoz gibi uygulamalarına karşı Wittenberg Kilisesi'nin duvarına 95 maddelik bildiri asan din adamı kimdir?",
    options: ["Martin Luther", "Jean Calvin", "John Knox", "Erasmus"],
    answer: "Martin Luther",
    difficulty: "medium",
    points: 20
  },
  {
    id: 130,
    question: "Coğrafi Keşifler öncesinde, 16. yüzyılın başlarında Güney Amerika'nın Peru dağlarında devasa bir imparatorluk ve taş şehirler kuran gizemli medeniyet hangisidir?",
    options: ["İnka Medeniyeti", "Aztek Medeniyeti", "Maya Medeniyeti", "Olmek Medeniyeti"],
    answer: "İnka Medeniyeti",
    difficulty: "hard",
    points: 30
  },
  {
    id: 131,
    question: "Antik Roma'da halkın eğlenmesi için gladyatörlerin vahşi hayvanlarla dövüştürüldüğü, günümüze kadar ulaşan dev amfitiyatronun adı nedir?",
    options: ["Kolezyum", "Panteon", "Partenon", "Forum Roma"],
    answer: "Kolezyum",
    difficulty: "easy",
    points: 10
  },
  {
    id: 132,
    question: "1929 yılında New York Borsası'nın çökmesiyle başlayan ve tüm sanayi ülkelerini vurarak milyonlarca insanı işsiz bırakan küresel krizin adı nedir?",
    options: ["Büyük Buhran", "Hiperenflasyon Şoku", "Petrol Krizi", "Kara Çarşamba Enflasyonu"],
    answer: "Büyük Buhran",
    difficulty: "medium",
    points: 20
  },
  {
    id: 133,
    question: "İkinci Dünya Savaşı sırasında Nazi Almanyası'nın işgal ettiği Fransa'da kurulan ve Nazilerle işbirliği yapan işbirlikçi hükümetin adı nedir?",
    options: ["Vichy Hükümeti", "Direniş Cephesi", "Özgür Fransa Hükümeti", "Petain Rejimi"],
    answer: "Vichy Hükümeti",
    difficulty: "hard",
    points: 30
  },
  {
    id: 134,
    question: "1945 yılında kurulan Birleşmiş Milletler'in dünya barışını korumakla görevli, beş daimi üyenin veto hakkına sahip olduğu en güçlü organı hangisidir?",
    options: ["BM Güvenlik Konseyi", "BM Genel Kurulu", "Uluslararası Adalet Divanı", "BM Ekonomik Konseyi"],
    answer: "BM Güvenlik Konseyi",
    difficulty: "easy",
    points: 10
  },
  {
    id: 135,
    question: "Soğuk Savaş döneminde, ABD'nin liderliğindeki Batı Bloku'na karşı Doğu Bloku komünist ülkelerinin 1955'te kurduğu askeri savunma ittifakı hangisidir?",
    options: ["Varşova Paktı", "NATO", "Kominform", "Sadabat Paktı"],
    answer: "Varşova Paktı",
    difficulty: "medium",
    points: 20
  },
  {
    id: 136,
    question: "1947 yılında yayımlanan ve ABD'nin komünizm tehdidi altındaki devletlere nükleer ve mali destek vermesini öngören dış politika doktrini hangisidir?",
    options: ["Truman Doktrini", "Marshall Planı", "Monroe Doktrini", "Eisenhower Planı"],
    answer: "Truman Doktrini",
    difficulty: "hard",
    points: 30
  },
  {
    id: 137,
    question: "İkinci Dünya Savaşı'nın dönüm noktası kabul edilen, Müttefik ordularının 1944 yılında Fransa'yı Nazilerden kurtarmak için düzenlediği devasa deniz operasyonu hangisidir?",
    options: ["Normandiya Çıkarması", "Barbarossa Harekatı", "Stalingrad Taarruzu", "Pearl Harbor Baskını"],
    answer: "Normandiya Çıkarması",
    difficulty: "easy",
    points: 10
  },
  {
    id: 138,
    question: "1969 yılında Apollo 11 uzay aracıyla Ay'a ilk ayak basan insan olma unvanını kazanan Amerikalı astronot kimdir?",
    options: ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "John Glenn"],
    answer: "Neil Armstrong",
    difficulty: "medium",
    points: 20
  },
  {
    id: 139,
    question: "1980'li yıllarda SSCB'nin çöküşünü hızlandıran, Gorbaçov tarafından uygulanan 'Glasnost' politikasının yanındaki ekonomik 'Yeniden Yapılandırma' ilkesinin adı nedir?",
    options: ["Perestroyka", "Kominform", "Comecon", "Détente"],
    answer: "Perestroyka",
    difficulty: "hard",
    points: 30
  },
  {
    id: 140,
    question: "Dünya tarihinde I. Dünya Savaşı'nın ardından mağlup devletlerin toprak bütünlüğünü hiçe sayan sömürgeci paylaşım planlarına zemin hazırlayan ABD Başkanı belgesi hangisidir?",
    options: ["Wilson İlkeleri", "Truman Doktrini", "Marshall Planı", "Monroe Bildirisi"],
    answer: "Wilson İlkeleri",
    difficulty: "easy",
    points: 10
  },
  {
    id: 141,
    question: "Antik Çağ'da Anadolu ile İran arasında kurulan, Pers İmparatorluğu'nun ticaret ve haberleşme ağını güçlendiren ünlü yol hangisidir?",
    options: ["Kral Yolu", "İpek Yolu", "Baharat Yolu", "Amber Yolu"],
    answer: "Kral Yolu",
    difficulty: "medium",
    points: 20
  },
  {
    id: 142,
    question: "MÖ 3. yüzyılda Kartaca'nın efsanevi generali Hannibal'ın fillerle Alp Dağları'nı aşarak Roma Cumhuriyeti topraklarını işgal ettiği ünlü savaşların adı nedir?",
    options: ["Pön Savaşları", "Peloponnes Savaşları", "Pers Savaşları", "Galya Savaşları"],
    answer: "Pön Savaşları",
    difficulty: "hard",
    points: 30
  },
  {
    id: 143,
    question: "Rönesans döneminin zirvesinde İtalya'da yapılan, anatomi, estetik ve oran harikası kabul edilen dünyaca ünlü 'Davud' heykelinin heykeltıraşı kimdir?",
    options: ["Michelangelo", "Leonardo da Vinci", "Donatello", "Rafael"],
    answer: "Michelangelo",
    difficulty: "easy",
    points: 10
  },
  {
    id: 144,
    question: "1950-1953 yılları arasında yaşanan, Türkiye'nin de NATO ittifakına üye olabilmek amacıyla asker göndererek tugay düzeyinde savaştığı Uzak Doğu ülkesi hangisidir?",
    options: ["Kore", "Vietnam", "Kamboçya", "Tayland"],
    answer: "Kore",
    difficulty: "medium",
    points: 20
  },
  {
    id: 145,
    question: "19. yüzyılın ikinci yarısında dağınık haldeki Alman prensliklerini tek çatı altında toplayarak modern Alman İmparatorluğu'nu kuran 'Demir Şansölye' lakaplı lider kimdir?",
    options: ["Otto von Bismarck", "Klemens von Metternich", "Adolf Hitler", "Kaiser Wilhelm"],
    answer: "Otto von Bismarck",
    difficulty: "hard",
    points: 30
  },
  {
    id: 146,
    question: "Güney Afrika'da ırkçı Apartayd rejimine karşı verdiği epik mücadeleyle bilinen, 27 yıl hapis yatan ve ülkenin ilk siyahi devlet başkanı olan lider kimdir?",
    options: ["Nelson Mandela", "Malcolm X", "Martin Luther King", "Desmond Tutu"],
    answer: "Nelson Mandela",
    difficulty: "easy",
    points: 10
  },
  {
    id: 147,
    question: "1991 yılında ekonomik açmazlar ve siyasi çözülmeler sonucunda resmen dağılarak Soğuk Savaş'ı bitiren dev komünist devlet hangisidir?",
    options: ["Sovyetler Birliği", "Yugoslavya", "Çekoslovakya", "Doğu Almanya"],
    answer: "Sovyetler Birliği",
    difficulty: "medium",
    points: 20
  },
  {
    id: 148,
    question: "1945 yılında II. Dünya Savaşı sonrasında Nazi suçlularının yargılanması ve uluslararası savaş hukukunun tescillenmesi amacıyla kurulan mahkeme hangisidir?",
    options: ["Nürnberg Mahkemeleri", "Lahey Adalet Divanı", "Tokyo Mahkemesi", "Versay Konseyi"],
    answer: "Nürnberg Mahkemeleri",
    difficulty: "hard",
    points: 30
  },
  {
    id: 149,
    question: "1960'lı yıllarda ABD'nin komünizm yayılımını engellemek amacıyla asker çıkardığı, orman savaşları ve protestolarla tarihe geçen sıcak çatışma bölgesi neresidir?",
    options: ["Vietnam", "Kore", "Küba", "Afganistan"],
    answer: "Vietnam",
    difficulty: "easy",
    points: 10
  },
  {
    id: 150,
    question: "Tarihte batıya doğru yelken açarak Hindistan'a ulaşabileceğini savunan ve 1492'de Amerika kıtasına ayak basan Cenovalı kaptan kimdir?",
    options: ["Kristof Kolomb", "Amerigo Vespucci", "Hernan Cortes", "Vasco da Gama"],
    answer: "Kristof Kolomb",
    difficulty: "easy",
    points: 10
  },
  {
    id: 151,
    question: "1789 Fransız İhtilali'nin ardından yayımlanan ve 'İnsanlar haklar bakımından hür ve eşit doğarlar' ilkesini dünyaya duyuran tarihi beyanname hangisidir?",
    options: ["İnsan ve Yurttaş Hakları Bildirisi", "Magna Carta", "Amerikalı Bağımsızlık Bildirgesi", "Vestfalya Sözleşmesi"],
    answer: "İnsan ve Yurttaş Hakları Bildirisi",
    difficulty: "medium",
    points: 20
  },
  {
    id: 152,
    question: "Fransız İhtilali sırasında mutlak monarşinin sembolü olan kraliyet ailesinin halk tarafından saraydan çıkarılarak tutuklandığı tarihi saray baskını hangisidir?",
    options: ["Tuileries Sarayı Baskını", "Versay Sarayı Yürüyüşü", "Bastille Baskını", "Elysée Sarayı Kuşatması"],
    answer: "Tuileries Sarayı Baskını",
    difficulty: "hard",
    points: 30
  },
  {
    id: 153,
    question: "Sanayi Devrimi sürecinde, kömür madenlerinden su pompalamak amacıyla ilk buharlı makineyi icat eden ve James Watt'a ilham veren İngiliz mucit kimdir?",
    options: ["Thomas Newcomen", "James Watt", "George Stephenson", "Robert Fulton"],
    answer: "Thomas Newcomen",
    difficulty: "medium",
    points: 20
  },
  {
    id: 154,
    question: "Dünya tarihinde buharlı lokomotifi icat ederek demiryolu ulaşım çağını başlatan İngiliz mühendis kimdir?",
    options: ["George Stephenson", "James Watt", "Robert Fulton", "Thomas Newcomen"],
    answer: "George Stephenson",
    difficulty: "easy",
    points: 10
  },
  {
    id: 155,
    question: "Coğrafi Keşifler sırasında, Afrika kıtasının en güney ucu olan ve fırtınalı sularıyla bilinen Ümit Burnu'nu ilk keşfeden Portekizli denizci kimdir?",
    options: ["Bartolomeu Dias", "Vasco da Gama", "Kristof Kolomb", "Ferdinand Macellan"],
    answer: "Bartolomeu Dias",
    difficulty: "medium",
    points: 20
  },
  {
    id: 156,
    question: "1517 yılında Almanya'da Katolik Kilisesi'nin endüljans uygulamasına karşı çıkan Martin Luther, ünlü 95 maddelik bildirisini hangi kilisenin kapısına asmıştır?",
    options: ["Wittenberg Saray Kilisesi", "Köln Katedrali", "Aziz Petrus Bazilikası", "Notre Dame Katedrali"],
    answer: "Wittenberg Saray Kilisesi",
    difficulty: "hard",
    points: 30
  },
  {
    id: 157,
    question: "Avrupa'da Reform hareketlerinin başlamasının ardından Katolik Kilisesi'nden ayrılarak Almanya'da doğan ilk büyük Protestan mezhebi hangisidir?",
    options: ["Lüteriyenizm", "Kalvinizm", "Anglikanizm", "Ortodoksluk"],
    answer: "Lüteriyenizm",
    difficulty: "easy",
    points: 10
  },
  {
    id: 158,
    question: "Soğuk Savaş döneminde, SSCB liderliğindeki komünist devletlerin nükleer, askeri ve ideolojik olarak dış dünyaya kapanmasını sembolize eden 'Demir Perde' terimini ilk kez kullanan İngiliz devlet adamı kimdir?",
    options: ["Winston Churchill", "Harry Truman", "Franklin Roosevelt", "Neville Chamberlain"],
    answer: "Winston Churchill",
    difficulty: "medium",
    points: 20
  },
  {
    id: 159,
    question: "1945 yılında II. Dünya Savaşı'nı bitiren ve müttefik liderlerin Almanya'nın işgal bölgelerini, savaş tazminatlarını ve yeni sınırları belirlediği son büyük konferans hangisidir?",
    options: ["Potsdam Konferansı", "Yalta Konferansı", "Tahran Konferansı", "Casablanca Konferansı"],
    answer: "Potsdam Konferansı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 160,
    question: "Tarihte Mezopotamya bölgesinde Fırat ve Dicle nehirleri arasında kalan topraklarda kurulan, çivi yazısını ve tekerleği insanlığa kazandıran ilk kadim uygarlık hangisidir?",
    options: ["Sümerler", "Akadlar", "Babiller", "Asurlar"],
    answer: "Sümerler",
    difficulty: "easy",
    points: 10
  },
  {
    id: 161,
    question: "Antik Roma'da Cumhuriyet rejiminden İmparatorluk rejimine geçişi sağlayan, Julius Sezar'ın evlatlık oğlu ve ilk resmi Roma İmparatoru olan lider kimdir?",
    options: ["Augustus", "Neron", "Marcus Aurelius", "Traianus"],
    answer: "Augustus",
    difficulty: "medium",
    points: 20
  },
  {
    id: 162,
    question: "Antik Yunan dünyasında Atina demokrasisinin altın çağını yaşatan, Partenon tapınağının inşasını başlatan ve Peloponnes Savaşları sırasında vefat eden devlet adamı kimdir?",
    options: ["Perikles", "Solon", "Klistenes", "Aristid"],
    answer: "Perikles",
    difficulty: "hard",
    points: 30
  },
  {
    id: 163,
    question: "Rönesans döneminde Floransa'da sanatı ve sanatçıları maddi olarak destekleyerek İtalya'da kültürel patlamayı sağlayan ünlü bankacı aile hangisidir?",
    options: ["Medici Ailesi", "Borgia Ailesi", "Sforza Ailesi", "Habsburg Ailesi"],
    answer: "Medici Ailesi",
    difficulty: "medium",
    points: 20
  },
  {
    id: 164,
    question: "Coğrafi Keşiflerin ardından Amerika kıtasından Avrupa'ya taşınan ve Avrupa'da tarımsal üretimi kökten değiştirerek kıtlığı bitiren temel gıda ürünü hangisidir?",
    options: ["Patates", "Buğday", "Pirinç", "Zeytin"],
    answer: "Patates",
    difficulty: "easy",
    points: 10
  },
  {
    id: 165,
    question: "17. yüzyılda İngiltere'de parlamento güçleri ile kraliyet yanlıları arasında çıkan iç savaşta, parlamento ordusuna liderlik ederek krallığı deviren askeri lider kimdir?",
    options: ["Oliver Cromwell", "I. Charles", "George Monck", "William Orange"],
    answer: "Oliver Cromwell",
    difficulty: "medium",
    points: 20
  },
  {
    id: 166,
    question: "19. yüzyılda İngiltere'nin sömürge imparatorluğunun zirvesine ulaştığı, sanayileşmenin ve küresel gücün sembolü olan efsanevi kraliçe dönemi hangisidir?",
    options: ["Viktorya Dönemi", "I. Elizabeth Dönemi", "Anne Dönemi", "II. Elizabeth Dönemi"],
    answer: "Viktorya Dönemi",
    difficulty: "hard",
    points: 30
  },
  {
    id: 167,
    question: "İlk Çağ'da Anadolu ile İran arasında uzanan, Pers İmparatorluğu'nun ticareti, askeri lojistiği ve haberleşmeyi hızlandırmak için kurduğu ünlü tarihi yol hangisidir?",
    options: ["Kral Yolu", "İpek Yolu", "Baharat Yolu", "Kürk Yolu"],
    answer: "Kral Yolu",
    difficulty: "easy",
    points: 10
  },
  {
    id: 168,
    question: "İkinci Dünya Savaşı sırasında Pasifik cephesinde, ABD'nin nükleer bombaları fırlatmasından önce deniz uçak savaşlarıyla Japon donanmasına ilk büyük darbeyi vurduğu dönüm noktası savaşı hangisidir?",
    options: ["Midway Savaşı", "Pearl Harbor", "Iwo Jima", "Okinawa"],
    answer: "Midway Savaşı",
    difficulty: "medium",
    points: 20
  },
  {
    id: 169,
    question: "1945'te kurulan Birleşmiş Milletler'in uluslararası hukuki anlaşmazlıkları çözmekle görevli olan ve Hollanda'nın Lahey kentinde bulunan ana yargı organı hangisidir?",
    options: ["Uluslararası Adalet Divanı", "BM Güvenlik Konseyi", "BM Genel Kurulu", "Uluslararası Ceza Mahkemesi"],
    answer: "Uluslararası Adalet Divanı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 170,
    question: "Soğuk Savaş döneminde Berlin'i ikiye bölerek komünist ve kapitalist dünyayı ayıran Berlin Duvarı hangi yılda örülmeye başlanmıştır?",
    options: ["1961", "1945", "1953", "1989"],
    answer: "1961",
    difficulty: "easy",
    points: 10
  },
  {
    id: 171,
    question: "1957 yılında uzaya fırlatılan Sputnik 1 uydusuyla uzay çağını resmen başlatan ve ABD ile büyük bir uzay yarışına giren devlet hangisidir?",
    options: ["Sovyetler Birliği", "Almanya", "İngiltere", "Çin"],
    answer: "Sovyetler Birliği",
    difficulty: "medium",
    points: 20
  },
  {
    id: 172,
    question: "19. yüzyılda İtalya'daki küçük prenslikleri ve devletçikleri diplomatik dehasıyla birleştirerek modern İtalya Krallığı'nın kurulmasını sağlayan ünlü başbakan kimdir?",
    options: ["Camillo Cavour", "Giuseppe Garibaldi", "Mazzini", "Francesco Crispi"],
    answer: "Camillo Cavour",
    difficulty: "hard",
    points: 30
  },
  {
    id: 173,
    question: "Antik Roma'da gladyatörlerin ve esirlerin özgürlüklerini almak amacıyla MÖ 73 yılında Roma Cumhuriyeti'ne karşı başlattığı dev köle isyanının lideri kimdir?",
    options: ["Spartaküs", "Crixus", "Gannicus", "Vercingetorix"],
    answer: "Spartaküs",
    difficulty: "easy",
    points: 10
  },
  {
    id: 174,
    question: "1929 yılında New York Borsası'nın çökmesiyle başlayan, tüm sanayi ülkelerini vurarak milyonlarca insanı işsiz bırakan küresel ekonomik krizin adı nedir?",
    options: ["Büyük Buhran", "Hiperenflasyon Şoku", "Mali İflas", "Kara Cuma Enflasyonu"],
    answer: "Büyük Buhran",
    difficulty: "medium",
    points: 20
  },
  {
    id: 175,
    question: "İkinci Dünya Savaşı sırasında Nazi Almanyası'nın işgal ettiği Fransa'da kurulan ve işgalcilerle işbirliği yapan, başbakanlığını Philippe Pétain'in yürüttüğü hükümet hangisidir?",
    options: ["Vichy Hükümeti", "Özgür Fransa Cephesi", "Direniş Hükümeti", "Paris Rejimi"],
    answer: "Vichy Hükümeti",
    difficulty: "hard",
    points: 30
  },
  {
    id: 176,
    question: "1980'li yıllarda SSCB lideri Mihail Gorbaçov tarafından uygulanan, Sovyet sistemini dışa açmayı hedefleyen reform politikasının adı nedir?",
    options: ["Glasnost", "Perestroyka", "Kominform", "Détente"],
    answer: "Glasnost",
    difficulty: "hard",
    points: 30
  },
  {
    id: 177,
    question: "1914-1918 yılları arasında gerçekleşen Birinci Dünya Savaşı'nı İttifak Devletleri adına resmi olarak bitiren ve Almanya'ya ağır şartlar dayatan ünlü barış antlaşması hangisidir?",
    options: ["Versay Antlaşması", "Saint-Germain Antlaşması", "Trianon Antlaşması", "Sevr Antlaşması"],
    answer: "Versay Antlaşması",
    difficulty: "easy",
    points: 10
  },
  {
    id: 178,
    question: "Coğrafi Keşifler sırasında, dünyanın çevresini dolaşan ilk seferi başlatan ancak Filipinler'de yerlilerle yaptığı savaşta ölen Portekizli kaşif kimdir?",
    options: ["Ferdinand Macellan", "Kristof Kolomb", "Vasco da Gama", "Bartolomeu Dias"],
    answer: "Ferdinand Macellan",
    difficulty: "medium",
    points: 20
  },
  {
    id: 179,
    question: "MÖ 3. yüzyılda Kartaca'nın efsanevi generali Hannibal'ın fillerle Alp Dağları'nı aşarak Roma Cumhuriyeti topraklarını işgal ettiği ünlü antik savaşların adı nedir?",
    options: ["Pön Savaşları", "Peloponnes Savaşları", "Pers Savaşları", "Galya Savaşları"],
    answer: "Pön Savaşları",
    difficulty: "hard",
    points: 30
  },
  {
    id: 180,
    question: "Rönesans döneminin zirvesinde İtalya'da yapılan, anatomi ve estetik harikası kabul edilen dünyaca ünlü 'Davud' heykelinin heykeltıraşı kimdir?",
    options: ["Michelangelo", "Leonardo da Vinci", "Donatello", "Rafael"],
    answer: "Michelangelo",
    difficulty: "easy",
    points: 10
  },
  {
    id: 181,
    question: "1950-1953 yılları arasında yaşanan, Türkiye'nin de NATO ittifakına üye olabilmek amacıyla asker göndererek katıldığı Uzak Doğu savaşı hangisidir?",
    options: ["Kore Savaşı", "Vietnam Savaşı", "Kamboçya Savaşı", "Körfez Savaşı"],
    answer: "Kore Savaşı",
    difficulty: "medium",
    points: 20
  },
  {
    id: 182,
    question: "Orta Çağ boyunca Çin'den başlayarak Orta Asya üzerinden Akdeniz limanlarına kadar uzanan, ipek ve porselen ticaretinin yapıldığı tarihi kervan yolu hangisidir?",
    options: ["İpek Yolu", "Baharat Yolu", "Kral Yolu", "Kürk Yolu"],
    answer: "İpek Yolu",
    difficulty: "medium",
    points: 20
  },
  {
    id: 183,
    question: "1648 yılında Avrupa'da Otuz Yıl Savaşları'tını bitiren ve modern uluslararası ilişkiler ile egemenlik ilkelerinin temelini atan antlaşma hangisidir?",
    options: ["Vestfalya Antlaşması", "Augsburg Antlaşması", "Utrecht Antlaşması", "Nantes Fermanı"],
    answer: "Vestfalya Antlaşması",
    difficulty: "hard",
    points: 30
  },
  {
    id: 184,
    question: "MÖ 13. yüzyılda gerçekleşen, Truva atı efsanesiyle bilinen ve Homeros'un ünlü İlyada destanına konu olan savaş hangisidir?",
    options: ["Truva Savaşı", "Pers Savaşı", "Peloponnes Savaşı", "Pön Savaşları"],
    answer: "Truva Savaşı",
    difficulty: "easy",
    points: 10
  },
  {
    id: 185,
    question: "Antik Roma'da halkın eğlenmesi ve gladyatör dövüşlerinin yapılması amacıyla inşa edilen, İtalya'nın başkenti Roma'da bulunan dev amfitiyatronun adı nedir?",
    options: ["Kolezyum", "Panteon", "Partenon", "Forum Roma"],
    answer: "Kolezyum",
    difficulty: "medium",
    points: 20
  },
  {
    id: 186,
    question: "1947 yılında yayımlanan ve ABD'nin komünizm tehdidi altındaki devletlere askeri ve mali destek vermesini öngören doktrin hangisidir?",
    options: ["Truman Doktrini", "Marshall Planı", "Monroe Doktrini", "Eisenhower Planı"],
    answer: "Truman Doktrini",
    difficulty: "hard",
    points: 30
  },
  {
    id: 187,
    question: "ABD'nin İkinci Dünya Savaşı'nın ardından harap olan Avrupa ülkelerinin ekonomik olarak kalkınması amacıyla uyguladığı dev yardım planının adı nedir?",
    options: ["Marshall Planı", "Truman Doktrini", "Molotov Planı", "Schuman Bildirgesi"],
    answer: "Marshall Planı",
    difficulty: "easy",
    points: 10
  },
  {
    id: 188,
    question: "Tarihte 'Güneş Batmayan İmparatorluk' unvanıyla anılan, dünyanın dört bir yanında sömürgelere sahip olmuş Avrupalı kolonyal güç hangisidir?",
    options: ["Büyük Britanya", "Fransa", "İspanya", "Hollanda"],
    answer: "Büyük Britanya",
    difficulty: "medium",
    points: 20
  },
  {
    id: 189,
    question: "1980'li yıllarda SSCB lideri Gorbaçov tarafından uygulanan ve Sovyet sistemini ekonomik olarak yeniden yapılandırmayı hedefleyen ilkenin adı nedir?",
    options: ["Perestroyka", "Glasnost", "Kominform", "Comecon"],
    answer: "Perestroyka",
    difficulty: "hard",
    points: 30
  },
  {
    id: 190,
    question: "Birinci Dünya Savaşı'nın ardından ABD Başkanı Woodrow Wilson tarafından yayımlanan ve ulusların kendi kaderini tayin etmesini öngören ilkelerin adı nedir?",
    options: ["Wilson İlkeleri", "Marshall Planı", "Balfour Deklarasyonu", "Monroe Doktrini"],
    answer: "Wilson İlkeleri",
    difficulty: "easy",
    points: 10
  },
  {
    id: 191,
    question: "İkinci Dünya Savaşı'nda müttefik devletlerin zaferiyle sonuçlanan sürecin ardından, küresel barışı korumak amacıyla 1945'te kurulan en büyük uluslararası örgüt hangisidir?",
    options: ["Birleşmiş Milletler", "Milletler Cemiyeti", "Avrupa Birliği", "NATO"],
    answer: "Birleşmiş Milletler",
    difficulty: "medium",
    points: 20
  },
  {
    id: 192,
    question: "Tarihte ilk yazılı antlaşma olarak bilinen, MÖ 1274'te Hitit İmparatorluğu ile Antik Mısır arasında imzalanan barış antlaşması hangisidir?",
    options: ["Kadeş Antlaşması", "Babil Sözleşmesi", "Ninova Antlaşması", "Asur Barışı"],
    answer: "Kadeş Antlaşması",
    difficulty: "easy",
    points: 10
  },
  {
    id: 193,
    question: "Tarihte çivi yazısını bularak insanlık adına yazılı tarihi başlatan ilk Mezopotamya uygarlığı hangisidir?",
    options: ["Sümerler", "Akadlar", "Asurlar", "Babiller"],
    answer: "Sümerler",
    difficulty: "easy",
    points: 10
  },
  {
    id: 194,
    question: "MÖ 5. yüzyılda Atina ile Sparta arasında Yunan dünyasının liderliği için yapılan ünlü iç savaşların genel adı nedir?",
    options: ["Peloponnes Savaşları", "Pers Savaşları", "Pön Savaşları", "Truva Savaşları"],
    answer: "Peloponnes Savaşları",
    difficulty: "medium",
    points: 20
  },
  {
    id: 195,
    question: "MÖ 218 yılında İkinci Pön Savaşı'nda fillerden oluşan ordusuyla Alpleri aşarak Roma'yı sarsan efsanevi Kartacalı komutan kimdir?",
    options: ["Hannibal Barca", "Hamilcar Barca", "Scipio Africanus", "Hasdrubal"],
    answer: "Hannibal Barca",
    difficulty: "hard",
    points: 30
  },
  {
    id: 196,
    question: "1215 yılında İngiltere'de Kral Yurtsuz John'un yetkilerini kısıtlayan ve modern anayasal düzenin ilk basamağı sayılan belge hangisidir?",
    options: ["Magna Carta Libertatum", "Haklar Bildirgesi", "Versay Sözleşmesi", "Utrecht Antlaşması"],
    answer: "Magna Carta Libertatum",
    difficulty: "easy",
    points: 10
  },
  {
    id: 197,
    question: "Orta Çağ Avrupa'sında Katolik Kilisesi'nin kendi doktrinlerine karşı çıkanları, heretikleri yargılamak için kurduğu korkulan mahkeme sistemi hangisidir?",
    options: ["Engizisyon Mahkemeleri", "Lahey Divanı", "Feodal Konsey", "Yüce Meclis"],
    answer: "Engizisyon Mahkemeleri",
    difficulty: "medium",
    points: 20
  },
  {
    id: 198,
    question: "1455-1485 yılları arasında İngiltere tahtı için York ve Lancaster hanedanları arasında yaşanan iç savaşa ne ad verilir?",
    options: ["Güller Savaşı", "Yüzyıl Savaşları", "Otuz Yıl Savaşları", "Yedi Yıl Savaşları"],
    answer: "Güller Savaşı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 199,
    question: "15. ve 16. yüzyıllarda Avrupa'da bilim, sanat ve edebiyatta yaşanan büyük 'Yeniden Doğuş' hareketine verilen isim hangisidir?",
    options: ["Rönesans", "Reform", "Aydınlanma Çağı", "Sanayi Devrimi"],
    answer: "Rönesans",
    difficulty: "easy",
    points: 10
  },
  {
    id: 200,
    question: "Avrupa'da mezhep savaşlarını bitiren ve modern ulus-devlet egemenliği anlayışının temelini atan 1648 tarihli antlaşma hangisidir?",
    options: ["Vestfalya Antlaşması", "Augsburg Antlaşması", "Nantes Fermanı", "Utrecht Antlaşması"],
    answer: "Vestfalya Antlaşması",
    difficulty: "medium",
    points: 20
  },
  {
    id: 201,
    question: "Aydınlanma Çağı'nda 'Devlet adlı yapıtında güçler ayrılığı ilkesini savunarak modern demokrasilerin hukuk yapısını şekillendiren Fransız düşünür kimdir?",
    options: ["Montesquieu", "Jean-Jacques Rousseau", "Voltaire", "Denis Diderot"],
    answer: "Montesquieu",
    difficulty: "hard",
    points: 30
  },
  {
    id: 202,
    question: "1789 yılında Fransa'da mutlak monarşinin sembolü olan ve halk isyanıyla basılarak yıkılan ünlü hapishanenin adı nedir?",
    options: ["Bastille Hapishanesi", "Versay Kalesi", "Tuileries Sarayı", "Conciergerie"],
    answer: "Bastille Hapishanesi",
    difficulty: "easy",
    points: 10
  },
  {
    id: 203,
    question: "Fransız İhtilali'nin ardından ordunun başına geçerek Avrupa'yı fethetmeye girişen ve Waterloo Savaşı'nda kesin olarak yenilen imparator kimdir?",
    options: ["Napoleon Bonaparte", "XVI. Louis", "XVIII. Louis", "III. Napoleon"],
    answer: "Napoleon Bonaparte",
    difficulty: "medium",
    points: 20
  },
  {
    id: 204,
    question: "Napolyon Savaşları'nın ardından 1815'te toplanan ve Avrupa haritasını monarşileri koruyacak şekilde yeniden çizen uluslararası kongre hangisidir?",
    options: ["Viyana Kongresi", "Berlin Kongresi", "Paris Konferansı", "Aachen Kongresi"],
    answer: "Viyana Kongresi",
    difficulty: "hard",
    points: 30
  },
  {
    id: 205,
    question: "Sanayi Devrimi'nin başlamasında en büyük rolü oynayan, James Watt tarafından geliştirilen teknolojik icat hangisidir?",
    options: ["Buhar Makinesi", "Matbaa", "Telgraf", "Dokuma Mekiği"],
    answer: "Buhar Makinesi",
    difficulty: "easy",
    points: 10
  },
  {
    id: 206,
    question: "19. yüzyılda Alman prensliklerini birleştirerek modern Alman İmparatorluğu'nun kurulmasını sağlayan, 'Demir Şansölye' lakaplı devlet adamı kimdir?",
    options: ["Otto von Bismarck", "Kaiser Wilhelm", "Klemens von Metternich", "Friedrich Ebert"],
    answer: "Otto von Bismarck",
    difficulty: "medium",
    points: 20
  },
  {
    id: 207,
    question: "1884-1885 yıllarında toplanan ve Avrupalı sömürgeci güçlerin Afrika kıtasını harita üzerinde paylaştığı tarihi konferans hangisidir?",
    options: ["Berlin Konferansı", "Londra Konferansı", "Brüksel Kongresi", "Paris Konferansı"],
    answer: "Berlin Konferansı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 208,
    question: "1914 yılında Birinci Dünya Savaşı'nın patlak vermesine neden olan suikast hangi Balkan şehrinde gerçekleşmiştir?",
    options: ["Saraybosna", "Belgrad", "Sofya", "Atina"],
    answer: "Saraybosna",
    difficulty: "easy",
    points: 10
  },
  {
    id: 209,
    question: "Birinci Dünya Savaşı'nı İtilaf Devletleri adına kazanan ve yenilen Almanya'ya çok ağır ekonomik ve askeri şartlar yükleyen antlaşma hangisidir?",
    options: ["Versay Antlaşması", "Saint-Germain Antlaşması", "Trianon Antlaşması", "Sevr Antlaşması"],
    answer: "Versay Antlaşması",
    difficulty: "medium",
    points: 20
  },
  {
    id: 210,
    question: "1917 yılında Rusya'da gerçekleşen ve Çarlık rejimini yıkarak yerine Sovyetler Birliği'nin kurulmasına zemin hazırlayan devrimin lideri kimdir?",
    options: ["Vladimir Lenin", "Leon Troçki", "Josef Stalin", "Aleksandr Kerenski"],
    answer: "Vladimir Lenin",
    difficulty: "hard",
    points: 30
  },
  {
    id: 211,
    question: "1929 yılında New York Borsası'nın çökmesiyle başlayan ve tüm dünyayı sarsan küresel ekonomik buhrana ne ad verilir?",
    options: ["Büyük Buhran", "Kara Çarşamba", "Hiperenflasyon Krizi", "Petrol Şoku"],
    answer: "Büyük Buhran",
    difficulty: "easy",
    points: 10
  },
  {
    id: 212,
    question: "İkinci Dünya Savaşı öncesinde İtalya'da 'Kara Gömlekliler' adlı örgütüyle faşist bir diktatörlük kuran lider kimdir?",
    options: ["Benito Mussolini", "Adolf Hitler", "Francisco Franco", "Antonio Salazar"],
    answer: "Benito Mussolini",
    difficulty: "medium",
    points: 20
  },
  {
    id: 213,
    question: "İkinci Dünya Savaşı sırasında Nazi Almanyası'nın SSCB'yi istila etmek amacıyla başlattığı, tarihin en büyük askeri kara harekatının kod adı nedir?",
    options: ["Barbarossa Harekâtı", "Overlord Harekâtı", "Deniz Aslanı Harekâtı", "Bulge Harekâtı"],
    answer: "Barbarossa Harekâtı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 214,
    question: "7 Aralık 1941'de Japonya'nın düzenlediği ve ABD'nin İkinci Dünya Savaşı'na resmen girmesine neden olan askeri baskın hangisidir?",
    options: ["Pearl Harbor Baskını", "Midway Savaşı", "Okinawa Çıkarması", "Hiroşima Saldırısı"],
    answer: "Pearl Harbor Baskını",
    difficulty: "easy",
    points: 10
  },
  {
    id: 215,
    question: "İkinci Dünya Savaşı'nın Avrupa cephesindeki gidişatını değiştiren, 1944 yılında müttefiklerin Fransa kıyılarına yaptığı devasa çıkarma hangisidir?",
    options: ["Normandiya Çıkarması", "Sicilya Çıkarması", "Dunkirk Tahliyesi", "Anzio Kuşatması"],
    answer: "Normandiya Çıkarması",
    difficulty: "medium",
    points: 20
  },
  {
    id: 216,
    question: "1945 yılında II. Dünya Savaşı sonrasında savaş suçlularını yargılamak amacıyla kurulan ve uluslararası ceza hukukunun miladı sayılan mahkeme hangisidir?",
    options: ["Nürnberg Mahkemeleri", "Lahey Adalet Divanı", "Tokyo Askeri Ceza Mahkemesi", "Versay Konseyi"],
    answer: "Nürnberg Mahkemeleri",
    difficulty: "hard",
    points: 30
  },
  {
    id: 217,
    question: "İkinci Dünya Savaşı'nın ardından küresel barışı korumak ve anlaşmazlıkları çözmek amacıyla 1945'te kurulan uluslararası örgüt hangisidir?",
    options: ["Birleşmiş Milletler", "Milletler Cemiyeti", "NATO", "Avrupa Konseyi"],
    answer: "Birleşmiş Milletler",
    difficulty: "easy",
    points: 10
  },
  {
    id: 218,
    question: "Soğuk Savaş döneminde nükleer bir savaş riskini en üst düzeye çıkaran, 1962 yılında ABD ile SSCB'yi karşı karşıya getiren diplomatik kriz hangisidir?",
    options: ["Küba Füze Krizi", "Berlin Ablukası", "Süveyş Krizi", "U-2 Casus Uçak Krizi"],
    answer: "Küba Füze Krizi",
    difficulty: "medium",
    points: 20
  },
  {
    id: 219,
    question: "1955 yılında nükleer silahlara ve bloklaşmaya karşı olan, sömürgecilikten yeni kurtulmuş Asya ve Afrika ülkelerinin toplandığı, 'Bağlantısızlar Hareketi'nin temelini atan konferans hangisidir?",
    options: ["Bandung Konferansı", "Kahire Konferansı", "Tahran Konferansı", "Belgrad Konferansı"],
    answer: "Bandung Konferansı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 220,
    question: "Soğuk Savaş'ın simgesi olan ve komünist blok ile batı dünyasını ayıran Berlin Duvarı hangi yıl yıkılmıştır?",
    options: ["1989", "1991", "1985", "1993"],
    answer: "1989",
    difficulty: "easy",
    points: 10
  },
  {
    id: 221,
    question: "1980'li yıllarda SSCB'nin çöküşünü engellemek için Mihail Gorbaçov tarafından ortaya atılan, 'Açıklık' anlamına gelen politikanın adı nedir?",
    options: ["Glasnost", "Perestroyka", "Détente", "Kominform"],
    answer: "Glasnost",
    difficulty: "medium",
    points: 20
  },
  {
    id: 222,
    question: "Güney Afrika Cumhuriyeti'nde uygulanan ırkçı 'Apartayd' rejimine karşı mücadelesiyle bilinen ve ülkenin ilk siyahi devlet başkanı olan lider kimdir?",
    options: ["Nelson Mandela", "Desmond Tutu", "Kofi Annan", "Patrice Lumumba"],
    answer: "Nelson Mandela",
    difficulty: "hard",
    points: 30
  },
  {
    id: 223,
    question: "Coğrafi Keşifler sırasında Amerika kıtasına ulaşan ilk Avrupalı denizci olmasına rağmen, burayı Hindistan zanneden kaşif kimdir?",
    options: ["Kristof Kolomb", "Amerigo Vespucci", "Vasco da Gama", "Ferdinand Macellan"],
    answer: "Kristof Kolomb",
    difficulty: "easy",
    points: 10
  },
  {
    id: 224,
    question: "Orta Çağ boyunca Asya'dan başlayıp Anadolu ve Akdeniz üzerinden Avrupa'ya uzanan, lüks tüketim mallarının taşındığı tarihi ticaret yolu hangisidir?",
    options: ["İpek Yolu", "Baharat Yolu", "Kral Yolu", "Kürk Yolu"],
    answer: "İpek Yolu",
    difficulty: "medium",
    points: 20
  },
  {
    id: 225,
    question: "MÖ 14. yüzyılda Hitit İmparatorluğu ile Antik Mısır arasında Suriye toprakları için yapılan ve tarihin ilk yazılı barış antlaşmasıyla sonuçlanan savaş hangisidir?",
    options: ["Kadeş Savaşı", "Megiddo Savaşı", "Ninova Savaşı", "Babil Savaşı"],
    answer: "Kadeş Savaşı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 226,
    question: "Antik Roma'da gladyatör dövüşlerinin ve halk gösterilerinin yapıldığı, günümüzde Roma'nın en büyük simgesi olan dev amfitiyatro hangisidir?",
    options: ["Kolezyum", "Panteon", "Partenon", "Caracalla Hamamları"],
    answer: "Kolezyum",
    difficulty: "easy",
    points: 10
  },
  {
    id: 227,
    question: "16. yüzyılda Almanya'da Katolik Kilisesi'nin uygulamalarını protesto ederek Hristiyanlıkta Reform hareketini başlatan ilahiyatçı kimdir?",
    options: ["Martin Luther", "Jean Calvin", "Huldrych Zwingli", "Erasmus"],
    answer: "Martin Luther",
    difficulty: "medium",
    points: 20
  },
  {
    id: 228,
    question: "Fransız İhtilali sırasında yürütülen Terör Dönemi'nin mimarı olan ancak daha sonra kendisi de giyotine gönderilen Jakoben lider kimdir?",
    options: ["Maximilien Robespierre", "Georges Danton", "Jean-Paul Marat", "Louis de Saint-Just"],
    answer: "Maximilien Robespierre",
    difficulty: "hard",
    points: 30
  },
  {
    id: 229,
    question: "1969 yılında Apollo 11 misyonuyla Ay'a ayak basan ilk insan olarak tarihe geçen Amerikalı astronot kimdir?",
    options: ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "Michael Collins"],
    answer: "Neil Armstrong",
    difficulty: "easy",
    points: 10
  },
  {
    id: 230,
    question: "Soğuk Savaş döneminde Doğu Bloku komünist ülkelerinin askeri ittifak kurmak amacıyla 1955'te imzaladığı pakt hangisidir?",
    options: ["Varşova Paktı", "NATO", "Balkan Paktı", "Sadabat Paktı"],
    answer: "Varşova Paktı",
    difficulty: "medium",
    points: 20
  },
  {
    id: 231,
    question: "1914 yılında I. Dünya Savaşı başladığında; İngiltere, Fransa ve Rusya'nın oluşturduğu askeri bloğun adı nedir?",
    options: ["İtilaf Devletleri", "İttifak Devletleri", "Mihver Devletleri", "Müttefik Devletler"],
    answer: "İtilaf Devletleri",
    difficulty: "hard",
    points: 30
  },
  {
    id: 232,
    question: "Tarihte ilk kez atom bombasının kullanıldığı ve İkinci Dünya Savaşı'nın Pasifik cephesini kapatan askeri saldırı hangi ülkeye yapılmıştır?",
    options: ["Japonya", "Almanya", "İtalya", "Çin"],
    answer: "Japonya",
    difficulty: "easy",
    points: 10
  },
  {
    id: 233,
    question: "Rönesans döneminin en önemli başyapıtlarından olan 'Mona Lisa' ve 'Son Akşam Yemeği' tablolarının yaratıcısı İtalyan dahi kimdir?",
    options: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Donatello"],
    answer: "Leonardo da Vinci",
    difficulty: "medium",
    points: 20
  },
  {
    id: 234,
    question: "1947 yılında yürürlüğe giren ve ABD'nin komünizm tehdidi altındaki Avrupa devletlerine ekonomik kalkınma sağlamak amacıyla yaptığı dev yardım planı hangisidir?",
    options: ["Marshall Planı", "Truman Doktrini", "Monroe Doktrini", "Balfour Deklarasyonu"],
    answer: "Marshall Planı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 235,
    question: "MÖ 4. yüzyılda tahta çıkarak Yunanistan'dan Hindistan'a kadar uzanan bir imparatorluk kuran ve Helenistik dönemi başlatan Makedon kral kimdir?",
    options: ["Büyük İskender", "II. Filippos", "Julius Sezar", "Xerxes"],
    answer: "Büyük İskender",
    difficulty: "easy",
    points: 10
  },
  {
    id: 236,
    question: "Tarihte ilk kez düzenli ve sürekli ordu sistemini kurarak Mezopotamya'da ilk imparatorluğu inşa eden kadim lider kimdir?",
    options: ["Kral Sargon", "Hammurabi", "Asurbanipal", "I. Kiros"],
    answer: "Kral Sargon",
    difficulty: "medium",
    points: 20
  },
  {
    id: 237,
    question: "1950-1953 yılları arasında yaşanan ve Türkiye'nin de NATO'ya üye olabilmek amacıyla tugay seviyesinde asker gönderdiği Soğuk Savaş dönemi sıcak çatışması hangisidir?",
    options: ["Kore Savaşı", "Vietnam Savaşı", "Süveyş Krizi", "Körfez Savaşı"],
    answer: "Kore Savaşı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 238,
    question: "1991 yılında resmen dağılarak Soğuk Savaş döneminin kapanmasına ve iki kutuplu dünya düzeninin bitmesine neden olan komünist devlet hangisidir?",
    options: ["Sovyetler Birliği", "Yugoslavya", "Çekoslovakya", "Doğu Almanya"],
    answer: "Sovyetler Birliği",
    difficulty: "easy",
    points: 10
  },
  {
    id: 239,
    question: "Antik Roma Cumhuriyeti'nin son döneminde diktatörlüğünü ilan eden ve senatoda uğradığı suikastla öldürülen dünyaca ünlü Romalı devlet adamı kimdir?",
    options: ["Julius Sezar", "Sezar Augustus", "Neron", "Marcus Aurelius"],
    answer: "Julius Sezar",
    difficulty: "medium",
    points: 20
  },
  {
    id: 240,
    question: "1945 yılında Churchill, Roosevelt ve Stalin'in katılımıyla gerçekleşen ve savaş sonrası Avrupa'nın yeni sınırları ile nüfuz alanlarını belirleyen meşhur konferans hangisidir?",
    options: ["Yalta Konferansı", "Tahran Konferansı", "Potsdam Konferansı", "Casablanca Konferansı"],
    answer: "Yalta Konferansı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 241,
    question: "19. yüzyılda üzerinde güneş batmayan imparatorluk olarak anılan ve dünyanın en büyük sömürge gücü haline gelen Avrupa devleti hangisidir?",
    options: ["Büyük Britanya", "Fransa", "İspanya", "Portekiz"],
    answer: "Büyük Britanya",
    difficulty: "easy",
    points: 10
  },
  {
    id: 242,
    question: "1957 yılında fırlatılan ve uzaya gönderilen insan yapımı ilk yapay uydu olma unvanını taşıyan Sovyet uydusunun adı nedir?",
    options: ["Sputnik 1", "Vostok 1", "Explorer 1", "Apollo 11"],
    answer: "Sputnik 1",
    difficulty: "medium",
    points: 20
  },
  {
    id: 243,
    question: "Dünyanın antik yedi harikasından biri olan ve Babil Kralı Nebukadnezar tarafından eşi için yaptırılan efsanevi yapı hangisidir?",
    options: ["Babil'in Asma Bahçeleri", "Giza Piramidi", "İskenderiye Feneri", "Artemis Tapınağı"],
    answer: "Babil'in Asma Bahçeleri",
    difficulty: "easy",
    points: 10
  },
  {
    id: 244,
    question: "16. yüzyılda güneş merkezli evren teorisini ortaya atarak kilisenin dünya merkezli evren dogmasını sarsan Polonyalı astronom kimdir?",
    options: ["Nicolaus Copernicus", "Galileo Galilei", "Johannes Kepler", "Isaac Newton"],
    answer: "Nicolaus Copernicus",
    difficulty: "medium",
    points: 20
  },
  {
    id: 245,
    question: "16. yüzyılın başlarında İtalya'da yazdığı 'Prens' adlı eseriyle modern siyaset biliminin ve 'amaca giden her yol mübahttır' anlayışının temelini atan düşünür kimdir?",
    options: ["Niccolò Machiavelli", "Thomas Hobbes", "John Locke", "Jean Bodin"],
    answer: "Niccolò Machiavelli",
    difficulty: "hard",
    points: 30
  },
  {
    id: 246,
    question: "MÖ 3. yüzyılda Çin İmparatorluğu'nu kuzeyden gelen Göktürk ve Hun akınlarına karşı korumak amacıyla inşasına başlanan devasa savunma yapısı hangisidir?",
    options: ["Çin Seddi", "Babil Surları", "Truva Duvarları", "Hadrian Duvarı"],
    answer: "Çin Seddi",
    difficulty: "easy",
    points: 10
  },
  {
    id: 247,
    question: "Orta Çağ Avrupa'sında kilisenin ve senyörlerin baskısından kaçan zanaatkâr ve tüccarların şehirlerde kurduğu, üretimi ve fiyatları denetleyen meslek örgütlerine ne ad verilirdi?",
    options: ["Lonca", "Burjuvazi", "Serf Teşkilatı", "Vasal Meclisi"],
    answer: "Lonca",
    difficulty: "medium",
    points: 20
  },
  {
    id: 248,
    question: "İngiltere'de York ve Lancaster hanedanları arasındaki iç savaşı bitirerek tahta çıkan ve İngiltere'de mutlak monarşi dönemini başlatan ünlü hanedan hangisidir?",
    options: ["Tudor Hanedanı", "Stuart Hanedanı", "Plantagenet Hanedanı", "Windsor Hanedanı"],
    answer: "Tudor Hanedanı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 249,
    question: "Rönesans döneminde Sistina Şapeli'nin duvarlarına 'Son Yargı' freskini yapan ve devasa 'Davud' heykelini yontan ünlü İtalyan sanatçı kimdir?",
    options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Sandro Botticelli"],
    answer: "Michelangelo",
    difficulty: "easy",
    points: 10
  },
  {
    id: 250,
    question: "Avrupa'da Otuz Yıl Savaşları'nı bitiren 1648 Vestfalya Antlaşması'yla bağımsızlığı uluslararası alanda resmen tanınan Avrupa devleti hangisidir?",
    options: ["İsviçre", "Almanya", "Fransa", "Avusturya"],
    answer: "İsviçre",
    difficulty: "medium",
    points: 20
  },
  {
    id: 251,
    question: "Aydınlanma Çağı'nda 'Leviathan' adlı eseri yazarak toplumsal sözleşme fikrini ilk kez ortaya atan ve mutlak monarşiyi savunan İngiliz filozof kimdir?",
    options: ["Thomas Hobbes", "John Locke", "Jean-Jacques Rousseau", "Baruch Spinoza"],
    answer: "Thomas Hobbes",
    difficulty: "hard",
    points: 30
  },
  {
    id: 252,
    question: "Fransız İhtilali'nin simgesi olan ve ihtilal döneminde Kral XVI. Louis dahil binlerce kişinin idam edilmesinde kullanılan mekanik infaz aracının adı nedir?",
    options: ["Giyotini", "Darağacı", "Engizisyon Tezgahı", "Elektrikli Sandalye"],
    answer: "Giyotin",
    difficulty: "easy",
    points: 10
  },
  {
    id: 253,
    question: "1805 yılında yapılan ve Napolyon'un askeri dehasıyla Avusturya ve Rusya imparatorluklarını bozguna uğrattığı, tarihe 'Üç İmparator Savaşı' olarak geçen ünlü çatışma hangisidir?",
    options: ["Austerlitz Savaşı", "Waterloo Savaşı", "Leipzig Savaşı", "Borodino Savaşı"],
    answer: "Austerlitz Savaşı",
    difficulty: "medium",
    points: 20
  },
  {
    id: 254,
    question: "1815 Viyana Kongresi'nde alınan kararlarla Avrupa'da krallıkları korumak ve ihtilal fikirlerini bastırmak amacıyla kurulan korumacı sistemin mimarı olan Avusturya başbakanı kimdir?",
    options: ["Klemens von Metternich", "Otto von Bismarck", "Kaiser Franz", "Karl Nesselrode"],
    answer: "Klemens von Metternich",
    difficulty: "hard",
    points: 30
  },
  {
    id: 255,
    question: "Sanayi Devrimi sırasında üretilen fabrikasyon ürünlerin hızla taşınmasını sağlayan, George Stephenson tarafından icat edilen ulaşım aracı hangisidir?",
    options: ["Buharlı Lokomotif", "Buharlı Gemi", "Otomobil", "Zeppelin"],
    answer: "Buharlı Lokomotif",
    difficulty: "easy",
    points: 10
  },
  {
    id: 256,
    question: "19. yüzyılda dağınık haldeki İtalyan devletçiklerini birleştirerek modern İtalya Krallığı'nı kuran ve 'Kırmızı Gömlekliler' ordusuyla bilinen ulusal kahraman kimdir?",
    options: ["Giuseppe Garibaldi", "Camillo Cavour", "Giuseppe Mazzini", "Victor Emmanuel"],
    answer: "Giuseppe Garibaldi",
    difficulty: "medium",
    points: 20
  },
  {
    id: 257,
    question: "19. yüzyılın sonlarında Avrupalı devletlerin sömürge edinmek amacıyla Afrika içlerine yaptığı askeri ve coğrafi akınlara tarih yazımında verilen genel ad nedir?",
    options: ["Afrika Talanı", "Koloni Akını", "Misyonerlik Seferleri", "Büyük Keşifler Dönemi"],
    answer: "Afrika Talanı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 258,
    question: "I. Dünya Savaşı'nı başlatan veliaht suikastı, Avusturya-Macaristan İmparatorluğu veliahdı Frans Ferdinand'a karşı hangi milliyetçi Sırp örgütü üyesi tarafından yapılmıştır?",
    options: ["Kara El", "Genç Sırplar", "Balkan Direniş Cephesi", "Çetnikler"],
    answer: "Kara El",
    difficulty: "easy",
    points: 10
  },
  {
    id: 259,
    question: "Birinci Dünya Savaşı'nın ardından galipler tarafından hazırlanan, Osmanlı İmparatorluğu'nu parçalamayı hedefleyen ancak Türk milleti tarafından reddedilen antlaşma hangisidir?",
    options: ["Sevr Antlaşması", "Versay Antlaşması", "Lozan Antlaşması", "Mondros Mütarekesi"],
    answer: "Sevr Antlaşması",
    difficulty: "medium",
    points: 20
  },
  {
    id: 260,
    question: "1917 Rus Devrimi sırasında Çarlık rejimini deviren ancak daha sonra Lenin liderliğindeki Bolşevikler tarafından devrilen geçici hükümetin başbakanı kimdir?",
    options: ["Aleksandr Kerenski", "Lev Troçki", "Georgi Plehanov", "Nikolay Buharin"],
    answer: "Aleksandr Kerenski",
    difficulty: "hard",
    points: 30
  },
  {
    id: 261,
    question: "1929 yılında tüm dünyayı sarsan Büyük Buhran adlı ekonomik kriz, ilk olarak hangi ülkenin borsasının çökmesiyle başlamıştır?",
    options: ["Amerika Birleşik Devletleri", "İngiltere", "Almanya", "Fransa"],
    answer: "Amerika Birleşik Devletleri",
    difficulty: "easy",
    points: 10
  },
  {
    id: 262,
    question: "Almanya'da 1933 yılında iktidara gelerek 'Üçüncü Reich' dönemini başlatan ve totaliter bir nazi diktatörlüğü kuran lider kimdir?",
    options: ["Adolf Hitler", "Hermann Göring", "Joseph Goebbels", "Heinrich Himmler"],
    answer: "Adolf Hitler",
    difficulty: "medium",
    points: 20
  },
  {
    id: 263,
    question: "İkinci Dünya Savaşı'nın Pasifik cephesinde, ABD donanmasının Japon uçak gemilerini batırarak üstünlüğü ele geçirdiği en kritik deniz savaşı hangisidir?",
    options: ["Midway Deniz Muharebesi", "Pearl Harbor Baskını", "Mercan Denizi Savaşı", "Leyte Körfezi Savaşı"],
    answer: "Midway Deniz Muharebesi",
    difficulty: "hard",
    points: 30
  },
  {
    id: 264,
    question: "İkinci Dünya Savaşı'nı kesin olarak bitirmek amacıyla ABD tarafından tarihte ilk kez atom bombası atılan Japon şehirleri sırasıyla hangileridir?",
    options: ["Hiroşima ve Nagazaki", "Tokyo ve Osaka", "Kyoto ve Yokohama", "Okinawa ve İwo Jima"],
    answer: "Hiroşima ve Nagazaki",
    difficulty: "easy",
    points: 10
  },
  {
    id: 265,
    question: "İkinci Dünya Savaşı'nın ardından, savaşın galibi olan müttefik devletlerin dünyadaki yeni güç dengelerini ve nüfuz alanlarını belirlediği 1945 tarihli meşhur konferans hangisidir?",
    options: ["Yalta Konferansı", "Tahran Konferansı", "Casablanca Konferansı", "Londra Konferansı"],
    answer: "Yalta Konferansı",
    difficulty: "medium",
    points: 20
  },
  {
    id: 266,
    question: "İkinci Dünya Savaşı sonrasında Nazi liderlerinin insanlığa karşı suçlardan yargılandığı Nürnberg Mahkemeleri hangi ülkede kurulmuştur?",
    options: ["Almanya", "Hollanda", "Fransa", "Avusturya"],
    answer: "Almanya",
    difficulty: "hard",
    points: 30
  },
  {
    id: 267,
    question: "1945 yılında kurulan Birleşmiş Milletler'in dünya barışını korumakla görevli, 5 daimi üyenin veto yetkisine sahip olduğu en yetkili organı hangisidir?",
    options: ["BM Güvenlik Konseyi", "BM Genel Kurulu", "Uluslararası Adalet Divanı", "BM Ekonomik Konseyi"],
    answer: "BM Güvenlik Konseyi",
    difficulty: "easy",
    points: 10
  },
  {
    id: 268,
    question: "Soğuk Savaş döneminde, nükleer savaş riskini en üst seviyeye çıkaran, ABD ve SSCB'yi doğrudan karşı karşıya getiren 1962 tarihli küresel kriz hangisidir?",
    options: ["Küba Füze Krizi", "Berlin Ablukası", "Süveyş Krizi", "U-2 Casus Uçak Krizi"],
    answer: "Küba Füze Krizi",
    difficulty: "medium",
    points: 20
  },
  {
    id: 269,
    question: "1955 yılında Endonezya'da toplanan, sömürgeciliğe karşı çıkan Asya ve Afrika ülkelerinin bir araya gelerek 'Bağlantısızlar Hareketi'nin temelini attığı konferans hangisidir?",
    options: ["Bandung Konferansı", "Kahire Konferansı", "Tahran Konferansı", "Belgrad Konferansı"],
    answer: "Bandung Konferansı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 270,
    question: "Soğuk Savaş'ın en somut simgelerinden biri olan, Doğu ve Batı Berlin'i ayıran Berlin Duvarı hangi yıl yıkılmıştır?",
    options: ["1989", "1991", "1985", "1993"],
    answer: "1989",
    difficulty: "easy",
    points: 10
  },
  {
    id: 271,
    question: "1980'li yılların sonunda SSCB lideri Gorbaçov tarafından uygulanan, Sovyet sistemini dışa açmayı ve şeffaflığı hedefleyen reform politikasının adı nedir?",
    options: ["Glasnost", "Perestroyka", "Détente", "Kominform"],
    answer: "Glasnost",
    difficulty: "medium",
    points: 20
  },
  {
    id: 272,
    question: "Güney Afrika Cumhuriyeti'nde onlarca yıl uygulanan ırkçı Apartayd rejimini yıkarak ülkenin ilk siyahi devlet başkanı seçilen efsanevi özgürlük lideri kimdir?",
    options: ["Nelson Mandela", "Desmond Tutu", "Kofi Annan", "Steve Biko"],
    answer: "Nelson Mandela",
    difficulty: "hard",
    points: 30
  },
  {
    id: 273,
    question: "Coğrafi Keşifler döneminde İspanya adına batıya yelken açan ancak ulaştığı yeni kıtayı Hindistan zannederek ölen İtalyan denizci kimdir?",
    options: ["Kristof Kolomb", "Amerigo Vespucci", "Vasco da Gama", "Ferdinand Macellan"],
    answer: "Kristof Kolomb",
    difficulty: "easy",
    points: 10
  },
  {
    id: 274,
    question: "İlk Çağ ve Orta Çağ boyunca Çin'den başlayarak Orta Asya üzerinden Akdeniz limanlarına uzanan, ipek ve porselen ticaretinin yapıldığı kervan yolu hangisidir?",
    options: ["İpek Yolu", "Baharat Yolu", "Kral Yolu", "Kürk Yolu"],
    answer: "İpek Yolu",
    difficulty: "medium",
    points: 20
  },
  {
    id: 275,
    question: "MÖ 1274 yılında Hitit İmparatorluğu ile Antik Mısır arasında Suriye topraklarının kontrolü için yapılan ve tarihin ilk yazılı barış antlaşmasıyla biten savaş hangisidir?",
    options: ["Kadeş Savaşı", "Megiddo Savaşı", "Ninova Savaşı", "Babil Savaşı"],
    answer: "Kadeş Savaşı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 276,
    question: "Antik Roma'da halkın ve senatonun izlemesi için gladyatör dövüşlerinin yapıldığı, günümüzde İtalya'nın en büyük simgesi olan dev amfitiyatro hangisidir?",
    options: ["Kolezyum", "Panteon", "Partenon", "Forum Roma"],
    answer: "Kolezyum",
    difficulty: "easy",
    points: 10
  },
  {
    id: 277,
    question: "16. yüzyılda Almanya'da Katolik Kilisesi'nin endüljans uygulamasına karşı çıkarak Reform hareketini başlatan ilahiyatçı kimdir?",
    options: ["Martin Luther", "Jean Calvin", "Huldrych Zwingli", "Erasmus"],
    answer: "Martin Luther",
    difficulty: "medium",
    points: 20
  },
  {
    id: 278,
    question: "Fransız İhtilali'nin en radikal aşaması olan Terör Dönemi'nin liderliğini yapan ancak daha sonra kendisi de giyotine gönderilen Jakoben siyasetçi kimdir?",
    options: ["Maximilien Robespierre", "Georges Danton", "Jean-Paul Marat", "Louis de Saint-Just"],
    answer: "Maximilien Robespierre",
    difficulty: "hard",
    points: 30
  },
  {
    id: 279,
    question: "1969 yılında Apollo 11 misyonu kapsamında Ay yüzeyine ayak basan ilk insan olarak dünya tarihine geçen Amerikalı astronot kimdir?",
    options: ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "Michael Collins"],
    answer: "Neil Armstrong",
    difficulty: "easy",
    points: 10
  },
  {
    id: 280,
    question: "Soğuk Savaş döneminde, ABD liderliğindeki Batı ittifakına karşı Doğu Bloku komünist ülkelerinin 1955'te kurduğu askeri savunma paktı hangisidir?",
    options: ["Varşova Paktı", "NATO", "Balkan Paktı", "Sadabat Paktı"],
    answer: "Varşova Paktı",
    difficulty: "medium",
    points: 20
  },
  {
    id: 281,
    question: "1914 yılında I. Dünya Savaşı patlak verdiğinde; İngiltere, Fransa ve Rusya İmparatorluğu'nun oluşturduğu askeri ittifak bloğunun adı nedir?",
    options: ["İtilaf Devletleri", "İttifak Devletleri", "Mihver Devletler", "Müttefikler"],
    answer: "İtilaf Devletleri",
    difficulty: "hard",
    points: 30
  },
  {
    id: 282,
    question: "İkinci Dünya Savaşı'nın Pasifik cephesini kapatan, dünya tarihinde ilk kez atom bombasının kullanıldığı askeri saldırı hangi ülkeye düzenlenmiştir?",
    options: ["Japonya", "Almanya", "İtalya", "Çin"],
    answer: "Japonya",
    difficulty: "easy",
    points: 10
  },
  {
    id: 283,
    question: "İtalyan Rönesansı'nın en tanınan başyapıtları olan 'Mona Lisa' ve 'Son Akşam Yemeği' tablolarının yaratıcısı olan dahi sanatçı kimdir?",
    options: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Donatello"],
    answer: "Leonardo da Vinci",
    difficulty: "medium",
    points: 20
  },
  {
    id: 284,
    question: "İkinci Dünya Savaşı'nın ardından ABD'nin harap olan Avrupa devletlerine ekonomik destek sağlamak ve komünizmi engellemek amacıyla başlattığı dev yardım planı hangisidir?",
    options: ["Marshall Planı", "Truman Doktrini", "Monroe Doktrini", "Balfour Deklarasyonu"],
    answer: "Marshall Planı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 285,
    question: "MÖ 4. yüzyılda tahta geçerek Yunanistan'dan Hindistan sınırına kadar uzanan devasa bir imparatorluk kuran ve Helenistik dönemi başlatan Makedon kral kimdir?",
    options: ["Büyük İskender", "II. Filippos", "Julius Sezar", "Darius"],
    answer: "Büyük İskender",
    difficulty: "easy",
    points: 10
  },
  {
    id: 286,
    question: "Tarihte ilk düzenli orduları kurarak Mezopotamya'da tarihin ilk merkezi imparatorluğunu inşa eden kadim kral kimdir?",
    options: ["Kral Sargon", "Hammurabi", "Asurbanipal", "I. Kiros"],
    answer: "Kral Sargon",
    difficulty: "medium",
    points: 20
  },
  {
    id: 287,
    question: "1950-1953 yılları arasında yaşanan ve Türkiye'nin de NATO'ya üye olabilmek amacıyla tugay düzeyinde asker gönderdiği Soğuk Savaş dönemi sıcak çatışması hangisidir?",
    options: ["Kore Savaşı", "Vietnam Savaşı", "Süveyş Krizi", "Körfez Savaşı"],
    answer: "Kore Savaşı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 288,
    question: "1991 yılında ekonomik ve idari olarak parçalanarak Soğuk Savaş'ın resmen bitmesine neden olan dev komünist devlet hangisidir?",
    options: ["Sovyetler Birliği", "Yugoslavya", "Çekoslovakya", "Doğu Almanya"],
    answer: "Sovyetler Birliği",
    difficulty: "easy",
    points: 10
  },
  {
    id: 289,
    question: "Antik Roma Cumhuriyeti'nin son döneminde diktatörlüğünü ilan eden ve senato binasında en yakınları tarafından suikastla öldürülen devlet adamı kimdir?",
    options: ["Julius Sezar", "Sezar Augustus", "Neron", "Marcus Aurelius"],
    answer: "Julius Sezar",
    difficulty: "medium",
    points: 20
  },
  {
    id: 290,
    question: "1945 yılında Churchill, Roosevelt ve Stalin'in katılımıyla yapılan, savaş sonrası dünya düzenini ve nüfuz alanlarını belirleyen konferans hangisidir?",
    options: ["Yalta Konferansı", "Tahran Konferansı", "Potsdam Konferansı", "Casablanca Konferansı"],
    answer: "Yalta Konferansı",
    difficulty: "hard",
    points: 30
  },
  {
    id: 291,
    question: "19. yüzyılda dünyanın dört bir yanındaki sömürgeleri nedeniyle 'Üzerinde Güneş Batmayan İmparatorluk' olarak anılan küresel güç hangisidir?",
    options: ["Büyük Britanya", "Fransa", "İspanya", "Portekiz"],
    answer: "Büyük Britanya",
    difficulty: "easy",
    points: 10
  },
  {
    id: 292,
    question: "1957 yılında fırlatılan ve uzaya gönderilen insan yapımı ilk yapay uydu olma özelliğini taşıyan Sovyet uydusunun adı nedir?",
    options: ["Sputnik 1", "Vostok 1", "Explorer 1", "Apollo 11"],
    answer: "Sputnik 1",
    difficulty: "medium",
    points: 20
  },
  {
    id: 293,
    question: "İkinci Dünya Savaşı'nın Avrupa cephesinde sona erdiği resmi tarih nedir?",
    options: ["8 Mayıs 1945", "2 Eylül 1945", "6 Haziran 1944", "30 Nisan 1945"],
    answer: "8 Mayıs 1945",
    difficulty: "medium",
    points: 20
  },
  {
    id: 294,
    question: "Hiroşima'ya atom bombasının atıldığı tarih nedir?",
    options: ["6 Ağustos 1945", "9 Ağustos 1945", "15 Ağustos 1945", "2 Eylül 1945"],
    answer: "6 Ağustos 1945",
    difficulty: "easy",
    points: 10
  },
  {
    id: 295,
    question: "1789 Fransız Devrimi'nin sembolü olan ve halkın devrimin başlangıcında ele geçirdiği tarihi hapishane nedir?",
    options: ["Bastille", "Versailles", "Louvre", "Notre-Dame"],
    answer: "Bastille",
    difficulty: "easy",
    points: 10
  },
  {
    id: 296,
    question: "Magna Carta hangi yılda İngiltere'de imzalanmış ve hukukun üstünlüğünün temellerini atmıştır?",
    options: ["1215", "1066", "1348", "1453"],
    answer: "1215",
    difficulty: "medium",
    points: 20
  },
  {
    id: 297,
    question: "Amerika Birleşik Devletleri'nin bağımsızlık bildirgesi hangi yılda ilan edilmiştir?",
    options: ["1776", "1783", "1789", "1765"],
    answer: "1776",
    difficulty: "easy",
    points: 10
  },
  {
    id: 298,
    question: "1917 Bolşevik Devrimi'ni gerçekleştiren ve Sovyet Rusya'yı kuran lider kimdir?",
    options: ["Vladimir Lenin", "Josef Stalin", "Leon Troçki", "Nikolay II"],
    answer: "Vladimir Lenin",
    difficulty: "easy",
    points: 10
  },
  {
    id: 299,
    question: "Birinci Dünya Savaşı'nın fitilini ateşleyen suikastle hayatını kaybeden Avusturya-Macaristan Veliaht Prensi kimdir?",
    options: ["Arşidük Franz Ferdinand", "Arşidük Karl", "Prens Maximilian", "Kral Wilhelm"],
    answer: "Arşidük Franz Ferdinand",
    difficulty: "medium",
    points: 20
  },
  {
    id: 300,
    question: "Antik Mısır'ın son firavunu ve Romalı general Marcus Antonius ile aşk yaşayan hükümdar kimdir?",
    options: ["Kleopatra VII", "Nefertiti", "Hatşepsut", "Kleopatra V"],
    answer: "Kleopatra VII",
    difficulty: "easy",
    points: 10
  },
  {id:301,question:"Fransız Devrimi hangi yılda başlamıştır?",options:["1776","1789","1793","1799"],answer:"1789",difficulty:"easy",points:10},
  {id:302,question:"Bastille Hapishanesi'nin basılması hangi tarihe denk gelir?",options:["14 Temmuz 1789","4 Ağustos 1789","21 Ocak 1793","9 Kasım 1799"],answer:"14 Temmuz 1789",difficulty:"easy",points:10},
  {id:303,question:"Fransız Devrimi'nin sloganı 'Özgürlük, Eşitlik, Kardeşlik'i Fransızcası nedir?",options:["Liberté, Égalité, Fraternité","Vive la France, Vive la Révolution","La Marseillaise","Droits de l'Homme"],answer:"Liberté, Égalité, Fraternité",difficulty:"medium",points:20},
  {id:304,question:"Napolyon hangi savaşta son kez yenilerek sürgüne gönderilmiştir?",options:["Trafalgar","Austerlitz","Leipzig","Waterloo"],answer:"Waterloo",difficulty:"easy",points:10},
  {id:305,question:"Napolyon sürgüne gönderildiği ada neresidir?",options:["Korsika","Elba","Azor Adaları","Aziz Helena"],answer:"Aziz Helena",difficulty:"medium",points:20},
  {id:306,question:"Sanayi Devrimi hangi ülkede başlamıştır?",options:["Fransa","Almanya","ABD","İngiltere"],answer:"İngiltere",difficulty:"easy",points:10},
  {id:307,question:"Buhar makinesini pratiğe döken mucit kimdir?",options:["Thomas Edison","James Watt","George Stephenson","Nikola Tesla"],answer:"James Watt",difficulty:"easy",points:10},
  {id:308,question:"İlk demiryolu hattı hangi ülkede açılmıştır?",options:["Fransa","Almanya","ABD","İngiltere"],answer:"İngiltere",difficulty:"medium",points:20},
  {id:309,question:"Amerika Birleşik Devletleri'nin bağımsızlık bildirisi hangi yılda ilan edilmiştir?",options:["1773","1775","1776","1783"],answer:"1776",difficulty:"easy",points:10},
  {id:310,question:"ABD'nin ilk başkanı kimdir?",options:["Thomas Jefferson","John Adams","Benjamin Franklin","George Washington"],answer:"George Washington",difficulty:"easy",points:10},
  {id:311,question:"Abraham Lincoln hangi savaş döneminde başkanlık yapmıştır?",options:["1812 Savaşı","Meksika-Amerika Savaşı","Amerikan İç Savaşı","I. Dünya Savaşı"],answer:"Amerikan İç Savaşı",difficulty:"easy",points:10},
  {id:312,question:"Amerikan İç Savaşı hangi yıllar arasında yaşanmıştır?",options:["1848-1852","1854-1858","1861-1865","1870-1875"],answer:"1861-1865",difficulty:"medium",points:20},
  {id:313,question:"Köleliği kaldıran ABD başkanı kimdir?",options:["Ulysses Grant","Thomas Jefferson","Abraham Lincoln","Andrew Jackson"],answer:"Abraham Lincoln",difficulty:"easy",points:10},
  {id:314,question:"Birinci Dünya Savaşı hangi yıllar arasında sürmüştür?",options:["1910-1914","1914-1918","1916-1920","1912-1916"],answer:"1914-1918",difficulty:"easy",points:10},
  {id:315,question:"I. Dünya Savaşı'nın bitmesiyle imzalanan antlaşma hangisidir?",options:["Viyana Antlaşması","Berlin Antlaşması","Versay Antlaşması","Paris Antlaşması"],answer:"Versay Antlaşması",difficulty:"easy",points:10},
  {id:316,question:"I. Dünya Savaşı'nda Almanya'nın müttefikleri kimlerdi?",options:["Fransa-İtalya-Rusya","Avusturya-Macaristan-Osmanlı","İngiltere-Fransa-Rusya","ABD-İngiltere-Fransa"],answer:"Avusturya-Macaristan-Osmanlı",difficulty:"medium",points:20},
  {id:317,question:"Rusya'nın I. Dünya Savaşı'ndan çekilmesine neden olan olay nedir?",options:["Askeri yenilgi","1917 Bolşevik Devrimi","Rus Çarı'nın ölümü","Barış antlaşması"],answer:"1917 Bolşevik Devrimi",difficulty:"medium",points:20},
  {id:318,question:"II. Dünya Savaşı hangi yıllar arasında sürmüştür?",options:["1937-1943","1938-1944","1939-1945","1940-1946"],answer:"1939-1945",difficulty:"easy",points:10},
  {id:319,question:"II. Dünya Savaşı Avrupa cephesi hangi tarihte sona ermiştir?",options:["6 Haziran 1944","8 Mayıs 1945","2 Eylül 1945","30 Nisan 1945"],answer:"8 Mayıs 1945",difficulty:"medium",points:20},
  {id:320,question:"Japonya'nın teslim olmasına neden olan olay nedir?",options:["Sovyet saldırısı","Atom bombaları (Hiroşima ve Nagazaki)","Okinawa yenilgisi","ABD deniz ablukası"],answer:"Atom bombaları (Hiroşima ve Nagazaki)",difficulty:"easy",points:10},
  {id:321,question:"Hiroşima'ya atom bombası hangi tarihte atılmıştır?",options:["6 Ağustos 1945","9 Ağustos 1945","2 Eylül 1945","15 Ağustos 1945"],answer:"6 Ağustos 1945",difficulty:"medium",points:20},
  {id:322,question:"Soğuk Savaş'ın simgesi olan Berlin Duvarı hangi yılda yıkılmıştır?",options:["1985","1987","1989","1991"],answer:"1989",difficulty:"easy",points:10},
  {id:323,question:"Sovyetler Birliği hangi yılda dağılmıştır?",options:["1989","1990","1991","1992"],answer:"1991",difficulty:"easy",points:10},
  {id:324,question:"NATO hangi yılda kurulmuştur?",options:["1945","1947","1949","1951"],answer:"1949",difficulty:"medium",points:20},
  {id:325,question:"BM (Birleşmiş Milletler) hangi yılda kurulmuştur?",options:["1943","1944","1945","1946"],answer:"1945",difficulty:"easy",points:10},
  {id:326,question:"Kore Savaşı hangi yıllar arasında sürmüştür?",options:["1948-1950","1950-1953","1951-1954","1953-1956"],answer:"1950-1953",difficulty:"medium",points:20},
  {id:327,question:"Vietnam Savaşı'nda ABD hangi cephede savaştı?",options:["Kuzey Vietnam","Güney Vietnam","Çin","Kamboçya"],answer:"Güney Vietnam",difficulty:"easy",points:10},
  {id:328,question:"Küba Füze Krizi hangi yılda yaşanmıştır?",options:["1958","1960","1962","1965"],answer:"1962",difficulty:"easy",points:10},
  {id:329,question:"Küba Füze Krizi'nde ABD başkanı kimdi?",options:["Dwight Eisenhower","Richard Nixon","John F. Kennedy","Lyndon Johnson"],answer:"John F. Kennedy",difficulty:"easy",points:10},
  {id:330,question:"İlk uzay yürüyüşünü gerçekleştiren Sovyet kozmonot kimdir?",options:["Yuri Gagarin","Alexei Leonov","Valentina Tereshkova","Gherman Titov"],answer:"Alexei Leonov",difficulty:"medium",points:20},
  {id:331,question:"Ay'a ilk adım atan insan kimdir?",options:["Buzz Aldrin","Neil Armstrong","Michael Collins","John Glenn"],answer:"Neil Armstrong",difficulty:"easy",points:10},
  {id:332,question:"Apollo 11 Ay'a hangi yılda inmiştir?",options:["1967","1968","1969","1970"],answer:"1969",difficulty:"easy",points:10},
  {id:333,question:"Çin'de Mao Zedong önderliğinde Halk Cumhuriyeti hangi yılda ilan edilmiştir?",options:["1945","1947","1949","1952"],answer:"1949",difficulty:"medium",points:20},
  {id:334,question:"Hindistan'ın İngiliz sömürge yönetiminden bağımsızlığını kazandığı yıl hangisidir?",options:["1945","1947","1948","1950"],answer:"1947",difficulty:"easy",points:10},
  {id:335,question:"Hindistan'ın bağımsızlık mücadelesinin sembolü olan lider kimdir?",options:["Jawaharlal Nehru","Subhas Chandra Bose","Sardar Patel","Mahatma Gandhi"],answer:"Mahatma Gandhi",difficulty:"easy",points:10},
  {id:336,question:"Güney Afrika'da ırk ayrımcılığı politikasına ne ad verilir?",options:["Segregasyon","Apartheid","Jim Crow","Kolonizasyon"],answer:"Apartheid",difficulty:"easy",points:10},
  {id:337,question:"Apartheid'e karşı mücadele vererek ilk siyahi Güney Afrika cumhurbaşkanı olan kişi kimdir?",options:["Desmond Tutu","Oliver Tambo","Nelson Mandela","Walter Sisulu"],answer:"Nelson Mandela",difficulty:"easy",points:10},
  {id:338,question:"Nelson Mandela kaç yıl hapis yatmıştır?",options:["17","20","23","27"],answer:"27",difficulty:"medium",points:20},
  {id:339,question:"İsrail devleti hangi yılda kurulmuştur?",options:["1946","1947","1948","1950"],answer:"1948",difficulty:"medium",points:20},
  {id:340,question:"İlk Arap-İsrail Savaşı hangi yılda başlamıştır?",options:["1947","1948","1949","1950"],answer:"1948",difficulty:"medium",points:20},
  {id:341,question:"Süveyş Krizi hangi yılda yaşanmıştır?",options:["1952","1954","1956","1958"],answer:"1956",difficulty:"medium",points:20},
  {id:342,question:"Cezayir'in Fransa'dan bağımsızlığını kazandığı yıl hangisidir?",options:["1958","1960","1962","1965"],answer:"1962",difficulty:"medium",points:20},
  {id:343,question:"Afrika'daki sömürge ülkelerinin büyük çoğunluğunun bağımsızlığını kazandığı on yıl hangisidir?",options:["1940'lar","1950'ler","1960'lar","1970'ler"],answer:"1960'lar",difficulty:"medium",points:20},
  {id:344,question:"Çin'de Kültür Devrimi hangi yıllar arasında sürmüştür?",options:["1956-1960","1960-1964","1966-1976","1972-1982"],answer:"1966-1976",difficulty:"medium",points:20},
  {id:345,question:"Kamboçya'da soykırım gerçekleştiren iktidardaki örgütün adı nedir?",options:["Viet Cong","Khmer Rouge","Pathet Lao","FUNCINPEC"],answer:"Khmer Rouge",difficulty:"medium",points:20},
  {id:346,question:"1973 petrol kriziyle birlikte petrol ambargosu uygulayan örgütün adı nedir?",options:["OPEC","OAPEC","IAEA","G7"],answer:"OAPEC",difficulty:"hard",points:30},
  {id:347,question:"Helsinki Nihai Senedi hangi yılda imzalanmıştır?",options:["1972","1973","1975","1978"],answer:"1975",difficulty:"hard",points:30},
  {id:348,question:"İran İslam Devrimi hangi yılda gerçekleşmiştir?",options:["1977","1978","1979","1980"],answer:"1979",difficulty:"easy",points:10},
  {id:349,question:"İran İslam Devrimi'nin lideri kimdir?",options:["Rıza Şah","Muhammed Rıza Şah","Ayetullah Humeyni","Muhammed Musaddık"],answer:"Ayetullah Humeyni",difficulty:"easy",points:10},
  {id:350,question:"Sovyetler Birliği Afganistan'ı hangi yılda işgal etmiştir?",options:["1977","1979","1981","1983"],answer:"1979",difficulty:"medium",points:20},
  {id:351,question:"Polonya'da komünist rejime karşı çıkan işçi hareketi 'Dayanışma'nın lideri kimdir?",options:["Wojciech Jaruzelski","Lech Wałęsa","Tadeusz Mazowiecki","Bronisław Geremek"],answer:"Lech Wałęsa",difficulty:"medium",points:20},
  {id:352,question:"Gorbaçov'un Sovyetler'de uyguladığı reform politikalarının adı nedir?",options:["Glasnost ve Perestroika","Détente ve Ostpolitik","Glasnost ve Détente","Perestroika ve Demokratizatsiya"],answer:"Glasnost ve Perestroika",difficulty:"easy",points:10},
  {id:353,question:"Tiananmen Meydanı gösterileri hangi yılda bastırılmıştır?",options:["1985","1987","1989","1991"],answer:"1989",difficulty:"medium",points:20},
  {id:354,question:"Yugoslavya'nın dağılması sürecinde en ağır çatışmaların yaşandığı ülke hangisidir?",options:["Slovenya","Hırvatistan","Bosna-Hersek","Sırbistan"],answer:"Bosna-Hersek",difficulty:"medium",points:20},
  {id:355,question:"Ruanda soykırımı hangi yılda yaşanmıştır?",options:["1990","1992","1994","1996"],answer:"1994",difficulty:"easy",points:10},
  {id:356,question:"11 Eylül 2001 saldırılarını hangi örgüt gerçekleştirmiştir?",options:["Taliban","IŞİD","El Kaide","Hamas"],answer:"El Kaide",difficulty:"easy",points:10},
  {id:357,question:"11 Eylül saldırılarında kaç bina yıkılmıştır?",options:["1","2","3","4"],answer:"3",difficulty:"medium",points:20},
  {id:358,question:"ABD'nin Irak'ı işgal ettiği yıl hangisidir?",options:["2001","2002","2003","2004"],answer:"2003",difficulty:"easy",points:10},
  {id:359,question:"Arap Baharı hangi ülkede başlamıştır?",options:["Mısır","Tunus","Libya","Suriye"],answer:"Tunus",difficulty:"medium",points:20},
  {id:360,question:"Arap Baharı hangi yılda başlamıştır?",options:["2009","2010","2011","2012"],answer:"2010",difficulty:"easy",points:10},
  {id:361,question:"Osmanlı İmparatorluğu hangi savaşın ardından dağılmıştır?",options:["I. Dünya Savaşı","II. Dünya Savaşı","Balkan Savaşları","Rus-Türk Savaşı"],answer:"I. Dünya Savaşı",difficulty:"easy",points:10},
  {id:362,question:"Çin'de Opium Savaşları hangi ülkeye karşı yapılmıştır?",options:["Fransa","Rusya","İngiltere","Japonya"],answer:"İngiltere",difficulty:"medium",points:20},
  {id:363,question:"Japonya'nın 1868'de modernleşme sürecine girmesi hangi reformla başlamıştır?",options:["Taisho Devrimi","Meiji Restorasyonu","Showa Reformu","Tokugawa Açılımı"],answer:"Meiji Restorasyonu",difficulty:"medium",points:20},
  {id:364,question:"İspanyol İç Savaşı hangi yıllar arasında yaşanmıştır?",options:["1933-1936","1936-1939","1937-1940","1939-1942"],answer:"1936-1939",difficulty:"medium",points:20},
  {id:365,question:"İspanyol İç Savaşı'nda galip gelen Franco hangi siyasi akımın temsilcisiydi?",options:["Cumhuriyetçilik","Anarşizm","Faşizm","Sosyalizm"],answer:"Faşizm",difficulty:"medium",points:20},
  {id:366,question:"Holokost'ta hayatını kaybeden Yahudi sayısı yaklaşık kaçtır?",options:["2 milyon","4 milyon","6 milyon","8 milyon"],answer:"6 milyon",difficulty:"easy",points:10},
  {id:367,question:"Nürnberg Davaları hangi yılda başlamıştır?",options:["1944","1945","1946","1947"],answer:"1945",difficulty:"medium",points:20},
  {id:368,question:"Marshall Planı hangi ülke tarafından Avrupa'nın yeniden yapılanması için uygulanmıştır?",options:["İngiltere","Fransa","Sovyetler Birliği","ABD"],answer:"ABD",difficulty:"easy",points:10},
  {id:369,question:"Almanya'nın ikiye bölündüğü yıl hangisidir?",options:["1945","1947","1949","1952"],answer:"1949",difficulty:"medium",points:20},
  {id:370,question:"Almanya'nın yeniden birleştiği yıl hangisidir?",options:["1989","1990","1991","1992"],answer:"1990",difficulty:"easy",points:10},
  {id:371,question:"Çin'de Uzun Yürüyüş hangi yılda gerçekleşmiştir?",options:["1927-1928","1932-1933","1934-1935","1936-1937"],answer:"1934-1935",difficulty:"hard",points:30},
  {id:372,question:"İkinci Dünya Savaşı'nda D-Day çıkarması hangi tarihte gerçekleşmiştir?",options:["6 Haziran 1944","6 Haziran 1943","8 Mayıs 1944","19 Ağustos 1944"],answer:"6 Haziran 1944",difficulty:"medium",points:20},
  {id:373,question:"D-Day çıkarmasının yapıldığı yer neresidir?",options:["İtalya","Yunanistan","Normandiya","Hollanda"],answer:"Normandiya",difficulty:"easy",points:10},
  {id:374,question:"Pearl Harbor saldırısı hangi tarihte gerçekleşmiştir?",options:["7 Aralık 1940","7 Aralık 1941","7 Aralık 1942","8 Aralık 1941"],answer:"7 Aralık 1941",difficulty:"medium",points:20},
  {id:375,question:"İtalya'da faşizmi iktidara taşıyan lider kimdir?",options:["Franco","Hitler","Mussolini","Salazar"],answer:"Mussolini",difficulty:"easy",points:10},
  {id:376,question:"Hitler Almanya başbakanı olduğu yılda aynı zamanda cumhurbaşkanlığını da alarak 'Führer' ilan edildi; bu kaç yılında olmuştur?",options:["1933","1934","1935","1936"],answer:"1934",difficulty:"hard",points:30},
  {id:377,question:"İkinci Dünya Savaşı'nda Pasifik'teki en büyük deniz savaşı hangisidir?",options:["Coral Sea","Midway","Leyte Körfezi","Guadalcanal"],answer:"Leyte Körfezi",difficulty:"hard",points:30},
  {id:378,question:"Potsdam Konferansı hangi yılda yapılmıştır?",options:["1943","1944","1945","1946"],answer:"1945",difficulty:"medium",points:20},
  {id:379,question:"Yalta Konferansı'na katılan üç büyük lider kimlerdir?",options:["Roosevelt-Churchill-De Gaulle","Roosevelt-Churchill-Stalin","Truman-Churchill-Stalin","Roosevelt-Stalin-Chiang Kai-shek"],answer:"Roosevelt-Churchill-Stalin",difficulty:"medium",points:20},
  {id:380,question:"BM Güvenlik Konseyi'nin beş daimi üyesi hangi ülkelerdir?",options:["ABD-İngiltere-Fransa-Almanya-Japonya","ABD-İngiltere-Fransa-Çin-Rusya","ABD-İngiltere-Almanya-Çin-Rusya","ABD-Fransa-İtalya-Çin-Rusya"],answer:"ABD-İngiltere-Fransa-Çin-Rusya",difficulty:"medium",points:20},
  {id:381,question:"Orta Doğu'da 'Altı Gün Savaşı' hangi yılda yaşanmıştır?",options:["1956","1963","1967","1973"],answer:"1967",difficulty:"medium",points:20},
  {id:382,question:"1973 Arap-İsrail Savaşı'nın diğer adı nedir?",options:["6 Gün Savaşı","Yom Kippur Savaşı","Süveyş Krizi","Bağımsızlık Savaşı"],answer:"Yom Kippur Savaşı",difficulty:"medium",points:20},
  {id:383,question:"Camp David Anlaşması hangi iki ülke arasında imzalanmıştır?",options:["İsrail-Ürdün","İsrail-Mısır","İsrail-Filistin","İsrail-Suriye"],answer:"İsrail-Mısır",difficulty:"medium",points:20},
  {id:384,question:"İran-Irak Savaşı hangi yıllar arasında sürmüştür?",options:["1978-1982","1980-1988","1982-1990","1984-1992"],answer:"1980-1988",difficulty:"medium",points:20},
  {id:385,question:"Körfez Savaşı hangi yılda başlamıştır?",options:["1989","1990","1991","1992"],answer:"1990",difficulty:"easy",points:10},
  {id:386,question:"Körfez Savaşı'nda Irak'ın işgal ettiği ülke hangisidir?",options:["İran","Suudi Arabistan","Kuveyt","Ürdün"],answer:"Kuveyt",difficulty:"easy",points:10},
  {id:387,question:"Oslo Barış Görüşmeleri hangi yılda başlamıştır?",options:["1990","1991","1992","1993"],answer:"1993",difficulty:"hard",points:30},
  {id:388,question:"Balkanlarda Srebrenista katliamı hangi yılda yaşanmıştır?",options:["1993","1994","1995","1996"],answer:"1995",difficulty:"medium",points:20},
  {id:389,question:"NATO'nun Sırbistan'ı bombaladığı yıl hangisidir?",options:["1995","1997","1999","2001"],answer:"1999",difficulty:"medium",points:20},
  {id:390,question:"Kosovo bağımsızlığını hangi yılda ilan etmiştir?",options:["2006","2007","2008","2010"],answer:"2008",difficulty:"medium",points:20},
  {id:391,question:"Dünya'nın en uzun süredir devam eden çatışmalarından biri olan Filistin-İsrail anlaşmazlığının temelinde 1948'de ne yatmaktadır?",options:["Süveyş Krizi","Nakba (Büyük Felaket) ve İsrail'in kurulması","Arap Birliği Savaşı","BM Bölünme Planı"],answer:"Nakba (Büyük Felaket) ve İsrail'in kurulması",difficulty:"medium",points:20},
  {id:392,question:"Çin'de Tiananmen Meydanı olaylarında simge olan 'Tank Adam' görseli hangi yılı simgeler?",options:["1986","1987","1989","1991"],answer:"1989",difficulty:"easy",points:10},
  {id:393,question:"G7 Grubu'nun kuruluş amacı nedir?",options:["Askeri ittifak","Büyük sanayileşmiş demokrasilerin ekonomik koordinasyonu","Nükleer silah kontrolü","Ticaret anlaşmazlıkları"],answer:"Büyük sanayileşmiş demokrasilerin ekonomik koordinasyonu",difficulty:"medium",points:20},
  {id:394,question:"Dünya Ticaret Örgütü (WTO) hangi yılda kurulmuştur?",options:["1990","1993","1995","1998"],answer:"1995",difficulty:"medium",points:20},
  {id:395,question:"Euro para birimi hangi yılda tedavüle girmiştir?",options:["1997","1999","2001","2002"],answer:"1999",difficulty:"medium",points:20},
  {id:396,question:"Avro bölgesindeki Euro banknotları ve madeni paralar halka hangi yılda sunulmuştur?",options:["1999","2001","2002","2004"],answer:"2002",difficulty:"medium",points:20},
  {id:397,question:"2008 küresel finansal krizini tetikleyen piyasa hangisidir?",options:["Borsa","Emtia","ABD konut ve mortgage piyasası","Döviz"],answer:"ABD konut ve mortgage piyasası",difficulty:"medium",points:20},
  {id:398,question:"Lehman Brothers iflasını hangi yılda açıklamıştır?",options:["2007","2008","2009","2010"],answer:"2008",difficulty:"medium",points:20},
  {id:399,question:"Arap Baharı sürecinde Mısır cumhurbaşkanı Hüsnü Mübarek hangi yılda istifa etmek zorunda kalmıştır?",options:["2010","2011","2012","2013"],answer:"2011",difficulty:"medium",points:20},
  {id:400,question:"Suriye İç Savaşı hangi yılda başlamıştır?",options:["2010","2011","2012","2013"],answer:"2011",difficulty:"easy",points:10},
  {id:401,question:"İngiltere'nin AB'den ayrılma kararını (Brexit) aldığı referandum hangi yılda yapılmıştır?",options:["2014","2015","2016","2017"],answer:"2016",difficulty:"easy",points:10},
  {id:402,question:"Brexit referandumunda 'Ayrılık' oyu yüzde kaçla kazandı?",options:["%51,9","%53,4","%55,2","%48,1"],answer:"%51,9",difficulty:"hard",points:30},
  {id:403,question:"İngiltere resmi olarak AB'den hangi yılda ayrılmıştır?",options:["2019","2020","2021","2022"],answer:"2020",difficulty:"medium",points:20},
  {id:404,question:"Rusya'nın Kırım'ı ilhak ettiği yıl hangisidir?",options:["2012","2013","2014","2015"],answer:"2014",difficulty:"easy",points:10},
  {id:405,question:"Rusya'nın Ukrayna'ya tam ölçekli işgali hangi yılda başlamıştır?",options:["2021","2022","2023","2024"],answer:"2022",difficulty:"easy",points:10},
  {id:406,question:"COVID-19 pandemisi resmi olarak hangi yılda ilan edilmiştir?",options:["2019","2020","2021","2022"],answer:"2020",difficulty:"easy",points:10},
  {id:407,question:"Afganistan'da Taliban yönetimi ilk kez hangi yıllarda iktidardaydı?",options:["1992-1996","1996-2001","1998-2003","2001-2006"],answer:"1996-2001",difficulty:"medium",points:20},
  {id:408,question:"Taliban Afganistan'ın kontrolünü ikinci kez hangi yılda ele geçirdi?",options:["2019","2020","2021","2022"],answer:"2021",difficulty:"easy",points:10},
  {id:409,question:"Antik Yunan medeniyetinin çöküşü genel olarak hangi döneme tarihlenir?",options:["MÖ 5. yüzyıl","MÖ 3. yüzyıl","MÖ 2. yüzyıl","MS 1. yüzyıl"],answer:"MÖ 2. yüzyıl",difficulty:"hard",points:30},
  {id:410,question:"Roma'nın efsanevi kuruluş tarihi kaçtır?",options:["MÖ 850","MÖ 753","MÖ 700","MÖ 620"],answer:"MÖ 753",difficulty:"medium",points:20},
  {id:411,question:"Roma Cumhuriyeti'nin imparatorluğa dönüştüğü yıl hangisidir?",options:["MÖ 44","MÖ 31","MÖ 27","MÖ 15"],answer:"MÖ 27",difficulty:"medium",points:20},
  {id:412,question:"Roma İmparatorluğu ikiye bölündükten sonra Batı Roma hangi yılda yıkılmıştır?",options:["MS 395","MS 410","MS 455","MS 476"],answer:"MS 476",difficulty:"medium",points:20},
  {id:413,question:"Büyük İskender hangi ülkeyi fethetmemiştir?",options:["Mısır","Pers İmparatorluğu","Hindistan","Roma"],answer:"Roma",difficulty:"easy",points:10},
  {id:414,question:"Büyük İskender'in öğretmeni kimdir?",options:["Sokrates","Platon","Aristoteles","Pisagor"],answer:"Aristoteles",difficulty:"easy",points:10},
  {id:415,question:"Kartaca medeniyeti hangi ülkenin sınırları içindeydi?",options:["İtalya","İspanya","Tunus","Fas"],answer:"Tunus",difficulty:"medium",points:20},
  {id:416,question:"Kartaca komutanı Hannibal Alpler üzerinden Roma'ya hangi savaşta yürüdü?",options:["I. Pön Savaşı","II. Pön Savaşı","III. Pön Savaşı","Sicilya Savaşı"],answer:"II. Pön Savaşı",difficulty:"medium",points:20},
  {id:417,question:"Çin Seddi ilk kez hangi hanedanlık döneminde inşa edilmeye başlanmıştır?",options:["Han","Qin","Tang","Ming"],answer:"Qin",difficulty:"medium",points:20},
  {id:418,question:"Moğol İmparatorluğu'nun kurucusu kimdir?",options:["Kubilay Han","Timurlenk","Cengiz Han","Ögedey Han"],answer:"Cengiz Han",difficulty:"easy",points:10},
  {id:419,question:"Moğolların Bağdat'ı yıktığı yıl hangisidir?",options:["1218","1238","1258","1278"],answer:"1258",difficulty:"hard",points:30},
  {id:420,question:"İpek Yolu hangi kıtaları birbirine bağlamaktaydı?",options:["Avrupa-Afrika","Asya-Afrika","Avrupa-Asya","Asya-Amerika"],answer:"Avrupa-Asya",difficulty:"easy",points:10},
  {id:421,question:"Kara Veba Avrupayı hangi yüzyılda kasıp kavurmuştur?",options:["12. yüzyıl","13. yüzyıl","14. yüzyıl","15. yüzyıl"],answer:"14. yüzyıl",difficulty:"easy",points:10},
  {id:422,question:"Kara Veba Avrupa nüfusunun yaklaşık ne kadarını yok etmiştir?",options:["Üçte biri","Dörtte biri","Beşte biri","Yarısı"],answer:"Üçte biri",difficulty:"medium",points:20},
  {id:423,question:"Magna Carta hangi yılda imzalanmıştır?",options:["1065","1215","1265","1315"],answer:"1215",difficulty:"medium",points:20},
  {id:424,question:"Magna Carta hangi İngiliz kralı tarafından imzalanmıştır?",options:["Richard I","John","Henry III","Edward I"],answer:"John",difficulty:"medium",points:20},
  {id:425,question:"Haçlı Seferleri hangi amaçla başlatılmıştır?",options:["Ticaret yollarını açmak","Kudüs'ü ve Kutsal Toprakları geri almak","Yeni kıtaları keşfetmek","Müslümanları Avrupa'dan çıkarmak"],answer:"Kudüs'ü ve Kutsal Toprakları geri almak",difficulty:"easy",points:10},
  {id:426,question:"İlk Haçlı Seferi hangi yılda başlamıştır?",options:["1085","1096","1099","1107"],answer:"1096",difficulty:"medium",points:20},
  {id:427,question:"Yüz Yıl Savaşları hangi iki ülke arasında yaşanmıştır?",options:["İngiltere-İspanya","İngiltere-Fransa","Fransa-Almanya","İspanya-Fransa"],answer:"İngiltere-Fransa",difficulty:"easy",points:10},
  {id:428,question:"Yüz Yıl Savaşları'nın efsanevi kahramanı Jeanne d'Arc hangi ülkenin sembolüdür?",options:["İngiltere","İspanya","Fransa","İtalya"],answer:"Fransa",difficulty:"easy",points:10},
  {id:429,question:"Rönesans'ın başladığı yer neresidir?",options:["Fransa","İspanya","İtalya","Almanya"],answer:"İtalya",difficulty:"easy",points:10},
  {id:430,question:"Matbaayı icat eden kişi kimdir?",options:["Leonardo da Vinci","Galileo Galilei","Johann Gutenberg","Isaac Newton"],answer:"Johann Gutenberg",difficulty:"easy",points:10},
  {id:431,question:"Kristof Kolomb Amerika kıtasına hangi yılda ulaşmıştır?",options:["1488","1492","1496","1500"],answer:"1492",difficulty:"easy",points:10},
  {id:432,question:"Vasco da Gama Hindistan'a deniz yolunu hangi yılda bulmuştur?",options:["1492","1497","1498","1502"],answer:"1498",difficulty:"medium",points:20},
  {id:433,question:"Dünyanın yuvarlak olduğunu kanıtlayan ilk deniz seferi hangi yıllar arasında tamamlanmıştır?",options:["1492-1494","1498-1499","1519-1522","1534-1535"],answer:"1519-1522",difficulty:"medium",points:20},
  {id:434,question:"Dünya turunu tamamlayan Magellan seferinin yöneticisi seyahati tamamlayamadı; yerine kim gemileri İspanya'ya getirdi?",options:["Juan de Elcano","Hernán Cortés","Francisco Pizarro","Amerigo Vespucci"],answer:"Juan de Elcano",difficulty:"hard",points:30},
  {id:435,question:"Protestan Reformu'nun öncüsü kimdir?",options:["John Calvin","Henry VIII","Martin Luther","Erasmus"],answer:"Martin Luther",difficulty:"easy",points:10},
  {id:436,question:"Martin Luther 95 tezini hangi yılda yayımlamıştır?",options:["1505","1510","1517","1521"],answer:"1517",difficulty:"medium",points:20},
  {id:437,question:"İspanya'nın Aztec İmparatorluğu'nu yıkan conquistador kimdir?",options:["Francisco Pizarro","Hernán Cortés","Vasco Núñez de Balboa","Pedro de Alvarado"],answer:"Hernán Cortés",difficulty:"medium",points:20},
  {id:438,question:"İnka İmparatorluğu'nu yıkan İspanyol conquistador kimdir?",options:["Hernán Cortés","Juan Ponce de León","Francisco Pizarro","Diego de Almagro"],answer:"Francisco Pizarro",difficulty:"medium",points:20},
  {id:439,question:"Avrupa'da köle ticaretini başlatan ilk modern ülke hangisidir?",options:["İngiltere","Fransa","Hollanda","Portekiz"],answer:"Portekiz",difficulty:"medium",points:20},
  {id:440,question:"Transatlantik köle ticaretinde toplam kaç kişinin zorla taşındığı tahmin edilmektedir?",options:["2-3 milyon","5-6 milyon","10-12 milyon","15-20 milyon"],answer:"10-12 milyon",difficulty:"medium",points:20},
  {id:441,question:"Otuz Yıl Savaşları hangi dönemde yaşanmıştır?",options:["1568-1598","1618-1648","1668-1698","1700-1730"],answer:"1618-1648",difficulty:"medium",points:20},
  {id:442,question:"Westfalya Barışı (1648) hangi açıdan tarih açısından önemlidir?",options:["İlk BM antlaşması","Modern ulus-devlet sisteminin temelini attı","İlk kölelik yasağı","Haçlı Seferlerini sona erdirdi"],answer:"Modern ulus-devlet sisteminin temelini attı",difficulty:"hard",points:30},
  {id:443,question:"Osmanlı'nın Viyana'yı ikinci kez kuşattığı yıl hangisidir?",options:["1529","1571","1683","1718"],answer:"1683",difficulty:"medium",points:20},
  {id:444,question:"Peter the Great Rusya'yı modernleştirmeye hangi yüzyılda başlamıştır?",options:["16. yüzyıl","17. yüzyıl","18. yüzyıl","19. yüzyıl"],answer:"17-18. yüzyıl (geçiş)","difficulty":"medium","points":20},
  {id:445,question:"Amerikan Bağımsızlık Savaşı hangi ülkeye karşı verilmiştir?",options:["Fransa","İspanya","Hollanda","İngiltere"],answer:"İngiltere",difficulty:"easy",points:10},
  {id:446,question:"Boston Çay Partisi (1773) neyi simgelemektedir?",options:["İngiliz ticaret ambargosunu","'Temsilsiz vergi olmaz' diyen koloni protestosunu","İlk savaş eylemi","Bağımsızlık ilanını"],answer:"'Temsilsiz vergi olmaz' diyen koloni protestosunu",difficulty:"medium",points:20},
  {id:447,question:"Fransız Devrimi'nin ardından yönetime gelen 'Direktuvar' kaç yıl sürmüştür?",options:["2","3","4","5"],answer:"4",difficulty:"hard",points:30},
  {id:448,question:"Napolyon'un 'büyük hatası' olarak bilinen Rusya seferi hangi yılda gerçekleşmiştir?",options:["1809","1810","1812","1814"],answer:"1812",difficulty:"medium",points:20},
  {id:449,question:"1848 Devrimleri (Halkların Baharı) Avrupa'nın kaç ülkesinde yaşanmıştır?",options:["5","10","20'den fazla","50"],answer:"20'den fazla",difficulty:"medium",points:20},
  {id:450,question:"Komünist Manifesto hangi yılda yayımlanmıştır?",options:["1844","1847","1848","1850"],answer:"1848",difficulty:"medium",points:20},
  {id:451,question:"Komünist Manifesto'nun yazarları kimlerdir?",options:["Engels-Proudhon","Marx-Engels","Bakunin-Marx","Lenin-Marx"],answer:"Marx-Engels",difficulty:"easy",points:10},
  {id:452,question:"Kırım Savaşı hangi yıllar arasında yaşanmıştır?",options:["1848-1850","1853-1856","1858-1861","1861-1864"],answer:"1853-1856",difficulty:"medium",points:20},
  {id:453,question:"Kırım Savaşı'nı Osmanlı'nın yanında hangi ülkeler destekledi?",options:["Rusya-Avusturya","Fransa-İngiltere","Almanya-İtalya","Prusya-İsveç"],answer:"Fransa-İngiltere",difficulty:"medium",points:20},
  {id:454,question:"İtalya'nın siyasi birliğini (Risorgimento) başaran komutan kimdir?",options:["Mazzini","Garibaldi","Cavour","Victor Emmanuel"],answer:"Garibaldi",difficulty:"medium",points:20},
  {id:455,question:"Almanya'yı birleştiren 'Demir Şansölye' kimdir?",options:["Kaiser Wilhelm I","Friedrich III","Otto von Bismarck","Hindenburg"],answer:"Otto von Bismarck",difficulty:"easy",points:10},
  {id:456,question:"Berlin Konferansı (1884-85) hangi konuyu ele almıştır?",options:["Dünya ticaretini düzenleme","Afrika'nın Avrupalı güçler arasında paylaşımı","Nükleer silahsızlanma","Denizaşırı seferler"],answer:"Afrika'nın Avrupalı güçler arasında paylaşımı",difficulty:"medium",points:20},
  {id:457,question:"Boer Savaşları hangi ülkede yaşanmıştır?",options:["Nijerya","Mısır","Mozambik","Güney Afrika"],answer:"Güney Afrika",difficulty:"medium",points:20},
  {id:458,question:"Boxer Ayaklanması hangi ülkede yaşanmıştır?",options:["Japonya","Kore","Çin","Vietnam"],answer:"Çin",difficulty:"medium",points:20},
  {id:459,question:"Rus-Japon Savaşı'nı hangi ülke kazanmıştır?",options:["Rusya","Japonya","Beraberlik","Çin arabulucu oldu"],answer:"Japonya",difficulty:"medium",points:20},
  {id:460,question:"I. Dünya Savaşı'nı bitiren ateşkes hangi tarihte imzalanmıştır?",options:["11 Kasım 1918","8 Mayıs 1918","4 Temmuz 1918","28 Haziran 1918"],answer:"11 Kasım 1918",difficulty:"medium",points:20},
  {id:461,question:"Milletler Cemiyeti (League of Nations) hangi yılda kurulmuştur?",options:["1918","1919","1920","1921"],answer:"1920",difficulty:"medium",points:20},
  {id:462,question:"ABD Milletler Cemiyeti'ne neden katılmamıştır?",options:["Maliyet","Senato'nun reddetmesi","Wilson'ın veto etmesi","Avrupalı ülkelerin itirazı"],answer:"Senato'nun reddetmesi",difficulty:"hard",points:30},
  {id:463,question:"Büyük Buhran hangi yılda başlamıştır?",options:["1927","1929","1931","1933"],answer:"1929",difficulty:"easy",points:10},
  {id:464,question:"Büyük Buhran'ın başlamasının simgesi olan olay nedir?",options:["Altın standardının terk edilmesi","Wall Street Borsası'nın çökmesi","Banka iflasları","Tarım krizi"],answer:"Wall Street Borsası'nın çökmesi",difficulty:"easy",points:10},
  {id:465,question:"FDR'nin Büyük Buhran'la mücadele için uyguladığı ekonomik programa ne denir?",options:["Fair Deal","Great Society","New Deal","Square Deal"],answer:"New Deal",difficulty:"medium",points:20},
  {id:466,question:"Hitler 1933'te Almanya başbakanı olduğunda cumhurbaşkanı kimdi?",options:["Hindenburg","Ludendorff","Bruning","von Papen"],answer:"Hindenburg",difficulty:"hard",points:30},
  {id:467,question:"İkinci Dünya Savaşı Avrupa'da hangi olayla başlamıştır?",options:["Almanya'nın Polonya'yı işgali","Fransa'nın Almanya'ya savaş ilanı","İngiltere-Almanya savaşı","Sovyetlerin Finlandiya'ya saldırısı"],answer:"Almanya'nın Polonya'yı işgali",difficulty:"easy",points:10},
  {id:468,question:"'Blitzkrieg' (yıldırım savaşı) taktik kavramı hangi orduyla özdeşleşmiştir?",options:["Sovyetler","ABD","Japonya","Almanya"],answer:"Almanya",difficulty:"easy",points:10},
  {id:469,question:"II. Dünya Savaşı sırasında Fransa'nın işgal altında olmayan hükümetinin bulunduğu şehir neresidir?",options:["Paris","Lyon","Vichy","Bordeaux"],answer:"Vichy",difficulty:"medium",points:20},
  {id:470,question:"Almanya'nın SSCB'yi işgal ettiği 1941 operasyonunun adı nedir?",options:["Operasyon Barbarossa","Operasyon Overlord","Operasyon Market Garden","Operasyon Citadel"],answer:"Operasyon Barbarossa",difficulty:"medium",points:20},
  {id:471,question:"II. Dünya Savaşı'nın en büyük kara savaşı kabul edilen muharebe hangisidir?",options:["El Alamein","Kursk","Stalingrad","Normandiya"],answer:"Kursk",difficulty:"hard",points:30},
  {id:472,question:"Stalingrad Muharebesi hangi yıllar arasında yaşanmıştır?",options:["1941-1942","1942-1943","1943-1944","1944-1945"],answer:"1942-1943",difficulty:"medium",points:20},
  {id:473,question:"Hiroşima'ya atılan atom bombasının adı nedir?",options:["Fat Man","Little Boy","Big Bang","Trinity"],answer:"Little Boy",difficulty:"medium",points:20},
  {id:474,question:"Nagazaki'ye atılan atom bombasının adı nedir?",options:["Little Boy","Fat Man","Big Shot","Gadget"],answer:"Fat Man",difficulty:"medium",points:20},
  {id:475,question:"İlk atom bombasının test edildiği operasyonun adı nedir?",options:["Operasyon Manhattan","Trinity Testi","Los Alamos Testi","Nevada Testi"],answer:"Trinity Testi",difficulty:"hard",points:30},
  {id:476,question:"Soğuk Savaş kavramını ilk kullanan kişi kimdir?",options:["Churchill","Truman","George Orwell","Bernard Baruch"],answer:"George Orwell",difficulty:"hard",points:30},
  {id:477,question:"Truman Doktrini ne anlama gelir?",options:["Nükleer silahsızlanma","Komünist genişlemeye karşı ABD desteği","Marshall Planı","NATO kurulumu"],answer:"Komünist genişlemeye karşı ABD desteği",difficulty:"medium",points:20},
  {id:478,question:"Çin İç Savaşı'nda Mao'nun Komünistleri'ne yenilen taraf kimdi?",options:["Warlordlar","Japonlar","Kuomintang (Milliyetçiler)","Budistler"],answer:"Kuomintang (Milliyetçiler)",difficulty:"medium",points:20},
  {id:479,question:"Mao Zedong önderliğinde Çin Halk Cumhuriyeti ilan edildiğinde Chiang Kai-shek nereye çekildi?",options:["Hong Kong","Singapur","Japonya","Tayvan"],answer:"Tayvan",difficulty:"medium",points:20},
  {id:480,question:"Kore Savaşı'na ABD hangi çerçevede müdahil olmuştur?",options:["NATO","BM kararı","İkili anlaşma","Kongre kararı"],answer:"BM kararı",difficulty:"medium",points:20},
  {id:481,question:"Bantu Afrika'sının güneye yayılma sürecine verilen isim nedir?",options:["Bantu Dağılması","Büyük Göç","Nilotik Genişleme","Sahra Altı Kolonizasyonu"],answer:"Bantu Dağılması",difficulty:"hard",points:30},
  {id:482,question:"Mısır'da hanedanlık öncesi dönem ne zaman sona ermiş ve Eski Krallık başlamıştır?",options:["MÖ 5000","MÖ 3100","MÖ 2500","MÖ 2000"],answer:"MÖ 3100",difficulty:"hard",points:30},
  {id:483,question:"Akropolis'in tepesindeki Parthenon hangi tanrıçaya adanmıştır?",options:["Hera","Aphrodite","Athena","Artemis"],answer:"Athena",difficulty:"easy",points:10},
  {id:484,question:"Yunan-Pers Savaşları'nda Yunanların önemli deniz zaferini kazandıkları muharebe hangisidir?",options:["Thermopylai","Marathon","Salamis","Plataia"],answer:"Salamis",difficulty:"medium",points:20},
  {id:485,question:"Perikles hangi dönemde Atina'yı yönetmiştir?",options:["MÖ 6. yüzyıl","MÖ 5. yüzyıl","MÖ 4. yüzyıl","MÖ 3. yüzyıl"],answer:"MÖ 5. yüzyıl",difficulty:"medium",points:20},
  {id:486,question:"Peloponez Savaşları hangi şehir devletleri arasında yaşanmıştır?",options:["Atina-Korinth","Atina-Sparta","Sparta-Thebes","Atina-Makedonya"],answer:"Atina-Sparta",difficulty:"easy",points:10},
  {id:487,question:"Büyük İskender hangi yaşta vefat etmiştir?",options:["28","30","32","35"],answer:"32",difficulty:"medium",points:20},
  {id:488,question:"Sezar'ın suikaste kurban gittiği yer neresidir?",options:["Forum Romanum","Capitolium","Roma Senatosu","Palatin tepesi"],answer:"Roma Senatosu",difficulty:"medium",points:20},
  {id:489,question:"Hz. İsa'nın doğumu Batı takviminin milat başlangıcı olarak kabul edilse de tarihçiler gerçek doğumunun ne zaman olduğunu tartışır; genel kanı nedir?",options:["MS 1","MÖ 1","MÖ 4-6","MS 5"],answer:"MÖ 4-6",difficulty:"hard",points:30},
  {id:490,question:"Hz. Muhammed Medine'ye hicret ettiği yıl İslam takviminin başlangıcıdır; bu Miladi hangi yıla denk gelir?",options:["MS 610","MS 622","MS 630","MS 632"],answer:"MS 622",difficulty:"medium",points:20},
  {id:491,question:"İslam'ın ilk halifesi kimdir?",options:["Ömer","Ali","Ebubekir","Osman"],answer:"Ebubekir",difficulty:"easy",points:10},
  {id:492,question:"Emevi Halifeliği'nin merkezi neresidir?",options:["Medine","Bağdat","Kufe","Şam"],answer:"Şam",difficulty:"medium",points:20},
  {id:493,question:"Abbasi Halifeliği'nin merkezi neresidir?",options:["Şam","Bağdat","Kahire","İskenderiye"],answer:"Bağdat",difficulty:"medium",points:20},
  {id:494,question:"Endülüs Emevi Halifeliği'nin başkenti neresidir?",options:["Sevilla","Toledo","Granada","Kurtuba"],answer:"Kurtuba",difficulty:"medium",points:20},
  {id:495,question:"Haçlı Seferleri sırasında Müslüman dünyasının en büyük kahramanı kabul edilen Mısır-Suriye sultanı kimdir?",options:["Nureddin Zengi","Tuğrul Bey","Selahaddin Eyyubi","Baybars"],answer:"Selahaddin Eyyubi",difficulty:"easy",points:10},
  {id:496,question:"Frank İmparatorluğu'nun en büyük hükümdarı ve 'Batı Roma İmparatoru' ilan edilen kral kimdir?",options:["Clovis","Pepin","Charlemagne","Hugh Capet"],answer:"Charlemagne",difficulty:"easy",points:10},
  {id:497,question:"Vikinglerin Amerika kıyılarına ulaştıkları tahmini yıl hangisidir?",options:["MÖ 500","MS 800","MS 1000","MS 1200"],answer:"MS 1000",difficulty:"medium",points:20},
  {id:498,question:"İngiltere'yi fetheden Normanların lideri kimdir?",options:["Erik Kanlı","Knut","Wilhelm the Conqueror","Rollo"],answer:"Wilhelm the Conqueror",difficulty:"easy",points:10},
  {id:499,question:"Hastings Muharebesi hangi yılda yaşanmıştır?",options:["1054","1066","1075","1086"],answer:"1066",difficulty:"medium",points:20},
  {id:500,question:"Cengiz Han'ın kurduğu imparatorluk zirveye ulaştığında dünyanın ne kadarını kapsamaktaydı?",options:["Yüzde 10","Yüzde 17","Yüzde 22","Yüzde 30"],answer:"Yüzde 22",difficulty:"hard",points:30},
  {id:501,question:"Timurlenk (Timur) hangi yüzyılda yaşamıştır?",options:["12. yüzyıl","13. yüzyıl","14-15. yüzyıl","15-16. yüzyıl"],answer:"14-15. yüzyıl",difficulty:"medium",points:20},
  {id:502,question:"Ming Hanedanlığı döneminde yapılan ünlü deniz seferleri hangi Çinli amiralin adıyla anılır?",options:["Kublai Han","Zheng He","Zhang Qian","Ma Huan"],answer:"Zheng He",difficulty:"medium",points:20},
  {id:503,question:"Aztek İmparatorluğu'nun başkenti neresidir?",options:["Cusco","Chichen Itza","Tenochtitlan","Tula"],answer:"Tenochtitlan",difficulty:"medium",points:20},
  {id:504,question:"İnka İmparatorluğu'nun başkenti neresidir?",options:["Tenochtitlan","Machu Picchu","Cusco","Lima"],answer:"Cusco",difficulty:"medium",points:20},
  {id:505,question:"Vasco da Gama'dan önce Hint Okyanusu ticaretine hâkim olan Müslüman tüccar ağlarının adı nedir?",options:["İpek Yolu","Baharat Yolu","Malabar Ağı","Monsun Ticareti"],answer:"Baharat Yolu",difficulty:"hard",points:30},
  {id:506,question:"'Güneş Batmayan İmparatorluk' ifadesiyle hangi ülke özdeşleştirilir?",options:["Fransa","Portekiz","Hollanda","İngiltere"],answer:"İngiltere",difficulty:"easy",points:10},
  {id:507,question:"İngiliz İç Savaşı sonucunda kral Charles I idam edildiğinde yerine kim geçmiştir?",options:["Charles II","Oliver Cromwell","James II","William III"],answer:"Oliver Cromwell",difficulty:"medium",points:20},
  {id:508,question:"'Glorious Revolution' (Muhteşem Devrim) hangi yılda İngiltere'de gerçekleşmiştir?",options:["1649","1660","1688","1707"],answer:"1688",difficulty:"medium",points:20},
  {id:509,question:"Aydınlanma Çağı'nın en tanınmış filozoflarından Voltaire hangi ülkeden gelir?",options:["Almanya","İngiltere","Fransa","İsviçre"],answer:"Fransa",difficulty:"easy",points:10},
  {id:510,question:"'Toplum Sözleşmesi' kavramını geliştiren düşünür kimdir?",options:["Voltaire","Montesquieu","John Locke","Jean-Jacques Rousseau"],answer:"Jean-Jacques Rousseau",difficulty:"medium",points:20},
  {id:511,question:"'Kuvvetler ayrılığı' teorisini ortaya atan düşünür kimdir?",options:["Voltaire","Montesquieu","Rousseau","Locke"],answer:"Montesquieu",difficulty:"medium",points:20},
  {id:512,question:"Haiti hangi yılda köle devrimiyle bağımsızlık kazanan ilk ülke olmuştur?",options:["1795","1804","1810","1820"],answer:"1804",difficulty:"medium",points:20},
  {id:513,question:"Latin Amerika'da bağımsızlık mücadelesinde öne çıkan Simón Bolívar hangi ülkeden gelir?",options:["Arjantin","Meksika","Venezuela","Kolombiya"],answer:"Venezuela",difficulty:"medium",points:20},
  {id:514,question:"Brezilya hangi ülkeden bağımsızlığını kazanmıştır?",options:["İspanya","Fransa","Hollanda","Portekiz"],answer:"Portekiz",difficulty:"easy",points:10},
  {id:515,question:"Monroe Doktrini ne anlama gelir?",options:["İnsan hakları bildirisi","Avrupa'nın Amerika kıtasına müdahalesine karşı ABD'nin tutumu","ABD'nin sömürgeci hedefleri","Ticaret yolu politikası"],answer:"Avrupa'nın Amerika kıtasına müdahalesine karşı ABD'nin tutumu",difficulty:"medium",points:20},
  {id:516,question:"Japonya'yı zorla açan ABD amirali kimdir?",options:["Matthew Perry","William Perry","Chester Nimitz","George Dewey"],answer:"Matthew Perry",difficulty:"medium",points:20},
  {id:517,question:"Japonya 1894-95 Savaşı'nda hangi ülkeyi yenmiştir?",options:["Rusya","Kore","Çin","Filipinler"],answer:"Çin",difficulty:"medium",points:20},
  {id:518,question:"Birinci Balkan Savaşı hangi yılda başlamıştır?",options:["1910","1912","1914","1916"],answer:"1912",difficulty:"medium",points:20},
  {id:519,question:"Arşidük Franz Ferdinand'a suikastı gerçekleştiren örgütün adı nedir?",options:["Genç Türkler","Genç Bosna","Karadağ Milis","Sırp Kraliyet Muhafızları"],answer:"Genç Bosna",difficulty:"hard",points:30},
  {id:520,question:"I. Dünya Savaşı'nda Gallipoli Cephesi'nde Osmanlı kuvvetlerini yöneten komutan kimdir?",options:["Enver Paşa","Cemal Paşa","Mustafa Kemal","Halil Paşa"],answer:"Mustafa Kemal",difficulty:"medium",points:20},
  {id:521,question:"I. Dünya Savaşı'nda kimyasal silah ilk kez hangi cephede kullanılmıştır?",options:["Doğu","Batı (Ypres)","İtalya","Çanakkale"],answer:"Batı (Ypres)",difficulty:"hard",points:30},
  {id:522,question:"Weimar Cumhuriyeti hangi yıllar arasında sürmüştür?",options:["1918-1930","1919-1933","1920-1934","1922-1935"],answer:"1919-1933",difficulty:"medium",points:20},
  {id:523,question:"Mustafa Gandhi'nin 'tuzu kendi yapmak' ile başlattığı direnişin adı nedir?",options:["Quit India","Salt March","Swadeshi","Non-Cooperation"],answer:"Salt March",difficulty:"medium",points:20},
  {id:524,question:"Çin'deki 'Büyük İleri Atılım' (1958-62) politikası kaç milyon insanın hayatına mal olduğu tahmin edilmektedir?",options:["5-10 milyon","15-20 milyon","30-45 milyon","50-60 milyon"],answer:"30-45 milyon",difficulty:"hard",points:30},
  {id:525,question:"Berlin Krizi ve ablukası hangi yılda yaşanmıştır?",options:["1947","1948-49","1950","1952"],answer:"1948-49",difficulty:"medium",points:20},
  {id:526,question:"Korean Ateşkes Antlaşması'nın imzalandığı yıl hangisidir?",options:["1951","1952","1953","1954"],answer:"1953",difficulty:"medium",points:20},
  {id:527,question:"Cenevre Antlaşması (1954) Vietnam'ı hangi paralel boyunca ikiye bölmüştür?",options:["15. paralel","17. paralel","19. paralel","20. paralel"],answer:"17. paralel",difficulty:"hard",points:30},
  {id:528,question:"Che Guevara hangi ülkede devrimci faaliyetler sırasında öldürülmüştür?",options:["Küba","Venezuela","Peru","Bolivya"],answer:"Bolivya",difficulty:"medium",points:20},
  {id:529,question:"OPEC hangi yılda kurulmuştur?",options:["1955","1958","1960","1965"],answer:"1960",difficulty:"medium",points:20},
  {id:530,question:"1967 Altı Gün Savaşı'nın ardından İsrail hangi bölgeleri işgal etmiştir?",options:["Sina-Golan-Batı Şeria-Gazze","Lübnan-Suriye-Ürdün","Mısır-Irak-Ürdün","Sina-Batı Şeria-Golan"],answer:"Sina-Golan-Batı Şeria-Gazze",difficulty:"medium",points:20},
  {id:531,question:"Enver Sedat-Menachem Begin barış görüşmelerine arabuluculuk yapan ABD başkanı kimdir?",options:["Gerald Ford","Jimmy Carter","Ronald Reagan","Richard Nixon"],answer:"Jimmy Carter",difficulty:"medium",points:20},
  {id:532,question:"Güney Amerika'da Pinochet darbesi hangi ülkede yaşanmıştır?",options:["Arjantin","Brezilya","Uruguay","Şili"],answer:"Şili",difficulty:"medium",points:20},
  {id:533,question:"'Dirty War' (Kirli Savaş) olarak bilinen insan hakları ihlalleri hangi Latin Amerika ülkesinde yaşanmıştır?",options:["Brezilya","Şili","Paraguay","Arjantin"],answer:"Arjantin",difficulty:"medium",points:20},
  {id:534,question:"Pol Pot dönemi Kamboçya katliamında hayatını kaybedenlerin ülke nüfusuna oranı nedir?",options:["Yüzde 5","Yüzde 10","Yüzde 25","Yüzde 30 civarı"],answer:"Yüzde 25",difficulty:"hard",points:30},
  {id:535,question:"Brezilya'da askeri diktatörlük hangi yıllar arasında sürmüştür?",options:["1955-1964","1964-1985","1972-1988","1980-1990"],answer:"1964-1985",difficulty:"hard",points:30},
  {id:536,question:"Falkland Savaşı hangi ülkeler arasında yaşanmıştır?",options:["İngiltere-Şili","İngiltere-Arjantin","ABD-İngiltere","Brezilya-Arjantin"],answer:"İngiltere-Arjantin",difficulty:"easy",points:10},
  {id:537,question:"Falkland Savaşı hangi yılda yaşanmıştır?",options:["1980","1981","1982","1983"],answer:"1982",difficulty:"medium",points:20},
  {id:538,question:"Gorbachev SSCB'de glasnost politikasını hangi yılda uygulamaya başladı?",options:["1983","1984","1985","1986"],answer:"1985",difficulty:"medium",points:20},
  {id:539,question:"Çernobil felaketi hangi yılda gerçekleşmiştir?",options:["1984","1985","1986","1988"],answer:"1986",difficulty:"easy",points:10},
  {id:540,question:"Ortadoğu'da 'Siyah Eylül' olayları hangi ülkede yaşanmıştır?",options:["Lübnan","Filistin","Suriye","Ürdün"],answer:"Ürdün",difficulty:"hard",points:30},
  {id:541,question:"Güney Afrika'da apartheid politikası resmi olarak hangi yılda sona ermiştir?",options:["1989","1990","1991","1994"],answer:"1991",difficulty:"medium",points:20},
  {id:542,question:"Nelson Mandela cumhurbaşkanı seçildiği yıl hangisidir?",options:["1990","1992","1994","1996"],answer:"1994",difficulty:"easy",points:10},
  {id:543,question:"Orta Avrupa'dan Sovyet askerinin çekilmesi hangi yılda tamamlanmıştır?",options:["1989","1991","1993","1994"],answer:"1994",difficulty:"hard",points:30},
  {id:544,question:"Bağımsızlık sonrası Hindistan ve Pakistan arasındaki bölünmeye ne denir?",options:["Partition","Independence","Decolonization","Fragmentation"],answer:"Partition",difficulty:"medium",points:20},
  {id:545,question:"Mao'nun Büyük İleri Atılımı ardından gelen Kültür Devrimi'nin amacı nedir?",options:["Ekonomik kalkınma","Kapitalist ve geleneksel unsurların tasfiyesi","Askeri güçlenme","Dış politika reformu"],answer:"Kapitalist ve geleneksel unsurların tasfiyesi",difficulty:"medium",points:20},
  {id:546,question:"Uzak Doğu'da ekonomik mucize yaşayan 'Asya Kaplanları' arasında hangisi yer almaz?",options:["Güney Kore","Tayvan","Singapur","Vietnam"],answer:"Vietnam",difficulty:"medium",points:20},
  {id:547,question:"Asya Finansal Krizi hangi yılda başlamıştır?",options:["1995","1996","1997","1998"],answer:"1997",difficulty:"medium",points:20},
  {id:548,question:"Kosova'nın bağımsızlık ilanı Sırbistan tarafından tanınmaktadır mı?",options:["Evet","Hayır","Kısmen","BM kararıyla"],answer:"Hayır",difficulty:"easy",points:10},
  {id:549,question:"2003 Irak Savaşı'nda 'koalisyon kuvvetleri' ağırlıklı olarak hangi ülkelerden oluşuyordu?",options:["ABD-Fransa-İngiltere","ABD-İngiltere-Avustralya","NATO üyeleri","BM kuvvetleri"],answer:"ABD-İngiltere-Avustralya",difficulty:"medium",points:20},
  {id:550,question:"Saddam Hüseyin idam edildiği yıl hangisidir?",options:["2003","2004","2005","2006"],answer:"2006",difficulty:"easy",points:10},
  {id:551,question:"Usame bin Ladin hangi yılda öldürülmüştür?",options:["2009","2010","2011","2012"],answer:"2011",difficulty:"easy",points:10},
  {id:552,question:"Tunus'ta Arap Baharı'nı başlatan olayın adı nedir?",options:["Kaddafi'nin devrilmesi","Mohamed Bouazizi'nin kendini yakması","Tunus Parlamentosu'nun basılması","Yüzde Yüz Yürüyüşü"],answer:"Mohamed Bouazizi'nin kendini yakması",difficulty:"medium",points:20},
  {id:553,question:"Mısır'da Arap Baharı'nda devrilmeden önce Tahrir Meydanı'nda göstericiler hangi liderden istifa istedi?",options:["Sedat","Saddam","Mübarek","Nasır"],answer:"Mübarek",difficulty:"easy",points:10},
  {id:554,question:"Libya'nın Kaddafi sonrası BM tanımlı meşru hükümetinin merkezi nerededir?",options:["Trablus","Bingazi","Misrata","Sirte"],answer:"Trablus",difficulty:"hard",points:30},
  {id:555,question:"Ukrayna'da 2014'te Rusya yanlısı hükümeti devirip Batı yanlısı devrimi simgeleyen olaylar nasıl adlandırılır?",options:["Turuncu Devrim","Euromaidan / Onur Devrimi","Gül Devrimi","Kiev Ayaklanması"],answer:"Euromaidan / Onur Devrimi",difficulty:"medium",points:20},
  {id:556,question:"IŞİD (ISIL) hangi yılda 'halifelik' ilan etmiştir?",options:["2012","2013","2014","2015"],answer:"2014",difficulty:"easy",points:10},
  {id:557,question:"IŞİD'in 'hilafetini' ilan eden lider kimdir?",options:["Usame bin Ladin","Ayman el-Zawahiri","Abu Musab el-Zarqawi","Abu Bakr el-Bağdadi"],answer:"Abu Bakr el-Bağdadi",difficulty:"medium",points:20},
  {id:558,question:"Küresel ısınmayı sınırlandırmayı hedefleyen Paris İklim Anlaşması hangi yılda imzalanmıştır?",options:["2013","2014","2015","2016"],answer:"2015",difficulty:"easy",points:10},
  {id:559,question:"Suriye'deki iç savaşta kimyasal silah kullandığı iddia edilen yönetim hangisidir?",options:["Muhalefet güçleri","Esad hükümeti","IŞİD","Kürt güçleri"],answer:"Esad hükümeti",difficulty:"medium",points:20},
  {id:560,question:"2016 ABD başkanlık seçimini kim kazanmıştır?",options:["Hillary Clinton","Bernie Sanders","Donald Trump","Jeb Bush"],answer:"Donald Trump",difficulty:"easy",points:10},
  {id:561,question:"Çin'in 'Kuşak ve Yol Girişimi' nedir?",options:["Nükleer anlaşma","Dev altyapı yatırım projesi","Askeri ittifak","Ticaret kotası"],answer:"Dev altyapı yatırım projesi",difficulty:"medium",points:20},
  {id:562,question:"Kuzey Kore ilk nükleer silah denemesini hangi yılda yapmıştır?",options:["2002","2004","2006","2008"],answer:"2006",difficulty:"medium",points:20},
  {id:563,question:"Japonya'daki 2011 Fukushima nükleer felaketinin tetikleyicisi neydi?",options:["Deprem","Deprem ve tsunami","Teknik arıza","İnsan hatası"],answer:"Deprem ve tsunami",difficulty:"easy",points:10},
  {id:564,question:"İnsanlığın uzaya çıkardığı ilk yapay uydu hangisidir?",options:["Explorer 1","Sputnik 1","Vostok 1","Luna 1"],answer:"Sputnik 1",difficulty:"easy",points:10},
  {id:565,question:"İlk insanlı uzay uçuşunu gerçekleştiren kozmonot kimdir?",options:["Buzz Aldrin","Valentina Tereshkova","Alan Shepard","Yuri Gagarin"],answer:"Yuri Gagarin",difficulty:"easy",points:10},
  {id:566,question:"Güney Afrika'da bağımsızlık öncesi sömürgeci yönetimin adı nedir?",options:["Birlik Hükümeti","Boer Cumhuriyeti","Apartheid Hükümeti","British Cape Colony"],answer:"Birlik Hükümeti",difficulty:"hard",points:30},
  {id:567,question:"Avustralya hangi yılda İngiliz sömürgesi olmaktan çıkıp özerk dominyonu ilan etmiştir?",options:["1880","1891","1901","1910"],answer:"1901",difficulty:"medium",points:20},
  {id:568,question:"Kanada'nın İngiliz Milletler Topluluğu içinde bağımsızlık statüsü kazandığı yıl hangisidir?",options:["1867","1931","1945","1982"],answer:"1867",difficulty:"medium",points:20},
  {id:569,question:"'Scramble for Africa' olarak bilinen Avrupa'nın Afrika'yı paylaşım süreci hangi yıllarda yoğunlaşmıştır?",options:["1840-1860","1860-1875","1880-1900","1900-1920"],answer:"1880-1900",difficulty:"medium",points:20},
  {id:570,question:"Maji Maji Ayaklanması hangi Afrika ülkesinde Almanlara karşı yaşanmıştır?",options:["Kenya","Nijerya","Tanzanya (Tanganyika)","Kamerun"],answer:"Tanzanya (Tanganyika)",difficulty:"hard",points:30},
  {id:571,question:"Hindistan'ın bölünmesiyle birlikte kurulan Pakistan'ın ilk başbakanı kimdir?",options:["Muhammad Ali Jinnah","Liaquat Ali Khan","Zulfikar Ali Bhutto","Ayub Khan"],answer:"Liaquat Ali Khan",difficulty:"hard",points:30},
  {id:572,question:"Vietnam Savaşı'nda 'Tet Saldırısı' hangi yılda gerçekleşmiştir?",options:["1965","1966","1968","1970"],answer:"1968",difficulty:"medium",points:20},
  {id:573,question:"ABD kuvvetleri Vietnam'dan hangi yılda çekilmiştir?",options:["1971","1973","1975","1977"],answer:"1973",difficulty:"medium",points:20},
  {id:574,question:"Saigon'un düşerek Güney Vietnam'ın yenilgiyi kabul ettiği yıl hangisidir?",options:["1973","1974","1975","1976"],answer:"1975",difficulty:"medium",points:20},
  {id:575,question:"Mao Zedong'dan sonra Çin'in en etkili lideri olarak kabul edilen kişi kimdir?",options:["Hua Guofeng","Zhao Ziyang","Deng Xiaoping","Jiang Zemin"],answer:"Deng Xiaoping",difficulty:"medium",points:20},
  {id:576,question:"Çin'in 'Dört Modernleşme' politikası hangi liderle özdeşleşir?",options:["Mao Zedong","Deng Xiaoping","Zhou Enlai","Hu Jintao"],answer:"Deng Xiaoping",difficulty:"medium",points:20},
  {id:577,question:"Sovyetlerin Afganistan'dan çekilmesi hangi yılda tamamlanmıştır?",options:["1987","1988","1989","1990"],answer:"1989",difficulty:"medium",points:20},
  {id:578,question:"Polonya'da komünist rejimin sona ermesi hangi yılda gerçekleşmiştir?",options:["1988","1989","1990","1991"],answer:"1989",difficulty:"medium",points:20},
  {id:579,question:"Çekoslovakya'nın barışçıl biçimde Çekya ve Slovakya'ya bölünmesi hangi tarihle başlar?",options:["1990","1991","1992","1993"],answer:"1993",difficulty:"medium",points:20},
  {id:580,question:"'Kadife Devrim' kavramı hangi ülkenin barışçıl siyasi dönüşümünü tanımlar?",options:["Polonya","Macaristan","Çekoslovakya","Romanya"],answer:"Çekoslovakya",difficulty:"medium",points:20},
  {id:581,question:"Romanya'da Ceauşescu'nun devrildiği ve idam edildiği yıl hangisidir?",options:["1988","1989","1990","1991"],answer:"1989",difficulty:"easy",points:10},
  {id:582,question:"Macaristan komünist dönemden barışçıl geçiş gerçekleştirdiği yıl hangisidir?",options:["1987","1988","1989","1990"],answer:"1989",difficulty:"medium",points:20},
  {id:583,question:"Gürcistan, Ukrayna ve Kırgızistan'da yaşanan renkli devrimlerin ortak özelliği nedir?",options:["Şiddetli devrimler","Seçim sonuçlarına itirazla başlayan barışçıl protestolar","Askeri darbeler","Ekonomik krizler"],answer:"Seçim sonuçlarına itirazla başlayan barışçıl protestolar",difficulty:"medium",points:20},
  {id:584,question:"Irak'ta 'Şükür Anıtı' hangi lider tarafından yaptırılmıştır?",options:["Saddam Hüseyin","Abdülkerim Kasım","Ahmed Hasan el-Bekr","Nuri el-Maliki"],answer:"Saddam Hüseyin",difficulty:"medium",points:20},
  {id:585,question:"Oslo Anlaşması hangi İsrail başbakanı döneminde imzalanmıştır?",options:["Ariel Sharon","Yitzhak Rabin","Shimon Peres","Benjamin Netanyahu"],answer:"Yitzhak Rabin",difficulty:"medium",points:20},
  {id:586,question:"Yitzhak Rabin suikaste kurban gittiği yıl hangisidir?",options:["1993","1994","1995","1996"],answer:"1995",difficulty:"medium",points:20},
  {id:587,question:"Hamas hangi yılda Gazze kontrolünü Filistin Yönetimi'nden devraldı?",options:["2005","2006","2007","2008"],answer:"2007",difficulty:"medium",points:20},
  {id:588,question:"Boko Haram hangi ülkede faaliyet göstermektedir?",options:["Kenya","Nijerya","Somali","Sudan"],answer:"Nijerya",difficulty:"easy",points:10},
  {id:589,question:"El Şebab terör örgütü hangi ülkede köklüdür?",options:["Nijerya","Kenya","Somali","Etiyopya"],answer:"Somali",difficulty:"medium",points:20},
  {id:590,question:"Rwanda soykırımında Tutsilere karşı şiddeti organize eden Hutu güçleri hangi adla bilinir?",options:["Interahamwe","Indomptables","Inkotanyi","Impuzamugambi"],answer:"Interahamwe",difficulty:"hard",points:30},
  {id:591,question:"Balkanlardaki savaşları sona erdiren Dayton Anlaşması hangi yılda imzalanmıştır?",options:["1993","1994","1995","1996"],answer:"1995",difficulty:"medium",points:20},
  {id:592,question:"Orta Amerika'da zapatista hareketi hangi ülkede ortaya çıkmıştır?",options:["Guatemala","Nikaragua","El Salvador","Meksika"],answer:"Meksika",difficulty:"medium",points:20},
  {id:593,question:"Lula da Silva Brezilya'da ilk kez hangi yılda cumhurbaşkanı seçilmiştir?",options:["2000","2001","2002","2003"],answer:"2002",difficulty:"medium",points:20},
  {id:594,question:"Küba'da Castro'nun iktidara geldiği devrim hangi yılda gerçekleşmiştir?",options:["1956","1957","1958","1959"],answer:"1959",difficulty:"easy",points:10},
  {id:595,question:"Domuzlar Körfezi çıkarması hangi yılda ABD için başarısızlıkla sonuçlandı?",options:["1960","1961","1962","1963"],answer:"1961",difficulty:"medium",points:20},
  {id:596,question:"Pinochet'nin Şili'de iktidara geldiği darbe hangi yılda gerçekleşti?",options:["1971","1972","1973","1974"],answer:"1973",difficulty:"easy",points:10},
  {id:597,question:"Apartheid'in uluslararası arenada kınanmasında önemli rol oynayan BM kararı hangi yıla aittir?",options:["1960","1966","1973","1977"],answer:"1973",difficulty:"hard",points:30},
  {id:598,question:"Nelson Mandela hangi örgütün üyesiydi?",options:["Pan Afrikanist Kongre","İnkatha Özgürlük Partisi","ANC (Afrika Ulusal Kongresi)","COSATU"],answer:"ANC (Afrika Ulusal Kongresi)",difficulty:"easy",points:10},
  {id:599,question:"Pasifik'te II. Dünya Savaşı sırasında yaşanan en önemli deniz zaferini kazanan savaş hangisidir?",options:["Coral Sea","Midway","Guadalcanal","Philippines Sea"],answer:"Midway",difficulty:"medium",points:20},
  {id:600,question:"II. Dünya Savaşı'nda İtalya'nın Müttefikler safına geçtiği yıl hangisidir?",options:["1942","1943","1944","1945"],answer:"1943",difficulty:"medium",points:20},
  {id:601,question:"Nuremberg Davaları'nda kaç Nazi lider ölüm cezasına çarptırılmıştır?",options:["8","10","12","14"],answer:"12",difficulty:"hard",points:30},
  {id:602,question:"Tokyo Davaları'nda yargılanan Japonya başbakanı kimdir?",options:["Hideki Tojo","Hirohito","Isoroku Yamamoto","Shigenori Togo"],answer:"Hideki Tojo",difficulty:"medium",points:20},
  {id:603,question:"Marshall Planı toplam ne kadar yardım sağlamıştır?",options:["3 milyar dolar","8 milyar dolar","13 milyar dolar","25 milyar dolar"],answer:"13 milyar dolar",difficulty:"hard",points:30},
  {id:604,question:"NATO'nun ilk Genel Sekreteri kimdir?",options:["Hastings Ismay","Paul-Henri Spaak","Joseph Luns","Manlio Brosio"],answer:"Hastings Ismay",difficulty:"hard",points:30},
  {id:605,question:"Varşova Paktı hangi yılda kurulmuştur?",options:["1949","1951","1955","1957"],answer:"1955",difficulty:"medium",points:20},
  {id:606,question:"Sputnik 1'in uzaya fırlatıldığı yıl hangisidir?",options:["1955","1956","1957","1958"],answer:"1957",difficulty:"easy",points:10},
  {id:607,question:"İlk insanlı uzay uçuşu (Vostok 1) hangi yılda gerçekleşmiştir?",options:["1959","1960","1961","1962"],answer:"1961",difficulty:"easy",points:10},
  {id:608,question:"Uzay Yarışı'nın sembolü olan Apollo 11 görevi yürüten astronotlardan yüzey dışında kalan kimdir?",options:["Neil Armstrong","Buzz Aldrin","Michael Collins","Jim Lovell"],answer:"Michael Collins",difficulty:"medium",points:20},
  {id:609,question:"Woodstock Festivali hangi yılda düzenlenmiştir?",options:["1967","1968","1969","1970"],answer:"1969",difficulty:"easy",points:10},
  {id:610,question:"Martin Luther King Jr. 'I Have a Dream' konuşmasını hangi yılda yapmıştır?",options:["1960","1962","1963","1965"],answer:"1963",difficulty:"medium",points:20},
  {id:611,question:"ABD'de Sivil Haklar Yasası hangi yılda imzalanmıştır?",options:["1962","1963","1964","1965"],answer:"1964",difficulty:"medium",points:20},
  {id:612,question:"Malcolm X hangi yılda suikaste kurban gitmiştir?",options:["1963","1964","1965","1966"],answer:"1965",difficulty:"medium",points:20},
  {id:613,question:"Martin Luther King Jr. hangi yılda suikaste kurban gitmiştir?",options:["1966","1967","1968","1969"],answer:"1968",difficulty:"easy",points:10},
  {id:614,question:"ABD'de 'Nixon Şoku' olarak bilinen olay nedir?",options:["Watergate","Doların altın standardından koparılması","Vietnam'dan çekilme","Nixon'ın istifası"],answer:"Doların altın standardından koparılması",difficulty:"hard",points:30},
  {id:615,question:"Watergate skandalı hangi ABD başkanını istifaya zorlamıştır?",options:["Lyndon Johnson","Richard Nixon","Gerald Ford","Jimmy Carter"],answer:"Richard Nixon",difficulty:"easy",points:10},
  {id:616,question:"Nixon Çin'i ziyaret ettiği yıl hangisidir?",options:["1970","1971","1972","1973"],answer:"1972",difficulty:"medium",points:20},
  {id:617,question:"ABD'nin Çin Halk Cumhuriyeti'ni resmi olarak tanıdığı yıl hangisidir?",options:["1971","1974","1978","1980"],answer:"1978",difficulty:"hard",points:30},
  {id:618,question:"Helsinki Sürecini başlatan CSCE hangi yıllarda kurulmuştur?",options:["1970-1973","1973-1975","1975-1980","1980-1985"],answer:"1973-1975",difficulty:"hard",points:30},
  {id:619,question:"İran'da ABD büyükelçilik rehine krizi kaç gün sürmüştür?",options:["200","300","444","500"],answer:"444",difficulty:"hard",points:30},
  {id:620,question:"Ronald Reagan 'Yıldız Savaşları' olarak bilinen savunma projesini hangi yılda açıkladı?",options:["1980","1981","1983","1985"],answer:"1983",difficulty:"medium",points:20},
  {id:621,question:"Mikhail Gorbaçov Nobel Barış Ödülü'nü hangi yılda almıştır?",options:["1988","1989","1990","1991"],answer:"1990",difficulty:"medium",points:20},
  {id:622,question:"NAFTA (Kuzey Amerika Serbest Ticaret Anlaşması) hangi yılda yürürlüğe girmiştir?",options:["1991","1992","1993","1994"],answer:"1994",difficulty:"medium",points:20},
  {id:623,question:"İlk BRICS zirvesi hangi yılda düzenlenmiştir?",options:["2007","2008","2009","2010"],answer:"2009",difficulty:"medium",points:20},
  {id:624,question:"Dünya Ticaret Örgütü'nün öncülü olan GATT hangi yılda kurulmuştur?",options:["1943","1945","1947","1950"],answer:"1947",difficulty:"hard",points:30},
  {id:625,question:"Avrupa Birliği'nin kurucu antlaşması olan Maastricht Antlaşması hangi yılda imzalanmıştır?",options:["1989","1991","1992","1993"],answer:"1992",difficulty:"medium",points:20},
  {id:626,question:"AB'nin tek pazarının tamamlandığı yıl hangisidir?",options:["1990","1991","1992","1993"],answer:"1993",difficulty:"medium",points:20},
  {id:627,question:"Doğu Timor bağımsızlığını hangi yılda kazanmıştır?",options:["1999","2000","2002","2004"],answer:"2002",difficulty:"medium",points:20},
  {id:628,question:"Sudan, Güney Sudan ve Kuzey Sudan olarak bölünmüş olsa da Güney Sudan'ın bağımsızlık tarihi nedir?",options:["2009","2010","2011","2012"],answer:"2011",difficulty:"medium",points:20},
  {id:629,question:"Küresel iklim görüşmelerinin temeli sayılan Kyoto Protokolü hangi yılda imzalanmıştır?",options:["1995","1996","1997","1998"],answer:"1997",difficulty:"medium",points:20},
  {id:630,question:"Dünya nüfusu 7 milyara ulaştığı tahmini yıl hangisidir?",options:["2009","2010","2011","2012"],answer:"2011",difficulty:"medium",points:20},
  {id:631,question:"Evrim teorisini ilk defa sistematik olarak ortaya koyan eser hangi yılda yayımlanmıştır?",options:["1849","1856","1859","1871"],answer:"1859",difficulty:"medium",points:20},
  {id:632,question:"Charles Darwin'in evrim teorisini anlattığı eserin adı nedir?",options:["On the Origin of Species","The Descent of Man","The Voyage of the Beagle","The Expression of the Emotions"],answer:"On the Origin of Species",difficulty:"easy",points:10},
  {id:633,question:"Sanayi Devrimi'nin sembolü olan ilk tekstil fabrikası hangi nehir kıyısında kurulmuştur?",options:["Thames","Severn","Derwent","Mersey"],answer:"Derwent",difficulty:"hard",points:30},
  {id:634,question:"Karl Marx Das Kapital'i hangi yılda yayımlamıştır?",options:["1848","1857","1867","1875"],answer:"1867",difficulty:"medium",points:20},
  {id:635,question:"I. Enternasyonal (Birinci Enternasyonal) hangi yılda kurulmuştur?",options:["1848","1855","1864","1871"],answer:"1864",difficulty:"hard",points:30},
  {id:636,question:"Paris Komünü hangi yılda kurulmuş ve bastırılmıştır?",options:["1868","1870","1871","1872"],answer:"1871",difficulty:"medium",points:20},
  {id:637,question:"Dünya'da ilk sosyalist devlet olarak hangi ülke kabul edilir?",options:["Çin","Küba","Sovyetler Birliği","Yugoslavya"],answer:"Sovyetler Birliği",difficulty:"easy",points:10},
  {id:638,question:"Lenin'in ölümünün ardından SSCB'de iktidar mücadelesi kimin lehine sonuçlandı?",options:["Troçki","Kamenev","Zinovyev","Stalin"],answer:"Stalin",difficulty:"easy",points:10},
  {id:639,question:"Stalin'in uyguladığı zorunlu tarım kolektivizasyonu özellikle hangi ülkede büyük açlığa yol açtı?",options:["Rusya","Ukrayna","Kazakistan","Belarus"],answer:"Ukrayna",difficulty:"medium",points:20},
  {id:640,question:"Ukrayna'daki Stalin dönemi kıtlığına verilen isim nedir?",options:["Büyük Terör","Gulag","Holodomor","Büyük Buhran"],answer:"Holodomor",difficulty:"medium",points:20},
  {id:641,question:"Stalin'in 'Büyük Terör' (1936-38) politikasıyla ne kadar insanın hayatını kaybettiği tahmin edilmektedir?",options:["100.000","500.000","750.000","1 milyon üzeri"],answer:"750.000",difficulty:"hard",points:30},
  {id:642,question:"İkinci Dünya Savaşı'nın Asya'daki başlangıç tarihi olarak kabul edilen Japonya'nın Çin'e yönelik saldırısı hangi yılda başlamıştır?",options:["1931","1933","1937","1939"],answer:"1937",difficulty:"medium",points:20},
  {id:643,question:"Nanking Katliamı hangi yılda gerçekleşmiştir?",options:["1935","1937","1938","1940"],answer:"1937",difficulty:"medium",points:20},
  {id:644,question:"Japonya'nın ABD'ye savaş ilan eden Pearl Harbor saldırısından sonra ABD Japonya'ya hangi ülkelerle birlikte savaş açtı?",options:["Yalnızca Japonya'ya","Japonya ve Almanya","Japonya, Almanya ve İtalya","Tüm Mihver güçlerine"],answer:"Japonya, Almanya ve İtalya",difficulty:"medium",points:20},
  {id:645,question:"ABD'de Japon kökenli Amerikalıların savaş döneminde zorla toplama kamplarına gönderilmesi hangi başkanlık kararnamesiyle başlatıldı?",options:["EO 9066","EO 9981","EO 8802","EO 10730"],answer:"EO 9066",difficulty:"hard",points:30},
  {id:646,question:"Birinci Dünya Savaşı'nda kullanılan 'zehirli gaz'ın ilk büyük saldırısı hangi cephede gerçekleşti?",options:["Verdun","Somme","Ypres","Marne"],answer:"Ypres",difficulty:"medium",points:20},
  {id:647,question:"Versay Antlaşması'nın Almanya'ya yüklediği savaş tazminatı kaç yılda ödenebilmiştir?",options:["1930'da","1953'te","1988'de","2010'da"],answer:"2010'da",difficulty:"hard",points:30},
  {id:648,question:"Milletler Cemiyeti'nde oy birliği kuralı neden işlevsiz kıldı?",options:["Üye sayısı az","Tek bir ülkenin vetosu kararları engelleyebiliyordu","Para yoktu","ABD üye değildi"],answer:"Tek bir ülkenin vetosu kararları engelleyebiliyordu",difficulty:"hard",points:30},
  {id:649,question:"İspanyol İç Savaşı'nda Uluslararası Tugaylar hangi tarafı destekledi?",options:["Frankistler","Cumhuriyetçiler","Basklar","Katalonya"],answer:"Cumhuriyetçiler",difficulty:"medium",points:20},
  {id:650,question:"İspanya İç Savaşı'nda Almanya ve İtalya hangi tarafı destekledi?",options:["Cumhuriyetçiler","Komünistler","Frankistler","Nötral"],answer:"Frankistler",difficulty:"easy",points:10},
  {id:651,question:"Milattan önce Çin'i ilk kez birleştiren hanedanlık hangisidir?",options:["Han","Shang","Zhou","Qin"],answer:"Qin",difficulty:"medium",points:20},
  {id:652,question:"Çin'de kağıdın icadı hangi hanedanlık dönemine tarihlenir?",options:["Qin","Han","Tang","Song"],answer:"Han",difficulty:"medium",points:20},
  {id:653,question:"Barut ilk kez hangi ülkede icat edilmiştir?",options:["Hindistan","Arabistan","Avrupa","Çin"],answer:"Çin",difficulty:"easy",points:10},
  {id:654,question:"Hindistan'da İngiliz Doğu Hindistan Şirketi faaliyetlerine ne zaman son verilmiştir?",options:["1847","1858","1875","1900"],answer:"1858",difficulty:"medium",points:20},
  {id:655,question:"1857 Sepoy Ayaklanması hangi ülkede yaşanmıştır?",options:["Pakistan","Bangaldeş","Sri Lanka","Hindistan"],answer:"Hindistan",difficulty:"medium",points:20},
  {id:656,question:"Mısır'da hanedanlık yönetimini sona erdiren 1952 darbesi hangi başkanla özdeşleşir?",options:["Enver Sedat","Hüsnü Mübarek","Mahmud Abbas","Gamal Abdülnasır"],answer:"Gamal Abdülnasır",difficulty:"medium",points:20},
  {id:657,question:"Mısır'da 1956'da Süveyş Kanalı'nı hangi lider millileştirdi?",options:["Kral Faruk","Enver Sedat","Gamal Abdülnasır","Hüsnü Mübarek"],answer:"Gamal Abdülnasır",difficulty:"medium",points:20},
  {id:658,question:"Ghana bağımsızlığını hangi yılda ilan etmiştir?",options:["1955","1957","1960","1963"],answer:"1957",difficulty:"medium",points:20},
  {id:659,question:"Ghana'nın bağımsızlık liderinin adı nedir?",options:["Jomo Kenyatta","Léopold Sédar Senghor","Kwame Nkrumah","Julius Nyerere"],answer:"Kwame Nkrumah",difficulty:"medium",points:20},
  {id:660,question:"Pan-Afrikanizm ideolojisinin öncüsü sayılan düşünür kimdir?",options:["Nelson Mandela","W.E.B. Du Bois","Marcus Garvey","Frantz Fanon"],answer:"W.E.B. Du Bois",difficulty:"hard",points:30},
  {id:661,question:"Bandung Konferansı (1955) hangi ülkelerin bir araya geldiği buluşmadır?",options:["Komünist ülkeler","Batı Bloku","Asya-Afrika bağımsız ülkeler","Latin Amerika"],answer:"Asya-Afrika bağımsız ülkeler",difficulty:"medium",points:20},
  {id:662,question:"'Bağlantısızlar Hareketi' hangi yılda kurulmuştur?",options:["1955","1957","1961","1965"],answer:"1961",difficulty:"medium",points:20},
  {id:663,question:"Çin 1979'da hangi ülkeye kısa süreli bir savaş başlattı?",options:["Tayvan","Vietnam","Kore","Hindistan"],answer:"Vietnam",difficulty:"hard",points:30},
  {id:664,question:"İlk HIV vakalarının tanımlandığı yıl hangisidir?",options:["1978","1979","1980","1981"],answer:"1981",difficulty:"medium",points:20},
  {id:665,question:"Dünya Sağlık Örgütü çiçek hastalığının eradike edildiğini hangi yılda ilan etmiştir?",options:["1975","1977","1980","1983"],answer:"1980",difficulty:"medium",points:20},
  {id:666,question:"İnternet'in temeli sayılan ARPANET hangi yılda hayata geçirilmiştir?",options:["1965","1967","1969","1972"],answer:"1969",difficulty:"medium",points:20},
  {id:667,question:"World Wide Web'i icat eden Tim Berners-Lee çalışmasını hangi yılda yayımlamıştır?",options:["1987","1989","1991","1993"],answer:"1989",difficulty:"medium",points:20},
  {id:668,question:"Google hangi yılda kurulmuştur?",options:["1995","1996","1998","2000"],answer:"1998",difficulty:"easy",points:10},
  {id:669,question:"Facebook hangi yılda kurulmuştur?",options:["2002","2003","2004","2005"],answer:"2004",difficulty:"easy",points:10},
  {id:670,question:"İlk akıllı telefon (iPhone) hangi yılda piyasaya çıkmıştır?",options:["2005","2006","2007","2008"],answer:"2007",difficulty:"easy",points:10},
  {id:671,question:"'Büyük Buhran'ın ardından uygulanan Altın Standarı politikasından hangi ülke en erken ayrıldı?",options:["İngiltere","Fransa","Almanya","ABD"],answer:"İngiltere",difficulty:"hard",points:30},
  {id:672,question:"Çin'in 1949'dan bu yana sürdürdüğü tek parti yönetiminin adı nedir?",options:["Kuomintang","Çin Komünist Partisi","Halk Demokratik Partisi","Büyük Birlik"],answer:"Çin Komünist Partisi",difficulty:"easy",points:10},
  {id:673,question:"Japonya'da II. Dünya Savaşı sonrası kalıcı Anayasa'nın 9. Maddesi neyi yasaklar?",options:["Nükleer silah","Savaş ve silahlı kuvvet bulundurma","Yabancı ülkelerle ittifak","Seferberlik"],answer:"Savaş ve silahlı kuvvet bulundurma",difficulty:"medium",points:20},
  {id:674,question:"Güney Kore'nin 1988 Seoul Olimpiyatları öncesindeki demokratikleşme sürecinde öne çıkan hareket hangisidir?",options:["Kwangju Hareketi","Minjung Hareketi","Donghak","386 Kuşağı Hareketi"],answer:"Minjung Hareketi",difficulty:"hard",points:30},
  {id:675,question:"Bangladeş hangi ülkeden bağımsızlık kazanmıştır?",options:["Hindistan","Afganistan","Myanmar","Pakistan"],answer:"Pakistan",difficulty:"easy",points:10},
  {id:676,question:"1971'de Bangladeş'in bağımsızlık savaşında hangi ülke destek verdi?",options:["ABD","Sovyetler Birliği","Çin","Hindistan"],answer:"Hindistan",difficulty:"medium",points:20},
  {id:677,question:"Papua Yeni Gine bağımsızlığını hangi ülkeden kazanmıştır?",options:["İngiltere","Fransa","Hollanda","Avustralya"],answer:"Avustralya",difficulty:"medium",points:20},
  {id:678,question:"Doğu Avrupa'da son komünist yönetimi ne zaman sona erdi?",options:["1989","1990","1991","1992"],answer:"1991",difficulty:"hard",points:30},
  {id:679,question:"Yeni Zelanda dünyada ilk kez oy hakkını kadınlara tanıyan ülkedir; bu hangi yılda olmuştur?",options:["1890","1893","1900","1905"],answer:"1893",difficulty:"medium",points:20},
  {id:680,question:"Birleşik Devletler tarihinin ilk Afro-Amerikan cumhurbaşkanı kimdir?",options:["Colin Powell","Al Gore","Barack Obama","Jesse Jackson"],answer:"Barack Obama",difficulty:"easy",points:10},
  {id:681,question:"Barack Obama hangi yılda ABD cumhurbaşkanı seçilmiştir?",options:["2004","2006","2008","2010"],answer:"2008",difficulty:"easy",points:10},
  {id:682,question:"Küba Füze Krizi kaç gün sürmüştür?",options:["7","13","21","30"],answer:"13",difficulty:"hard",points:30},
  {id:683,question:"Çernobil Nükleer Felaketi'nin yaşandığı reaktörün numarası kaçtır?",options:["1","2","3","4"],answer:"4",difficulty:"medium",points:20},
  {id:684,question:"Orta Doğu'da 'Petrol Ambargosu' (1973) hangi savaşın ardından uygulanmıştır?",options:["1967 Savaşı","1973 Yom Kippur Savaşı","Körfez Savaşı","Lübnan Savaşı"],answer:"1973 Yom Kippur Savaşı",difficulty:"medium",points:20},
  {id:685,question:"Japonya'da II. Dünya Savaşı döneminde Hiroşima saldırısından 3 gün sonra hangi şehre atom bombası atıldı?",options:["Osaka","Kyoto","Nagoya","Nagazaki"],answer:"Nagazaki",difficulty:"easy",points:10},
  {id:686,question:"Atom bombasını geliştiren 'Manhattan Projesi'nin lideri kimdir?",options:["Albert Einstein","Niels Bohr","J. Robert Oppenheimer","Enrico Fermi"],answer:"J. Robert Oppenheimer",difficulty:"medium",points:20},
  {id:687,question:"II. Dünya Savaşı'nda Nazi Almanyası'nın Yahudilere yönelik soykırım planına ne ad verilmiştir?",options:["Nihai Çözüm","Kristallnacht","Wannsee Kararı","T4 Programı"],answer:"Nihai Çözüm",difficulty:"medium",points:20},
  {id:688,question:"İlk modern Olimpiyat Oyunları hangi yılda düzenlenmiştir?",options:["1892","1894","1896","1900"],answer:"1896",difficulty:"easy",points:10},
  {id:689,question:"Kadınların Olimpiyatlara katılmaya başladığı yıl hangisidir?",options:["1896","1900","1904","1908"],answer:"1900",difficulty:"medium",points:20},
  {id:690,question:"Süveyş Kanalı hangi yılda açılmıştır?",options:["1859","1863","1869","1875"],answer:"1869",difficulty:"medium",points:20},
  {id:691,question:"Panama Kanalı hangi yılda açılmıştır?",options:["1910","1914","1918","1920"],answer:"1914",difficulty:"medium",points:20},
  {id:692,question:"Antarktika'ya ilk ulaşan insanlı keşif seferi hangi yılda gerçekleşmiştir?",options:["1895","1899","1911","1920"],answer:"1911",difficulty:"medium",points:20},
  {id:693,question:"Antarktika'yı ilk kez keşfeden seferin lideri kimdir?",options:["Ernest Shackleton","Robert Scott","Roald Amundsen","Richard Byrd"],answer:"Roald Amundsen",difficulty:"medium",points:20},
  {id:694,question:"Titanic hangi yılda battı?",options:["1910","1911","1912","1913"],answer:"1912",difficulty:"easy",points:10},
  {id:695,question:"I. Dünya Savaşı'nı tetikleyen suikast nerede gerçekleşti?",options:["Viyana","Prag","Saraybosna","Belgrad"],answer:"Saraybosna",difficulty:"easy",points:10},
  {id:696,question:"'On Dört Nokta' barış planını kim açıklamıştır?",options:["Clemenceau","Lloyd George","Woodrow Wilson","Orlando"],answer:"Woodrow Wilson",difficulty:"medium",points:20},
  {id:697,question:"Mustafa Kemal Atatürk Türkiye Cumhuriyeti'ni hangi yılda ilan etmiştir?",options:["1920","1921","1922","1923"],answer:"1923",difficulty:"easy",points:10},
  {id:698,question:"Çin'de Mao'nun 'Yüz Çiçek Açsın' kampanyası hangi yılda başladı?",options:["1953","1956","1957","1960"],answer:"1956",difficulty:"hard",points:30},
  {id:699,question:"SSCB'nin BM Güvenlik Konseyi'ni boykot ederek Kore Savaşı için karar alınmasına izin verdiği yıl hangisidir?",options:["1949","1950","1951","1952"],answer:"1950",difficulty:"hard",points:30},
  {id:700,question:"Dünya'nın nüfus sayımı tarihi boyunca 1 milyara ulaştığı tahmini yıl hangisidir?",options:["1700","1750","1804","1850"],answer:"1804",difficulty:"medium",points:20}
];

export default dunyaTarihi1;