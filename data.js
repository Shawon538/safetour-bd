/**
 * SafeTour BD - Geographical, Regional & Sightseeing Dataset
 * বাংলাদেশের ৬৪টি জেলা এবং জনপ্রিয় পর্যটন কেন্দ্রগুলোর নির্ভুল কো-অর্ডিনেট, আঞ্চলিক ডেটা ও দর্শনীয় স্থানসমূহ
 */

const BD_LOCATIONS = [
  // ================= জনপ্রিয় পর্যটন কেন্দ্র (Popular Tourist Spots) =================
  {
    id: "coxs-bazar",
    nameBn: "কক্সবাজার সমুদ্র সৈকত",
    nameEn: "Cox's Bazar",
    districtBn: "কক্সবাজার",
    divisionBn: "চট্টগ্রাম বিভাগ",
    lat: 21.4272,
    lon: 92.0058,
    regionType: "coastal",
    isHotspot: true,
    tags: ["cox", "coxs bazar", "sea beach", "কক্সবাজার", "সমুদ্র"],
    attractions: ["লাবণী ও সুগন্ধা বিচ", "ইনানী ও পাটুয়ারটেক পাথুরে সৈকত", "হিমছড়ি ঝরনা ও পাহাড়", "মেরিন ড্রাইভ রোড"]
  },
  {
    id: "sajek-valley",
    nameBn: "সাজেক ভ্যালি",
    nameEn: "Sajek Valley",
    districtBn: "রাঙ্গামাটি",
    divisionBn: "চট্টগ্রাম বিভাগ",
    lat: 23.3815,
    lon: 92.2938,
    regionType: "hill",
    isHotspot: true,
    tags: ["sajek", "rangamati", "cloud", "সাজেক", "পাহাড়", "মেঘ"],
    attractions: ["কংলাক পাহাড় ও চূড়া", "রুইলুই পাড়া", "হেলিপ্যাড সূর্যোদয় ও সূর্যাস্ত ভিউ", "হাজাছড়া ঝরনা"]
  },
  {
    id: "sylhet-city",
    nameBn: "সিলেট",
    nameEn: "Sylhet",
    districtBn: "সিলেট",
    divisionBn: "সিলেট বিভাগ",
    lat: 24.8949,
    lon: 91.8687,
    regionType: "hill",
    isHotspot: true,
    tags: ["sylhet", "tea", "সিলেট", "জাফলং"],
    attractions: ["মালনীছড়া চা বাগান", "ভোলাগঞ্জ সাদা পাথর", "হযরত শাহজালাল (রহ.) মাজার", "ক্বীন ব্রিজ ও আলী আমজাদের ঘড়ি"]
  },
  {
    id: "sreemangal",
    nameBn: "শ্রীমঙ্গল",
    nameEn: "Sreemangal",
    districtBn: "মৌলভীবাজার",
    divisionBn: "সিলেট বিভাগ",
    lat: 24.3065,
    lon: 91.7296,
    regionType: "hill",
    isHotspot: true,
    tags: ["sreemangal", "srimangal", "tea garden", "শ্রীমঙ্গল", "চায়ের দেশ"],
    attractions: ["লাউয়াছড়া জাতীয় উদ্যান", "বাইক্কা বিল অভয়াশ্রম", "সাত রঙের চা ও চা বাগান", "হাম হাম জলপ্রপাত"]
  },
  {
    id: "bandarban-hill",
    nameBn: "বান্দরবান",
    nameEn: "Bandarban",
    districtBn: "বান্দরবান",
    divisionBn: "চট্টগ্রাম বিভাগ",
    lat: 22.1953,
    lon: 92.2184,
    regionType: "hill",
    isHotspot: true,
    tags: ["bandarban", "nilgiri", "boga lake", "বান্দরবান", "নীলগিরি"],
    attractions: ["নীলগিরি ও নীলাচল পর্যটন কেন্দ্র", "বগালেক ও কেওক্রাডং", "বুদ্ধ ধাতু জাদি (স্বর্ণ মন্দির)", "মেঘলা ও শৈলপ্রপাত"]
  },
  {
    id: "kuakata",
    nameBn: "কুয়াকাটা সমুদ্র সৈকত",
    nameEn: "Kuakata",
    districtBn: "পটুয়াখালী",
    divisionBn: "বরিশাল বিভাগ",
    lat: 21.8174,
    lon: 90.1193,
    regionType: "coastal",
    isHotspot: true,
    tags: ["kuakata", "patuakhali", "কুয়াকাটা", "সাগরকন্যা"],
    attractions: ["সূর্যোদয় ও সূর্যাস্তের সৈকত", "ফাতরার চর ম্যানগ্রোভ বন", "গঙ্গামতির চর ও লাল কাঁকড়ার দ্বীপ", "মিশ্রিপাড়া সীমা বৌদ্ধ বিহার"]
  },
  {
    id: "sundarbans",
    nameBn: "সুন্দরবন (করমজল/মংলা)",
    nameEn: "Sundarbans",
    districtBn: "বাগেরহাট",
    divisionBn: "খুলনা বিভাগ",
    lat: 22.4285,
    lon: 89.5912,
    regionType: "forest",
    isHotspot: true,
    tags: ["sundarbans", "sundarban", "mangrove", "সুন্দরবন", "মংলা"],
    attractions: ["করমজল ইকো-ট্যুরিজম কেন্দ্র", "হাড়বাড়িয়া ইকো ট্যুরিজম", "কটকা ও কচিখালী অভয়ারণ্য", "দুবলার চর ও হিরণ পয়েন্ট"]
  },
  {
    id: "saint-martin",
    nameBn: "সেন্ট মার্টিন দ্বীপ",
    nameEn: "Saint Martin's Island",
    districtBn: "কক্সবাজার",
    divisionBn: "চট্টগ্রাম বিভাগ",
    lat: 20.6237,
    lon: 92.3234,
    regionType: "coastal",
    isHotspot: false,
    tags: ["saint martin", "st martin", "narikel jinjira", "সেন্ট মার্টিন", "দ্বীপ"],
    attractions: ["ছেঁড়া দ্বীপ প্রবাল প্রাচীর", "পশ্চিম বিচ সূর্যাস্ত পয়েন্ট", "হুমায়ূন আহমেদের সমুদ্র বিলাস", "দক্ষিণ বিচ ও নারিকেল বাগান"]
  },
  {
    id: "jaflong",
    nameBn: "জাফলং",
    nameEn: "Jaflong",
    districtBn: "সিলেট",
    divisionBn: "সিলেট বিভাগ",
    lat: 25.1634,
    lon: 92.0175,
    regionType: "hill",
    isHotspot: false,
    tags: ["jaflong", "sylhet", "জাফলং", "পিয়াইন"],
    attractions: ["জিরো পয়েন্ট ও পিয়াইন নদী", "মায়াবী ঝরনা (সংগ্রামপুঞ্জি)", "খাসিয়া পল্লী ও পান সুপারি বাগান", "ডাউকি ঝুলন্ত ব্রিজ ভিউ"]
  },
  {
    id: "ratargul",
    nameBn: "রাতারগুল সোয়াম্প ফরেস্ট",
    nameEn: "Ratargul Swamp Forest",
    districtBn: "সিলেট",
    divisionBn: "সিলেট বিভাগ",
    lat: 25.0026,
    lon: 91.9333,
    regionType: "forest",
    isHotspot: false,
    tags: ["ratargul", "swamp forest", "রাতারগুল", "জলারবন"],
    attractions: ["রাতারগুল ওয়াচ টাওয়ার", "জলারবনের ভেতর নৌকা ভ্রমণ", "হিজল ও করচ গাছের বন", "গোয়াইন নদী তীর"]
  },
  {
    id: "tanguar-haor",
    nameBn: "টাঙ্গুয়ার হাওর",
    nameEn: "Tanguar Haor",
    districtBn: "সুনামগঞ্জ",
    divisionBn: "সিলেট বিভাগ",
    lat: 25.1407,
    lon: 91.0934,
    regionType: "coastal",
    isHotspot: false,
    tags: ["tanguar haor", "sunamganj", "টাঙ্গুয়ার হাওর", "হাওর"],
    attractions: ["হাউসবোট রাত্রিযাপন ও ওয়াচ টাওয়ার", "নীলাদ্রি লেক (শহীদ সিরাজ লেক)", "বারিক্কা টিলা ও জাদুকাটা নদী", "শিমুল বাগান"]
  },
  {
    id: "nilgiri",
    nameBn: "নীলগিরি পর্যটন কেন্দ্র",
    nameEn: "Nilgiri",
    districtBn: "বান্দরবান",
    divisionBn: "চট্টগ্রাম বিভাগ",
    lat: 21.9125,
    lon: 92.3247,
    regionType: "hill",
    isHotspot: false,
    tags: ["nilgiri", "bandarban", "নীলগিরি"],
    attractions: ["মেঘের ওপর হেলিপ্যাড ভিউপয়েন্ট", "চিম্বুক পাহাড়", "থানচি ও সাঙ্গু নদী ভিউ", "ম্রো আদিবাসী গ্রাম"]
  },
  {
    id: "kaptai-lake",
    nameBn: "কাপ্তাই লেক",
    nameEn: "Kaptai Lake",
    districtBn: "রাঙ্গামাটি",
    divisionBn: "চট্টগ্রাম বিভাগ",
    lat: 22.4904,
    lon: 92.2223,
    regionType: "hill",
    isHotspot: false,
    tags: ["kaptai", "rangamati", "lake", "কাপ্তাই"],
    attractions: ["কাপ্তাই লেকে কায়াকিং ও বোট রাইড", "ঝুলন্ত সেতু", "শুভলং ঝরনা", "পলওয়েল পার্ক ও নেভি ক্যাম্প"]
  },
  {
    id: "paharpur",
    nameBn: "পাহাড়পুর বৌদ্ধ বিহার",
    nameEn: "Paharpur",
    districtBn: "নওগাঁ",
    divisionBn: "রাজশাহী বিভাগ",
    lat: 25.0311,
    lon: 88.9765,
    regionType: "plain",
    isHotspot: false,
    tags: ["paharpur", "naogaon", "পাহাড়পুর"],
    attractions: ["সোমপুর মহাবিহার (ইউনেস্কো সাইট)", "পাহাড়পুর প্রত্নতাত্ত্বিক জাদুঘর", "সত্যপীরের ভিটা", "হলুদ বিহার"]
  },
  {
    id: "mahasthangarh",
    nameBn: "মহাস্থানগড়",
    nameEn: "Mahasthangarh",
    districtBn: "বগুড়া",
    divisionBn: "রাজশাহী বিভাগ",
    lat: 24.9611,
    lon: 89.3428,
    regionType: "plain",
    isHotspot: false,
    tags: ["mahasthangarh", "bogura", "মহাস্থানগড়"],
    attractions: ["প্রাচীন পুণ্ড্রনগর দুর্গ নগরী", "বেহুলার বাসর ঘর (গোকুল মেধ)", "মহাস্থান জাদুঘর", "গোবিন্দ ভিটা ও করতোয়া নদী"]
  },

  // ================= বাংলাদেশের ৬৪টি জেলা (All 64 Districts) =================
  // ১. ঢাকা বিভাগ (Dhaka Division - 13 Districts)
  { id: "dhaka", nameBn: "ঢাকা", nameEn: "Dhaka", districtBn: "ঢাকা", divisionBn: "ঢাকা বিভাগ", lat: 23.8103, lon: 90.4125, regionType: "plain", isHotspot: false, tags: ["dhaka", "capital", "ঢাকা"], attractions: ["লালবাগ কেল্লা", "আহসান মঞ্জিল", "জাতীয় সংসদ ভবন ও হাতিরঝিল", "জাতীয় জাদুঘর ও শহীদ মিনার"] },
  { id: "gazipur", nameBn: "গাজীপুর", nameEn: "Gazipur", districtBn: "গাজীপুর", divisionBn: "ঢাকা বিভাগ", lat: 24.0023, lon: 90.4264, regionType: "forest", isHotspot: false, tags: ["gazipur", "bhawal", "গাজীপুর"], attractions: ["ভাওয়াল জাতীয় উদ্যান", "বঙ্গবন্ধু শেখ মুজিব সাফারি পার্ক", "নুহাশ পল্লী", "রাজেন্দ্র ইকো রিসোর্ট"] },
  { id: "narayanganj", nameBn: "নারায়ণগঞ্জ", nameEn: "Narayanganj", districtBn: "নারায়ণগঞ্জ", divisionBn: "ঢাকা বিভাগ", lat: 23.6238, lon: 90.5000, regionType: "plain", isHotspot: false, tags: ["narayanganj", "sonargaon", "নারায়ণগঞ্জ", "সোনারগাঁও"], attractions: ["পানাম নগর", "বাংলাদেশ লোক ও কারুশিল্প জাদুঘর", "বাংলার তাজমহল", "সোনাকান্দা ও হাজীগঞ্জ দুর্গ"] },
  { id: "narsingdi", nameBn: "নরসিংদী", nameEn: "Narsingdi", districtBn: "নরসিংদী", divisionBn: "ঢাকা বিভাগ", lat: 23.9322, lon: 90.7151, regionType: "plain", isHotspot: false, tags: ["narsingdi", "নরসিংদী"], attractions: ["উয়ারী-বটেশ্বর প্রত্নতাত্ত্বিক নিদর্শন", "ড্রিম হলিডে পার্ক", "লটকন বাগান (বেলাবো)", "মেঘনা নদী তীর ও বালাপুর জমিদার বাড়ি"] },
  { id: "tangail", nameBn: "টাঙ্গাইল", nameEn: "Tangail", districtBn: "টাঙ্গাইল", divisionBn: "ঢাকা বিভাগ", lat: 24.2513, lon: 89.9167, regionType: "plain", isHotspot: false, tags: ["tangail", "madhupur", "টাঙ্গাইল"], attractions: ["মহেড়া জমিদার বাড়ি", "মধুপুর জাতীয় উদ্যান", "২০১ গম্বুজ মসজিদ", "আতিয়া মসজিদ ও যমুনা রিসোর্ট"] },
  { id: "kishoreganj", nameBn: "কিশোরগঞ্জ", nameEn: "Kishoreganj", districtBn: "কিশোরগঞ্জ", divisionBn: "ঢাকা বিভাগ", lat: 24.4449, lon: 90.7766, regionType: "plain", isHotspot: false, tags: ["kishoreganj", "nikli", "কিশোরগঞ্জ", "নিকলী হাওর"], attractions: ["মিঠামইন ও অষ্টগ্রাম অল-ওয়েদার সড়ক", "নিকলী হাওর", "জঙ্গলবাড়ি দুর্গ", "পাগলা মসজিদ ও শোলাকিয়া"] },
  { id: "manikganj", nameBn: "মানিকগঞ্জ", nameEn: "Manikganj", districtBn: "মানিকগঞ্জ", divisionBn: "ঢাকা বিভাগ", lat: 23.8644, lon: 90.0047, regionType: "plain", isHotspot: false, tags: ["manikganj", "মানিকগঞ্জ"], attractions: ["বালিয়াটি জমিদার বাড়ি", "তেওতা জমিদার বাড়ি", "আরিচা ও পাটুরিয়া নদী ঘাট", "নাহার গার্ডেন"] },
  { id: "munshiganj", nameBn: "মুন্সীগঞ্জ", nameEn: "Munshiganj", districtBn: "মুন্সীগঞ্জ", divisionBn: "ঢাকা বিভাগ", lat: 23.5422, lon: 90.5305, regionType: "plain", isHotspot: false, tags: ["munshiganj", "bikrampur", "মুন্সীগঞ্জ"], attractions: ["পদ্মা সেতু ও মাওয়া ঘাট", "ইদ্রাকপুর কেল্লা", "আড়িয়ল বিল", "অতীশ দীপঙ্করের বাস্তুভিটা"] },
  { id: "faridpur", nameBn: "ফরিদপুর", nameEn: "Faridpur", districtBn: "ফরিদপুর", divisionBn: "ঢাকা বিভাগ", lat: 23.6071, lon: 89.8429, regionType: "plain", isHotspot: false, tags: ["faridpur", "ফরিদপুর"], attractions: ["পল্লীকবি জসীমউদ্দীনের বাড়ি", "রিভারভিউ ইকো পার্ক", "পাতরাইল মসজিদ", "মথুরাপুর দেউল"] },
  { id: "gopalganj", nameBn: "গোপালগঞ্জ", nameEn: "Gopalganj", districtBn: "গোপালগঞ্জ", divisionBn: "ঢাকা বিভাগ", lat: 23.0051, lon: 89.8266, regionType: "plain", isHotspot: false, tags: ["gopalganj", "গোপালগঞ্জ"], attractions: ["টুঙ্গিপাড়া সমাধিসৌধ কমপ্লেক্স", "মধুমতী নদী তীর", "উলপুর জমিদার বাড়ি", "বিলরুট ক্যানেল"] },
  { id: "madaripur", nameBn: "মাদারীপুর", nameEn: "Madaripur", districtBn: "মাদারীপুর", divisionBn: "ঢাকা বিভাগ", lat: 23.1641, lon: 90.1897, regionType: "plain", isHotspot: false, tags: ["madaripur", "মাদারীপুর"], attractions: ["শকুনী লেক", "মিঠাপুর জমিদার বাড়ি", "আউলিয়াপুর নীলকুঠি", "আড়িয়াল খাঁ নদ তীর"] },
  { id: "rajbari", nameBn: "রাজবাড়ী", nameEn: "Rajbari", districtBn: "রাজবাড়ী", divisionBn: "ঢাকা বিভাগ", lat: 23.7574, lon: 89.6445, regionType: "plain", isHotspot: false, tags: ["rajbari", "রাজবাড়ী"], attractions: ["গোয়ালন্দ ঘাট ও পদ্মা-যমুনা মোহনা", "রাজবাড়ী সরকারি উচ্চ বিদ্যালয় ভবন", "নলিয়া জোড় বাংলা মন্দির", "কল্যাণদিঘী"] },
  { id: "shariatpur", nameBn: "শরীয়তপুর", nameEn: "Shariatpur", districtBn: "শরীয়তপুর", divisionBn: "ঢাকা বিভাগ", lat: 23.2423, lon: 90.4348, regionType: "plain", isHotspot: false, tags: ["shariatpur", "শরীয়তপুর"], attractions: ["ফতেহজংপুর দুর্গ", "বুড়িরহাট মসজিদ", "ধানুকা মনসা বাড়ি", "সুরেশ্বর দরবার শরীফ"] },

  // ২. চট্টগ্রাম বিভাগ (Chattogram Division - 11 Districts)
  { id: "chattogram", nameBn: "চট্টগ্রাম", nameEn: "Chattogram", districtBn: "চট্টগ্রাম", divisionBn: "চট্টগ্রাম বিভাগ", lat: 22.3569, lon: 91.7832, regionType: "coastal", isHotspot: false, tags: ["chattogram", "chittagong", "patenga", "চট্টগ্রাম", "পতেঙ্গা"], attractions: ["পতেঙ্গা সমুদ্র সৈকত", "ফয়'স লেক ও ওয়ার সিমেট্রি", "চন্দ্রনাথ পাহাড় ও সীতাকুণ্ড ইকোপার্ক", "গুলিয়াখালী সমুদ্র সৈকত"] },
  { id: "coxs-bazar-dist", nameBn: "কক্সবাজার জেলা", nameEn: "Cox's Bazar District", districtBn: "কক্সবাজার", divisionBn: "চট্টগ্রাম বিভাগ", lat: 21.4532, lon: 91.9798, regionType: "coastal", isHotspot: false, tags: ["coxs bazar", "কক্সবাজার"], attractions: ["মহেশখালী আদিনাথ মন্দির", "সোনাদিয়া দ্বীপ", "ডুলাহাজারা সাফারি পার্ক", "রামু বৌদ্ধ বিহার"] },
  { id: "rangamati", nameBn: "রাঙ্গামাটি", nameEn: "Rangamati", districtBn: "রাঙ্গামাটি", divisionBn: "চট্টগ্রাম বিভাগ", lat: 22.7324, lon: 92.2985, regionType: "hill", isHotspot: false, tags: ["rangamati", "রাঙ্গামাটি"], attractions: ["ঝুলন্ত সেতু ও কাপ্তাই হ্রদ", "রাজবন বিহার", "শুভলং ঝরনা", "পলওয়েল পার্ক"] },
  { id: "khagrachhari", nameBn: "খাগড়াছড়ি", nameEn: "Khagrachhari", districtBn: "খাগড়াছড়ি", divisionBn: "চট্টগ্রাম বিভাগ", lat: 23.1193, lon: 91.9847, regionType: "hill", isHotspot: false, tags: ["khagrachhari", "alutila", "খাগড়াছড়ি", "আলুটিলা"], attractions: ["আলুটিলা রহস্যময় গুহা", "রিসাং ঝরনা", "মায়াবিনী লেক", "জেলা পরিষদ হর্টিকালচার ঝুলন্ত ব্রিজ"] },
  { id: "bandarban-dist", nameBn: "বান্দরবান জেলা", nameEn: "Bandarban District", districtBn: "বান্দরবান", divisionBn: "চট্টগ্রাম বিভাগ", lat: 22.1953, lon: 92.2184, regionType: "hill", isHotspot: false, tags: ["bandarban", "বান্দরবান"], attractions: ["নীলগিরি ও চিম্বুক পাহাড়", "নাফাখুম ও আমিয়াখুম জলপ্রপাত", "বগালেক", "স্বর্ণ মন্দির"] },
  { id: "cumilla", nameBn: "কুমিল্লা", nameEn: "Cumilla", districtBn: "কুমিল্লা", divisionBn: "চট্টগ্রাম বিভাগ", lat: 23.4607, lon: 91.1809, regionType: "plain", isHotspot: false, tags: ["cumilla", "comilla", "mainamati", "কুমিল্লা", "ময়নামতি"], attractions: ["শালবন বৌদ্ধ বিহার ও ময়নামতি জাদুঘর", "ময়নামতি ওয়ার সিমেট্রি", "ধর্মসাগর দিঘী", "বার্ড (BARD) ও লালমাই পাহাড়"] },
  { id: "feni", nameBn: "ফেনী", nameEn: "Feni", districtBn: "ফেনী", divisionBn: "চট্টগ্রাম বিভাগ", lat: 23.0159, lon: 91.3976, regionType: "coastal", isHotspot: false, tags: ["feni", "ফেনী"], attractions: ["মুহুরী প্রজেক্ট ও বায়ু বিদ্যুৎ কেন্দ্র", "বিজয় সিংহ দিঘী", "শিলুয়া শীলপাথর", "রাজাঝির দিঘী"] },
  { id: "brahmanbaria", nameBn: "ব্রাহ্মণবাড়িয়া", nameEn: "Brahmanbaria", districtBn: "ব্রাহ্মণবাড়িয়া", divisionBn: "চট্টগ্রাম বিভাগ", lat: 23.9571, lon: 91.1119, regionType: "plain", isHotspot: false, tags: ["brahmanbaria", "ব্রাহ্মণবাড়িয়া"], attractions: ["আরিফাইল মসজিদ", "তিতাস নদী ও হরিপুর জমিদার বাড়ি", "আখাউড়া স্থলবন্দর", "সৌধ হিরণ্ময়"] },
  { id: "chandpur", nameBn: "চাঁদপুর", nameEn: "Chandpur", districtBn: "চাঁদপুর", divisionBn: "চট্টগ্রাম বিভাগ", lat: 23.2333, lon: 90.6713, regionType: "plain", isHotspot: false, tags: ["chandpur", "ilish", "চাঁদপুর"], attractions: ["বড় স্টেশন মোলহেড (ত্রিনদীর মোহনা)", "ইলিশ চত্বর ও মাছের আড়ত", "মিনি কক্সবাজার (চাঁদপুর চর)", "লোহাগড় মঠ"] },
  { id: "lakshmipur", nameBn: "লক্ষ্মীপুর", nameEn: "Lakshmipur", districtBn: "লক্ষ্মীপুর", divisionBn: "চট্টগ্রাম বিভাগ", lat: 22.9425, lon: 90.8412, regionType: "coastal", isHotspot: false, tags: ["lakshmipur", "লক্ষ্মীপুর"], attractions: ["দালাল বাজার জমিদার বাড়ি", "খোয়া সাগর দিঘী", "মজু চৌধুরীর হাট ও মেঘনা তীর", "জিনের মসজিদ"] },
  { id: "noakhali", nameBn: "নোয়াখালী", nameEn: "Noakhali", districtBn: "নোয়াখালী", divisionBn: "চট্টগ্রাম বিভাগ", lat: 22.8696, lon: 91.0994, regionType: "coastal", isHotspot: false, tags: ["noakhali", "nijhum dwip", "নোয়াখালী", "নিঝুম দ্বীপ"], attractions: ["নিঝুম দ্বীপ জাতীয় উদ্যান", "বজরা শাহী মসজিদ", "মুছাপুর ক্লোজার ও সৈকত", "গান্ধী আশ্রম"] },

  // ৩. সিলেট বিভাগ (Sylhet Division - 4 Districts)
  { id: "sylhet-dist", nameBn: "সিলেট জেলা", nameEn: "Sylhet District", districtBn: "সিলেট", divisionBn: "সিলেট বিভাগ", lat: 24.8949, lon: 91.8687, regionType: "hill", isHotspot: false, tags: ["sylhet", "সিলেট"], attractions: ["জাফলং ও সাদা পাথর", "রাতারগুল জলারবন", "লালাখাল নীল পানির নদী", "মালনীছড়া চা বাগান"] },
  { id: "moulvibazar", nameBn: "মৌলভীবাজার", nameEn: "Moulvibazar", districtBn: "মৌলভীবাজার", divisionBn: "সিলেট বিভাগ", lat: 24.4829, lon: 91.7774, regionType: "hill", isHotspot: false, tags: ["moulvibazar", "madhabkunda", "মৌলভীবাজার", "মাধবকুণ্ড"], attractions: ["মাধবকুণ্ড জলপ্রপাত", "লাউয়াছড়া বন", "মাধবপুর লেক", "হাকালুকি হাওর"] },
  { id: "habiganj", nameBn: "হবিগঞ্জ", nameEn: "Habiganj", districtBn: "হবিগঞ্জ", divisionBn: "সিলেট বিভাগ", lat: 24.3745, lon: 91.4155, regionType: "hill", isHotspot: false, tags: ["habiganj", "satchari", "হবিগঞ্জ", "সাতছড়ি"], attractions: ["সাতছড়ি জাতীয় উদ্যান", "রেমা-কালেঙ্গা অভয়ারণ্য", "শংকরপাশা শাহী মসজিদ", "লক্ষ্মীবাওর জলাবন"] },
  { id: "sunamganj", nameBn: "সুনামগঞ্জ", nameEn: "Sunamganj", districtBn: "সুনামগঞ্জ", divisionBn: "সিলেট বিভাগ", lat: 25.0658, lon: 91.3950, regionType: "plain", isHotspot: false, tags: ["sunamganj", "সুনামগঞ্জ"], attractions: ["টাঙ্গুয়ার হাওর", "নীলাদ্রি লেক", "জাদুকাটা নদী ও বারিক্কা টিলা", "হাসন রাজা জাদুঘর"] },

  // ৪. রাজশাহী বিভাগ (Rajshahi Division - 8 Districts)
  { id: "rajshahi", nameBn: "রাজশাহী", nameEn: "Rajshahi", districtBn: "রাজশাহী", divisionBn: "রাজশাহী বিভাগ", lat: 24.3745, lon: 88.6042, regionType: "plain", isHotspot: false, tags: ["rajshahi", "padma", "রাজশাহী"], attractions: ["পুঠিয়া রাজবাড়ি ও মন্দির কমপ্লেক্স", "পদ্মা গার্ডেন ও টি-বাঁধ", "বরেন্দ্র গবেষণা জাদুঘর", "বাঘা মসজিদ"] },
  { id: "bogura", nameBn: "বগুড়া", nameEn: "Bogura", districtBn: "বগুড়া", divisionBn: "রাজশাহী বিভাগ", lat: 24.8465, lon: 89.3773, regionType: "plain", isHotspot: false, tags: ["bogura", "bogra", "বগুড়া"], attractions: ["মহাস্থানগড় প্রত্নতাত্ত্বিক নগরী", "বেহুলার বাসর ঘর", "ভাসু বিহার", "মম ইন ইকো পার্ক"] },
  { id: "pabna", nameBn: "পাবনা", nameEn: "Pabna", districtBn: "পাবনা", divisionBn: "রাজশাহী বিভাগ", lat: 24.0064, lon: 89.2372, regionType: "plain", isHotspot: false, tags: ["pabna", "hardinge bridge", "পাবনা"], attractions: ["হার্ডিঞ্জ ব্রিজ ও লালন শাহ সেতু", "পাকশী রিসোর্ট", "তাড়াশ ভবন", "জোড় বাংলা মন্দির"] },
  { id: "sirajganj", nameBn: "সিরাজগঞ্জ", nameEn: "Sirajganj", districtBn: "সিরাজগঞ্জ", divisionBn: "রাজশাহী বিভাগ", lat: 24.4534, lon: 89.7007, regionType: "plain", isHotspot: false, tags: ["sirajganj", "সিরাজগঞ্জ"], attractions: ["রবীন্দ্র কাছারি বাড়ি (শাহজাদপুর)", "যমুনা সেতু ও ইকোপার্ক", "নবরত্ন মন্দির", "চায়না বাঁধ"] },
  { id: "naogaon", nameBn: "নওগাঁ", nameEn: "Naogaon", districtBn: "নওগাঁ", divisionBn: "রাজশাহী বিভাগ", lat: 24.7936, lon: 88.9318, regionType: "plain", isHotspot: false, tags: ["naogaon", "নওগাঁ"], attractions: ["পাহাড়পুর বৌদ্ধ বিহার", "পতিসর রবীন্দ্র কাছারি বাড়ি", "কুসুম্বা মসজিদ", "দুবলহাটি রাজবাড়ি"] },
  { id: "natore", nameBn: "নাটোর", nameEn: "Natore", districtBn: "নাটোর", divisionBn: "রাজশাহী বিভাগ", lat: 24.4206, lon: 89.0003, regionType: "plain", isHotspot: false, tags: ["natore", "uttara ganabhaban", "নাটোর"], attractions: ["উত্তরা গণভবন", "নাটোর রাজবাড়ি", "চলনবিল জাদুঘর ও বিল এলাকা", "হালতি বিল"] },
  { id: "chapainawabganj", nameBn: "চাঁপাইনবাবগঞ্জ", nameEn: "Chapainawabganj", districtBn: "চাঁপাইনবাবগঞ্জ", divisionBn: "রাজশাহী বিভাগ", lat: 24.5965, lon: 88.2775, regionType: "plain", isHotspot: false, tags: ["chapainawabganj", "mango", "চাঁপাইনবাবগঞ্জ"], attractions: ["ছোট সোনা মসজিদ", "তাহখানা কমপ্লেক্স", "কানসাট আম বাজার ও বাগান", "মহানন্দা নদী তীর"] },
  { id: "joypurhat", nameBn: "জয়পুরহাট", nameEn: "Joypurhat", districtBn: "জয়পুরহাট", divisionBn: "রাজশাহী বিভাগ", lat: 25.0968, lon: 89.0227, regionType: "plain", isHotspot: false, tags: ["joypurhat", "জয়পুরহাট"], attractions: ["নন্দাইল দিঘী", "লকমা রাজবাড়ি", "বারো শিবালয় মন্দির", "হিন্দা-কসবা শাহী মসজিদ"] },

  // ৫. খুলনা বিভাগ (Khulna Division - 10 Districts)
  { id: "khulna", nameBn: "খুলনা", nameEn: "Khulna", districtBn: "খুলনা", divisionBn: "খুলনা বিভাগ", lat: 22.8456, lon: 89.5403, regionType: "coastal", isHotspot: false, tags: ["khulna", "খুলনা"], attractions: ["রবীন্দ্র কমপ্লেক্স (দক্ষিণডিহি)", "রূপসা সেতু ও নদী তীর", "জাহানাবাদ বনবিলাস চিড়িয়াখানা", "সুন্দরবন প্রবেশদ্বার"] },
  { id: "bagerhat", nameBn: "বাগেরহাট", nameEn: "Bagerhat", districtBn: "বাগেরহাট", divisionBn: "খুলনা বিভাগ", lat: 22.6516, lon: 89.7859, regionType: "coastal", isHotspot: false, tags: ["bagerhat", "shat gambuj", "বাগেরহাট", "ষাট গম্বুজ"], attractions: ["ষাট গম্বুজ মসজিদ (ইউনেস্কো সাইট)", "খান জাহান আলীর মাজার", "করমজল সুন্দরবন", "নয় গম্বুজ মসজিদ"] },
  { id: "satkhira", nameBn: "সাতক্ষীরা", nameEn: "Satkhira", districtBn: "সাতক্ষীরা", divisionBn: "খুলনা বিভাগ", lat: 22.7185, lon: 89.0705, regionType: "coastal", isHotspot: false, tags: ["satkhira", "সাতক্ষীরা"], attractions: ["কলাগাছিয়া ইকো-ট্যুরিজম (সুন্দরবন)", "মান্দারবাড়িয়া সমুদ্র সৈকত", "মোজাফফর গার্ডেন", "তেঁতুলিয়া জামে মসজিদ"] },
  { id: "jashore", nameBn: "যশোর", nameEn: "Jashore", districtBn: "যশোর", divisionBn: "খুলনা বিভাগ", lat: 23.1634, lon: 89.2182, regionType: "plain", isHotspot: false, tags: ["jashore", "jessore", "যশোর"], attractions: ["সাগরদাঁড়ি (মাইকেল মধুসূদন বাড়ি)", "গদখালী ফুলের রাজ্য", "ভবদহ বিল", "বেনাপোল স্থলবন্দর"] },
  { id: "jhenaidah", nameBn: "ঝিনাইদহ", nameEn: "Jhenaidah", districtBn: "ঝিনাইদহ", divisionBn: "খুলনা বিভাগ", lat: 23.5450, lon: 89.1726, regionType: "plain", isHotspot: false, tags: ["jhenaidah", "ঝিনাইদহ"], attractions: ["নলডাঙ্গা মন্দির কমপ্লেক্স", "মিয়ার দালান", "বারোবাজার ঐতিহাসিক মসজিদসমূহ", "জোহান ড্রিম ভ্যালি পার্ক"] },
  { id: "kushtia", nameBn: "কুষ্টিয়া", nameEn: "Kushtia", districtBn: "কুষ্টিয়া", divisionBn: "খুলনা বিভাগ", lat: 23.9013, lon: 89.1205, regionType: "plain", isHotspot: false, tags: ["kushtia", "lalon", "কুষ্টিয়া", "লালন শাহ"], attractions: ["শিলাইদহ রবীন্দ্র কুঠিবাড়ি", "ছেঁউড়িয়া লালন শাহের আখড়া", "হার্ডিঞ্জ ব্রিজ ভিউ", "মীর মশাররফ হোসেন বাস্তুভিটা"] },
  { id: "magura", nameBn: "মাগুরা", nameEn: "Magura", districtBn: "মাগুরা", divisionBn: "খুলনা বিভাগ", lat: 23.4873, lon: 89.4199, regionType: "plain", isHotspot: false, tags: ["magura", "মাগুরা"], attractions: ["রাজা সীতারাম রায়ের প্রাসাদ", "কবি ফররুখ আহমদের বাড়ি", "মধুমতী নদী তীর", "সিদ্ধেশ্বরী মঠ"] },
  { id: "narail", nameBn: "নড়াইল", nameEn: "Narail", districtBn: "নড়াইল", divisionBn: "খুলনা বিভাগ", lat: 23.1725, lon: 89.5127, regionType: "plain", isHotspot: false, tags: ["narail", "নড়াইল"], attractions: ["এস এম সুলতান স্মৃতি সংগ্রহশালা", "নিরিবিলি পিকনিক স্পট", "চিত্রা নদী তীর", "বাঁধাঘাট"] },
  { id: "chuadanga", nameBn: "চুয়াডাঙ্গা", nameEn: "Chuadanga", districtBn: "চুয়াডাঙ্গা", divisionBn: "খুলনা বিভাগ", lat: 23.6402, lon: 88.8418, regionType: "plain", isHotspot: false, tags: ["chuadanga", "চুয়াডাঙ্গা"], attractions: ["ঘোলদাড়ি শাহী মসজিদ", "কেরু অ্যান্ড কোম্পানি কমপ্লেক্স", "পুলিশ পার্ক", "আটকবর মুক্তিযুদ্ধ স্মৃতিসৌধ"] },
  { id: "meherpur", nameBn: "মেহেরপুর", nameEn: "Meherpur", districtBn: "মেহেরপুর", divisionBn: "খুলনা বিভাগ", lat: 23.7622, lon: 88.6318, regionType: "plain", isHotspot: false, tags: ["meherpur", "mujibnagar", "মেহেরপুর"], attractions: ["মুজিবনগর স্মৃতিসৌধ কমপ্লেক্স", "আমঝুপি নীলকুঠি", "ভৈরব নদ তীর", "বল্লভপুর চার্চ"] },

  // ৬. বরিশাল বিভাগ (Barishal Division - 6 Districts)
  { id: "barishal", nameBn: "বরিশাল", nameEn: "Barishal", districtBn: "বরিশাল", divisionBn: "বরিশাল বিভাগ", lat: 22.7010, lon: 90.3535, regionType: "coastal", isHotspot: false, tags: ["barishal", "barisal", "বরিশাল"], attractions: ["গুঠিয়া বায়তুল আমান মসজিদ", "দুর্গাসাগর দিঘী", "লাকুটিয়া জমিদার বাড়ি", "শাপলা গ্রাম (সাতলা)"] },
  { id: "patuakhali", nameBn: "পটুয়াখালী", nameEn: "Patuakhali", districtBn: "পটুয়াখালী", divisionBn: "বরিশাল বিভাগ", lat: 22.3596, lon: 90.3299, regionType: "coastal", isHotspot: false, tags: ["patuakhali", "পটুয়াখালী"], attractions: ["কুয়াকাটা সমুদ্র সৈকত", "পায়রা বন্দর ও সেতু", "সোনারচর সমুদ্র সৈকত", "পানি জাদুঘর (কলাপাড়া)"] },
  { id: "bhola", nameBn: "ভোলা", nameEn: "Bhola", districtBn: "ভোলা", divisionBn: "বরিশাল বিভাগ", lat: 22.6859, lon: 90.6482, regionType: "coastal", isHotspot: false, tags: ["bhola", "monpura", "ভোলা", "মনপুরা"], attractions: ["মনপুরা দ্বীপ", "চর কুকরি-মুকরি অভয়ারণ্য", "জ্যাকব ওয়াচ টাওয়ার (চরফ্যাশন)", "তারুয়া সমুদ্র সৈকত"] },
  { id: "barguna", nameBn: "বরগুনা", nameEn: "Barguna", districtBn: "বরগুনা", divisionBn: "বরিশাল বিভাগ", lat: 22.1592, lon: 90.1264, regionType: "coastal", isHotspot: false, tags: ["barguna", "বরগুনা"], attractions: ["হরিণঘাটা ইকোপার্ক", "শুভসন্ধ্যা সমুদ্র সৈকত", "বিবিচিনি শাহী মসজিদ", "সোনাকাটা ইকো-ট্যুরিজম"] },
  { id: "jhalokati", nameBn: "ঝালকাঠি", nameEn: "Jhalokati", districtBn: "ঝালকাঠি", divisionBn: "বরিশাল বিভাগ", lat: 22.6406, lon: 90.1987, regionType: "plain", isHotspot: false, tags: ["jhalokati", "guava market", "ঝালকাঠি"], attractions: ["ভীমরুলী ভাসমান পেয়ারা বাজার", "কীর্ত্তিপাশা জমিদার বাড়ি", "গাবখান সেতু", "সুজাবাদ কেল্লা"] },
  { id: "pirojpur", nameBn: "পিরোজপুর", nameEn: "Pirojpur", districtBn: "পিরোজপুর", divisionBn: "বরিশাল বিভাগ", lat: 22.5841, lon: 89.9720, regionType: "coastal", isHotspot: false, tags: ["pirojpur", "পিরোজপুর"], attractions: ["আটঘর কুড়িয়ানা ভাসমান বাজার", "রায়েরকাঠি জমিদার বাড়ি", "বলেশ্বর রিভারভিউ পার্ক", "মঠবাড়িয়া সাপলেজা কুঠিবাড়ি"] },

  // ৭. রংপুর বিভাগ (Rangpur Division - 8 Districts)
  { id: "rangpur", nameBn: "রংপুর", nameEn: "Rangpur", districtBn: "রংপুর", divisionBn: "রংপুর বিভাগ", lat: 25.7439, lon: 89.2752, regionType: "plain", isHotspot: false, tags: ["rangpur", "tajhat", "রংপুর"], attractions: ["তাজহাট জমিদার বাড়ি", "ভিন্নজগৎ বিনোদন পার্ক", "কারমাইকেল কলেজ ক্যাম্পাস", "পায়রাবন্দ (বেগম রোকেয়ার বাড়ি)"] },
  { id: "dinajpur", nameBn: "দিনাজপুর", nameEn: "Dinajpur", districtBn: "দিনাজপুর", divisionBn: "রংপুর বিভাগ", lat: 25.6279, lon: 88.6332, regionType: "plain", isHotspot: false, tags: ["dinajpur", "kantajew", "দিনাজপুর", "কান্তজিউ"], attractions: ["কান্তজিউ মন্দির", "রামসাগর জাতীয় উদ্যান", "স্বপ্নপুরী পিকনিক স্পট", "নয়াবাদ মসজিদ ও দিনাজপুর রাজবাড়ি"] },
  { id: "panchagarh", nameBn: "পঞ্চগড়", nameEn: "Panchagarh", districtBn: "পঞ্চগড়", divisionBn: "রংপুর বিভাগ", lat: 26.3411, lon: 88.5542, regionType: "plain", isHotspot: false, tags: ["panchagarh", "tetulia", "পঞ্চগড়", "তেঁতুলিয়া"], attractions: ["তেঁতুলিয়া থেকে কাঞ্চনজঙ্ঘা দর্শন", "বাংলাবান্ধা জিরো পয়েন্ট", "সমতলের চা বাগান", "ভিতরগড় দুর্গ নগরী"] },
  { id: "thakurgaon", nameBn: "ঠাকুরগাঁও", nameEn: "Thakurgaon", districtBn: "ঠাকুরগাঁও", divisionBn: "রংপুর বিভাগ", lat: 26.0337, lon: 88.4617, regionType: "plain", isHotspot: false, tags: ["thakurgaon", "ঠাকুরগাঁও"], attractions: ["বালিয়া মসজিদ", "হরিপুর রাজবাড়ি", "রানীশংকৈল জমিদার বাড়ি", "খুনিয়াদিঘী ও লোকায়ন জাদুঘর"] },
  { id: "nilphamari", nameBn: "নীলফামারী", nameEn: "Nilphamari", districtBn: "নীলফামারী", divisionBn: "রংপুর বিভাগ", lat: 25.9318, lon: 88.8560, regionType: "plain", isHotspot: false, tags: ["nilphamari", "নীলফামারী"], attractions: ["তিস্তা ব্যারেজ ও ডালিয়া পয়েন্ট", "নীলসাগর দিঘী", "সৈয়দপুর রেলওয়ে কারখানা ও চিনি মসজিদ", "ধর্মপালের গড়"] },
  { id: "lalmonirhat", nameBn: "লালমনিরহাট", nameEn: "Lalmonirhat", districtBn: "লালমনিরহাট", divisionBn: "রংপুর বিভাগ", lat: 25.9923, lon: 89.2847, regionType: "plain", isHotspot: false, tags: ["lalmonirhat", "লালমনিরহাট"], attractions: ["তিন বিঘা করিডোর ও দহগ্রাম", "বুড়িমারী স্থলবন্দর", "হারানো মসজিদ (পঞ্চগ্রাম)", "কাকিনা জমিদার বাড়ি"] },
  { id: "kurigram", nameBn: "কুড়িগ্রাম", nameEn: "Kurigram", districtBn: "কুড়িগ্রাম", divisionBn: "রংপুর বিভাগ", lat: 25.8054, lon: 89.6362, regionType: "plain", isHotspot: false, tags: ["kurigram", "কুড়িগ্রাম"], attractions: ["চিলমারী বন্দর ও ব্রহ্মপুত্র নদ", "ধরলা সেতু", "শাহী মসজিদ (মসজিদুল আউলিয়া)", "চাঁদের হাট ও রৌমারী"] },
  { id: "gaibandha", nameBn: "গাইবান্ধা", nameEn: "Gaibandha", districtBn: "গাইবান্ধা", divisionBn: "রংপুর বিভাগ", lat: 25.3288, lon: 89.5281, regionType: "plain", isHotspot: false, tags: ["gaibandha", "গাইবান্ধা"], attractions: ["বালাসী ঘাট ও ব্রহ্মপুত্র চর", "ফ্রেন্ডশিপ সেন্টার", "বর্ধনকুঠি রাজবাড়ি", "এসকেএস ইন রিসোর্ট"] },

  // ৮. ময়মনসিংহ বিভাগ (Mymensingh Division - 4 Districts)
  { id: "mymensingh", nameBn: "ময়মনসিংহ", nameEn: "Mymensingh", districtBn: "ময়মনসিংহ", divisionBn: "ময়মনসিংহ বিভাগ", lat: 24.7471, lon: 90.4203, regionType: "plain", isHotspot: false, tags: ["mymensingh", "ময়মনসিংহ"], attractions: ["শশী লজ", "জয়নুল আবেদিন সংগ্রহশালা ও ব্রহ্মপুত্র পার্ক", "ময়মনসিংহ জাদুঘর", "মুক্তাগাছা জমিদার বাড়ি"] },
  { id: "netrokona", nameBn: "নেত্রকোনা", nameEn: "Netrokona", districtBn: "নেত্রকোনা", divisionBn: "ময়মনসিংহ বিভাগ", lat: 24.8709, lon: 90.7279, regionType: "hill", isHotspot: false, tags: ["netrokona", "birishiri", "নেত্রকোনা", "বিরিশিরি"], attractions: ["বিরিশিরি চীনামাটির পাহাড়", "সোমেশ্বরী নদী", "রাণীখং মিশন", "কমলা রানীর দিঘী"] },
  { id: "jamalpur", nameBn: "জামালপুর", nameEn: "Jamalpur", districtBn: "জামালপুর", divisionBn: "ময়মনসিংহ বিভাগ", lat: 24.9375, lon: 89.9378, regionType: "plain", isHotspot: false, tags: ["jamalpur", "জামালপুর"], attractions: ["লাউচাপড়া পিকনিক স্পট", "যমুনা সার কারখানা ও নদী তীর", "দয়াময়ী মন্দির", "হযরত শাহ জামাল (রহ.) মাজার"] },
  { id: "sherpur", nameBn: "শেরপুর", nameEn: "Sherpur", districtBn: "শেরপুর", divisionBn: "ময়মনসিংহ বিভাগ", lat: 25.0205, lon: 90.0153, regionType: "hill", isHotspot: false, tags: ["sherpur", "gajni", "শেরপুর", "গজনী"], attractions: ["গজনী অবকাশ কেন্দ্র", "মধুটিলা ইকোপার্ক", "গারো পাহাড় ও ঝুলন্ত ব্রিজ", "নয়আনী জমিদার বাড়ি"] }
];

