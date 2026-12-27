import type { QuizQuestion } from "./quiz";

export const heroImage = "/images/bogaz.jpg";

export type InfoCard = {
  id: string;
  name: string;
  image: string;
  alt: string;
  tag: string;
  summary: string;
  facts: string[];
};

export const landmarks: InfoCard[] = [
  {
    id: "ayasofya",
    name: "Ayasofya",
    image: "/images/ayasofya.jpg",
    alt: "Ayasofya ve önündeki havuzlu meydan",
    tag: "537 · Sultanahmet",
    summary:
      "İmparator Justinianus döneminde 537 yılında tamamlanan Ayasofya, dev kubbesiyle yaklaşık 1.500 yıldır şehrin simgesi.",
    facts: [
      "Kubbesi yerden yaklaşık 55 metre yüksekte.",
      "Yüzyıllar boyunca kilise, cami ve müze olarak kullanıldı.",
      "İnşaatı yalnızca beş yıl on ay sürdü.",
    ],
  },
  {
    id: "galata-kulesi",
    name: "Galata Kulesi",
    image: "/images/galata.jpg",
    alt: "Haliç kıyısından Galata Kulesi ve vapur",
    tag: "1348 · Beyoğlu",
    summary:
      "Cenevizlilerin 1348'de inşa ettiği kule, Haliç'e ve Tarihi Yarımada'ya tepeden bakan en ünlü seyir noktası.",
    facts: [
      "Yüksekliği yaklaşık 67 metre.",
      "Hezarfen Ahmed Çelebi'nin buradan Üsküdar'a uçtuğu anlatılır.",
      "Bir dönem yangın gözetleme kulesi olarak kullanıldı.",
    ],
  },
  {
    id: "kiz-kulesi",
    name: "Kız Kulesi",
    image: "/images/kizkulesi.jpg",
    alt: "Dolunay altında Kız Kulesi",
    tag: "Boğaz'ın girişi · Üsküdar",
    summary:
      "Salacak açıklarındaki küçük adacıkta yükselen Kız Kulesi, efsaneleri ve gün batımı manzarasıyla İstanbul'un en romantik yapısı.",
    facts: [
      "Tarih boyunca gümrük istasyonu, fener ve karantina yeri oldu.",
      "Kuleye Salacak ve Karaköy'den teknelerle ulaşılır.",
      "Bugünkü görünümünü Osmanlı döneminde aldı.",
    ],
  },
  {
    id: "topkapi-sarayi",
    name: "Topkapı Sarayı",
    image: "/images/topkapi.jpg",
    alt: "Topkapı Sarayı'nın Bâbüsselâm kapısı",
    tag: "15. yüzyıl · Sarayburnu",
    summary:
      "Fatih Sultan Mehmet'in yaptırdığı saray, yaklaşık 400 yıl boyunca Osmanlı İmparatorluğu'nun yönetim merkezi oldu.",
    facts: [
      "Dört avlu ve çok sayıda köşkten oluşur.",
      "Kaşıkçı Elması ve Topkapı Hançeri burada sergilenir.",
      "1924'te müzeye dönüştürüldü.",
    ],
  },
  {
    id: "yerebatan-sarnici",
    name: "Yerebatan Sarnıcı",
    image: "/images/yerebatan.jpg",
    alt: "Yerebatan Sarnıcı'ndaki Medusa başı",
    tag: "532 · Sultanahmet",
    summary:
      "Şehrin su ihtiyacı için 6. yüzyılda yapılan dev yer altı sarnıcı, loş ışıkları ve sütun ormanıyla masalsı bir atmosfer sunar.",
    facts: [
      "İçinde 336 mermer sütun bulunur.",
      "İki sütunun kaidesinde ters ve yan duran Medusa başları vardır.",
      "Yaklaşık 100.000 ton su depolayabilir.",
    ],
  },
];

