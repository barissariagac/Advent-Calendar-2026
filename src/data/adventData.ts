export interface AdventDayItem {
  day: number;
  chapter: string;
  title: string;
  question: string;
  hints: [string, string];
}

export interface DaySong {
  artist: string;
  track: string;
  ytId: string;
  mood: string;
  lyricTie: string;
}

export type ArtworkType =
  | 'capsule'
  | 'vinyl'
  | 'morningCup'
  | 'cafeTable'
  | 'filmFrame'
  | 'windowMemory'
  | 'letterSeal'
  | 'nightSky'
  | 'evening2029'
  | 'sealedCapsule';

export interface DayArtworkMeta {
  type: ArtworkType;
  caption: string;
}

export const TARGET_YEAR = 2026;
export const TARGET_MONTH_INDEX = 11; // Aralık (0-indexed)
export const STORAGE_KEY = 'advent_calendar_2026_done_v1';

export const ADVENT_DAYS: AdventDayItem[] = [
  // 1. Bölüm: Bugünün Fotoğrafı (1-7)
  {
    day: 1,
    chapter: '1. Bölüm · Bugünün Fotoğrafı',
    title: 'Zaman Kapsülü',
    question:
      "10 yıl sonraki sana, yani tam şu an 2026'daki seni anlatacak bir kutu hazırlasan içine hangi eşyaları, kimleri ve hangi anıları koyardın?",
    hints: [
      'Bugün elinden düşmeyen ama 10 yıl sonra muhtemelen çoktan eskimiş olacak hangi küçük eşyayı seçerdin?',
      'O kutuya sadece bir kişinin sesini veya birlikte güldüğünüz bir anı sığdırabilsen hangisi olurdu?',
    ],
  },
  {
    day: 2,
    chapter: '1. Bölüm · Bugünün Fotoğrafı',
    title: 'Görünmez Fon Müziği',
    question:
      'Hayatının bu döneminin arka planında sürekli dönen ama artık kanıksadığın sesler, konuşmalar veya sessizlikler neler? On yıl sonra bunlardan birini tesadüfen duysan, seni bugün yaşadığın hangi ana ışınlardı?',
    hints: [
      'Evinin ya da yaşadığın sokağın günün farklı saatlerinde değişen o tipik sesleri neler?',
      'Şu sıralar kulağında en çok yer eden şarkı, ortam sesi ya da bir insanın ses tonu hangisi?',
    ],
  },
  {
    day: 3,
    chapter: '1. Bölüm · Bugünün Fotoğrafı',
    title: 'Küçük Tören',
    question:
      'Dışarıdan bakıldığında çok sıradan görünen ama içten içe dengeni koruyan o küçük günlük alışkanlığın ne? Onu yapamadığın günlerde içinde ne eksiliyor?',
    hints: [
      'Günün hangi saatinde dünya biraz yavaşlıyor ve tamamen kendine kalıyorsun?',
      'Bu alışkanlığı yaparken dikkat ettiğin, başkasına söylesen detaycı bulacağı küçük bir kuralın var mı?',
    ],
  },
  {
    day: 4,
    chapter: '1. Bölüm · Bugünün Fotoğrafı',
    title: 'Duyuların Haritası',
    question:
      'İçinde bulunduğun bu hayat dönemini bir koku, bir tat ve günün belli bir saatiyle anlatacak olsan hangilerini seçerdin? Bu detaylar sana tam olarak hangi anı, mekânı ve ruh halini çağrıştırıyor?',
    hints: [
      'Şu anki ruh halin bir mevsim ya da hava durumu olsaydı dışarısı nasıl görünürdü?',
      'Seçtiğin bu tat veya koku sende güven mi, heyecan mı yoksa bir arayış hissi mi uyandırıyor?',
    ],
  },
  {
    day: 5,
    chapter: '1. Bölüm · Bugünün Fotoğrafı',
    title: 'Eski Bir Ağırlık',
    question:
      'Bir yıl önce zihninde kocaman yer kaplayan ama bugün artık eski gücünü kaybetmiş bir meseleyi düşün. Onun ağırlığının hafiflediğini ilk ne zaman fark ettin ve bakış açında tam olarak ne kırıldı?',
    hints: [
      'O mesele çözüldüğü için mi hafifledi, yoksa sen ona verdiğin anlamı değiştirdiğin için mi?',
      'Bugün benzer bir durumla karşılaşsan bir yıl önceki halinden farklı olarak ilk ne yapardın?',
    ],
  },
  {
    day: 6,
    chapter: '1. Bölüm · Bugünün Fotoğrafı',
    title: 'Kafedeki Yabancı',
    question:
      'Beş yıl önceki halin bir kafede karşı masada oturup seni uzaktan izlese; duruşunda, konuşmanda veya seçimlerinde en çok neye şaşırırdı ve hangi detay onu sessizce rahatlatırdı?',
    hints: [
      'Beş yıl önce çok önemsediğin ama bugün masada hiç gündeme bile gelmeyecek hangi dertten kurtulmuşsun?',
      "Eski halinin 'bunu hiç kaybetmemiş' diye gülümseyeceği hangi huyun hâlâ yerinde duruyor?",
    ],
  },
  {
    day: 7,
    chapter: '1. Bölüm · Bugünün Fotoğrafı',
    title: 'Kayda Geçmeyen An',
    question:
      'Bu hafta yaşanan, hiçbir fotoğraf galerisine girmeyecek ve kimseye anlatmaya değmeyecek kadar sıradan ama gününün dokusunu sessizce değiştiren bir anı seç. Onu bir film sahnesi gibi detaylandırarak yaz.',
    hints: [
      'O an tam olarak neredeydin; ışık nasıldı, yanında kim vardı ve aklından o saniye ne geçiyordu?',
      'O küçük an yaşanmasaydı o günün geri kalanı sende nasıl bir iz bırakırdı?',
    ],
  },

  // 2. Bölüm: Kökler ve Hafıza (8-14)
  {
    day: 8,
    chapter: '2. Bölüm · Kökler ve Hafıza',
    title: 'Eski Oyun, Yeni Biçim',
    question:
      'Çocukken saatlerce bıkmadan yaptığın hangi şeyin izi bugünkü yetişkin hayatında farklı bir kılıkta hâlâ sürüyor? Peki o dönemki hangi merakını büyürken yanlışlıkla yolda bıraktın?',
    hints: [
      'O uğraşın seni en çok neyi içine çekiyordu — kurmak mı, toplamak mı, keşfetmek mi, yoksa tek başına kaybolmak mı?',
      'Yolda bıraktığın o merakı bugün hiçbir beklenti olmadan yarım saatliğine denesen nasıl hissettirirdi?',
    ],
  },
  {
    day: 9,
    chapter: '2. Bölüm · Kökler ve Hafıza',
    title: 'Görünmez Kavşak',
    question:
      'O an sıradan bir gecikme, aksilik ya da tesadüf gibi görünen ama hayatını tamamen başka bir yola saptıran o kırılma anını anlat. O kapı açılmasaydı ya da kapanmasaydı, bugün hayatında neler ve kimler eksik olurdu?',
    hints: [
      'O olayın yaşandığı gün kendini ne kadar çaresiz, öfkeli ya da habersiz hissediyordun?',
      'Bu kırılmanın seni bugünkü haline getiren en beklenmedik yan etkisi ne oldu?',
    ],
  },
  {
    day: 10,
    chapter: '2. Bölüm · Kökler ve Hafıza',
    title: 'Ödünç Cümle',
    question:
      'Yıllar önce birinden duyduğun ve bugün bile karar verirken seni etkileyen bir söz ya da tavsiye var mı? Onu ilk duyduğun günü ve hayatında işe yaradığı bir anı anlat.',
    hints: [
      'Bu sözü söyleyen kişinin ses tonu veya o anki yüz ifadesi hâlâ gözünün önüne geliyor mu?',
      'İlk duyduğunda sıradan gelip de sonradan ağırlığını anladığın bir cümle miydi?',
    ],
  },
  {
    day: 11,
    chapter: '2. Bölüm · Kökler ve Hafıza',
    title: 'Pahalı Bir Ders',
    question:
      'Zamanında sana gerçek bir konfor, zaman ya da gurur kaybettiren bir hatanı düşün. Onu romantize etmeye çalışmadan, bugünden baktığında o sürtünmenin sendeki hangi içgüdüyü kalıcı olarak değiştirdiğini yaz.',
    hints: [
      'O dönem görmezden geldiğin ilk uyarı işareti neydi?',
      'Bu deneyimin sana kazandırdığı yeni refleks seni sonradan hangi benzer tuzaktan korudu?',
    ],
  },
  {
    day: 12,
    chapter: '2. Bölüm · Kökler ve Hafıza',
    title: 'Hafızanın Krokisi',
    question:
      'Gözlerini kapattığında ışığını, kokusunu ve duvarlarındaki küçük kusurları hâlâ ezbere hatırladığın eski bir oda veya sokak seç. O mekânı ve o duvarların içinde yaşayan eski halini anlat.',
    hints: [
      'O yerin penceresinden ya da köşesinden dışarı baktığında tam olarak ne görünürdü?',
      'Bugün o kapıdan içeri girip o günkü seni orada otururken görsen ona ne fısıldardın?',
    ],
  },
  {
    day: 13,
    chapter: '2. Bölüm · Kökler ve Hafıza',
    title: 'Alkışsız Zafer',
    question:
      'Kimsenin senin için ne kadar zor olduğunu bilmediği, bu yüzden kimsenin alkışlamadığı ama kendi içinde büyük bir eşik saydığın bir başarını anlat. Onu senin gözünde bu kadar kıymetli yapan neydi?',
    hints: [
      'O eşiği geçmeden hemen önce vazgeçmeye ne kadar yaklaşmıştın?',
      'Kimseye anlatma ihtiyacı duymadan kendi içinde gururlanmak sana ne hissettirdi?',
    ],
  },
  {
    day: 14,
    chapter: '2. Bölüm · Kökler ve Hafıza',
    title: 'Affetme Notu',
    question:
      'Geçmişte kendine fazla yüklendiğin bir döneme dönüp o zamanki haline bir mektup yazsan neler söylerdin? Bugün bildiğin ama o zaman bilmediğin neyi onunla paylaşmak isterdin?',
    hints: [
      'O dönem kendini en çok hangi konuda yetersiz ya da geç kalmış hissediyordun?',
      'Bugün çok sevdiğin bir arkadaşın o durumda olsaydı, kendine davrandığın kadar sert davranır mıydın?',
    ],
  },

  // 3. Bölüm: İnsanlar ve Aynalar (15-21)
  {
    day: 15,
    chapter: '3. Bölüm · İnsanlar ve Aynalar',
    title: 'Arka Plandaki Liman',
    question:
      'Uzun sessizliklerde bile varlığını bilmenin sana güven verdiği kişi kim? Onun yanında rol yapmak zorunda kalmadığını en net hissettiğin bir anı ve bu ilişkinin sana neden iyi geldiğini yaz.',
    hints: [
      'Uzun aralıkların ardından yeniden buluştuğunuzda sohbet nasıl kaldığı yerden devam ediyor?',
      'İşler ters gittiğinde onunla ilgili aklına ilk gelen cümlesi ya da tavrı ne oluyor?',
    ],
  },
  {
    day: 16,
    chapter: '3. Bölüm · İnsanlar ve Aynalar',
    title: 'Söylenmemiş Teşekkür',
    question:
      'Bugünkü karakterinde payı olan ama bunun belki farkında bile olmayan birine hiç göndermeyeceğin bir teşekkür mektubu yaz. Hayatına nasıl dokundu, sende neleri değiştirdi?',
    hints: [
      'Bu kişi hayatında uzun süre kalan biri miydi, yoksa kısa bir karşılaşmayla iz bırakan biri mi?',
      'Onun yaptığı ya da söylediği o şey olmasaydı sende hangi kapı hiç açılmazdı?',
    ],
  },
  {
    day: 17,
    chapter: '3. Bölüm · İnsanlar ve Aynalar',
    title: 'Hangi Odada Nefes Alıyorsun?',
    question:
      'Yanında sürekli kendini tarttığın insanlarla, yanında fark etmeden omuzlarının düştüğü insanlar arasındaki en belirgin fark ne? İkinci grubun sana verdiği o görünmez izin neyi değiştiriyor?',
    hints: [
      'Kendini kastığın ortamlarda en çok hangi yönünü gizleme ya da parlatma ihtiyacı hissediyorsun?',
      'Rahat hissettiğin bir buluşmadan eve dönerken zihnindeki o hafiflik sana neyi anlatıyor?',
    ],
  },
  {
    day: 18,
    chapter: '3. Bölüm · İnsanlar ve Aynalar',
    title: 'Kazanılmış Bir Hayır',
    question:
      "Zor yoldan öğrendiğin bir kişisel sınırını anlat. Eskiden o çizgiyi koruyamadığında bu sana neye mal oluyordu ve ilk kez 'uyumlu olmak' yerine kendi huzurunu seçtiğinde ne hissettin?",
    hints: [
      'O sınırı ilk koyduğunda hissettiğin suçluluk duygusu ne kadar sürdü ve yerini neye bıraktı?',
      'Bu sınır hayatındaki hangi ilişkileri eledi, hangilerini daha sağlıklı hale getirdi?',
    ],
  },
  {
    day: 19,
    chapter: '3. Bölüm · İnsanlar ve Aynalar',
    title: 'İki Farklı Sen',
    question:
      'Seni yalnızca iş veya okul ortamından tanıyan biriyle en yakın arkadaşın aynı masada oturup seni anlatsa, hikâyeleri nerede çakışır ve nerede taban tabana zıt düşerdi? Kapı kapandığında gerçekte hangisine daha yakınsın?',
    hints: [
      'Dışarıya gösterdiğin hangi özellik aslında seni koruyan bir zırh görevi görüyor?',
      'En yakınlarının bildiği ama tanımayanların asla tahmin edemeyeceği o en şaşırtıcı yanın ne?',
    ],
  },
  {
    day: 20,
    chapter: '3. Bölüm · İnsanlar ve Aynalar',
    title: 'Vedalaşmadan Kapanan Kapı',
    question:
      'Büyük bir kavga ya da dramatik bir final olmadan, zamanla kendiliğinden solup kapanan bir dönemini ya da ilişkini düşün. Ondan geriye sende ne kaldı ve yokluğu hayatında neyi sessizce netleştirdi?',
    hints: [
      'O bağın ya da dönemin bittiğini hangi sıradan anda fark ettin?',
      'Geride kalan anılara bugün baktığında özlem mi, huzur mu yoksa garip bir yabancılık mı baskın geliyor?',
    ],
  },
  {
    day: 21,
    chapter: '3. Bölüm · İnsanlar ve Aynalar',
    title: 'Sevgi Dili',
    question:
      'Birinin seni gerçekten önemsediğini hangi küçük ve gösterişsiz davranışlarından anlarsın? Bunu son zamanlarda en net hissettiğin anı ve sende bıraktığı duyguyu anlat.',
    hints: [
      'Büyük sözler ya da hediyeler yerine, senin için dikkatle hatırlanan hangi küçük detay kalbine dokunuyor?',
      'Peki sen birini önemsediğini kelimeler kullanmadan en çok nasıl belli ediyorsun?',
    ],
  },

  // 4. Bölüm: İç Dünya ve Cesaret (22-26)
  {
    day: 22,
    chapter: '4. Bölüm · İç Dünya ve Cesaret',
    title: 'Raftaki Hayat',
    question:
      "'Bir gün mutlaka' etiketiyle yıllardır zihninde beklettiğin o merak ya da yol ne? Zaman ve para gibi kibar bahaneleri bir kenara bırakırsan; başlamayarak kendini aslında neyden koruyorsun — hayal kırıklığından mı, acemi görünmekten mi, yoksa aslında o kadar da sevmeyeceğini fark etmekten mi?",
    hints: [
      'Bu hayali kurmak sana şu an onu gerçekten yaşamaktan daha mı güvenli geliyor?',
      'Kimseye haber vermeden ve mükemmel olma şartı koymadan bu hafta atabileceğin en küçük ilk adım ne olurdu?',
    ],
  },
  {
    day: 23,
    chapter: '4. Bölüm · İç Dünya ve Cesaret',
    title: 'Kıskançlığın Pusulası',
    question:
      'Hayat tarzına, özgürlüğüne ya da bir becerisine baktığında içinde hafif bir sızı, kıskançlık ya da gizli bir imrenme uyandıran birini düşün. Bu duyguyu yargılamak yerine bir ipucu gibi takip et: Senin henüz yaşamadığın hangi arzunu işaret ediyor?',
    hints: [
      'O kişinin sahip olduğu sonucun kendisine mi özeniyorsun, yoksa o sonuca giderken gösterdiği cesarete mi?',
      'Kendi hayatında onun yaşadığı o hissin küçük bir versiyonunu üretmek için neyi değiştirmen gerekirdi?',
    ],
  },
  {
    day: 24,
    chapter: '4. Bölüm · İç Dünya ve Cesaret',
    title: 'Zihindeki Açık Sekmeler',
    question:
      'Telefon ve bildirimlerin ötesinde; zihninin arka planında en çok yer kaplayan o görünmez zorunluluk, kıyas ya da bitmeyen iç diyalog ne? Onu otuz günlüğüne susturabilsen, açılan boşlukta en çok neyi duymak isterdin?',
    hints: [
      'Bu zihinsel gürültü en çok günün hangi saatinde veya hangi durumdan sonra sesini yükseltiyor?',
      'Bu baskıyı aslında kendi beklentin mi besliyor, yoksa başkalarının gözündeki imajın mı?',
    ],
  },
  {
    day: 25,
    chapter: '4. Bölüm · İç Dünya ve Cesaret',
    title: 'Verimsiz Olma İzni',
    question:
      "Kendini geliştirmek, verimli olmak ya da birine bir şey kanıtlamak zorunda olmadığın, hatta 'faydalı iş yapmanın' yasak olduğu tek bir gün hayal et. Zihnin bu boşluğa ilk saatlerde nasıl tepki verirdi ve suçluluk duygusu dağıldığında günün doğal olarak nereye akardı?",
    hints: [
      "Hiçbir şey üretmeden durduğunda içindeki 'boşa vakit harcıyorsun' sesi kimin tonuyla konuşuyor?",
      "Akşam olduğunda 'hiçbir iş bitirmedim ama harika geçti' diyebileceğin tek bir keyif ne olurdu?",
    ],
  },
  {
    day: 26,
    chapter: '4. Bölüm · İç Dünya ve Cesaret',
    title: 'Kendinden Sakladığın Gerçek',
    question:
      'Günlük koşturmacanın hemen altında bekleyen ama adını koymaktan kaçındığın sessiz bir gerçek var mı — keyif alıyormuş gibi yapmaktan yorulduğun ya da yüksek sesle istemeye çekindiğin bir şey? Bugün onu çözmeye çalışmadan sadece kâğıda bırak.',
    hints: [
      'Bunu yüksek sesle kabul ettiğinde hayatında hangi düzenin bozulmasından çekiniyorsun?',
      'Bu gerçeği kâğıda döktüğünde, onunla savaşmak yerine sadece varlığını kabul etmek sana nasıl hissettiriyor?',
    ],
  },

  // 5. Bölüm: Ufuk ve Kapanış (27-30)
  {
    day: 27,
    chapter: '5. Bölüm · Ufuk ve Kapanış',
    title: 'Sıradan Bir Salı, 2029',
    question:
      "Bundan üç yıl sonra sıradan bir salı akşamını hayal et. Büyük unvanları veya hedefleri değil; bulunduğun odayı, ışığı, kimlerle olduğunu, neyin tatlı yorgunluğunu taşıdığını ve sana 'doğru yerdeyim' dedirten o küçük detayı yaz.",
    hints: [
      'O akşam dışarıdan eve döndüğünde kapıyı açtığın an seni karşılayan ilk his ne?',
      'Bugünkü hayatından o salı akşamına mutlaka taşımak istediğin bir şey ve geride bırakmak istediğin bir şey ne olurdu?',
    ],
  },
  {
    day: 28,
    chapter: '5. Bölüm · Ufuk ve Kapanış',
    title: 'Bırakmak İstediğin İz',
    question:
      'Yıllar sonra seni yakından tanıyan biri başka birine senden bahsediyor olsa, nasıl bir insan ve nasıl anılar anlatmasını isterdin? Bugünkü gündelik seçimlerin o tabloyla ne kadar örtüşüyor?',
    hints: [
      'İnsanların seninle geçirdikleri zamanın ardından akıllarında kalmasını istediğin en baskın his ne?',
      'O tabloya biraz daha yaklaşmak için yarından itibaren değiştirebileceğin tek bir küçük tavır hangisi?',
    ],
  },
  {
    day: 29,
    chapter: '5. Bölüm · Ufuk ve Kapanış',
    title: 'Kendi Hikâyenin Okuru',
    question:
      'Seni hiç tanımayan biri, adını bile bilmeden son 28 günde yazdıklarını baştan sona okusa; bu satırların yazarı hakkında tekrar eden hangi özlemi, hangi sessiz gücü ve hangi kör noktayı ilk bakışta fark ederdi?',
    hints: [
      'Bu 28 günlük defter bir kitap olsaydı, o yabancı okur kitabın kapağına nasıl bir başlık koyardı?',
      "Yazdıklarına geri dönüp baktığında seni bile şaşırtan, 'aslında buna bu kadar takılıyormuşum' dediğin ortak bir tema var mı?",
    ],
  },
  {
    day: 30,
    chapter: '5. Bölüm · Ufuk ve Kapanış',
    title: 'Mühürlü Zarf',
    question:
      "1. gündeki zaman kapsülünü kapatma vakti. Son 30 günde yazdıklarından sende en çok neyin izi kaldı? 2036'daki kendine; bugün en çok neye tutunduğunu, nelerin aynı kalmasını ve nelerin dönüşmesini umduğunu anlatan bir kapanış mektubu yaz.",
    hints: [
      "2036'daki sen bu mektubu okurken muhtemelen hangi bugünkü endişene şefkatle gülümseyecek?",
      '1. gündeki kutuya bugün son anda ekleyeceğin veya kutudan çıkaracağın bir şey oldu mu?',
    ],
  },
];

