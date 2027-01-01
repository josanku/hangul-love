/**
 * What a shared link says under its picture, in the language of the person who shared it (`?l=ja`).
 * Links without `l` are Korean. Order: New Year, birthday, anything else, gift, then the title after the words
 * (everyday, gift), and the link shown when the page does not move on by itself.
 */
const WORDS: Record<string, [newyear: string, birthday: string, other: string, gift: string, name: string, present: string, open: string]> = {
  ko: ["독특한 토틀리즈 한글로 새해 인사를 전해 보세요.", "독특한 토틀리즈 한글로 생일 축하를 전해 보세요.", "독특한 토틀리즈 한글로 마음을 전해 보세요.", "친구가 영문 글자로 쓴 한글을 선물했습니다. 열어 보세요.", "토틀리즈 한글", "한글아트 선물", "토틀리즈 한글 열기"],
  en: ["Send a New Year greeting like no other, in TOTL LIZ Hangul.", "Send a birthday greeting like no other, in TOTL LIZ Hangul.", "Say it like no one else, in TOTL LIZ Hangul.", "A friend sent you Hangul made of English letters. Open it.", "TOTL LIZ Hangul", "a Hangul art gift", "Open TOTL LIZ Hangul"],
  ja: ["個性的なTOTL LIZハングルで新年のあいさつを送ってみませんか。", "個性的なTOTL LIZハングルで誕生日のお祝いを送ってみませんか。", "個性的なTOTL LIZハングルで気持ちを伝えてみませんか。", "友だちが英字で作ったハングルを贈りました。開いてみてください。", "TOTL LIZハングル", "ハングルアートの贈り物", "TOTL LIZハングルを開く"],
  zh: ["用独特的 TOTL LIZ 韩文送上新年祝福吧。", "用独特的 TOTL LIZ 韩文送上生日祝福吧。", "用独特的 TOTL LIZ 韩文传达心意吧。", "朋友送来了用英文字母拼成的韩文，打开看看吧。", "TOTL LIZ 韩文", "韩文艺术礼物", "打开 TOTL LIZ 韩文"],
  es: ["Envía una felicitación de Año Nuevo única en hangul TOTL LIZ.", "Envía una felicitación de cumpleaños única en hangul TOTL LIZ.", "Dilo de una forma única en hangul TOTL LIZ.", "Te han regalado hangul hecho con letras inglesas. Ábrelo.", "Hangul TOTL LIZ", "un regalo de arte hangul", "Abrir hangul TOTL LIZ"],
  fr: ["Envoyez des vœux de Nouvel An uniques en hangeul TOTL LIZ.", "Envoyez des vœux d’anniversaire uniques en hangeul TOTL LIZ.", "Dites-le de façon unique en hangeul TOTL LIZ.", "On vous offre du hangeul fait de lettres anglaises. Ouvrez-le.", "Hangeul TOTL LIZ", "un cadeau d’art hangeul", "Ouvrir le hangeul TOTL LIZ"],
  de: ["Verschicke einzigartige Neujahrsgrüße in TOTL-LIZ-Hangul.", "Verschicke einzigartige Geburtstagsgrüße in TOTL-LIZ-Hangul.", "Sag es auf einzigartige Weise in TOTL-LIZ-Hangul.", "Du hast Hangul aus englischen Buchstaben geschenkt bekommen. Öffne es.", "TOTL-LIZ-Hangul", "ein Hangul-Kunstgeschenk", "TOTL-LIZ-Hangul öffnen"],
  pt: ["Envie uma mensagem de Ano Novo única em hangul TOTL LIZ.", "Envie uma mensagem de aniversário única em hangul TOTL LIZ.", "Diga de um jeito único em hangul TOTL LIZ.", "Você ganhou hangul feito com letras inglesas. Abra para ver.", "Hangul TOTL LIZ", "um presente de arte hangul", "Abrir hangul TOTL LIZ"],
  ru: ["Отправьте необычное новогоднее поздравление на хангыле TOTL LIZ.", "Отправьте необычное поздравление с днём рождения на хангыле TOTL LIZ.", "Скажите это по-особенному на хангыле TOTL LIZ.", "Вам подарили хангыль из английских букв. Откройте его.", "Хангыль TOTL LIZ", "подарок: искусство хангыля", "Открыть хангыль TOTL LIZ"],
  ar: ["أرسل تهنئة فريدة برأس السنة بهانغل TOTL LIZ.", "أرسل تهنئة فريدة بعيد الميلاد بهانغل TOTL LIZ.", "عبّر عن مشاعرك بطريقة فريدة بهانغل TOTL LIZ.", "وصلتك هدية: هانغل مصنوع من حروف إنجليزية. افتحها.", "هانغل TOTL LIZ", "هدية من فن الهانغل", "افتح هانغل TOTL LIZ"],
  hi: ["अनोखे TOTL LIZ हंगुल में नए साल की शुभकामनाएँ भेजें।", "अनोखे TOTL LIZ हंगुल में जन्मदिन की बधाई भेजें।", "अनोखे TOTL LIZ हंगुल में अपने मन की बात कहें।", "आपको अंग्रेज़ी अक्षरों से बना हंगुल उपहार में मिला है। खोलकर देखें।", "TOTL LIZ हंगुल", "हंगुल कला उपहार", "TOTL LIZ हंगुल खोलें"],
  id: ["Kirim ucapan Tahun Baru yang unik dengan Hangul TOTL LIZ.", "Kirim ucapan ulang tahun yang unik dengan Hangul TOTL LIZ.", "Sampaikan perasaan Anda secara unik dengan Hangul TOTL LIZ.", "Anda mendapat hadiah Hangul dari huruf Inggris. Silakan buka.", "Hangul TOTL LIZ", "hadiah seni Hangul", "Buka Hangul TOTL LIZ"],
  vi: ["Gửi lời chúc năm mới độc đáo bằng Hangul TOTL LIZ.", "Gửi lời chúc sinh nhật độc đáo bằng Hangul TOTL LIZ.", "Gửi gắm tấm lòng theo cách độc đáo bằng Hangul TOTL LIZ.", "Bạn được tặng Hangul ghép từ chữ cái tiếng Anh. Hãy mở xem.", "Hangul TOTL LIZ", "quà nghệ thuật Hangul", "Mở Hangul TOTL LIZ"],
  th: ["ส่งคำอวยพรปีใหม่ที่ไม่เหมือนใครด้วยฮันกึล TOTL LIZ", "ส่งคำอวยพรวันเกิดที่ไม่เหมือนใครด้วยฮันกึล TOTL LIZ", "บอกความในใจแบบไม่เหมือนใครด้วยฮันกึล TOTL LIZ", "เพื่อนส่งฮันกึลที่ทำจากตัวอักษรอังกฤษมาให้ เปิดดูได้เลย", "ฮันกึล TOTL LIZ", "ของขวัญศิลปะฮันกึล", "เปิดฮันกึล TOTL LIZ"],
};

export function shareWords(l: string | null, text: string, gift: boolean) {
  const lang = l && Object.hasOwn(WORDS, l) ? l : "ko", w = WORDS[lang], words = text.replace(/\s+/g, "");
  const kind = gift ? 3 : /생일|생신|태어나/.test(words) ? 1 : /새해|설날|신년|복많이|(^|\D)20[2-9]\d(\D|$)/.test(words) ? 0 : 2;
  return { lang, line: w[kind], name: gift ? w[5] : w[4], open: w[6] };
}