// আঞ্চলিক ধরন অনুযায়ী বাংলা লেবেল
const REGION_LABELS = {
  coastal: { labelBn: "উপকূলীয় ও সমুদ্র অঞ্চল", icon: "fa-water" },
  hill: { labelBn: "পাহাড়ি ও চা-বাগান অঞ্চল", icon: "fa-mountain" },
  forest: { labelBn: "বনাঞ্চল ও ইকো-ট্যুরিজম", icon: "fa-tree" },
  plain: { labelBn: "সমতল ও ঐতিহাসিক অঞ্চল", icon: "fa-landmark" }
};

// আবহাওয়া ও অঞ্চলভিত্তিক স্মার্ট প্যাকিং লিস্টের বেস ডেটা
const PACKING_TEMPLATES = {
  essential: [
    "জাতীয় পরিচয়পত্র (NID) / পাসপোর্ট কপি",
    "পাওয়ার ব্যাংক ও চার্জিং কেবল",
    "প্রাথমিক ফার্স্ট এইড ও জরুরি ওষুধ",
    "পর্যাপ্ত নগদ টাকা (ক্যাশ)"
  ],
  rainy: [
    "মজবুত ছাতা বা রেইনকোট",
    "ওয়াটারপ্রুফ মোবাইল পাউচ",
    "গ্রিপযুক্ত নন-স্লিপ জুতা/স্যান্ডেল",
    "অতিরিক্ত শুকনো কাপড় ও পলিথিন ব্যাগ"
  ],
  sunnyHot: [
    "সানস্ক্রিন লোশন (SPF 50+)",
    "UV প্রোটেকশন সানগ্লাস ও ক্যাপ",
    "রিইউজেবল পানির বোতল ও ওরস্যালাইন",
    "হালকা সুতির অতিরিক্ত টি-শার্ট"
  ],
  cold: [
    "হালকা/ভারী জ্যাকেট বা হুডি",
    "ময়েশ্চারাইজার ও লিপ বাম",
    "মাফলার বা কানটুপি (ভোরের ঠান্ডার জন্য)"
  ],
  hill: [
    "ট্রেকিং-বান্ধব আরামদায়ক জুতা",
    "মশা ও পোকামাকড় নিরোধক ক্রিম (Odomos)"
  ],
  coastal: [
    "বিচ স্যান্ডেল ও কুইক-ড্রাই পোশাক",
    "তোয়ালে ও সান-হ্যাট"
  ],
  forest: [
    "মশা ও জোঁক প্রতিরোধক স্প্রে/ক্রিম",
    "টর্চলাইট বা হেডল্যাম্প"
  ]
};