export const DAY_SONGS: Record<number, DaySong> = {
  1: {
    artist: 'Kenan Doğulu',
    track: 'Tutamıyorum Zamanı',
    ytId: 'xGzDUYPr0GQ',
    mood: 'Zaman Kapsülü · Retro Pop',
    lyricTie:
      "“Tutamıyorum zamanı, gel desem de gelmiyor…” — Akıp giden 2026'yı durdurup 10 yıl sonraki kendine bir kutuda saklamak için.",
  },
  2: {
    artist: 'Teoman',
    track: "İstanbul'da Sonbahar",
    ytId: '8PMtuZLEMR0',
    mood: 'Görünmez Fon Müziği · Türkçe Rock',
    lyricTie:
      "“İstanbul'da sonbahar…” — Yaşadığın şehrin ve mevsimin arka planında sürekli dönen o tanıdık fon.",
  },
  3: {
    artist: 'Gökhan Türkmen',
    track: 'Çatı Katı',
    ytId: '40AQBO2JVWo',
    mood: 'Küçük Tören · Pop',
    lyricTie:
      '“Küçücük bir evim olsun, çatı katı…” — Dışarıdan sıradan görünen ama içten içe dengeni koruyan o küçük kişisel alan ve rutin.',
  },
  4: {
    artist: 'Evdeki Saat',
    track: 'Uzunlar',
    ytId: 'TaUuYrpvMS0',
    mood: 'Duyuların Haritası · Alternatif',
    lyricTie:
      '“Uzunlar yanıyor…” — Günün belli bir saatini, ışığını ve içinde bulunduğun dönemin atmosferini duyularla tarif ederken.',
  },
  5: {
    artist: 'Madrigal',
    track: 'Seni Dert Etmeler',
    ytId: 'h5oHhGlWKf0',
    mood: 'Eski Bir Ağırlık · Madrigal',
    lyricTie:
      '“Seni dert etmeler, kendi kendime yetmeler…” — Eskiden kocaman yer kaplayan ama artık omzundan inen o mesele.',
  },
  6: {
    artist: 'Şebnem Ferah',
    track: 'Sil Baştan',
    ytId: 'yjGigzkkXMM',
    mood: 'Kafedeki Yabancı · Türkçe Rock',
    lyricTie:
      '“Sil baştan başlamak gerek bazen…” — Beş yıl önceki halin karşı masadan bugünkü dönüşümünü izlerken.',
  },
  7: {
    artist: 'Mavi Gri',
    track: 'Papatyalar',
    ytId: '9470ksIbJ9k',
    mood: 'Kayda Geçmeyen An · Mavi Gri',
    lyricTie:
      '“Papatyalar…” — Fotoğraf galerisine girmeyen ama gününün dokusunu sessizce güzelleştiren o küçük detay.',
  },
  8: {
    artist: 'Nil Karaibrahimgil',
    track: 'Kanatlarım Var Ruhumda',
    ytId: 'iZRje1SsaD8',
    mood: 'Eski Oyun, Yeni Biçim · Pop',
    lyricTie:
      '“Kanatlarım var ruhumda…” — Çocukken saatlerce bıkmadan kurduğun oyunlara ve o özgür meraka selam.',
  },
  9: {
    artist: 'Dedublüman',
    track: 'Belki',
    ytId: '7-_qRtGbCTE',
    mood: 'Görünmez Kavşak · Dedublüman',
    lyricTie:
      '“Belki…” — O sıradan tesadüf yaşanmasaydı, o kapı açılmasaydı bugün hayatın nereye akardı?',
  },
  10: {
    artist: 'Yüzyüzeyken Konuşuruz',
    track: "Dinle Beni Bi'",
    ytId: 'sMAnwI_J8iI',
    mood: 'Ödünç Cümle · Alternatif',
    lyricTie:
      "“Dinle beni bi'…” — Yıllar önce duyduğun ve bugün karar verirken bile kulağında yankılanan o söz.",
  },
  11: {
    artist: 'Mavi Gri',
    track: 'Altüst Olmuşum',
    ytId: 'g0nFXZ-kpL4',
    mood: 'Pahalı Bir Ders · Mavi Gri',
    lyricTie:
      '“Altüst olmuşum…” — Sana konfor kaybettiren ama içgüdülerini kalıcı olarak değiştiren o sarsıcı deneyim.',
  },
  12: {
    artist: 'Tarkan',
    track: 'Kış Güneşi',
    ytId: '-CxauCeQ_SQ',
    mood: 'Hafızanın Krokisi · Retro Pop',
    lyricTie:
      '“Kış güneşi gibi ısıtır beni…” — Gözünü kapattığında ışığını ve sıcaklığını hâlâ ezbere hatırladığın o eski oda ya da sokak.',
  },
  13: {
    artist: 'Adamlar',
    track: 'Koca Yaşlı Şişko Dünya',
    ytId: 'qClNBm-cVZY',
    mood: 'Alkışsız Zafer · Adamlar',
    lyricTie:
      '“Koca yaşlı şişko dünya…” — Kimsenin alkışını beklemeden, bu gürültünün içinde kendi eşiğini sessizce aşmak.',
  },
  14: {
    artist: 'Sezen Aksu',
    track: 'Gülümse',
    ytId: 'qgfLk8Uksxo',
    mood: 'Affetme Notu · Pop Klasiği',
    lyricTie:
      '“Hadi gülümse, bulutlar gitsin…” — Geçmişte kendine fazla yüklendiğin o yorgun haline şefkatli bir mektup.',
  },
  15: {
    artist: 'Ebru Gündeş',
    track: "Sen Allah'ın Bir Lütfusun",
    ytId: 'UaVYu6DYYlc',
    mood: 'Arka Plandaki Liman · Ebru Gündeş',
    lyricTie:
      "“Sen Allah'ın bir lütfusun, gözlerimin nurusun…” — Uzun sessizliklerde bile varlığı sana güven ve şükür veren o insan.",
  },
  16: {
    artist: 'Kalben',
    track: 'Sadece',
    ytId: 'q19UZSj28fU',
    mood: 'Söylenmemiş Teşekkür · Kalben',
    lyricTie:
      '“Sadece…” — Gösterişsiz bir dokunuşla bugünkü karakterinde iz bırakan kişiye içten bir teşekkür.',
  },
  17: {
    artist: 'Dolu Kadehi Ters Tut',
    track: 'Madem',
    ytId: 'Y3RXd7EasIU',
    mood: 'Hangi Odada Nefes Alıyorsun? · DKTT',
    lyricTie:
      '“Madem…” — Kendini sürekli tarttığın odalarla yanında omuzlarının düştüğü o gerçek yakınlık arasındaki fark.',
  },
  18: {
    artist: 'Mor ve Ötesi',
    track: 'Oyunbozan',
    ytId: 'uQziTZhkmDI',
    mood: 'Kazanılmış Bir Hayır · Mor ve Ötesi',
    lyricTie:
      '“Oyunbozan…” — Sırf uyumlu görünmek için susmak yerine oyunu bozup kendi sınırını çizdiğin o an.',
  },
  19: {
    artist: 'maNga',
    track: 'Cevapsız Sorular',
    ytId: 'fZYZPANBF6g',
    mood: 'İki Farklı Sen · Türkçe Rock',
    lyricTie:
      '“Cevapsız sorular…” — Dışarıya gösterdiğin zırh ile kapı kapandığında baş başa kaldığın gerçek sen arasında.',
  },
  20: {
    artist: 'Dolu Kadehi Ters Tut',
    track: "Yapma N'olursun",
    ytId: 'uvLwSpoYMc4',
    mood: 'Vedalaşmadan Kapanan Kapı · DKTT',
    lyricTie:
      "“Yapma n'olursun…” — Büyük bir kavga olmadan zamanla kendiliğinden solup kapanan o dönemlerin burukluğu.",
  },
  21: {
    artist: 'Duman',
    track: 'Elleri Ellerime',
    ytId: 'SdmaCTEhcoU',
    mood: 'Sevgi Dili · Türkçe Rock',
    lyricTie:
      '“Elleri ellerime, gözleri gözlerime…” — Büyük sözler yerine küçük ve gösterişsiz bir davranışta hissedilen gerçek önemseme.',
  },
  22: {
    artist: 'Kaan Boşnak',
    track: 'Bırakma Kendini',
    ytId: 'lk6RtwMCHho',
    mood: 'Raftaki Hayat · Alternatif',
    lyricTie:
      "“Bırakma kendini…” — 'Bir gün mutlaka' diye yıllardır rafta beklettiğin o merakı indirip ilk adımı atma cesareti.",
  },
  23: {
    artist: 'Yaşlı Amca',
    track: 'Ve Ben',
    ytId: 's9mI9I9bTbI',
    mood: 'Kıskançlığın Pusulası · Yaşlı Amca',
    lyricTie:
      '“Ve ben…” — Başkasının özgürlüğüne imrenirken aslında kendi henüz yaşamadığın arzunu fark etme anı.',
  },
  24: {
    artist: 'Mor ve Ötesi',
    track: 'Bir Derdim Var',
    ytId: '7RW8n4iXZbA',
    mood: 'Zihindeki Açık Sekmeler · Mor ve Ötesi',
    lyricTie:
      '“Bir derdim var, artık tutamam içimde…” — Zihninin arka planında susmadan dönen o görünmez iç diyalog.',
  },
  25: {
    artist: 'Melike Şahin',
    track: 'Diva Yorgun',
    ytId: '9ZIBcQBJnRU',
    mood: 'Verimsiz Olma İzni · Pop',
    lyricTie:
      '“Biliyordun bu diva yorgun…” — Sürekli verimli olma baskısını bırakıp kendine suçluluksuz mola verme izni.',
  },
  26: {
    artist: 'Ebru Gündeş',
    track: 'Araftayım',
    ytId: 'OchBEUPFrzI',
    mood: 'Kendinden Sakladığın Gerçek · Ebru Gündeş',
    lyricTie:
      '“Ne gidenim ne kalanım, araftayım…” — Adını koymaktan çekindiğin, çözmeye çalışmadan kâğıda bırakacağın o arada kalmışlık.',
  },
  27: {
    artist: 'Pinhâni',
    track: 'Dünyadan Uzak',
    ytId: 'cKLzfnf6Y_Y',
    mood: 'Sıradan Bir Salı, 2029 · Pinhâni',
    lyricTie:
      "“Yaşamak istiyorum, dünyadan uzak…” — Üç yıl sonra telaştan uzak, 'doğru yerdeyim' dediğin o huzurlu salı akşamı.",
  },
  28: {
    artist: 'Dolu Kadehi Ters Tut',
    track: 'Dilerim Ki',
    ytId: 'aDju79MtUR8',
    mood: 'Bırakmak İstediğin İz · DKTT',
    lyricTie:
      '“Dilerim ki…” — Yıllar sonra senden bahsedilirken insanların kalbinde kalmasını istediğin o sıcak iz.',
  },
  29: {
    artist: 'Mabel Matiz',
    track: 'Fırtınadayım',
    ytId: 'kLGvPVQ7Djs',
    mood: 'Kendi Hikâyenin Okuru · Pop',
    lyricTie:
      '“Fırtınadayım…” — Son 28 günde yazdığın tüm duygusal dalgalara yabancı bir okur gibi uzaktan bakarken.',
  },
  30: {
    artist: 'Melike Şahin & Mert Demir',
    track: 'Pusulam Rüzgar',
    ytId: 'V_GM-XeqMcc',
    mood: 'Final · Mühürlü Zarf',
    lyricTie:
      "“Hayaller cepte durur, doğuyor içime bir cesaret…” — 2026 kutusunu mühürleyip 2036'ya umutla seslenirken.",
  },
};