export const districts: InfoCard[] = [
  {
    id: "fatih",
    name: "Fatih",
    image: "/images/fatih.jpg",
    alt: "Akşam ışığında Süleymaniye Camii ve Haliç",
    tag: "Tarihi Yarımada",
    summary:
      "Surlarla çevrili eski İstanbul. Ayasofya, Topkapı Sarayı, Süleymaniye ve Kapalıçarşı bu ilçede.",
    facts: ["Kapalıçarşı", "Süleymaniye Camii", "Sultanahmet Meydanı"],
  },
  {
    id: "beyoglu",
    name: "Beyoğlu",
    image: "/images/beyoglu.jpg",
    alt: "Alacakaranlıkta Galata ve Beyoğlu sırtları",
    tag: "Kültür ve sanat",
    summary:
      "İstiklal Caddesi, Galata ve Karaköy ile şehrin en hareketli yüzü. Nostaljik tramvay hâlâ cadde boyunca çalışır.",
    facts: ["İstiklal Caddesi", "Galata Kulesi", "Karaköy"],
  },
  {
    id: "besiktas",
    name: "Beşiktaş",
    image: "/images/besiktas.jpg",
    alt: "Ortaköy Camii",
    tag: "Boğaz kıyısı",
    summary:
      "Dolmabahçe Sarayı'ndan Ortaköy'e uzanan sahil, saraylar, çarşı ve Boğaz manzaralı meydanlarla dolu.",
    facts: ["Ortaköy Camii", "Dolmabahçe Sarayı", "Yıldız Parkı"],
  },
  {
    id: "kadikoy",
    name: "Kadıköy",
    image: "/images/kadikoy.jpg",
    alt: "Gece vapurları ve Haydarpaşa Garı",
    tag: "Anadolu yakasının kalbi",
    summary:
      "Çarşısı, Moda sahili ve vapur iskelesiyle Anadolu yakasının buluşma noktası. Haydarpaşa Garı 1908'den beri kıyıda.",
    facts: ["Moda Sahili", "Kadıköy Çarşısı", "Haydarpaşa Garı"],
  },
  {
    id: "uskudar",
    name: "Üsküdar",
    image: "/images/uskudar.jpg",
    alt: "Denizden Üsküdar iskelesi ve Mihrimah Sultan Camii",
    tag: "Gün batımı manzarası",
    summary:
      "Mimar Sinan camileri, Kız Kulesi ve Salacak sahiliyle sakin ve tarihi bir Boğaz ilçesi.",
    facts: ["Kız Kulesi", "Mihrimah Sultan Camii", "Çamlıca Tepesi"],
  },
  {
    id: "sariyer",
    name: "Sarıyer",
    image: "/images/sariyer.jpg",
    alt: "Rumeli Hisarı'nın kuleleri",
    tag: "Boğaz'ın kuzeyi",
    summary:
      "1452'de yapılan Rumeli Hisarı, Emirgan Korusu ve balıkçı köyleriyle Boğaz'ın yemyeşil kuzey ucu.",
    facts: ["Rumeli Hisarı", "Emirgan Korusu", "Belgrad Ormanı"],
  },
  {
    id: "adalar",
    name: "Adalar",
    image: "/images/adalar.jpg",
    alt: "Büyükada'da begonvilli beyaz köşk",
    tag: "Marmara'da kaçamak",
    summary:
      "Motorlu araç trafiğine kapalı sokakları, ahşap köşkleri ve çam ormanlarıyla şehrin hemen yanı başındaki dinlenme durağı.",
    facts: ["Büyükada", "Heybeliada", "Aya Yorgi Tepesi"],
  },
  {
    id: "eyupsultan",
    name: "Eyüpsultan",
    image: "/images/eyup.jpg",
    alt: "Eyüp Sultan Camii ve meydanı",
    tag: "Haliç'in ucu",
    summary:
      "Eyüp Sultan Camii çevresinde gelişen ilçe, Pierre Loti Tepesi'nden görülen Haliç manzarasıyla ünlü.",
    facts: ["Eyüp Sultan Camii", "Pierre Loti Tepesi", "Haliç teleferiği"],
  },
];

export const foods: InfoCard[] = [
  {
    id: "balik-ekmek",
    name: "Balık Ekmek",
    image: "/images/balikekmek.jpg",
    alt: "Soğan ve yeşillikli balık ekmek",
    tag: "Eminönü · Karaköy",
    summary:
      "Izgara balık, soğan ve yeşillik arası ekmek. Galata Köprüsü çevresinde, deniz kokusu eşliğinde yenir.",
    facts: ["Yanında turşu suyu içilir", "En bilinen adresi Eminönü kıyısı"],
  },
  {
    id: "simit",
    name: "Simit",
    image: "/images/simit.jpg",
    alt: "Çay bardağının yanında susamlı simitler",
    tag: "Her köşe başında",
    summary:
      "Pekmeze batırılıp bol susamla fırınlanan çıtır halka. Vapurda çayla birlikte İstanbul'un en klasik kahvaltısı.",
    facts: ["Kırmızı simit arabalarında satılır", "Martılarla paylaşmak gelenektir"],
  },
  {
    id: "kanlica-yogurdu",
    name: "Kanlıca Yoğurdu",
    image: "/images/yogurt.jpg",
    alt: "Üzeri ballı Kanlıca yoğurdu",
    tag: "Kanlıca · Beykoz",
    summary:
      "Boğaz kıyısındaki Kanlıca semtinin yoğun kıvamlı yoğurdu. Üzerine pudra şekeri veya bal eklenerek yenir.",
    facts: ["Küçük kaplarda servis edilir", "Boğaz vapurlarının sevilen molası"],
  },
  {
    id: "sultanahmet-koftesi",
    name: "Sultanahmet Köftesi",
    image: "/images/kofte.jpg",
    alt: "Piyaz ve közlenmiş biberle servis edilen ızgara köfte",
    tag: "Sultanahmet · Fatih",
    summary:
      "Az baharatlı, ızgarada pişen sade köfte. Yanında piyaz ve irmik helvası ile yüz yılı aşkın bir gelenek.",
    facts: ["Piyazla birlikte yenir", "Tarihi Yarımada gezisinin klasiği"],
  },
  {
    id: "midye-dolma",
    name: "Midye Dolma",
    image: "/images/midye.jpg",
    alt: "Tabakta midye dolmalar ve limon",
    tag: "Sokak lezzeti",
    summary:
      "Baharatlı pirinçle doldurulmuş midyeler. Üzerine limon sıkılır ve ayaküstü, tek tek yenir.",
    facts: ["Limonsuz yenmez", "Akşam saatlerinin vazgeçilmezi"],
  },
  {
    id: "kumpir",
    name: "Kumpir",
    image: "/images/kumpir.jpg",
    alt: "Bol malzemeli kumpir",
    tag: "Ortaköy · Beşiktaş",
    summary:
      "Fırında pişen dev patatesin içi tereyağı ve kaşarla ezilir, üzerine dilediğin malzemeler eklenir.",
    facts: ["En ünlü adresi Ortaköy", "Malzemeyi sen seçersin"],
  },
  {
    id: "turk-kahvesi",
    name: "Türk Kahvesi",
    image: "/images/kahve.jpg",
    alt: "Çini desenli fincanda Türk kahvesi",
    tag: "Yüzyıllık gelenek",
    summary:
      "Cezvede köpürtülerek pişirilen kahve. İstanbul'un ilk kahvehaneleri 16. yüzyılda Tahtakale'de açıldı.",
    facts: ["Yanında su ve lokum ikram edilir", "UNESCO somut olmayan kültürel miras listesinde"],
  },
];