// ==================== SOS HELPLINE & MOBILE NETWORK DATASET ====================
const SOS_CONNECTIVITY_DATA = {
  // জনপ্রিয় পর্যটন স্পট ও বিশেষ অঞ্চল (Specific Overrides)
  "sajek-valley": {
    networks: "রবি (Robi) ও টেলিটক (Teletalk) — সবচেয়ে ভালো",
    networkNote: "কংলাক ও রুইলুই পাড়ায় রবি এবং টেলিটকের 4G পাওয়া যায়; গ্রামীণফোন ও বাংলালিংক দুর্বল।",
    touristPolice: "০১৩২০-১৬০০৯৯ (রাঙ্গামাটি ট্যুরিস্ট পুলিশ)",
    touristZone: "বাঘাইহাট আর্মি ক্যাম্প ও সাজেক থানা কন্ট্রোল রুম",
    localEmergency: "৯৯৯ / ০১৭১৩-৩৭৩৭২৮ (সাজেক থানা)",
    localNote: "পাহাড়ি পথে যেকোনো জরুরি প্রয়োজনে বাঘাইহাট সেনা ক্যাম্পে যোগাযোগ করুন।"
  },
  "coxs-bazar": {
    networks: "গ্রামীণফোন, রবি ও বাংলালিংক (সবগুলো 4G শক্তিশালী)",
    networkNote: "মেরিন ড্রাইভ ও ইনানী পর্যন্ত সব অপারেটরের নিরবচ্ছিন্ন ইন্টারনেট কভারেজ রয়েছে।",
    touristPolice: "০১৩২০-১৫৮৯৯৯ (কক্সবাজার রিজিয়ন ট্যুরিস্ট পুলিশ)",
    touristZone: "লাবণী ও সুগন্ধা বিচ ২৪/৭ ট্যুরিস্ট পুলিশ হেল্পডেস্ক",
    localEmergency: "৯৯৯ / ০১৭৩০-০০২৪২১ (কক্সবাজার ফায়ার সার্ভিস)",
    localNote: "সমুদ্রে নামার আগে বিচ লাইফগার্ড ও লাল পতাকা সংকেত অনুসরণ করুন।"
  },
  "saint-martin": {
    networks: "রবি (Robi) ও টেলিটক (Teletalk)",
    networkNote: "দ্বীপের জেটি ও বাজার এলাকায় রবি/টেলিটক ভালো কাজ করে; ছেঁড়া দ্বীপে নেটওয়ার্ক দুর্বল।",
    touristPolice: "০১৩২০-১৫৮৯৯৯ (সেন্ট মার্টিন ট্যুরিস্ট পুলিশ ক্যাম্প)",
    touristZone: "সেন্ট মার্টিন জেটি ঘাট ও কোস্টগার্ড স্টেশন",
    localEmergency: "৯৯৯ / ০১৭৬৯-৪৪০৯৯৯ (বাংলাদেশ কোস্টগার্ড)",
    localNote: "জাহাজ চলাচল ও আবহাওয়া বার্তার জন্য কোস্টগার্ড ও স্থানীয় প্রশাসনের নির্দেশনা মানুন।"
  },
  "bandarban-hill": {
    networks: "রবি (Robi) ও গ্রামীণফোন (GP)",
    networkNote: "শহর, নীলাচল ও নীলগিরিতে রবি ও GP ভালো; থানচি বা বগালেকের গভীরে টেলিটক/রবি কার্যকর।",
    touristPolice: "০১৩২০-১৬০৩৯৯ (বান্দরবান ট্যুরিস্ট পুলিশ)",
    touristZone: "মেঘলা, নীলাচল ও নীলগিরি ট্যুরিস্ট পুলিশ ইউনিট",
    localEmergency: "৯৯৯ / ০১৭৩০-০০২৪১৫ (বান্দরবান ফায়ার সার্ভিস)",
    localNote: "রিমোট ট্রেকিংয়ের আগে স্থানীয় থানায় নাম ও ঠিকানা নিবন্ধন করুন।"
  },
  "sundarbans": {
    networks: "টেলিটক (Teletalk) ও গ্রামীণফোন (GP)",
    networkNote: "করমজল ও মংলা পর্যন্ত নেটওয়ার্ক ভালো; গভীর বনে (কটকা/দুবলার চর) শুধু টেলিটক পাওয়া যায়।",
    touristPolice: "০১৩২০-১৪৩০৯৯ (খুলনা রিজিয়ন ট্যুরিস্ট পুলিশ)",
    touristZone: "মংলা ঘাট ও করমজল বন বিভাগ কন্ট্রোল রুম",
    localEmergency: "৯৯৯ / ০১৭৬৯-৪৪২৯৯৯ (কোস্টগার্ড পশ্চিম জোন)",
    localNote: "বন বিভাগের অনুমতি ও সশস্ত্র গার্ড ছাড়া বনের ভেতরে প্রবেশ নিষিদ্ধ।"
  },
  "sylhet-city": {
    networks: "গ্রামীণফোন, রবি ও বাংলালিংক (সবগুলো 4G)",
    networkNote: "সিলেট শহর, জাফলং ও সাদা পাথর এলাকায় সব অপারেটরের ভালো কভারেজ রয়েছে।",
    touristPolice: "০১৩২০-১১৭৯৯৯ (সিলেট রিজিয়ন ট্যুরিস্ট পুলিশ)",
    touristZone: "জাফলং, ভোলাগঞ্জ সাদা পাথর ও রাতারগুল হেল্পডেস্ক",
    localEmergency: "৯৯৯ / ০১৭৩০-০০২৪৭০ (সিলেট ফায়ার সার্ভিস)",
    localNote: "পাথর কোয়ারি ও খরস্রোতা নদীতে নামার সময় লাইফ জ্যাকেট ব্যবহার করুন।"
  },
  "sreemangal": {
    networks: "গ্রামীণফোন (GP) ও রবি (Robi)",
    networkNote: "চা বাগান ও লাউয়াছড়া এলাকায় GP ও রবি ভালো; হাম হাম ঝরনা ট্রেইলে নেটওয়ার্ক থাকে না।",
    touristPolice: "০১৩২০-১১৮২৯৯ (মৌলভীবাজার ও শ্রীমঙ্গল ট্যুরিস্ট পুলিশ)",
    touristZone: "লাউয়াছড়া জাতীয় উদ্যান ও মাধবকুণ্ড ইউনিট",
    localEmergency: "৯৯৯ / ০১৭৩০-০০২৪৭৫ (শ্রীমঙ্গল ফায়ার সার্ভিস)",
    localNote: "লাউয়াছড়া বনের ভেতর গাড়ি ধীরগতিতে চালান ও বন্যপ্রাণী রক্ষায় সতর্ক থাকুন।"
  },
  "kuakata": {
    networks: "গ্রামীণফোন (GP) ও বাংলালিংক",
    networkNote: "কুয়াকাটা জিরো পয়েন্ট ও সৈকতে সব নেটওয়ার্ক ভালো; ফাতরার চরে কিছুটা দুর্বল হতে পারে।",
    touristPolice: "০১৩২০-১৫২২৯৯ (কুয়াকাটা রিজিয়ন ট্যুরিস্ট পুলিশ)",
    touristZone: "কুয়াকাটা সৈকত জিরো পয়েন্ট পুলিশ বক্স",
    localEmergency: "৯৯৯ / ০১৭৩০-০০২৪৯২ (কলাপাড়া ফায়ার সার্ভিস)",
    localNote: "গঙ্গামতির চর বা ফাতরার চরে ভাটার সময় হিসাব করে ভ্রমণ করুন।"
  },

  // বিভাগভিত্তিক ফলব্যাক ডেটা (বাকি সব জেলার জন্য স্বয়ংক্রিয়ভাবে ব্যবহৃত হবে)
  divisions: {
    "ঢাকা বিভাগ": {
      networks: "গ্রামীণফোন, রবি ও বাংলালিংক (5G/4G Ready)",
      networkNote: "সবগুলো মোবাইল অপারেটরের শক্তিশালী নেটওয়ার্ক ও হাই-স্পিড ইন্টারনেট কভারেজ রয়েছে।",
      touristPolice: "০১৩২০-২২২২২২ (ট্যুরিস্ট পুলিশ হেডকোয়ার্টার্স, ঢাকা)",
      touristZone: "ঢাকা রিজিয়ন ট্যুরিস্ট পুলিশ কন্ট্রোল রুম (২৪/৭)",
      localEmergency: "৯৯৯ / ০২-২২৩৩৫৫৫৫৫ (ফায়ার সার্ভিস কেন্দ্রীয় নিয়ন্ত্রণ কক্ষ)",
      localNote: "জরুরি পুলিশ, অ্যাম্বুলেন্স ও ফায়ার সার্ভিসের জন্য টোল-ফ্রি ৯৯৯ ডায়াল করুন।"
    },
    "চট্টগ্রাম বিভাগ": {
      networks: "রবি (Robi) ও গ্রামীণফোন (GP)",
      networkNote: "চট্টগ্রাম অঞ্চলে রবি ও গ্রামীণফোনের কভারেজ সবচেয়ে বিস্তৃত ও স্থিতিশীল।",
      touristPolice: "০১৩২০-১৫৮৯৯৯ (চট্টগ্রাম রিজিয়ন ট্যুরিস্ট পুলিশ)",
      touristZone: "পতেঙ্গা, সীতাকুণ্ড ও পার্বত্য চট্টগ্রাম ট্যুরিস্ট ইউনিট",
      localEmergency: "৯৯৯ / ০১৭৩০-০০২৪১০ (চট্টগ্রাম বিভাগীয় ফায়ার সার্ভিস)",
      localNote: "পাহাড়ি বা উপকূলীয় এলাকায় ভ্রমণের আগে আবহাওয়া সংকেত যাচাই করুন।"
    },
    "সিলেট বিভাগ": {
      networks: "গ্রামীণফোন (GP) ও রবি (Robi)",
      networkNote: "সিলেট ও হাওর অঞ্চলে GP ও রবির নেটওয়ার্ক তুলনামূলক ভালো কাজ করে।",
      touristPolice: "০১৩২০-১১৭৯৯৯ (সিলেট রিজিয়ন ট্যুরিস্ট পুলিশ)",
      touristZone: "সিলেট, সুনামগঞ্জ ও মৌলভীবাজার ট্যুরিস্ট পুলিশ জোন",
      localEmergency: "৯৯৯ / ০১৭৩০-০০২৪৭০ (সিলেট বিভাগীয় ফায়ার সার্ভিস)",
      localNote: "হাওর ও জলপথে ভ্রমণের সময় অনুমোদিত নৌযান ও লাইফ জ্যাকেট ব্যবহার করুন।"
    },
    "রাজশাহী বিভাগ": {
      networks: "গ্রামীণফোন (GP) ও বাংলালিংক",
      networkNote: "উত্তরাঞ্চলের জেলা ও প্রত্নতাত্ত্বিক স্পটগুলোতে GP ও বাংলালিংক শক্তিশালী।",
      touristPolice: "০১৩২০-১২৭৯৯৯ (রাজশাহী রিজিয়ন ট্যুরিস্ট পুলিশ)",
      touristZone: "মহাস্থানগড়, পাহাড়পুর ও পদ্মা তীর ট্যুরিস্ট ইউনিট",
      localEmergency: "৯৯৯ / ০১৭৩০-০০২৪৫০ (রাজশাহী বিভাগীয় ফায়ার সার্ভিস)",
      localNote: "যেকোনো জরুরি সহায়তায় জেলা পুলিশ কন্ট্রোল রুম বা ৯৯৯-এ কল করুন।"
    },
    "খুলনা বিভাগ": {
      networks: "গ্রামীণফোন (GP) ও টেলিটক",
      networkNote: "খুলনা, বাগেরহাট ও সুন্দরবন সংলগ্ন এলাকায় GP ও টেলিটক ভালো কভারেজ দেয়।",
      touristPolice: "০১৩২০-১৪৩০৯৯ (খুলনা রিজিয়ন ট্যুরিস্ট পুলিশ)",
      touristZone: "ষাট গম্বুজ মসজিদ ও সুন্দরবন ইকো-ট্যুরিজম জোন",
      localEmergency: "৯৯৯ / ০১৭৩০-০০২৪৩০ (খুলনা বিভাগীয় ফায়ার সার্ভিস)",
      localNote: "উপকূলীয় ও নদী পথে ভ্রমণের সময় কোস্টগার্ড ও স্থানীয় প্রশাসনের নির্দেশনা মানুন।"
    },
    "বরিশাল বিভাগ": {
      networks: "গ্রামীণফোন (GP) ও রবি (Robi)",
      networkNote: "বরিশাল ও উপকূলীয় দ্বীপ অঞ্চলে GP ও রবির নেটওয়ার্ক ভালো পাওয়া যায়।",
      touristPolice: "০১৩২০-১৫২২৯৯ (বরিশাল ও কুয়াকাটা রিজিয়ন ট্যুরিস্ট পুলিশ)",
      touristZone: "কুয়াকাটা, দুর্গাসাগর ও ভাসমান পেয়ারা বাজার ইউনিট",
      localEmergency: "৯৯৯ / ০১৭৩০-০০২৪৯০ (বরিশাল বিভাগীয় ফায়ার সার্ভিস)",
      localNote: "লঞ্চ বা ট্রলার ভ্রমণে আবহাওয়া সতর্কতা ও ধারণক্ষমতা মেনে চলুন।"
    },
    "রংপুর বিভাগ": {
      networks: "গ্রামীণফোন (GP) ও বাংলালিংক",
      networkNote: "রংপুর, দিনাজপুর ও তেঁতুলিয়া সীমান্ত এলাকায় GP ও বাংলালিংক কার্যকর।",
      touristPolice: "০১৩২০-১৩৭৯৯৯ (রংপুর রিজিয়ন ট্যুরিস্ট পুলিশ)",
      touristZone: "কান্তজিউ মন্দির, রামসাগর ও তেঁতুলিয়া ট্যুরিস্ট ইউনিট",
      localEmergency: "৯৯৯ / ০১৭৩০-০০২৪৬০ (রংপুর বিভাগীয় ফায়ার সার্ভিস)",
      localNote: "শীতকালে ভোরের ঘন কুয়াশায় মহাসড়কে যানবাহন চলাচলে সতর্ক থাকুন।"
    },
    "ময়মনসিংহ বিভাগ": {
      networks: "গ্রামীণফোন (GP) ও রবি (Robi)",
      networkNote: "ময়মনসিংহ ও বিরিশিরি পাহাড়ি এলাকায় GP ও রবির নেটওয়ার্ক ভালো পাওয়া যায়।",
      touristPolice: "০১৩২০-১০৭৯৯৯ (ময়মনসিংহ রিজিয়ন ট্যুরিস্ট পুলিশ)",
      touristZone: "বিরিশিরি, গজনী অবকাশ ও ব্রহ্মপুত্র তীর ইউনিট",
      localEmergency: "৯৯৯ / ০১৭৩০-০০২৪৮০ (ময়মনসিংহ বিভাগীয় ফায়ার সার্ভিস)",
      localNote: "সীমান্তবর্তী পাহাড়ি এলাকায় বিজিবি ও স্থানীয় প্রশাসনের নির্দেশনা অনুসরণ করুন।"
    }
  }
};

function getLocationSafetyInfo(location) {
  if (SOS_CONNECTIVITY_DATA[location.id]) {
    return SOS_CONNECTIVITY_DATA[location.id];
  }
  return (
    SOS_CONNECTIVITY_DATA.divisions[location.divisionBn] ||
    SOS_CONNECTIVITY_DATA.divisions["ঢাকা বিভাগ"]
  );
}