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
      "I am the smallest of the eight planets. My year lasts only 88 Earth days.",
      "Aku yang terkecil di antara delapan planet. Satu tahunku hanya berlangsung 88 hari Bumi."
    ],
    "story": [
      "I have never needed to be large to complete an orbit. Yet I circle so close to the Sun that the difference between day and night is immense.",
      "Aku tidak pernah perlu menjadi besar untuk menyelesaikan satu orbit. Namun aku mengitari Matahari begitu dekat hingga perbedaan suhu siang dan malam sangat besar."
    ],
    "reflection": [
      "There is no applause when I complete another revolution. I simply begin again.",
      "Tidak ada tepuk tangan saat aku menyelesaikan satu putaran lagi. Aku hanya memulai kembali."
    ],
    "question": [
      "What would you begin if nobody were watching?",
      "Apa yang akan kamu mulai jika tidak ada seorang pun yang melihat?"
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
      "From Earth, I shine brightly. Beneath my clouds, a dense atmosphere traps heat; my surface is hotter than Mercury's.",
      "Dari Bumi, aku bersinar terang. Di bawah awanku, atmosfer yang tebal memerangkap panas; permukaanku lebih panas daripada Merkurius."
    ],
    "story": [
      "They named me after beauty. I wonder how much of beauty belongs to the one who looks, rather than the one being seen.",
      "Mereka menamaiku dengan nama yang melambangkan keindahan. Aku bertanya-tanya, seberapa banyak keindahan berasal dari yang memandang, bukan dari yang dipandang."
    ],
    "reflection": [
      "You can admire my light without knowing what it is like beneath my clouds.",
      "Kamu dapat mengagumi cahayaku tanpa mengetahui seperti apa rasanya berada di balik awanku."
    ],
    "question": [
      "What remains of you when nobody is admiring you?",
      "Apa yang tersisa dari dirimu ketika tidak ada yang mengagumimu?"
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
      "Liquid water covers most of my surface. I am the only world where life is currently known to exist.",
      "Air cair menutupi sebagian besar permukaanku. Aku satu-satunya dunia yang sejauh ini diketahui memiliki kehidupan."
    ],
    "story": [
      "You have spent every ordinary morning beneath my sky. Perhaps that is why it rarely seems extraordinary.",
      "Kamu telah menghabiskan setiap pagi yang biasa di bawah langitku. Mungkin itulah sebabnya ia jarang terasa istimewa."
    ],
    "reflection": [
      "Home is a strange thing. From the Moon, even the place you wanted to escape becomes a small blue light.",
      "Rumah adalah hal yang aneh. Dari Bulan, bahkan tempat yang ingin kamu tinggalkan menjadi sebuah cahaya biru kecil."
    ],
    "question": [
      "What would you miss about today if you could never return to it?",
      "Apa yang akan kamu rindukan dari hari ini jika kamu tidak bisa kembali?"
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
      "Old valleys and minerals on my surface preserve evidence of a wetter past.",
      "Lembah purba dan mineral di permukaanku menyimpan bukti masa lalu yang lebih basah."
    ],
    "story": [
      "Water once moved through places that are silent now. The channels remain, even though the rivers are gone.",
      "Air pernah mengalir melalui tempat-tempat yang kini sunyi. Alurnya masih ada, meskipun sungainya telah hilang."
    ],
    "reflection": [
      "I cannot return to the world I was. But my history has not disappeared; it has become part of my landscape.",
      "Aku tidak dapat kembali menjadi dunia yang dahulu. Namun sejarahku tidak lenyap; ia menjadi bagian dari bentang alamku."
    ],
    "question": [
      "Which traces of your past are still shaping the person you are?",
      "Jejak masa lalu mana yang masih membentuk dirimu hari ini?"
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
      "I am the largest planet. My Great Red Spot is an immense, long-lived storm.",
      "Aku planet terbesar. Bintik Merah Besarku adalah badai raksasa yang telah bertahan lama."
    ],
    "story": [
      "From far away, my bands look orderly. Inside them, winds rush in different directions.",
      "Dari kejauhan, pita-pitaku tampak teratur. Di dalamnya, angin berembus ke berbagai arah."
    ],
    "reflection": [
      "Size and stillness are different things. The storm belongs to me, but it is not the whole of me.",
      "Besar dan tenang adalah dua hal berbeda. Badai itu bagian dariku, tetapi bukan seluruh diriku."
    ],
    "question": [
      "What do people fail to notice when they call you strong?",
      "Apa yang luput mereka lihat saat menyebutmu kuat?"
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
      "My rings are countless pieces of ice and rock, not solid bands. They change over time.",
      "Cincinku terdiri dari tak terhitung pecahan es dan batu, bukan pita padat. Cincin itu berubah seiring waktu."
    ],
    "story": [
      "From a distance they seem like one perfect thing. Come closer, and perfection breaks into fragments.",
      "Dari kejauhan semuanya terlihat sempurna. Mendekatlah, dan kesempurnaan itu terurai menjadi pecahan."
    ],
    "reflection": [
      "Nothing in my rings is obliged to stay exactly where it is forever. Their movement is part of what you find beautiful.",
      "Tidak ada yang wajib selamanya tinggal tepat di tempatnya dalam cincinku. Gerak mereka adalah bagian dari keindahan yang kamu lihat."
    ],
    "question": [
      "If you knew a moment could not last, would you experience it differently?",
      "Jika kamu tahu suatu momen tidak akan bertahan, apakah kamu akan menjalaninya dengan cara berbeda?"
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
      "My axis is tilted about 98 degrees. I rotate almost on my side.",
      "Sumbu rotasiku miring sekitar 98 derajat. Aku berputar hampir menyamping."
    ],
    "story": [
      "The other planets did not give me a model to follow. My seasons unfold in a way that would seem unfamiliar to them.",
      "Planet lain tidak memberiku pola untuk diikuti. Musim-musimku berlangsung dengan cara yang terasa asing bagi mereka."
    ],
    "reflection": [
      "Still, I belong to the same Sun. Difference has never removed me from this family of worlds.",
      "Meski begitu, aku tetap mengitari Matahari yang sama. Perbedaan tidak pernah mengeluarkanku dari keluarga dunia ini."
    ],
    "question": [
      "Which part of yourself have you been trying to straighten out for someone else?",
      "Bagian mana dari dirimu yang selama ini berusaha kamu luruskan demi orang lain?"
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
      "I orbit far from the Sun, and my atmosphere contains some of the fastest winds in the solar system.",
      "Aku mengitari Matahari dari kejauhan, dan atmosferku memiliki beberapa angin tercepat di tata surya."
    ],
    "story": [
      "For a long time, my existence was inferred from the movement of another world before I was observed through a telescope.",
      "Untuk waktu yang lama, keberadaanku disimpulkan dari gerak dunia lain sebelum aku diamati melalui teleskop."
    ],
    "reflection": [
      "There are things that change the world around them without being immediately visible.",
      "Ada hal-hal yang mengubah dunia di sekelilingnya tanpa segera terlihat."
    ],
    "question": [
      "What is moving beneath the surface of your quietest days?",
      "Apa yang bergerak di balik permukaan hari-harimu yang paling sunyi?"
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
      "In 2006, I was classified as a dwarf planet. I still orbit the Sun.",
      "Pada 2006, aku diklasifikasikan sebagai planet katai. Aku masih mengitari Matahari."
    ],
    "story": [
      "They once called me a planet. Then the word changed. Out here, my ice and mountains remained.",
      "Dahulu mereka memanggilku planet. Kemudian sebutan itu berubah. Di sini, es dan gunung-gunungku tetap ada."
    ],
    "reflection": [
      "The conversation was far away from me. I kept moving through the dark.",
      "Percakapan itu berlangsung jauh dariku. Aku terus bergerak menembus gelap."
    ],
    "question": [
      "If the name others give you changed tomorrow, what would still be yours?",
      "Jika sebutan yang diberikan orang lain kepadamu berubah esok hari, apa yang tetap menjadi milikmu?"
    ]
  }
];

export const journeys: Record<string, JourneyData> = Object.fromEntries(worlds.map(w => [w.id, {
  id:w.id, chapter:"Chapter "+w.number, title:w.title, theme:w.theme,
  pages:[
    {id:"opening",type:"opening",eyebrow:"A voice from the dark",title:w.title,english:"I am "+w.id.charAt(0).toUpperCase()+w.id.slice(1)+".",indonesian:"Aku adalah "+w.id.charAt(0).toUpperCase()+w.id.slice(1)+".",button:"Listen"},
    ...(["science","story","reflection","question"] as const).map((type,i)=>({id:type,type,eyebrow:["Astronomy","A story","Reflection","A question"][i],english:w[type][0],indonesian:w[type][1],button:type==="question"?"Return to the universe":"Continue"}))
  ]
} satisfies JourneyData]));
