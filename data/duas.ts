export type Dua = {
  id: number;
  title: string;
  moods: string[];
  arabic: string;
  transliteration: string;
  meaning: string;
  source: string;
  notes?: string;
};

export const duas: Dua[] = [
  {
    id: 1,
    title: "For Guidance and Steadiness",
    moods: ["lost", "confused", "disconnected", "guidance"],
    arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
    transliteration: "Ihdinas-siratal-mustaqeem",
    meaning: "Guide us to the straight path.",
    source: "Surah Al-Fatihah 1:6",
    notes: "A foundational dua when you feel spiritually lost or uncertain.",
  },
  {
    id: 2,
    title: "For Increase in Knowledge",
    moods: ["knowledge", "growth", "clarity", "glow up"],
    arabic: "رَبِّ زِدْنِي عِلْمًا",
    transliteration: "Rabbi zidni ilma",
    meaning: "My Lord, increase me in knowledge.",
    source: "Surah Taha 20:114",
    notes: "Beautiful for self-growth, learning, and intentional personal improvement.",
  },
  {
    id: 3,
    title: "For Anxiety and Distress",
    moods: ["anxious", "stressed", "panic", "overwhelmed"],
    arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    transliteration: "Hasbunallahu wa ni'mal wakeel",
    meaning: "Allah is sufficient for us, and He is the best disposer of affairs.",
    source: "Surah Aal 'Imran 3:173",
    notes: "A grounding remembrance when things feel too heavy.",
  },
  {
    id: 4,
    title: "For Relief from Sadness",
    moods: ["sad", "heavy-hearted", "lonely", "hurt"],
    arabic: "رَبِّ إِنِّي مَسَّنِيَ الضُّرُّ وَأَنْتَ أَرْحَمُ الرَّاحِمِينَ",
    transliteration: "Rabbi inni massaniyad-durru wa anta arhamur-raahimeen",
    meaning: "My Lord, harm has touched me, and You are the Most Merciful of the merciful.",
    source: "Surah Al-Anbiya 21:83",
    notes: "The dua of Prophet Ayyub عليه السلام.",
  },
  {
    id: 5,
    title: "For Inner Peace",
    moods: ["peace", "calm", "rest", "healing"],
    arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
    transliteration: "Alaa bidhikrillahi tatmainnul quloob",
    meaning: "Surely, in the remembrance of Allah do hearts find rest.",
    source: "Surah Ar-Ra'd 13:28",
    notes: "Not a dua phrase exactly, but a beautiful grounding ayah.",
  },
  {
    id: 6,
    title: "For Gratitude",
    moods: ["grateful", "thankful", "content", "joy"],
    arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
    transliteration: "Alhamdulillahi Rabbil 'aalameen",
    meaning: "All praise is for Allah, Lord of all worlds.",
    source: "Surah Al-Fatihah 1:2",
  },
  {
    id: 7,
    title: "For Forgiveness",
    moods: ["guilty", "repentance", "sin", "regret"],
    arabic: "رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
    transliteration:
      "Rabbana zalamna anfusana wa illam taghfir lana wa tarhamna lanakoonanna minal khaasireen",
    meaning:
      "Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers.",
    source: "Surah Al-A'raf 7:23",
  },
  {
    id: 8,
    title: "For Strength of Heart",
    moods: ["weak", "discouraged", "tired", "unmotivated"],
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    transliteration: "La hawla wa la quwwata illa billah",
    meaning: "There is no power and no strength except through Allah.",
    source: "Authentic dhikr",
  },
  {
    id: 9,
    title: "For Hope",
    moods: ["hopeful", "starting over", "future", "trust"],
    arabic: "وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
    transliteration: "Wa man yatawakkal 'alallahi fahuwa hasbuh",
    meaning: "And whoever places trust in Allah, then He is enough for them.",
    source: "Surah At-Talaq 65:3",
  },
  {
    id: 10,
    title: "For Ease",
    moods: ["difficulty", "stuck", "pressure", "fear"],
    arabic: "رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي",
    transliteration: "Rabbi ishrah li sadri wa yassir li amri",
    meaning: "My Lord, expand for me my chest and make my task easy for me.",
    source: "Surah Taha 20:25-26",
  },
  {
    id: 11,
    title: "For a Good Beginning",
    moods: ["new start", "glow up", "discipline", "routine"],
    arabic: "رَبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ",
    transliteration: "Rabbi adkhilni mudkhala sidqin wa akhrijni mukhraja sidqin",
    meaning: "My Lord, cause me to enter a sound entrance and to exit a sound exit.",
    source: "Surah Al-Isra 17:80",
  },
  {
    id: 12,
    title: "For Patience",
    moods: ["patience", "waiting", "pain", "testing"],
    arabic: "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا",
    transliteration: "Rabbana afrigh 'alayna sabra",
    meaning: "Our Lord, pour upon us patience.",
    source: "Surah Al-A'raf 7:126",
  },
];

export const allMoodTags = Array.from(
  new Set(duas.flatMap((dua) => dua.moods))
).sort();