export const DAY_ARTWORKS: Partial<Record<number, DayArtworkMeta>> = {
  1: { type: 'capsule', caption: '2026 Hatıra Kutusu' },
  2: { type: 'vinyl', caption: 'Günün Fon Müziği' },
  3: { type: 'morningCup', caption: 'Sabahın Sakin Töreni' },
  6: { type: 'cafeTable', caption: 'Karşı Masadaki Yabancı' },
  7: { type: 'filmFrame', caption: 'Kayda Geçmeyen Bir Kare' },
  12: { type: 'windowMemory', caption: 'Eski Pencereden Sızan Işık' },
  14: { type: 'letterSeal', caption: 'Geçmişe Mühürlü Not' },
  24: { type: 'nightSky', caption: 'Zihindeki Sekmeler Kapanırken' },
  27: { type: 'evening2029', caption: 'Sıradan Bir Salı Akşamı, 2029' },
  30: { type: 'sealedCapsule', caption: '2026 → 2036 · Kapanış Mührü' },
};

export function isDayUnlocked(dayNum: number, now: Date = new Date()): boolean {
  const unlockDate = new Date(TARGET_YEAR, TARGET_MONTH_INDEX, dayNum, 0, 0, 0);
  return now.getTime() >= unlockDate.getTime();
}

