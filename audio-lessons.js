// Original practice sentences for the chapter themes. The audio filenames
// use the same chapter and sentence numbers as the progress records.
const speakingTips = [
  ["In Aino, let ai glide together in one syllable.","Hold both uu sounds in kuuluu: kuu-luu.","Hold the aa in the first syllable of maanantaina."],
  ["Keep both u sounds short and rounded in puhun.","Finish mistä with a clear ä.","Hold the double l briefly in pallo."],
  ["Keep the ää in the second syllable of tänään long.","Let ei glide together at the start of eilen.","Give the double t in ilmoittautua a brief hold."],
  ["Hold the double l in minulla.","Hold the double l in hänellä and keep the final ä clear.","Hold aa in saanko and at the end of paitaa."],
  ["Let ei glide together at the start of seitsemän.","Round your lips on y and glide into ö in syödä.","Hold ää in nähdään and keep the final lta clear in kahdeksalta."],
  ["Hold both doubled consonants, tt and ss, in keittiössä.","Hold ll and finish clearly with ä in pöydällä.","Hold ää and pp in jääkaappi."],
  ["Keep the final oo long in museoon.","Hold the double m briefly in matkustamme.","In huonevaraus, let uo glide in the first syllable and au glide in the fourth."],
  ["Hold the ee in teetä, then finish with a clear ä.","Keep the final ä clear in vieressä and hold the double s.","Hold the double n in käänny and round your lips on the final y."],
  ["Hold aa in tapaan and keep p short.","Hold the double l in kenelle and let ie glide in viestin.","Let ai glide in saisinko and keep the final n clear in laskun."]
];

const audioLessons = [
  [
    ["Hei! Minä olen Aino.","Hi! I’m Aino."],
    ["Mitä sinulle kuuluu?","How are you?"],
    ["Kurssi on maanantaina.","Class is on Monday."]
  ],[
    ["Puhun vähän suomea.","I speak a little Finnish."],
    ["Mistä olet kotoisin?","Where are you from?"],
    ["Yksi pallo vaniljaa, kiitos.","One scoop of vanilla, please."]
  ],[
    ["Tänään sataa vettä.","It’s raining today."],
    ["Eilen oli kylmä ilta.","Yesterday evening was cold."],
    ["Haluaisin ilmoittautua kurssille.","I’d like to register for the course."]
  ],[
    ["Minulla on kaksi veljeä.","I have two brothers."],
    ["Hänellä on ruskeat silmät.","She has brown eyes."],
    ["Saanko sovittaa tätä paitaa?","May I try on this shirt?"]
  ],[
    ["Herään kello seitsemän.","I wake up at seven."],
    ["Haluan syödä aamupalaa.","I want to eat breakfast."],
    ["Nähdään puoli kahdeksalta.","See you at seven thirty."]
  ],[
    ["Keittiössä on iso ikkuna.","There’s a big window in the kitchen."],
    ["Avain on pöydällä.","The key is on the table."],
    ["Anteeksi, jääkaappi ei toimi.","Excuse me, the fridge isn’t working."]
  ],[
    ["Eilen menin museoon.","Yesterday I went to the museum."],
    ["Matkustamme junalla.","We’re traveling by train."],
    ["Minulla on huonevaraus.","I have a room reservation."]
  ],[
    ["Ottaisin teetä, kiitos.","I’ll have some tea, please."],
    ["Pysäkki on koulun vieressä.","The stop is next to the school."],
    ["Käänny vasemmalle.","Turn left."]
  ],[
    ["Tapaan uuden työkaverin.","I’ll meet a new coworker."],
    ["Kenelle lähetän viestin?","Who should I send the message to?"],
    ["Saisinko laskun, kiitos?","Could I have the bill, please?"]
  ]
].map((rows,chapterIndex)=>rows.map(([finnish,english],index)=>({
  finnish,english,
  tip:speakingTips[chapterIndex][index],
  listenId:`listen-${index+1}`,speakId:`speak-${index+1}`,
  file:`audio/chapter-${chapterIndex+1}-${index+1}.wav`
})));

function audioExercises(entry) {
  return audioLessons[entry.number-1] || [];
}
