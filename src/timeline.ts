export type ScenePhase =
  | "hook"
  | "hook_glitch"
  | "chill"
  | "chill_close"
  | "door_slam"
  | "teacher_enter"
  | "panic_drop"
  | "bunker"
  | "student_a"
  | "student_a_look"
  | "student_b"
  | "student_b_cough"
  | "teacher_stare"
  | "student_c"
  | "student_c_write"
  | "student_c_clock"
  | "student_c_reveal"
  | "oof_finale"
  | "cta";

export type TimelineSegment = {
  start: number;
  end: number;
  text: string;
  highlight: string;
  scene: ScenePhase;
  speaker: string | null;
  bubble: string | null;
};

export const VIDEO_FPS = 30;
export const TOTAL_FRAMES = 2640;

export const TIMELINE: TimelineSegment[] = [
  {
    "start": 0,
    "end": 87,
    "text": "Pernah nggak sih, lagi santai-santainya di kelas,",
    "highlight": "santai-santainya",
    "scene": "hook",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 87,
    "end": 171,
    "text": "tiba-tiba hidup lo ancur dalam 3 detik?",
    "highlight": "3 detik?",
    "scene": "hook_glitch",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 171,
    "end": 261,
    "text": "Jam pelajaran ketiga. Kelas lagi adem ayem...",
    "highlight": "adem ayem",
    "scene": "chill",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 261,
    "end": 366,
    "text": "Kipas angin muter pelan, matahari sore masuk lewat jendela,",
    "highlight": "matahari sore",
    "scene": "chill",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 366,
    "end": 486,
    "text": "dan anak barisan belakang lagi di fase paling damai dalam hidupnya.",
    "highlight": "paling damai",
    "scene": "chill",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 486,
    "end": 602,
    "text": "Ada yang setengah merem, ada yang gambar abstrak di belakang buku,",
    "highlight": "setengah merem",
    "scene": "chill_close",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 602,
    "end": 674,
    "text": "pokoknya berasa lagi liburan.",
    "highlight": "liburan.",
    "scene": "chill_close",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 674,
    "end": 767,
    "text": "Sampai tiba-tiba... pintu kelas kebuka kenceng!",
    "highlight": "kebuka kenceng!",
    "scene": "door_slam",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 767,
    "end": 846,
    "text": "Pak Guru masuk bawa tumpukan kertas tebel,",
    "highlight": "tumpukan kertas",
    "scene": "teacher_enter",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 846,
    "end": 1006,
    "text": "jalan pelan ke depan, terus ngucapin empat kata paling horor sepanjang sejarah sekolah...",
    "highlight": "paling horor",
    "scene": "teacher_enter",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 1006,
    "end": 1097,
    "text": "\"Tutup semua buku! Kita ulangan harian!\"",
    "highlight": "ULANGAN HARIAN!",
    "scene": "panic_drop",
    "speaker": "Pak Guru",
    "bubble": "Tutup semua buku! Kita ulangan harian!"
  },
  {
    "start": 1097,
    "end": 1196,
    "text": "Seketika, ruang kelas berubah jadi bunker perang.",
    "highlight": "bunker perang.",
    "scene": "bunker",
    "speaker": "SYSTEM",
    "bubble": "PERINGATAN: ULANGAN DADAKAN AKTIF"
  },
  {
    "start": 1196,
    "end": 1326,
    "text": "Di pojok kiri, Si A baru sadar pulpennya udah kering sejak semester lalu.",
    "highlight": "pulpennya udah kering",
    "scene": "student_a",
    "speaker": "Si A",
    "bubble": "Loh... kok gak keluar?!"
  },
  {
    "start": 1326,
    "end": 1460,
    "text": "Dikocok-kocok udah kayak bikin es campur, ditiup-tiup, tetep nggak keluar!",
    "highlight": "tetep nggak keluar!",
    "scene": "student_a",
    "speaker": "Si A",
    "bubble": "Yaelah kering semua!!"
  },
  {
    "start": 1460,
    "end": 1590,
    "text": "Mau pinjem ke sebelah, eh temennya malah pura-pura kesurupan fokus.",
    "highlight": "kesurupan fokus.",
    "scene": "student_a_look",
    "speaker": "Si B",
    "bubble": "..."
  },
  {
    "start": 1590,
    "end": 1713,
    "text": "Di tengah, Si B langsung ngeluarin taktik legendaris... kode batuk.",
    "highlight": "kode batuk.",
    "scene": "student_b",
    "speaker": "Si B",
    "bubble": "Taktik rahasia aktif."
  },
  {
    "start": 1713,
    "end": 1783,
    "text": "Sekali A, dua kali B, tiga kali C.",
    "highlight": "A, B, C",
    "scene": "student_b_cough",
    "speaker": "Si B",
    "bubble": "UHUK! UHUK!"
  },
  {
    "start": 1783,
    "end": 1899,
    "text": "Masalahnya, batuknya kekencengan sampai mantul ke papan tulis!",
    "highlight": "mantul ke papan tulis!",
    "scene": "student_b_cough",
    "speaker": "Si B",
    "bubble": "UHUUUUK!!"
  },
  {
    "start": 1899,
    "end": 2003,
    "text": "Bukannya dapet jawaban, Pak Guru malah nengok pelan...",
    "highlight": "nengok pelan...",
    "scene": "teacher_stare",
    "speaker": "Pak Guru",
    "bubble": "..."
  },
  {
    "start": 2003,
    "end": 2069,
    "text": "terus nawarin obat batuk.",
    "highlight": "obat batuk.",
    "scene": "teacher_stare",
    "speaker": "Pak Guru",
    "bubble": "Kamu sakit? Mau obat batuk?"
  },
  {
    "start": 2069,
    "end": 2145,
    "text": "Yang paling tenang cuma Si C di kanan.",
    "highlight": "paling tenang",
    "scene": "student_c",
    "speaker": "Si C",
    "bubble": "Santai dulu gak sih."
  },
  {
    "start": 2145,
    "end": 2281,
    "text": "Dari awal sampai akhir, nunduk, nulis super serius nggak nengok kanan kiri.",
    "highlight": "super serius",
    "scene": "student_c_write",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 2281,
    "end": 2365,
    "text": "Pas bel bunyi... ternyata 40 menit penuh,",
    "highlight": "40 menit penuh",
    "scene": "student_c_clock",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 2365,
    "end": 2463,
    "text": "dia cuma sibuk nulis nama pakai kaligrafi estetik.",
    "highlight": "kaligrafi estetik.",
    "scene": "student_c_reveal",
    "speaker": "Si C",
    "bubble": "Estetik banget nama gw."
  },
  {
    "start": 2463,
    "end": 2529,
    "text": "Isinya? Kosong melompong.",
    "highlight": "Kosong melompong.",
    "scene": "oof_finale",
    "speaker": "Semua",
    "bubble": "OOF!!"
  },
  {
    "start": 2529,
    "end": 2605,
    "text": "Kalau lo di kelas itu, lo tipe yang mana?",
    "highlight": "tipe yang mana?",
    "scene": "cta",
    "speaker": null,
    "bubble": null
  }
];

export const getActiveSegment = (frame: number): TimelineSegment => {
  const found = TIMELINE.find((seg) => frame >= seg.start && frame < seg.end);
  return found ?? TIMELINE[TIMELINE.length - 1];
};