export function isTodayDay(dayNum: number, now: Date = new Date()): boolean {
  return (
    now.getFullYear() === TARGET_YEAR &&
    now.getMonth() === TARGET_MONTH_INDEX &&
    now.getDate() === dayNum
  );
}

export function getTimeUntilUnlock(dayNum: number, now: Date = new Date()): string {
  const unlockDate = new Date(TARGET_YEAR, TARGET_MONTH_INDEX, dayNum, 0, 0, 0);
  const diffMs = unlockDate.getTime() - now.getTime();
  if (diffMs <= 0) return '';

  const totalHours = Math.ceil(diffMs / (1000 * 60 * 60));
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;

  if (days > 0 && hours > 0) return `${days} gün ${hours} saat kaldı`;
  if (days > 0) return `${days} gün kaldı`;
  return `${hours} saat kaldı`;
}

export function formatDisplayDate(dateObj: Date): string {
  const months = [
    'Ocak',
    'Şubat',
    'Mart',
    'Nisan',
    'Mayıs',
    'Haziran',
    'Temmuz',
    'Ağustos',
    'Eylül',
    'Ekim',
    'Kasım',
    'Aralık',
  ];
  return `${dateObj.getDate()} ${months[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
}

export function getYouTubeEmbedUrl(ytId: string): string {
  return `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0&playsinline=1`;
}

export function getYouTubeWatchUrl(ytId: string): string {
  return `https://www.youtube.com/watch?v=${ytId}`;
}

export function isSandboxedPreview(): boolean {
  return (
    window.location.origin === 'null' ||
    window.location.protocol === 'file:' ||
    window.location.protocol === 'about:' ||
    window.location.protocol === 'blob:'
  );
}
