/** 한글정음 2.0: 훈민정음 해례본을 지금 세대에게 다시 쓴 글. 한 편을 더하면 차례, 주소(/jeongeum/<id>), 사이트맵이 따라온다. */
export type JPart = { id: string; t: [ko: string, en: string]; s: [ko: string, en: string]; /** Our own HTML: paragraphs and drawings */ body: [ko: string, en: string] };
export const PARTS: JPart[] = [
 {
  "id": "why",
  "t": [
   "왜 다시 쓰는가",
   "Why write it again"
  ],
  "s": [
   "1446년의 설명서에서, 오늘도 쓸모 있는 것만.",
   "From the manual of 1446, only what still works today."
  ],
  "body": [
   "<p>글자를 만든 사람이 만든 까닭과 방법까지 책으로 남긴 일은 세계에서 드물다. 훈민정음 해례본이 그 책이다. 1446년, 세종과 여덟 학자가 새 글자 스물여덟의 쓰임과 만든 원리를 적었다.</p><p>그런데 그 책은 한문으로 쓰였다. 그때 글을 읽는 사람이 모두 한자를 배운 사람이었기 때문이다. 그래서 많은 쪽이 한자의 소리를 새 글자로 옮기는 법, 한자로 든 보기, 중국 운서와 견주는 말에 쓰였다. 오늘 한글을 쓰는 사람에게는 거의 필요 없는 이야기다.</p><p>한글정음 2.0은 그 쪽들을 덜어 내고 창제 원리만 남긴다. 순서도 바꾸었다. 모양에서 시작해 소리로, 소리에서 글자로 간다. 이 차례대로 읽으면 한 시간 안에 한글이 왜 이렇게 생겼는지 알게 된다.</p><p>해례본에 적힌 것과, 책 『한글정음』에서 조산구가 더한 풀이는 글 안에서 나누어 밝힌다. 원문 전체는 『한글정음』에서 읽을 수 있다.</p>",
   "<p>It is rare for the makers of a script to leave a book saying why and how they made it. The Hunminjeongeum Haerye is that book. In 1446 King Sejong and eight scholars set down how twenty-eight new letters work and how they were designed.</p><p>But it was written in Classical Chinese, because everyone who could read then had learned Chinese characters. So many pages go to spelling Chinese sounds, to examples in Chinese characters, and to comparisons with Chinese rhyme books. Almost none of that is needed by someone who uses Hangul today.</p><p>Hangul Jeongeum 2.0 takes those pages out and keeps the design. The order is new too: from shape to sound, and from sound to written blocks. Read it through, and within an hour you will know why Hangul looks the way it does.</p><p>Where an idea is not in the 1446 text but is Jo SanKu's own reading, from his book Hangul Jeongeum, the page says so. The full text is in that book.</p>"
  ]
 },
 {
  "id": "for-everyone",
  "t": [
   "모두를 위한 글자",
   "Letters for everyone"
  ],
  "s": [
   "말은 있는데 적을 글자가 없었다.",
   "People had a language, and no way to write it."
  ],
  "body": [
   "<p>세종은 책머리에 새 글자를 만든 까닭을 짧게 적었다. 우리말은 중국말과 달라 한자로는 통하지 않는다. 하고 싶은 말이 있어도 끝내 펴지 못하는 사람이 많다. 이를 가엾게 여겨 스물여덟 자를 새로 만드니, 누구나 쉽게 익혀 날마다 편히 쓰기 바란다.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#1590EA\">말</b><i>입으로 하는 말</i></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#E5322D\">글</b><i>눈으로 읽는 글</i></span></div></div><p>이 몇 줄에 글자의 설계 조건이 모두 들어 있다. 말과 맞을 것, 쉬울 것, 날마다 쓸 것, 그리고 누구나일 것.</p><p>책 끝에 정인지는 그 결과를 이렇게 전한다. 슬기로운 사람은 아침이 끝나기 전에 깨치고, 더딘 사람도 열흘이면 배운다. 바람 소리, 학의 울음, 닭 우는 소리, 개 짖는 소리까지 적을 수 있다.</p>",
   "<p>Sejong opens the book with a short reason. Our speech is not Chinese, and Chinese characters do not fit it. Many people have something to say and never get to say it. I feel for them, and have made twenty-eight new letters. I want everyone to learn them easily and use them comfortably every day.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#1590EA\">말</b><i>what we say</i></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#E5322D\">글</b><i>what we read</i></span></div></div><p>Those few lines hold the whole design brief. It must fit the language. It must be easy. It must be for daily use. And it must be for everyone.</p><p>At the end of the book the scholar Jeong In-ji reports the result. A quick person understands the letters before the morning is over, and a slow one learns them in ten days. Even the sound of wind, the cry of a crane, a rooster and a barking dog can be written.</p>"
  ]
 },
 {
  "id": "three-shapes",
  "t": [
   "하늘, 사람, 땅",
   "Sky, person, earth"
  ],
  "s": [
   "동그라미, 세모, 네모. 모든 것이 여기서 나온다.",
   "A circle, a triangle, a square. Everything starts here."
  ],
  "body": [
   "<p>해례본은 가운뎃소리 셋을 하늘, 땅, 사람에서 가져왔다고 또렷이 적는다. 둥근 점은 하늘, 누운 선은 땅, 선 선은 사람이다.</p><div class=\"jf\"><div><span class=\"jf-b\"><svg viewBox=\"0 0 100 100\" fill=\"#1590EA\"><circle cx=\"50\" cy=\"50\" r=\"42\"/></svg><i>하늘</i></span><span class=\"jf-b\"><svg viewBox=\"0 0 100 100\" fill=\"#12924A\"><path d=\"M50 8 94 92H6Z\"/></svg><i>사람</i></span><span class=\"jf-b\"><svg viewBox=\"0 0 100 100\" fill=\"#E5322D\"><rect x=\"10\" y=\"10\" width=\"80\" height=\"80\"/></svg><i>땅</i></span></div><div><span class=\"jf-b\"><svg viewBox=\"0 0 100 100\" fill=\"#1590EA\"><circle cx=\"50\" cy=\"50\" r=\"13\"/></svg><i>점</i></span><span class=\"jf-b\"><svg viewBox=\"0 0 100 100\" fill=\"#12924A\"><rect x=\"42\" y=\"4\" width=\"16\" height=\"92\"/></svg><i>세로선</i></span><span class=\"jf-b\"><svg viewBox=\"0 0 100 100\" fill=\"#E5322D\"><rect x=\"4\" y=\"42\" width=\"92\" height=\"16\"/></svg><i>가로선</i></span></div></div><p>『한글정음』은 한 걸음 더 나아가 닿소리도 같은 셋으로 읽는다. ㅇ은 동그라미, ㅅ은 세모, ㅁ은 네모. 하늘, 사람, 땅을 도형으로 그린 것이 원세네이고, 그것을 더 간단히 줄인 것이 점, 세로선, 가로선이다. 이 이음은 해례본에 글로 적힌 것이 아니라 책 전체의 흐름에서 조산구가 읽어 낸 것이다.</p><p>이렇게 보면 외울 것이 셋으로 줄어든다. 나머지는 셋에서 자라난다.</p>",
   "<p>The 1446 book says plainly that three vowels come from sky, earth and person. The round dot is the sky. The lying line is the earth. The standing line is a person.</p><div class=\"jf\"><div><span class=\"jf-b\"><svg viewBox=\"0 0 100 100\" fill=\"#1590EA\"><circle cx=\"50\" cy=\"50\" r=\"42\"/></svg><i>sky</i></span><span class=\"jf-b\"><svg viewBox=\"0 0 100 100\" fill=\"#12924A\"><path d=\"M50 8 94 92H6Z\"/></svg><i>person</i></span><span class=\"jf-b\"><svg viewBox=\"0 0 100 100\" fill=\"#E5322D\"><rect x=\"10\" y=\"10\" width=\"80\" height=\"80\"/></svg><i>earth</i></span></div><div><span class=\"jf-b\"><svg viewBox=\"0 0 100 100\" fill=\"#1590EA\"><circle cx=\"50\" cy=\"50\" r=\"13\"/></svg><i>dot</i></span><span class=\"jf-b\"><svg viewBox=\"0 0 100 100\" fill=\"#12924A\"><rect x=\"42\" y=\"4\" width=\"16\" height=\"92\"/></svg><i>standing line</i></span><span class=\"jf-b\"><svg viewBox=\"0 0 100 100\" fill=\"#E5322D\"><rect x=\"4\" y=\"42\" width=\"92\" height=\"16\"/></svg><i>lying line</i></span></div></div><p>Hangul Jeongeum goes one step further and reads the consonants through the same three. ㅇ is the circle, ㅅ the triangle, ㅁ the square. Drawn as shapes, sky, person and earth are circle, triangle, square. Made simpler still, they are a dot, a standing line and a lying line. This link is not written in the 1446 text. It is Jo SanKu's reading of the book as a whole.</p><p>Seen this way, there are only three things to remember. The rest grows out of them.</p>"
  ]
 },
 {
  "id": "five-roots",
  "t": [
   "닿소리의 뿌리 다섯",
   "Five root consonants"
  ],
  "s": [
   "소리 내는 자리를 그대로 그렸다.",
   "Each one is a picture of where the sound is made."
  ],
  "body": [
   "<p>닿소리는 소리를 낼 때 입안 어딘가가 닿거나 좁아지는 소리다. 해례본은 그 자리를 다섯으로 나누고, 자리마다 대표 글자 하나를 그렸다.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#1590EA\">ㅇ</b><i>목구멍</i></span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅅ</b><i>이</i></span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅁ</b><i>입</i></span><span class=\"jf-b\"><b style=\"color:#F5B400\">ㄴ</b><i>혀끝</i></span><span class=\"jf-b\"><b style=\"color:#7A3CC8\">ㄱ</b><i>혀뿌리</i></span></div></div><p>ㅇ은 목구멍의 둥근 모양, ㅅ은 이의 뾰족한 모양, ㅁ은 입의 네모난 모양이다. 이 셋은 몸의 생김새를 그렸다.</p><p>ㄴ과 ㄱ은 움직임을 그렸다. ㄴ은 혀끝이 올라가 윗잇몸에 닿은 옆모습이고, ㄱ은 혀뿌리가 올라가 목구멍을 막은 옆모습이다. '느' 하고 소리 내며 혀를 느껴 보면 ㄴ이 보인다. '그' 하면 ㄱ이 보인다.</p><p>보이지 않는 입속을 그림으로 그려 글자로 삼은 것. 이것이 한글의 첫 번째 발명이다.</p>",
   "<p>A consonant is a sound made when some part of the mouth touches or narrows. The 1446 book finds five such places and draws one letter for each.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#1590EA\">ㅇ</b><i>throat</i></span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅅ</b><i>tooth</i></span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅁ</b><i>mouth</i></span><span class=\"jf-b\"><b style=\"color:#F5B400\">ㄴ</b><i>tongue tip</i></span><span class=\"jf-b\"><b style=\"color:#7A3CC8\">ㄱ</b><i>back of tongue</i></span></div></div><p>ㅇ is the round throat, ㅅ the pointed tooth, ㅁ the square mouth. These three draw a part of the body.</p><p>ㄴ and ㄱ draw a movement. ㄴ is the tongue from the side, its tip raised to the gum. ㄱ is the tongue from the side, its back raised to close the throat. Say “neu” slowly and feel your tongue: that is ㄴ. Say “geu”: that is ㄱ.</p><p>To draw the inside of the mouth, which nobody can see, and use the drawing as a letter: that is the first invention of Hangul.</p>"
  ]
 },
 {
  "id": "one-more-stroke",
  "t": [
   "선 하나를 더하면",
   "Add one stroke"
  ],
  "s": [
   "소리가 세지면 획이 는다.",
   "A stronger sound gets another stroke."
  ],
  "body": [
   "<p>뿌리 다섯에 획을 더하면 나머지 닿소리가 나온다. 아무 데나 더한 것이 아니다. 해례본은 ㅋ은 ㄱ보다 소리가 조금 세게 나므로 획을 더했다고 적는다.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#1590EA\">ㅇ</b></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#1590EA\">ㅎ</b></span></div><div><span class=\"jf-b\"><b style=\"color:#12924A\">ㅅ</b></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅈ</b></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅊ</b></span></div><div><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅁ</b></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅂ</b></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅍ</b></span></div><div><span class=\"jf-b\"><b style=\"color:#F5B400\">ㄴ</b></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#F5B400\">ㄷ</b></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#F5B400\">ㅌ</b></span></div><div><span class=\"jf-b\"><b style=\"color:#7A3CC8\">ㄱ</b></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#7A3CC8\">ㅋ</b></span></div></div><p>ㄴ에서 ㄷ, ㄷ에서 ㅌ. ㅁ에서 ㅂ, ㅂ에서 ㅍ. ㅅ에서 ㅈ, ㅈ에서 ㅊ. ㅇ에서 ㅎ. 같은 줄의 글자는 입안의 같은 자리에서 나고, 획이 많을수록 세다. 그래서 모양이 닮은 글자는 소리도 닮았다.</p><p>로마자의 k와 g는 소리가 가깝지만 모양에는 아무 사이가 없다. 한글의 ㄱ과 ㅋ은 한눈에 식구로 보인다. 글자의 생김새에 소리의 성질을 담은 것, 이것이 두 번째 발명이다.</p><p>ㄹ은 예외다. 혀의 모양을 따라 ㄴ 식구에 들지만, 획이 는 것이 센 소리를 뜻하지는 않는다. 해례본도 이 점을 따로 적어 두었다.</p>",
   "<p>Add strokes to the five roots and the other consonants appear. The strokes are not decoration. The 1446 book explains that ㅋ sounds a little stronger than ㄱ, and so it gets a stroke.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#1590EA\">ㅇ</b></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#1590EA\">ㅎ</b></span></div><div><span class=\"jf-b\"><b style=\"color:#12924A\">ㅅ</b></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅈ</b></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅊ</b></span></div><div><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅁ</b></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅂ</b></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅍ</b></span></div><div><span class=\"jf-b\"><b style=\"color:#F5B400\">ㄴ</b></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#F5B400\">ㄷ</b></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#F5B400\">ㅌ</b></span></div><div><span class=\"jf-b\"><b style=\"color:#7A3CC8\">ㄱ</b></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#7A3CC8\">ㅋ</b></span></div></div><p>ㄴ to ㄷ to ㅌ. ㅁ to ㅂ to ㅍ. ㅅ to ㅈ to ㅊ. ㅇ to ㅎ. Letters in one row are made in the same place in the mouth, and more strokes mean a stronger sound. So letters that look alike sound alike.</p><p>In the Roman alphabet, k and g are close in sound and have nothing in common in shape. ㄱ and ㅋ look like family at a glance. Putting the nature of the sound into the look of the letter is the second invention.</p><p>ㄹ is an exception. It belongs with ㄴ because it is a tongue sound, but its extra strokes do not mean extra strength. The 1446 book says so too.</p>"
  ]
 },
 {
  "id": "side-by-side",
  "t": [
   "나란히 쓰면",
   "Write it twice"
  ],
  "s": [
   "같은 글자 둘이면 단단한 소리.",
   "Two of the same letter make a tense sound."
  ],
  "body": [
   "<p>새 소리가 필요할 때 새 글자를 만들지 않았다. 있는 글자를 나란히 썼다. ㄱ 둘이면 ㄲ, ㄷ 둘이면 ㄸ이다.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#7A3CC8\">ㄱ</b></span><span class=\"jf-op\">+</span><span class=\"jf-b\"><b style=\"color:#7A3CC8\">ㄱ</b></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#7A3CC8\">ㄲ</b></span></div><div><span class=\"jf-b\"><b style=\"color:#7A3CC8\">ㄲ</b></span><span class=\"jf-b\"><b style=\"color:#F5B400\">ㄸ</b></span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅃ</b></span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅆ</b></span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅉ</b></span></div></div><p>'가, 카, 까'를 손바닥을 입 앞에 대고 말해 보자. '카'는 바람이 세게 나오고, '까'는 바람이 거의 없이 목이 조인다. 획을 더한 ㅋ과 나란히 쓴 ㄲ은 ㄱ에서 서로 다른 쪽으로 간 소리다.</p><p>적은 재료로 많은 것을 만드는 것. 한글 설계의 버릇이다.</p>",
   "<p>When another sound was needed, no new letter was drawn. Two old ones were set side by side. Two ㄱ make ㄲ, two ㄷ make ㄸ.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#7A3CC8\">ㄱ</b></span><span class=\"jf-op\">+</span><span class=\"jf-b\"><b style=\"color:#7A3CC8\">ㄱ</b></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#7A3CC8\">ㄲ</b></span></div><div><span class=\"jf-b\"><b style=\"color:#7A3CC8\">ㄲ</b></span><span class=\"jf-b\"><b style=\"color:#F5B400\">ㄸ</b></span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅃ</b></span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅆ</b></span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅉ</b></span></div></div><p>Hold your palm in front of your mouth and say ga, ka, kka. Ka sends out a strong puff. Kka sends almost none, and the throat tightens. ㅋ with its stroke and ㄲ with its twin are two different ways to move away from ㄱ.</p><p>Make a lot from a little. That is the habit of the whole design.</p>"
  ]
 },
 {
  "id": "three-vowels",
  "t": [
   "홀소리의 씨앗 셋",
   "Three seed vowels"
  ],
  "s": [
   "점 하나, 누운 선, 선 선.",
   "A dot, a lying line, a standing line."
  ],
  "body": [
   "<p>홀소리는 입안 어디에도 닿지 않고 홀로 울리는 소리다. 닿은 자리가 없으니 그릴 자리도 없다. 그래서 몸이 아니라 세상을 그렸다.</p><div class=\"jf\"><div><span class=\"jf-b\"><svg viewBox=\"0 0 100 100\" fill=\"#1590EA\"><circle cx=\"50\" cy=\"50\" r=\"13\"/></svg><i>하늘 ㆍ</i></span><span class=\"jf-b\"><svg viewBox=\"0 0 100 100\" fill=\"#E5322D\"><rect x=\"4\" y=\"42\" width=\"92\" height=\"16\"/></svg><i>땅 ㅡ</i></span><span class=\"jf-b\"><svg viewBox=\"0 0 100 100\" fill=\"#12924A\"><rect x=\"42\" y=\"4\" width=\"16\" height=\"92\"/></svg><i>사람 ㅣ</i></span></div></div><p>해례본은 세 소리의 깊이를 이렇게 나눈다. ㆍ는 혀가 오그라들어 소리가 깊고, ㅡ는 혀가 조금 오그라들어 깊지도 얕지도 않으며, ㅣ는 혀가 오그라들지 않아 얕다. 하늘이 먼저 열리고, 땅이 열리고, 사람이 났다는 옛 생각의 차례와 같다.</p><p>ㅡ와 ㅣ는 오늘도 그대로 쓴다. ㆍ는 홀로 쓰는 일은 없어졌지만 다른 홀소리 여덟 안에 모두 들어 있다.</p>",
   "<p>A vowel rings by itself, touching nothing in the mouth. With no point of contact there is nothing to draw. So the makers drew the world instead of the body.</p><div class=\"jf\"><div><span class=\"jf-b\"><svg viewBox=\"0 0 100 100\" fill=\"#1590EA\"><circle cx=\"50\" cy=\"50\" r=\"13\"/></svg><i>sky ㆍ</i></span><span class=\"jf-b\"><svg viewBox=\"0 0 100 100\" fill=\"#E5322D\"><rect x=\"4\" y=\"42\" width=\"92\" height=\"16\"/></svg><i>earth ㅡ</i></span><span class=\"jf-b\"><svg viewBox=\"0 0 100 100\" fill=\"#12924A\"><rect x=\"42\" y=\"4\" width=\"16\" height=\"92\"/></svg><i>person ㅣ</i></span></div></div><p>The 1446 book sorts the three by depth. For ㆍ the tongue draws back and the sound is deep. For ㅡ it draws back a little, neither deep nor shallow. For ㅣ it does not draw back, and the sound is shallow. That is also the order in an old account of the world: the sky opened first, then the earth, and then people were born.</p><p>ㅡ and ㅣ are used today just as they were. ㆍ no longer stands alone in standard spelling, but it lives inside eight other vowels.</p>"
  ]
 },
 {
  "id": "eight-vowels",
  "t": [
   "점의 자리가 소리를 바꾼다",
   "Where the dot goes"
  ],
  "s": [
   "위와 오른쪽은 밝고, 아래와 왼쪽은 어둡다.",
   "Above and right are bright. Below and left are dark."
  ],
  "body": [
   "<p>하늘의 점이 땅이나 사람을 만나면 홀소리가 된다. 땅 위에 점이 있으면 ㅗ, 아래에 있으면 ㅜ. 사람의 오른쪽에 점이 있으면 ㅏ, 왼쪽에 있으면 ㅓ. 오늘 우리가 짧은 획으로 쓰는 것은 본디 둥근 점이었다.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅗ</b></span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅏ</b></span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅛ</b></span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅑ</b></span></div><div><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅜ</b></span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅓ</b></span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅠ</b></span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅕ</b></span></div></div><p>점이 둘이면 앞에 'ㅣ'가 살짝 붙어 시작한다. 오는 요가 되고, 아는 야가 된다.</p><p>위와 오른쪽에 점이 있는 ㅗ, ㅏ는 밝은 소리, 아래와 왼쪽에 있는 ㅜ, ㅓ는 어두운 소리다. 퐁당과 풍덩, 반짝과 번쩍을 견주어 보자. 점을 옮겼을 뿐인데 작은 돌이 바위가 되고, 별빛이 번개가 된다.</p><p>점 하나와 선 둘로 홀소리를 모두 만든 것. 이것이 세 번째 발명이다.</p>",
   "<p>When the dot of the sky meets the earth or a person, it makes a vowel. A dot above the earth is ㅗ, below it ㅜ. A dot to the right of the person is ㅏ, to the left ㅓ. What we write today as a short stroke was once a round dot.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅗ</b></span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅏ</b></span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅛ</b></span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅑ</b></span></div><div><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅜ</b></span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅓ</b></span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅠ</b></span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅕ</b></span></div></div><p>Two dots mean the sound starts with a quick ee. O becomes yo, and a becomes ya.</p><p>ㅗ and ㅏ, with the dot above or to the right, are bright. ㅜ and ㅓ, with the dot below or to the left, are dark. Compare pongdang, a pebble dropping into water, with pungdeong, something heavy. Or banjjak, a twinkle, with beonjjeok, a flash. Move the dot, and a pebble becomes a boulder.</p><p>To make every vowel out of one dot and two lines: that is the third invention.</p>"
  ]
 },
 {
  "id": "blocks",
  "t": [
   "첫소리, 가운뎃소리, 끝소리",
   "First, middle, last"
  ],
  "s": [
   "낱자를 모아 소리 한 덩이로.",
   "Letters gather into one block of sound."
  ],
  "body": [
   "<p>한글은 낱자를 한 줄로 늘어놓지 않고, 한 번에 내는 소리만큼 네모나게 모아 쓴다. 해례본은 첫소리, 가운뎃소리, 끝소리 셋이 모여야 글자를 이룬다고 적는다.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#1590EA\">ㅎ</b><i>첫소리</i></span><span class=\"jf-op\">+</span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅏ</b><i>가운뎃소리</i></span><span class=\"jf-op\">+</span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㄴ</b><i>끝소리</i></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#15151a\">한</b><i>han</i></span></div></div><p>놓는 자리도 모양이 정한다. 누운 홀소리 ㅗ, ㅜ, ㅡ는 첫소리 아래에, 선 홀소리 ㅏ, ㅓ, ㅣ는 첫소리 오른쪽에 온다. 끝소리는 맨 밑이다. 땅은 아래에 눕고, 사람은 곁에 선다고 생각하면 잊지 않는다.</p><p>그래서 한글은 낱자로는 소리 하나하나를 적고, 글자로는 말의 박자를 보여 준다. 눈으로 세면 몇 마디인지 바로 보인다.</p>",
   "<p>Hangul does not string its letters in a line. It gathers them into a square, one square for each beat of sound. The 1446 book says a written block is made when first, middle and last come together.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#1590EA\">ㅎ</b><i>first</i></span><span class=\"jf-op\">+</span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅏ</b><i>middle</i></span><span class=\"jf-op\">+</span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㄴ</b><i>last</i></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#15151a\">한</b><i>han</i></span></div></div><p>The shape tells you where to put it. Lying vowels such as ㅗ, ㅜ and ㅡ go under the first sound. Standing vowels such as ㅏ, ㅓ and ㅣ go to its right. The last sound goes at the bottom. Think of the earth lying below and a person standing beside you, and you will not forget.</p><p>So Hangul does two jobs at once. Its letters write single sounds, and its blocks show the beat of speech. Count the squares and you know how many syllables there are.</p>"
  ]
 },
 {
  "id": "last-is-first",
  "t": [
   "끝은 다시 처음",
   "The end is the beginning"
  ],
  "s": [
   "끝소리 글자를 따로 만들지 않았다.",
   "No new letters were made for final sounds."
  ],
  "body": [
   "<p>글자를 첫소리, 가운뎃소리, 끝소리로 나누었으니 글자도 세 벌이 필요할 것 같다. 해례본의 답은 한 줄이다. 끝소리에는 첫소리 글자를 다시 쓴다.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#1590EA\">ㄱ</b><i>처음에</i></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#15151a\">각</b><i>gak</i></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㄱ</b><i>끝에</i></span></div></div><p>소리를 깊이 들었기에 할 수 있던 결정이다. '각'의 처음 소리와 끝 소리는 귀에 꽤 다르게 들린다. 만든 이들은 둘이 같은 소리의 다른 얼굴임을 알아보았다.</p><p>해례본은 끝소리는 여덟 글자면 넉넉하다고도 했다. 오늘은 잎, 꽃, 부엌처럼 본디 글자를 살려 적는다. 적을 때는 여럿이어도 소리 날 때는 일곱으로 모인다. 잎은 입으로, 꽃은 꼳으로 들린다.</p>",
   "<p>If a block has a first, a middle and a last sound, you might expect three sets of letters. The 1446 book answers in one line: for the last sound, use the first-sound letters again.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#1590EA\">ㄱ</b><i>first</i></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#15151a\">각</b><i>gak</i></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㄱ</b><i>last</i></span></div></div><p>It took careful listening to decide this. The first and last sounds of gak are quite different to the ear. The makers heard that they were two faces of one sound.</p><p>The book adds that eight letters are enough for final sounds. Today we keep the original letter, as in 잎, 꽃 and 부엌. Many can be written there, but only seven sounds are heard: 잎 sounds like 입, and 꽃 like 꼳.</p>"
  ]
 },
 {
  "id": "names",
  "t": [
   "그익, 느인, 드읻",
   "Geu-ik, neu-in, deu-it"
  ],
  "s": [
   "이름 안에 첫소리와 끝소리가 다 있다.",
   "A name that holds both of its sounds."
  ],
  "body": [
   "<p>기역, 니은, 디귿. 오늘 쓰는 이름은 해례본에 나오지 않는다. 1527년 최세진의 『훈몽자회』에서 한자로 소리를 적은 데서 왔다. '윽', '읃', '읏'에 맞는 한자가 없어 기역, 디귿, 시옷만 다른 꼴이 되었고, 그 불규칙이 오백 년을 이어 왔다.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#7A3CC8\">ㄱ</b><i>그익</i></span><span class=\"jf-b\"><b style=\"color:#F5B400\">ㄴ</b><i>느인</i></span><span class=\"jf-b\"><b style=\"color:#F5B400\">ㄷ</b><i>드읻</i></span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅁ</b><i>므임</i></span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅅ</b><i>스잇</i></span><span class=\"jf-b\"><b style=\"color:#1590EA\">ㅇ</b><i>으잉</i></span></div></div><p>『한글정음』은 소리에서 바로 이름을 짓자고 내놓는다. 그익, 느인, 드읻, 르일, 므임, 브입, 스잇, 으잉. 앞은 첫소리로 쓸 때의 소리에 ㅡ를 붙인 것이고, 뒤는 끝소리로 쓸 때의 소리를 ㅣ 아래에 받친 것이다. 땅 ㅡ와 사람 ㅣ가 이름마다 함께 들어간다.</p><p>규칙이 하나뿐이라 외울 것이 없다. 이름을 부르면 그 글자가 처음에서 내는 소리와 끝에서 내는 소리를 함께 말하게 된다. 학교에서 쓰는 표준 이름은 여전히 기역, 니은이므로, 둘을 함께 알아 두면 좋다.</p>",
   "<p>Giyeok, nieun, digeut. The names used today are not in the 1446 book. They go back to Choe Sejin's primer of 1527, which spelled the sounds with Chinese characters. No character fitted euk, eut or eus, so giyeok, digeut and siot came out irregular, and have stayed irregular for five hundred years.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#7A3CC8\">ㄱ</b><i>geu-ik</i></span><span class=\"jf-b\"><b style=\"color:#F5B400\">ㄴ</b><i>neu-in</i></span><span class=\"jf-b\"><b style=\"color:#F5B400\">ㄷ</b><i>deu-it</i></span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅁ</b><i>meu-im</i></span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅅ</b><i>seu-it</i></span><span class=\"jf-b\"><b style=\"color:#1590EA\">ㅇ</b><i>eu-ing</i></span></div></div><p>Hangul Jeongeum proposes names taken straight from the sounds: geu-ik, neu-in, deu-it, reu-il, meu-im, beu-ip, seu-it, eu-ing. The first half is the letter's sound at the start of a block, with ㅡ added. The second half is its sound at the end of a block, under ㅣ. The earth ㅡ and the person ㅣ are both inside every name.</p><p>There is one rule and nothing to memorise. Say the name, and you have said how the letter sounds at the start and at the end. Schools in Korea still use giyeok and nieun, so it helps to know both.</p>"
  ]
 },
 {
  "id": "four-lost",
  "t": [
   "쉬고 있는 네 글자",
   "Four letters at rest"
  ],
  "s": [
   "스물여덟에서 스물넷으로.",
   "From twenty-eight to twenty-four."
  ],
  "body": [
   "<p>처음 만든 글자는 스물여덟, 오늘 쓰는 기본 글자는 스물넷이다. 말소리가 바뀌면서 넷이 차례로 쉬게 되었다.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#1590EA\">ㆍ</b><i>하늘아</i></span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅿ</b><i>여린 ㅅ</i></span><span class=\"jf-b\"><b style=\"color:#1590EA\">ㆁ</b><i>꼭지 이응</i></span><span class=\"jf-b\"><b style=\"color:#1590EA\">ㆆ</b><i>여린 히읗</i></span></div></div><p>ㅿ은 z에 가까운 소리로, 아우를 '아ᅀᆞ'로 적던 글자다. ㆁ은 끝소리의 울리는 이응이었는데 ㅇ과 모양이 합쳐졌다. ㆆ은 목을 살짝 막았다 여는 소리로 가장 먼저 쓰이지 않았다. ㆍ는 가장 오래 남아 1933년 맞춤법에서 빠졌고, 제주말에는 지금도 그 소리가 살아 있다.</p><p>버려진 것이 아니라 쉬는 것이다. 모두 유니코드에 자리가 있어 지금도 쓸 수 있다. 세계의 여러 소리를 한글로 적으려 할 때 다시 부를 수 있는 글자들이다.</p>",
   "<p>Twenty-eight letters were made, and twenty-four basic ones are used now. As the spoken language changed, four of them came to rest.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#1590EA\">ㆍ</b><i>the dot</i></span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅿ</b><i>soft ㅅ</i></span><span class=\"jf-b\"><b style=\"color:#1590EA\">ㆁ</b><i>ㅇ with a stem</i></span><span class=\"jf-b\"><b style=\"color:#1590EA\">ㆆ</b><i>light ㅎ</i></span></div></div><p>ㅿ was close to z, and once wrote the old word for a younger sibling. ㆁ was the ringing ng at the end of a block, and its shape merged with ㅇ. ㆆ, a light catch in the throat, fell out of use first. ㆍ lasted longest. It was dropped from standard spelling in 1933, and its sound is still alive in the speech of Jeju.</p><p>They are resting, not lost. All four have a place in Unicode and can be typed today. They are ready to be called back whenever someone wants to write the sounds of other languages in Hangul.</p>"
  ]
 },
 {
  "id": "seasons",
  "t": [
   "소리와 계절",
   "Sounds and seasons"
  ],
  "s": [
   "만든 이들은 소리에서 자연을 보았다.",
   "The makers heard nature in the sounds."
  ],
  "body": [
   "<p>해례본의 첫 문장은 글자가 아니라 세상 이야기다. 하늘과 땅의 이치는 하나의 음양과 오행뿐이며, 사람의 소리에도 그 이치가 있다고 한다. 15세기 학자들이 세상을 설명하던 말이다.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#7A3CC8\">ㄱ</b><i>봄 · 나무</i></span><span class=\"jf-b\"><b style=\"color:#F5B400\">ㄴ</b><i>여름 · 불</i></span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅁ</b><i>늦여름 · 흙</i></span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅅ</b><i>가을 · 쇠</i></span><span class=\"jf-b\"><b style=\"color:#1590EA\">ㅇ</b><i>겨울 · 물</i></span></div></div><p>다섯 자리의 소리는 다섯 움직임과 짝을 이룬다. 목구멍은 깊고 젖어 물이고 겨울이다. 어금니 쪽 소리는 나무이고 봄, 혀는 날래게 움직여 불이고 여름, 이는 단단해 쇠이고 가을, 입술은 모두를 머금어 흙이다. 『한글정음』은 이 어둠과 밝음과 이음을 밝이어, 다섯 움직임을 다움이라 부른다.</p><p>오늘의 소리 과학은 이것 없이도 한글을 설명한다. 그래도 남겨 둘 까닭이 있다. 글자를 그저 부호로 여기지 않고, 사람의 목소리를 자연의 일부로 들은 마음이 여기 있기 때문이다.</p>",
   "<p>The explanations in the 1446 book begin with the world, not with letters. Everything in heaven and earth follows one pattern of dark and bright and five movements, they say, and so does the human voice. That was how scholars of the fifteenth century explained the world.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#7A3CC8\">ㄱ</b><i>spring · wood</i></span><span class=\"jf-b\"><b style=\"color:#F5B400\">ㄴ</b><i>summer · fire</i></span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅁ</b><i>late summer · earth</i></span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅅ</b><i>autumn · metal</i></span><span class=\"jf-b\"><b style=\"color:#1590EA\">ㅇ</b><i>winter · water</i></span></div></div><p>The five places of sound pair up with the five movements. The throat is deep and wet: water, winter. The sounds at the back of the mouth are wood, spring. The tongue is quick: fire, summer. The teeth are hard: metal, autumn. The lips hold everything: earth. Hangul Jeongeum gives these old ideas native Korean names, balgieo for dark, bright and what joins them, and daum for the five movements.</p><p>Modern phonetics explains Hangul without any of this. There is still a reason to keep it. It shows people who did not think of letters as mere signs, and who heard the human voice as part of nature.</p>"
  ]
 },
 {
  "id": "next",
  "t": [
   "다음 육백 년",
   "The next six hundred years"
  ],
  "s": [
   "원리로 만든 글자는 새 도구에도 맞는다.",
   "Letters built on a principle fit new tools."
  ],
  "body": [
   "<p>휴대폰의 천지인 자판은 단추 셋, ㅣ, ㆍ, ㅡ로 모든 홀소리를 친다. 1446년의 설계가 오백 년 뒤 작은 단추판에 그대로 들어맞았다.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#12924A\">ㅣ</b></span><span class=\"jf-b\"><b style=\"color:#1590EA\">ㆍ</b></span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅡ</b></span></div><div><span class=\"jf-b\"><b style=\"color:#12924A\">ㅣ</b></span><span class=\"jf-op\">+</span><span class=\"jf-b\"><b style=\"color:#1590EA\">ㆍ</b></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅏ</b></span></div></div><p>첫소리 열아홉, 가운뎃소리 스물하나, 끝소리 자리 스물여덟. 곱하면 11,172자다. 오늘의 낱자만으로 만들 수 있는 글자가 그만큼이고, 컴퓨터는 이 곱셈 하나로 한글을 모두 그려 낸다.</p><p>원리를 아는 사람은 글자를 외우지 않고 만들어 쓴다. 동그라미, 세모, 네모에서 시작해 여기까지 왔다면 이미 그렇게 하고 있는 것이다. 이제 읽고, 쓰고, 새로운 것을 지을 차례다.</p>",
   "<p>The Cheonjiin keypad on Korean phones types every vowel with three keys: ㅣ, ㆍ and ㅡ. A design from 1446 fitted a tiny keypad more than five hundred years later, without a change.</p><div class=\"jf\"><div><span class=\"jf-b\"><b style=\"color:#12924A\">ㅣ</b></span><span class=\"jf-b\"><b style=\"color:#1590EA\">ㆍ</b></span><span class=\"jf-b\"><b style=\"color:#E5322D\">ㅡ</b></span></div><div><span class=\"jf-b\"><b style=\"color:#12924A\">ㅣ</b></span><span class=\"jf-op\">+</span><span class=\"jf-b\"><b style=\"color:#1590EA\">ㆍ</b></span><span class=\"jf-op\">→</span><span class=\"jf-b\"><b style=\"color:#12924A\">ㅏ</b></span></div></div><p>Nineteen first sounds, twenty-one middle sounds, twenty-eight choices for the end. Multiply them and you get 11,172 blocks. That is how many today's letters can make, and a computer can find any of them with one line of arithmetic.</p><p>Someone who knows the principle does not memorise letters. They build them. If you started from a circle, a triangle and a square and came this far, you are already doing it. Now it is your turn to read, to write, and to make something new.</p>"
  ]
 }
];
