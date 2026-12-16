import type { JourneyData } from "@/types/Journey";

export const worlds = [
  {
    "id": "mercury",
    "title": "The Beginning",
    "theme": "Purpose",
    "color": "#d3c3af",
    "symbol": "☿",
    "number": "01",
    "science": [
      "A year here lasts 88 Earth days. A solar day, from one sunrise to the next, lasts twice as long.",
      "Setahun di sini hanya 88 hari Bumi. Tapi dari satu matahari terbit ke matahari terbit berikutnya, justru butuh dua kali lebih lama."
    ],
    "story": [
      "There is no thick blanket of air to keep the heat after sunset. Some of my craters have never seen sunlight.",
      "Aku tidak punya atmosfer tebal yang bisa menahan panas setelah Matahari terbenam. Bahkan ada kawahku yang tidak pernah kena sinar Matahari."
    ],
    "reflection": [
      "I keep making my way around the Sun. I don't think much about whether the last trip was a success. There is always a bit more ground ahead of me.",
      "Aku terus mengitari Matahari. Aku tidak terlalu memikirkan apakah putaran terakhirku berhasil atau tidak. Di depan masih ada jarak yang harus kutempuh."
    ],
    "question": [
      "Is there something you've wanted to try for a while, but keep putting off? It can be something small.",
      "Ada hal yang sudah lama ingin kamu coba, tapi terus kamu tunda? Tidak harus sesuatu yang besar."
    ]
  },
  {
    "id": "venus",
    "title": "The Illusion of Beauty",
    "theme": "Appearance",
    "color": "#e2b585",
    "symbol": "♀",
    "number": "02",
    "science": [
      "My clouds reflect a great deal of sunlight. Beneath them, the surface is hotter than Mercury's because my atmosphere traps heat.",
      "Awanku memantulkan banyak cahaya Matahari. Di bawahnya, permukaanku lebih panas daripada Merkurius karena atmosferku memerangkap panas."
    ],
    "story": [
      "People on Earth can watch me at dawn or dusk. I imagine some of them stop for a moment on their way to work. From there, I look rather lovely.",
      "Orang di Bumi bisa melihatku saat fajar atau senja. Mungkin ada yang berhenti sebentar dalam perjalanan ke tempat kerja. Dari sana aku memang kelihatan cantik."
    ],
    "reflection": [
      "I don't mind being admired. I'd just like someone to be curious about the parts they can't see, too.",
      "Aku tidak keberatan dikagumi. Aku cuma ingin ada yang penasaran dengan bagian diriku yang tidak kelihatan."
    ],
    "question": [
      "When someone asks how you're doing, is there anything you wish you could tell them?",
      "Kalau seseorang bertanya apa kabarmu, adakah sesuatu yang sebenarnya ingin kamu ceritakan?"
    ]
  },
  {
    "id": "earth",
    "title": "The Meaning of Home",
    "theme": "Belonging",
    "color": "#78c8d1",
    "symbol": "⊕",
    "number": "03",
    "science": [
      "Most of my surface is covered by water. So far, I am the only world you know for certain has life.",
      "Sebagian besar permukaanku tertutup air. Sejauh ini, hanya di sinilah kamu tahu dengan pasti bahwa kehidupan ada."
    ],
    "story": [
      "It's raining somewhere right now. Someone is hanging laundry, someone is buying breakfast, and someone is late for the bus. None of that makes it into photographs taken from space.",
      "Sekarang, di suatu tempat, sedang turun hujan. Ada yang menjemur pakaian, membeli sarapan, ada juga yang ketinggalan bus. Semua itu tidak kelihatan dalam foto-fotoku dari luar angkasa."
    ],
    "reflection": [
      "Perhaps you've been somewhere far away and missed the sound of a familiar door opening. I like that people can remember such ordinary things.",
      "Mungkin kamu pernah pergi jauh dan tiba-tiba rindu suara pintu rumah dibuka. Aku suka bahwa manusia bisa mengingat hal-hal sesederhana itu."
    ],
    "question": [
      "What is the first thing you usually do when you get home?",
      "Apa hal pertama yang biasanya kamu lakukan begitu sampai rumah?"
    ]
  },
  {
    "id": "mars",
    "title": "The Remains of Yesterday",
    "theme": "Change",
    "color": "#e19a7a",
    "symbol": "♂",
    "number": "04",
    "science": [
      "The valleys and minerals on my surface suggest that liquid water was once much more common here.",
      "Lembah dan mineral di permukaanku menunjukkan bahwa dulu air cair jauh lebih banyak ditemukan di sini."
    ],
    "story": [
      "Some of the channels are quite easy to see from above. If you follow them with your eyes, you can almost work out where the water went.",
      "Beberapa alur itu cukup mudah terlihat dari atas. Kalau kamu mengikuti bentuknya dengan mata, kamu hampir bisa membayangkan ke mana airnya dulu mengalir."
    ],
    "reflection": [
      "It has been a very long time since that lake dried up. The rocks are still worth looking at.",
      "Sudah lama sekali danau itu mengering. Bebatuannya masih menarik untuk dilihat."
    ],
    "question": [
      "Is there a place you remember that looks different now?",
      "Ada tempat yang kamu ingat, tapi sekarang sudah berubah?"
    ]
  },
  {
    "id": "jupiter",
    "title": "The Weight of Strength",
    "theme": "Strength",
    "color": "#ddba98",
    "symbol": "♃",
    "number": "05",
    "science": [
      "I'm the largest planet. The Great Red Spot is a long-lived storm, visible for generations through telescopes.",
      "Aku planet terbesar. Bintik Merah Besar adalah badai yang sudah diamati selama beberapa generasi melalui teleskop."
    ],
    "story": [
      "The clouds in the next band are moving in a different direction from these. Everything looks neatly arranged from Earth. I assure you it's rather windy down here.",
      "Awan di pita sebelah bergerak ke arah yang berbeda dari awan ini. Dari Bumi semuanya tampak rapi. Percayalah, di sini anginnya kencang sekali."
    ],
    "reflection": [
      "Some days I imagine what it would be like to have a surface you could sit on. A chair would be nice. Nothing fancy.",
      "Kadang aku membayangkan bagaimana rasanya punya permukaan yang bisa diduduki. Kursi saja sudah cukup. Tidak perlu yang mewah."
    ],
    "question": [
      "When was the last time someone asked you whether you needed a hand?",
      "Kapan terakhir kali seseorang bertanya apakah kamu butuh bantuan?"
    ]
  },
  {
    "id": "saturn",
    "title": "The Passage of Time",
    "theme": "Impermanence",
    "color": "#e1cc91",
    "symbol": "♄",
    "number": "06",
    "science": [
      "The rings are made mostly of pieces of ice. Some are tiny; others are much larger. They orbit me separately.",
      "Cincinku sebagian besar tersusun dari pecahan es. Ada yang sangat kecil, ada yang jauh lebih besar. Masing-masing mengorbitku."
    ],
    "story": [
      "When the rings are seen edge-on from Earth, they almost disappear. The pieces are still here. You simply have a different view.",
      "Ketika cincinku dilihat dari samping oleh orang di Bumi, cincin itu hampir menghilang. Pecahan esnya masih ada. Sudut pandangmu saja yang berbeda."
    ],
    "reflection": [
      "I still have those rings. But now when I look out, there's no Cassini.",
      "Aku masih punya cincin-cincin itu. Tapi sekarang, saat melihat ke sekeliling, Cassini sudah tidak ada."
    ],
    "question": [
      "Is there an ordinary moment you wish you had taken a photograph of?",
      "Ada momen biasa yang sekarang kamu harap dulu sempat kamu foto?"
    ]
  },
  {
    "id": "uranus",
    "title": "The Courage to Be Different",
    "theme": "Identity",
    "color": "#9de0dc",
    "symbol": "⛢",
    "number": "07",
    "science": [
      "My axis is tilted about 98 degrees. For part of my orbit, one pole points almost directly toward the Sun.",
      "Sumbu rotasiku miring sekitar 98 derajat. Selama sebagian orbitku, salah satu kutubku hampir langsung menghadap Matahari."
    ],
    "story": [
      "Your Earth has four familiar seasons. Mine take years and years. You'd have to bring a great many books if you came to spend a winter here.",
      "Bumimu punya empat musim yang sudah kamu kenal. Musimku berlangsung bertahun-tahun. Kamu harus membawa banyak buku kalau mau menghabiskan satu musim dingin di sini."
    ],
    "reflection": [
      "I've been turning this way for a very long time. I can't really imagine doing it any other way.",
      "Aku sudah berputar seperti ini sejak lama sekali. Aku sulit membayangkan harus berputar dengan cara lain."
    ],
    "question": [
      "Is there a habit of yours that other people find a little strange, but you rather like?",
      "Ada kebiasaanmu yang dianggap agak aneh oleh orang lain, tapi sebenarnya kamu sukai?"
    ]
  },
  {
    "id": "neptune",
    "title": "The Unseen",
    "theme": "Inner world",
    "color": "#93aaf0",
    "symbol": "♆",
    "number": "08",
    "science": [
      "Sunlight takes about four hours to reach me. Despite the distance, my atmosphere has remarkably fast winds.",
      "Cahaya Matahari butuh sekitar empat jam untuk sampai kepadaku. Meski sejauh ini, angin di atmosferku luar biasa kencang."
    ],
    "story": [
      "Before I was discovered, people were trying to figure out why Uranus wasn't moving quite as they expected. They worked out where to look for another planet.",
      "Sebelum aku ditemukan, orang-orang sedang mencari tahu kenapa gerak Uranus tidak persis seperti perkiraan mereka. Mereka pun menghitung di mana kira-kira planet lain berada."
    ],
    "reflection": [
      "It must have been a good evening for the people in that observatory. I sometimes wonder whether they went home and told anyone.",
      "Pasti menyenangkan sekali malam itu bagi orang-orang di observatorium. Kadang aku penasaran apakah setelah pulang mereka bercerita kepada seseorang."
    ],
    "question": [
      "Have you ever been quietly happy about something you didn't tell anybody?",
      "Pernah nggak kamu diam-diam senang tentang sesuatu, tapi tidak menceritakannya kepada siapa pun?"
    ]
  },
  {
    "id": "pluto",
    "title": "Beyond Labels",
    "theme": "Acceptance",
    "color": "#d9b8ad",
    "symbol": "♇",
    "number": "09",
    "science": [
      "In 2006, astronomers classified me as a dwarf planet. My orbit around the Sun did not change.",
      "Pada 2006, para astronom mengelompokkanku sebagai planet katai. Orbitku mengelilingi Matahari tidak berubah."
    ],
    "story": [
      "I hear some of you still call me the ninth planet. Others correct them. I am not particularly concerned; it takes me about 248 Earth years to finish a trip around the Sun.",
      "Katanya sebagian dari kalian masih menyebutku planet kesembilan. Yang lain mengoreksi. Aku sendiri tidak terlalu memikirkannya; satu putaranku mengelilingi Matahari saja butuh sekitar 248 tahun Bumi."
    ],
    "reflection": [
      "I'm glad you came to see for yourself. The view from here is quite different.",
      "Aku senang kamu datang untuk melihat sendiri. Pemandangan dari sini memang berbeda."
    ],
    "question": [
      "Is there something about you that a person would only learn by spending time with you?",
      "Ada sesuatu tentang dirimu yang baru bisa diketahui orang kalau mereka menghabiskan waktu bersamamu?"
    ]
  }
];