export const quizQuestions: QuizQuestion[] = [
  {
    question: "İstanbul hangi yıl fethedildi?",
    options: ["1071", "1299", "1453", "1923"],
    correctIndex: 2,
    fact: "Şehir 29 Mayıs 1453'te Fatih Sultan Mehmet tarafından fethedildi.",
  },
  {
    question: "Galata Kulesi'ni 1348 yılında kimler inşa etti?",
    options: ["Cenevizliler", "Osmanlılar", "Venedikliler", "Romalılar"],
    correctIndex: 0,
    fact: "Kule, Galata'daki Ceneviz kolonisinin surlarının bir parçası olarak yapıldı.",
  },
  {
    question: "Yerebatan Sarnıcı'ndaki ünlü sütun kaideleri hangi mitolojik figürü gösterir?",
    options: ["Zeus", "Medusa", "Poseidon", "Athena"],
    correctIndex: 1,
    fact: "Sarnıçta biri ters, biri yan duran iki Medusa başı bulunur.",
  },
  {
    question: "İstanbul'un kaç ilçesi vardır?",
    options: ["25", "32", "39", "45"],
    correctIndex: 2,
    fact: "İstanbul, iki yakaya yayılmış 39 ilçeden oluşur.",
  },
  {
    question: "Topkapı Sarayı'nı hangi padişah yaptırdı?",
    options: ["Kanuni Sultan Süleyman", "Fatih Sultan Mehmet", "Yavuz Sultan Selim", "II. Abdülhamid"],
    correctIndex: 1,
    fact: "Saray, fetihten kısa süre sonra Fatih Sultan Mehmet'in emriyle yapıldı.",
  },
  {
    question: "Kız Kulesi hangi ilçenin açıklarındadır?",
    options: ["Beşiktaş", "Kadıköy", "Sarıyer", "Üsküdar"],
    correctIndex: 3,
    fact: "Kule, Üsküdar'ın Salacak sahilinin hemen açığındaki adacıktadır.",
  },
  {
    question: "Yoğurduyla ünlü Boğaz semti hangisidir?",
    options: ["Kanlıca", "Bebek", "Ortaköy", "Arnavutköy"],
    correctIndex: 0,
    fact: "Kanlıca yoğurdu genellikle pudra şekeri veya balla yenir.",
  },
  {
    question: "İstanbul hangi iki kıta üzerinde yer alır?",
    options: ["Avrupa ve Afrika", "Asya ve Afrika", "Avrupa ve Asya", "Yalnızca Avrupa"],
    correctIndex: 2,
    fact: "İstanbul Boğazı, şehri Avrupa ve Asya yakalarına ayırır.",
  },
  {
    question: "Adalar ilçesinin en büyük adası hangisidir?",
    options: ["Heybeliada", "Büyükada", "Burgazada", "Kınalıada"],
    correctIndex: 1,
    fact: "Büyükada, Prens Adaları'nın en büyüğü ve en çok ziyaret edilenidir.",
  },
  {
    question: "Boğaz'ın iki yakasını birleştiren ilk köprü hangi yıl açıldı?",
    options: ["1953", "1973", "1988", "2016"],
    correctIndex: 1,
    fact: "Bugün 15 Temmuz Şehitler Köprüsü olarak bilinen köprü 1973'te açıldı.",
  },
];

export const navLinks = [
  { to: "/tarihi-istanbul", label: "Tarihi İstanbul" },
  { to: "/ilceler", label: "İlçeler" },
  { to: "/lezzetler", label: "Lezzetler" },
  { to: "/yarisma", label: "Bilgi Yarışması" },
  { to: "/liderlik-tablosu", label: "Liderlik Tablosu" },
] as const;