const voices:Record<string,string[][]> = {
  "mercury": [
    [
      "You found me. Come a little closer.",
      "Kamu menemukanku. Sini, mendekat sedikit."
    ],
    [
      "A year here lasts 88 Earth days. A solar day, from one sunrise to the next, lasts twice as long.",
      "Setahun di sini hanya 88 hari Bumi. Tapi dari satu matahari terbit ke matahari terbit berikutnya, justru butuh dua kali lebih lama."
    ],
    [
      "There is no thick blanket of air to keep the heat after sunset. Some of my craters have never seen sunlight.",
      "Aku tidak punya atmosfer tebal yang bisa menahan panas setelah Matahari terbenam. Bahkan ada kawahku yang tidak pernah kena sinar Matahari."
    ],
    [
      "There is ice in some of those dark craters. Yes, ice. On the planet nearest the Sun. I find it rather funny when people think they know me just because they know where I live.",
      "Di beberapa kawah gelap itu ada es. Iya, es. Di planet yang paling dekat dengan Matahari. Lucu juga kalau orang merasa sudah mengenalku hanya karena tahu di mana aku tinggal."
    ],
    [
      "I keep making my way around the Sun. I don't think much about whether the last trip was a success. There is always a bit more ground ahead of me.",
      "Aku terus mengitari Matahari. Aku tidak terlalu memikirkan apakah putaran terakhirku berhasil atau tidak. Di depan masih ada jarak yang harus kutempuh."
    ],
    [
      "Is there something you've wanted to try for a while, but keep putting off? It can be something small.",
      "Ada hal yang sudah lama ingin kamu coba, tapi terus kamu tunda? Tidak harus sesuatu yang besar."
    ]
  ],
  "venus": [
    [
      "Oh, you're here. Were you looking for the brightest thing in the sky?",
      "Oh, kamu datang. Tadi kamu mencari benda yang paling terang di langit, ya?"
    ],
    [
      "My clouds reflect a great deal of sunlight. Beneath them, the surface is hotter than Mercury's because my atmosphere traps heat.",
      "Awanku memantulkan banyak cahaya Matahari. Di bawahnya, permukaanku lebih panas daripada Merkurius karena atmosferku memerangkap panas."
    ],
    [
      "People on Earth can watch me at dawn or dusk. I imagine some of them stop for a moment on their way to work. From there, I look rather lovely.",
      "Orang di Bumi bisa melihatku saat fajar atau senja. Mungkin ada yang berhenti sebentar dalam perjalanan ke tempat kerja. Dari sana aku memang kelihatan cantik."
    ],
    [
      "A spacecraft once landed here and sent back pictures of the rocks. It didn't last long. The heat and pressure are difficult to survive. Those pictures look nothing like the little white light you see from Earth.",
      "Pernah ada wahana yang mendarat dan mengirim foto bebatuanku. Tidak bertahan lama. Panas dan tekanannya sulit ditahan. Foto-foto itu sama sekali tidak mirip titik putih kecil yang kamu lihat dari Bumi."
    ],
    [
      "I don't mind being admired. I'd just like someone to be curious about the parts they can't see, too.",
      "Aku tidak keberatan dikagumi. Aku cuma ingin ada yang penasaran dengan bagian diriku yang tidak kelihatan."
    ],
    [
      "When someone asks how you're doing, is there anything you wish you could tell them?",
      "Kalau seseorang bertanya apa kabarmu, adakah sesuatu yang sebenarnya ingin kamu ceritakan?"
    ]
  ],
  "earth": [
    [
      "Hello again. You know this place better than any other.",
      "Halo lagi. Kamu sudah mengenal tempat ini lebih baik daripada planet mana pun."
    ],
    [
      "Most of my surface is covered by water. So far, I am the only world you know for certain has life.",
      "Sebagian besar permukaanku tertutup air. Sejauh ini, hanya di sinilah kamu tahu dengan pasti bahwa kehidupan ada."
    ],
    [
      "It's raining somewhere right now. Someone is hanging laundry, someone is buying breakfast, and someone is late for the bus. None of that makes it into photographs taken from space.",
      "Sekarang, di suatu tempat, sedang turun hujan. Ada yang menjemur pakaian, membeli sarapan, ada juga yang ketinggalan bus. Semua itu tidak kelihatan dalam foto-fotoku dari luar angkasa."
    ],
    [
      "In 1990, Voyager 1 turned its camera back toward me. I was barely a point of light in the photograph. All the places you could ever call home were somewhere inside that little point.",
      "Pada 1990, Voyager 1 mengarahkan kameranya kembali kepadaku. Dalam foto itu aku nyaris hanya sebuah titik cahaya. Semua tempat yang mungkin kamu sebut rumah ada di dalam titik kecil itu."
    ],
    [
      "Perhaps you've been somewhere far away and missed the sound of a familiar door opening. I like that people can remember such ordinary things.",
      "Mungkin kamu pernah pergi jauh dan tiba-tiba rindu suara pintu rumah dibuka. Aku suka bahwa manusia bisa mengingat hal-hal sesederhana itu."
    ],
    [
      "What is the first thing you usually do when you get home?",
      "Apa hal pertama yang biasanya kamu lakukan begitu sampai rumah?"
    ]
  ],
  "mars": [
    [
      "Careful where you step. The dust gets everywhere.",
      "Hati-hati melangkah. Debu di sini gampang sekali bertebaran."
    ],
    [
      "The valleys and minerals on my surface suggest that liquid water was once much more common here.",
      "Lembah dan mineral di permukaanku menunjukkan bahwa dulu air cair jauh lebih banyak ditemukan di sini."
    ],
    [
      "Some of the channels are quite easy to see from above. If you follow them with your eyes, you can almost work out where the water went.",
      "Beberapa alur itu cukup mudah terlihat dari atas. Kalau kamu mengikuti bentuknya dengan mata, kamu hampir bisa membayangkan ke mana airnya dulu mengalir."
    ],
    [
      "A rover has been crossing an old lake bed on my surface. It stops, takes a picture, examines a rock, then moves on. I wonder how it would describe this place if it could remember it full of water.",
      "Ada rover yang menyusuri dasar danau purba di permukaanku. Ia berhenti, memotret, memeriksa batu, lalu jalan lagi. Aku penasaran bagaimana ia akan menggambarkan tempat ini seandainya pernah melihatnya penuh air."
    ],
    [
      "It has been a very long time since that lake dried up. The rocks are still worth looking at.",
      "Sudah lama sekali danau itu mengering. Bebatuannya masih menarik untuk dilihat."
    ],
    [
      "Is there a place you remember that looks different now?",
      "Ada tempat yang kamu ingat, tapi sekarang sudah berubah?"
    ]
  ],
  "jupiter": [
    [
      "You've come a long way. There's quite a lot going on here.",
      "Kamu sudah datang cukup jauh. Di sini sedang banyak yang terjadi."
    ],
    [
      "I'm the largest planet. The Great Red Spot is a long-lived storm, visible for generations through telescopes.",
      "Aku planet terbesar. Bintik Merah Besar adalah badai yang sudah diamati selama beberapa generasi melalui teleskop."
    ],
    [
      "The clouds in the next band are moving in a different direction from these. Everything looks neatly arranged from Earth. I assure you it's rather windy down here.",
      "Awan di pita sebelah bergerak ke arah yang berbeda dari awan ini. Dari Bumi semuanya tampak rapi. Percayalah, di sini anginnya kencang sekali."
    ],
    [
      "When your spacecraft passed close to me, it photographed swirls near my poles that were difficult to see before. Even people who had studied me for years found things they didn't expect.",
      "Saat wahana kalian melintas dekat denganku, ia memotret pusaran di sekitar kutub yang sebelumnya sulit terlihat. Bahkan orang yang sudah mempelajariku bertahun-tahun menemukan hal-hal yang tidak mereka duga."
    ],
    [
      "Some days I imagine what it would be like to have a surface you could sit on. A chair would be nice. Nothing fancy.",
      "Kadang aku membayangkan bagaimana rasanya punya permukaan yang bisa diduduki. Kursi saja sudah cukup. Tidak perlu yang mewah."
    ],
    [
      "When was the last time someone asked you whether you needed a hand?",
      "Kapan terakhir kali seseorang bertanya apakah kamu butuh bantuan?"
    ]
  ],
  "saturn": [
    [
      "You came for the rings, didn't you? Most people do.",
      "Kamu datang karena cincinku, ya? Kebanyakan orang begitu."
    ],
    [
      "The rings are made mostly of pieces of ice. Some are tiny; others are much larger. They orbit me separately.",
      "Cincinku sebagian besar tersusun dari pecahan es. Ada yang sangat kecil, ada yang jauh lebih besar. Masing-masing mengorbitku."
    ],
    [
      "When the rings are seen edge-on from Earth, they almost disappear. The pieces are still here. You simply have a different view.",
      "Ketika cincinku dilihat dari samping oleh orang di Bumi, cincin itu hampir menghilang. Pecahan esnya masih ada. Sudut pandangmu saja yang berbeda."
    ],
    [
      "Cassini spent years circling me. In 2017 it made its last pass and entered my atmosphere. For a while, there was someone nearby taking pictures. I got rather used to that.",
      "Cassini mengorbitku selama bertahun-tahun. Pada 2017 ia melintas untuk terakhir kalinya dan masuk ke atmosferku. Untuk beberapa waktu, ada seseorang di dekat sini yang terus memotret. Aku sudah cukup terbiasa dengan itu."
    ],
    [
      "I still have those rings. But now when I look out, there's no Cassini.",
      "Aku masih punya cincin-cincin itu. Tapi sekarang, saat melihat ke sekeliling, Cassini sudah tidak ada."
    ],
    [
      "Is there an ordinary moment you wish you had taken a photograph of?",
      "Ada momen biasa yang sekarang kamu harap dulu sempat kamu foto?"
    ]
  ],
  "uranus": [
    [
      "Don't worry. You're not looking at me the wrong way up.",
      "Tenang saja. Kamu tidak salah melihatku."
    ],
    [
      "My axis is tilted about 98 degrees. For part of my orbit, one pole points almost directly toward the Sun.",
      "Sumbu rotasiku miring sekitar 98 derajat. Selama sebagian orbitku, salah satu kutubku hampir langsung menghadap Matahari."
    ],
    [
      "Your Earth has four familiar seasons. Mine take years and years. You'd have to bring a great many books if you came to spend a winter here.",
      "Bumimu punya empat musim yang sudah kamu kenal. Musimku berlangsung bertahun-tahun. Kamu harus membawa banyak buku kalau mau menghabiskan satu musim dingin di sini."
    ],
    [
      "Voyager 2 was here in 1986. A brief visit, considering the length of my year. For much of your history, you've had to learn about me from quite far away.",
      "Voyager 2 datang pada 1986. Kunjungannya singkat kalau dibandingkan dengan panjang tahunku. Selama sebagian besar sejarah kalian, kalian harus mempelajariku dari kejauhan."
    ],
    [
      "I've been turning this way for a very long time. I can't really imagine doing it any other way.",
      "Aku sudah berputar seperti ini sejak lama sekali. Aku sulit membayangkan harus berputar dengan cara lain."
    ],
    [
      "Is there a habit of yours that other people find a little strange, but you rather like?",
      "Ada kebiasaanmu yang dianggap agak aneh oleh orang lain, tapi sebenarnya kamu sukai?"
    ]
  ],
  "neptune": [
    [
      "It's nice to have a visitor. Not many things come this far.",
      "Senang ada yang mampir. Jarang ada yang sampai sejauh ini."
    ],
    [
      "Sunlight takes about four hours to reach me. Despite the distance, my atmosphere has remarkably fast winds.",
      "Cahaya Matahari butuh sekitar empat jam untuk sampai kepadaku. Meski sejauh ini, angin di atmosferku luar biasa kencang."
    ],
    [
      "Before I was discovered, people were trying to figure out why Uranus wasn't moving quite as they expected. They worked out where to look for another planet.",
      "Sebelum aku ditemukan, orang-orang sedang mencari tahu kenapa gerak Uranus tidak persis seperti perkiraan mereka. Mereka pun menghitung di mana kira-kira planet lain berada."
    ],
    [
      "In 1846, somebody finally pointed a telescope in the right direction. I'd been here all along. I didn't do anything special that night.",
      "Pada 1846, akhirnya ada yang mengarahkan teleskop ke tempat yang tepat. Aku sudah ada di sini sejak dulu. Malam itu aku tidak melakukan sesuatu yang istimewa."
    ],
    [
      "It must have been a good evening for the people in that observatory. I sometimes wonder whether they went home and told anyone.",
      "Pasti menyenangkan sekali malam itu bagi orang-orang di observatorium. Kadang aku penasaran apakah setelah pulang mereka bercerita kepada seseorang."
    ],
    [
      "Have you ever been quietly happy about something you didn't tell anybody?",
      "Pernah nggak kamu diam-diam senang tentang sesuatu, tapi tidak menceritakannya kepada siapa pun?"
    ]
  ],
  "pluto": [
    [
      "You kept going all the way out here? Sit for a while.",
      "Kamu terus berjalan sampai sejauh ini? Duduk sebentar."
    ],
    [
      "In 2006, astronomers classified me as a dwarf planet. My orbit around the Sun did not change.",
      "Pada 2006, para astronom mengelompokkanku sebagai planet katai. Orbitku mengelilingi Matahari tidak berubah."
    ],
    [
      "I hear some of you still call me the ninth planet. Others correct them. I am not particularly concerned; it takes me about 248 Earth years to finish a trip around the Sun.",
      "Katanya sebagian dari kalian masih menyebutku planet kesembilan. Yang lain mengoreksi. Aku sendiri tidak terlalu memikirkannya; satu putaranku mengelilingi Matahari saja butuh sekitar 248 tahun Bumi."
    ],
    [
      "In 2015, New Horizons arrived. Its photographs showed mountains made of water ice and a great bright region shaped rather like a heart. You had argued about my name long before you had seen my face clearly.",
      "Pada 2015, New Horizons tiba. Foto-fotonya menunjukkan pegunungan es air dan wilayah terang yang bentuknya agak mirip hati. Kalian sudah memperdebatkan namaku jauh sebelum melihat wajahku dengan jelas."
    ],
    [
      "I'm glad you came to see for yourself. The view from here is quite different.",
      "Aku senang kamu datang untuk melihat sendiri. Pemandangan dari sini memang berbeda."
    ],
    [
      "Is there something about you that a person would only learn by spending time with you?",
      "Ada sesuatu tentang dirimu yang baru bisa diketahui orang kalau mereka menghabiskan waktu bersamamu?"
    ]
  ]
};
const sceneTitles:Record<string,string> = {
  "mercury": "Ice in the shadows",
  "venus": "A photograph from the surface",
  "earth": "A pale blue dot",
  "mars": "The old lake",
  "jupiter": "A closer look",
  "saturn": "Cassini",
  "uranus": "A brief visit",
  "neptune": "The night they found me",
  "pluto": "A photograph at last"
};
export const journeys: Record<string, JourneyData> = Object.fromEntries(worlds.map(w => [w.id, {
 id:w.id,chapter:"Chapter "+w.number,title:w.title,theme:w.theme,
 pages:([
 ["opening","opening","Arrival"],["science","science","Astronomy"],["story","story","From here"],["scene","story","A closer look"],["reflection","reflection","A thought"],["question","question","Before you go"]
 ] as const).map(([id,type,eyebrow],i)=>({id,type,eyebrow,title:id==="opening"?w.title:id==="scene"?sceneTitles[w.id]:undefined,english:voices[w.id][i][0],indonesian:voices[w.id][i][1],button:id==="question"?"Return to the galaxy":id==="opening"?"Come closer":"Continue"}))
} satisfies JourneyData]));
