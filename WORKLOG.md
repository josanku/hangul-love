# WORKLOG — hangul.love

## 2027-01-02 토틀리즈 글꼴 섞기, 낱말마다
- 사용자: "글자가 아니고 단어, 워드 단위로 폰트가 달라지게." 글꼴 섞기에 '낱말마다'(`mf:3`)를 더함. 단추 차례는 `MO`, 저장된 링크의 값(0, 1, 2)은 그대로. 낱말은 빈칸과 줄바꿈으로 나누고, 글꼴 한 벌을 다 쓸 때까지 되풀이하지 않음. 보기 모음에 '낱말마다 다른 글꼴'(samples/lists.ts byWord).

## 2027-01-02 저녁: 59 Seconds 새 화면, 한글정음 2.0, 토틀리즈 한 글자 여러 모습
- 59seconds.kr은 `/`(영어)와 `/ko`(한국어)로 바로 열림(`next.config.ts`의 beforeFiles). hangul.love/59도 그대로. 대표 주소(canonical)는 59seconds.kr이라 사이트맵에서는 뺌.
- 59한글 화면은 이제 `public/59/index.html`과 `ko.html`을 바로 고친다(`put59.mjs`는 7판까지의 방법). 소리는 `public/59/snd/u<유니코드>.mp3`, 이름 소리는 끝에 n. 합성 목소리.
- 의견과 투표: `/api/59/talk`, 목록은 `src/lib/talk59.ts`와 화면의 `IDEAS`, `TG` 두 곳. 운영자 화면에서 읽음.
- 한글정음 2.0: `/jeongeum`, 글은 `src/lib/jeongeum.ts`의 `PARTS`. 한 편을 더하면 차례, 주소, 사이트맵이 따라옴.
- 토틀리즈 `/totlliz/one` '한 글자, 여러 모습': 사용자 "글자 하나 넣으면 여러 가지로 하게 하는 것". 글꼴이 저마다 다른 스물다섯 장, 다시 섞기, 한 장으로 저장.
- 장점 영상 '세상에 하나뿐인 글자'(`film/only-ko`, `only-en`)를 소개와 영상에 넣음.

## 2027-01-02 다른 주소 연결
- 59seconds.kr은 `/59`, onsul.ai는 `/onsul`, onsul.kr은 onsul.ai, hansul.ai는 wehome.me/svc/hansul로 보냄. 1234.net은 `public/1234/index.html`(준비 중)만 보임. 모두 `next.config.ts`의 `on(주소)`.
- 59한글은 59seconds.kr에서도 순위표, 사진 읽기, 진짜 거리 사진이 되게 함(`put59.mjs`가 이어 줌). 가입을 열 때는 `join59.ts`의 `SITE59`도 함께 볼 것.

## 2027-01-02 토틀리즈 맨 위 메뉴, 모두의 글자 보기
- 사용자: "새해 인사 쓰기, 생일 축하 쓰기 … 링크를 써보기 옆에다 주르륵 써줘." `SubNav.tsx` 첫 줄은 '써 보기'와 `THEMES`, 다음 줄은 작은 글씨로 나머지. `THEMES`에 더하면 메뉴에도 나옴.
- "다른 문자 써보기는 그냥 소개에 … 맨 위에 하지 말고." 소개 화면 안의 링크로 옮김. 주소는 그대로.
- '모두의 글자' 보기 여섯 점은 실제로 올린 글이고, `paths.ts`의 `EXAMPLES`에 적힌 것만 '보기' 표시가 붙고 사람들이 올린 글자 뒤에 나옴. 지울 때는 운영자 화면에서 지우고 이 목록에서도 뺌.

## 2027-01-02 노래 속 한글, 59한글 2판
- 59한글 7판, 진짜 거리에서 읽기(`/59#real`, `/59/ko#real`, 거리마다 `#street=hongdae` 등): 위키미디어 공용 사진 네 장(CC BY, CC BY-SA, 얼굴과 차 번호 흐리게, 사진 밑에 출처)은 `public/59/real/v1/`. 사진을 바꿀 때는 v2 폴더. `put59.mjs`가 첫 화면 거리 사진의 주소를 바로잡음. 서버 코드와 AI 비용 없음.
- 59한글 6판, 사진 찍어 한글 읽기(`/59#eye`, `/59/ko#eye`): 눈 파일은 `public/59/eye/v1/`(오래 기억하게 함. 바꿀 때는 v2 폴더를 새로 만들고 화면의 `EYED` 주소를 고침). 사진은 방문자 기기 안에서만 읽음. 고른 낱말만 위키백과와 위키낱말사전에 물어봄. AI 비용, 서버 코드, 환경 변수 없음. 글자 읽는 모형은 PaddleOCR(Apache 2.0), ONNX Runtime Web(MIT, 공식 배포본과 같음을 확인).
- 59한글 5판, 가입(아직 닫혀 있음): `src/lib/join59.ts`, `/api/59/{me,save,join,mail,daily}`, `/59/privacy`. 구글, 애플, 페이스북, X, 디스코드, 라인, 카카오, 이메일, 휴대폰. `JOIN59_SECRET`과 방법마다의 열쇠가 Vercel에 있을 때만 보인다. 열쇠는 사용자가 개인정보 책임자를 정한 뒤 직접 넣는다. 책임자 이름은 `privacy/page.tsx`의 `WHO`. `vercel.json`의 하루 한 번 일은 `CRON_SECRET`이 없으면 401로 끝난다.
- `/59/films#songs` '노래 속 한글': 가수 아래에 곡별로 놓음. 새 곡은 `public/59/song-<가수>-<곡>-{ko,en}-{wide,tall}.mp4/.jpg`를 넣고 `films/View.tsx`의 `SONGS`, `seo.ts`의 `FILMS_59`, `admin/FilmTalks.tsx`의 `NAMES`에 한 줄씩. 트레저 〈난리나〉, 코르티스 〈REDRED〉.
- `/59/films#dramas` '드라마 말로 한글 익히기': `DRAMAS`에 한 줄. 『천천히 강렬하게』(`drama-tantara-*`), 『김부장』(`drama-agentkim-*`), 영화 『기생충』(`drama-parasite-*`, `on`을 비우면 영화). 드라마 사진과 로고를 붙이지 않고 '관계없음' 문구를 둠.
- 가수 이름은 어느 노래인지 알리는 데만 씀. 곁에 위홈 로고, 예약, 할인 안내를 두지 않고, 사진과 가사도 쓰지 않음. '관계없음' 문구를 둠.
- 59한글 4판(배지, 진도 그래프, 하루 알림, 순위, 자랑하기). 순위표는 `src/lib/rank59.ts`, `/api/59/rank`, 운영자 화면 '59한글 순위'. 저장하는 것은 별명, 시간, 언어, 날짜, 기기 열쇠의 해시뿐. 기록은 방문자 기기가 보내므로 꾸밀 수 있음: 상품을 걸기 전에 서버에서 재는 방식으로 바꿀 것.
- 영상 아래 시험 단추: `#read=…`, `#test=…` (`Tests`).
- `/59/films#arirang` 아리랑(긴 판 `arirang-*`, 짧은 판 `arirang-short-*`은 세로만. 휴대폰은 짧은 판 먼저, 컴퓨터는 긴 판 먼저)과 낱말 쉰아홉(`words59-*`).
- 59한글 2판: 레벨 테스트, 인증서(`#c=2.안나`), 아리랑, 드라마에서 들리는 말, 꼭 필요한 말과 고운 우리말 59, 달력 구독(`/59/59-letter-ko.ics` 등 네 파일, `next.config.ts`에서 text/calendar). 인증서의 이름은 # 뒤에만 있어 서버로 오지 않음.

## 2027-01-02 영상마다 의견 받기, 59초 한글 4편
- 사용자: "각각의 영상에 대해서 사람들의 피드백을 받아서 조정할 수 있게끔 피드백 시스템을 만들어."
- `ShareFilm`이 있는 모든 영상 아래에 좋아요와 '의견 남기기'(`components/FilmTalk.tsx`). 고르기 일곱 가지와 한 줄 의견. 이름과 연락처는 받지 않음. 공개되는 것은 좋아요 수뿐.
- 59한글 대문은 React가 아니라 `public/59/talk.js`가 같은 일을 함(`put59.mjs`가 이어 줌). `<figure><video src="/59/…">`이면 저절로 붙음. 고르는 말을 바꾸면 `src/lib/filmTalk.ts`와 함께 고칠 것.
- 새 영상: `public/59`, `public/totlliz/film`, `public/book-films`에 mp4를 넣으면 됨(`next.config.ts`가 빌드 때 목록을 만듦). 다른 폴더를 쓰면 그 목록에 더함. 운영자 화면의 이름은 `admin/FilmTalks.tsx`의 `NAMES`.
- 가로와 세로는 한 편으로 세고, 한국어판과 영어판은 따로 셈. 저장은 `hl:film:votes`, `hl:film:notes`. 한 사람이 같은 영상에 한 시간에 다섯 번까지.
- `/admin` '영상 의견': 의견이 다섯 건 이상이고 30%가 같은 말이면 고칠 것을 알려 줌.
- '거리에서 한글 찾기'를 4편으로 올림(`street-{ko,en}-{wide,tall}`).

## 2027-01-01 59한글 새 대문
- `/59`(영어)와 `/59/ko`(한국어)는 따로 만든 한 파일짜리 화면. `public/59/index.html`, `ko.html`을 `next.config.ts`의 rewrites로 그대로 내보냄. React로 다시 쓰지 않음.
- 새 판을 받으면 `node scripts/put59.mjs <사이트파일 폴더>`. 공통 서명(첫 화면에서만 보임), 방문 수, 주소가 언어를 정하는 것, `/59#films`와 `/59#slow`를 `/59/films`로 보내는 것만 더함. HTML을 손으로 고치지 않음.
- 전의 59초 화면은 `/59/films`(`src/app/59/films`)로 옮김. `/en/59`는 `/59`로 보냄. 메뉴 링크는 `front59(lang)`.
- `/59/about`은 새 소개 글(한국어 원문, 영어 옮김).
- "거리에서 한글 찾기" 영상은 시험 자리에만 있음. 4편으로 내는 것은 사용자 답을 기다림. 공식 메뉴에 올리는 놀이도 사용자가 정함.
- 실제 휴대폰에서는 아직 시험하지 않음(마이크, 녹화).

## 2027-01-01 검색과 AI 검색(SEO, GEO, AIO)
- 사용자: "이 모든 페이지에 GEO를 적용해봐. GEO, SEO, AIO." 제목, 설명, 미리보기 그림, schema.org 정보를 `src/lib/seo.ts` 한곳에 모음. 새 화면을 만들면 `PAGES`에 한 줄, `page.tsx`에서 `meta()`와 `<PageData>`, `src/app/en/[[...path]]/page.tsx`에 한 줄.
- 영어 주소 `/en/...`: 서버가 보내는 HTML부터 영어. 한국어 주소와 hreflang으로 서로 이음. 좋아요, 댓글, 방문 수는 두 주소가 함께 씀(`plain()`). 검색 로봇은 주소의 언어 그대로 봄(`firstLang()`).
- 화면마다 h1 하나. 도구가 먼저 나오는 화면은 눈에 안 보이는 제목(`.unseen`). 사이트맵과 `public/llms.txt`도 새로 씀.
- 나머지 12개 언어는 화면에서만 바뀌고 검색 주소는 따로 없음. IndexNow 알림은 사용자의 승낙 전이라 하지 않음.

## 2027-01-01 한국어 영상의 끝 로고
- 한국어 영상 28편(59초 8, 책 20)의 끝 로고를 여행살다로. 영어 영상은 K-LIVE 그대로.

## 2027-01-01 온슬과 한슬
- `/onsul`(`/hansul`도 이곳으로): 온슬(온 세상의 슬기, 인공지능과 슈퍼지능)을 앞에, 한슬(모두의 AI)을 뒤에. 사용자: "온슬이 제일 중요하지", "아름다운 한글로 다듬는 거". 밑줄 친 AI 말을 누르면 우리말로 바뀜. 14개 언어.
- 뜻은 hansul.wehome.me의 그림, 12월 15일 보도자료, 드라이브 '온슬 낱말 말모이'에서. 보도자료의 슬기샘은 온슬로, 슬기일꾼은 온슬이로 바뀜.

## 2027-01-01 ᄋᆞ시므 서명과 새 위홈 로고
- 모든 화면 맨 아래에 'ᄋᆞ시므 powered by 위홈'(`Signature.tsx`). 사용자: "위홈이 강조돼야 돼". ᄋᆞ시므는 hangulart.com/ahsimeu(영어 /en), 로고는 wehome.me로. 한글아트와 같은 모양(드라이브 ahsimeu-site-v2.zip).
- 위홈 로고(`WehomeLogo.tsx`, `public/wehome/logo-*.svg`): 한국어는 여행 살다, 그 밖은 K-LIVE. `/wehome` 맨 위에도. 영상 끝의 로고는 그대로 K-LIVE(이미 새 로고).

## 2027-01-01 갤러리, 많이 쓴 말, 낱말 더하기, 소개 넓히기
- 갤러리: 새로 올린 것/좋아요 많은 것(`/api/totlliz/posts?sort=likes`), 큰 그림, 카드마다 좋아요·공유하기·이어서 만들기. 차례 숫자는 좋아요가 1 이상일 때만. 좋아요는 한 주소에서 작품마다 1시간 5번까지.
- 많이 쓴 말: `Popular.tsx`, `/api/totlliz/popular?lang=`. `wrote`가 화면 언어별로 따로 셈(`K.wroteIn`, 같은 사람의 같은 말은 1시간에 한 번). 우리가 견본으로 내놓은 말은 3번, 그 밖의 말은 10번부터 공개(이름이 드러나지 않게). 욕설과 긴 숫자는 거름. 이 칸을 만들기 전의 기록은 쓰지 않음. 모자라면 "모으는 중"이라고 씀.
- 낱말: '모양으로 보는 말' 14개(빵, 옷 등, 그림을 그려 보고 고름), '하늘과 물' 12개, 고운 우리말 4개. 모양 설명은 "그렇게 보입니다"까지만. 말밑 이야기는 아님.
- 소개: '영문에서 세계의 문자로' 칸과 글. 영문 글꼴 수 45를 53으로 바로잡음.

## 2027-01-01 옛한글 쓰기
- 사용자: "복잡한 옛한글을 이걸로 표현하면 더 멋있을 것 같은데 ... 그런 메뉴를 하나 좀 어디다 넣어주면". `/totlliz/old`. '무엇을 써 볼까요?'의 한 칸. 보기(겹친 글자, 사라진 낱자, 하늘아, 옛 글월)는 한글 입력기의 `ime/examples.json`을 함께 씀. 그림 아래에 위홈 정음글꼴로 쓴 본디 글자, 뜻(14개 언어), 나온 곳.
- 직접 치는 칸은 한글 입력기의 글쇠와 글판(`createIme`, `Board`)을 그대로 씀. 쓴 글은 `tool().write()`로 맨 위 도구에 들어감. 도구의 글 칸에도 옛 낱자만 위홈 정음글꼴로 보이게 함(`OldK`, unicode-range).
- 옛 낱자의 영문 짝(내가 정한 것, 사용자 확인 전): ㅿ은 V 뒤집고 밑에 I, ㆁ은 O 위에 작은 I, ㆆ은 O 위에 누운 I, ㅸ ㅱ은 아래에 작은 O.

## 2027-01-01 다른 문자로 한글 써 보기, 풀체는 한글아트로
- 사용자: "여기에 다 올려주면 너무 복잡해." 토틀리즈 아래 메뉴에 '다른 문자로 써 보기' 하나만 두고 `/totlliz/scripts` 안에 모두 넣음: 가나, 아랍, 히브리, 태국, 타밀, 데바나가리, 캐나다 원주민, 유니코드 도형(단순한 판과 복잡한 판), 그리고 전에 있던 한자와 거꾸로(주소는 그대로).
- 목록은 `src/app/totlliz/scripts/list.ts`, 글자판은 `public/totlliz/scripts/<id>.html`(아티팩트에서 옮김: 저장 단추용 window.claude 대신과 ui.js만 더함), 영어 낱말은 `scripts/en.json`(ui.js의 data-more). 글자판 속 설명은 한국어와 영어, 나머지 언어는 영어로 보임. 글꼴 출처는 `scripts/LICENSES.txt`.
- 가나와 도형, 한자, 거꾸로 말고는 '실험판'. 그 글자를 쓰는 사람의 확인을 아직 받지 않음.
- 조산구 풀체는 hangulart.com/pulche로 옮김. 메뉴와 아래쪽 링크, `/pulche`(307 임시 이동). 되돌리려면 앞 커밋의 `src/app/pulche`, `public/pulche/index.html`.

## 2027-01-01 토틀리즈 영상 모음과 공유하기
- 사용자: "예, 다 넣어주세요." `/totlliz/films`(모음), `/totlliz/films/<id>`(영상마다 주소와 미리보기 그림). 목록은 `src/lib/films.ts` 한 곳이고, 새 영상은 `public/totlliz/film`에 mp4, jpg를 넣고 한 줄 더한다.
- 새 영상 일곱: 쇼츠 voice, names, pictures, twelve, 긴 영상 learn(3분 12초), day-wide, day-tall(1분 28초).
- `components/ShareFilm.tsx`: 공유하기 단추. 링크(X, 페이스북, 스레드, 라인, 네이버, WhatsApp, 복사)와 영상 파일(휴대폰은 앱으로 바로 보내기, 컴퓨터는 저장). 59초 한글과 『한글정음』 장별 영상에도 넣음. 그쪽은 링크가 그 화면 주소로 간다.
- SNS에 올리는 것은 나중에(사용자). `/art`에 hangulart.com/glism 링크.

## 2027-01-01 토틀리즈 메뉴 정리
- 사용자: "지금은 너무 헷갈려." 글을 쓰면 바로 바뀌는 도구가 `/totlliz`와 모든 주제 화면의 맨 위. '무엇을 써 볼까요?'와 보기, 이름 칸, 영상은 모두 그 아래(`ThemePage.tsx`).
- 도구에서는 그림, 글 칸, 공유, 저장만 먼저 보이고 글꼴·색·모양은 '글꼴·색·모양 바꾸기', 풀이와 한글표는 '영문 풀이와 한글표 보기'를 눌러 펼침. 보기 그림도 '그림 N장 보고 고르기'를 눌러야 나옴(`Looks`의 `open`, `onOpen`).
- 새해 인사 안내 상자는 사이트 첫 화면에만. 토틀리즈에서는 '무엇을 써 볼까요?'의 첫 칸. 겹치던 글 칸(`HangulKeys.tsx` 포함)은 없앰. 도구 안의 글 칸과 한글 자판을 씀.
- `tool.html`에 옛한글을 영문으로 쓰는 논리(`split`, `ol`)가 들어감. 전용 메뉴는 아직.

## 2027-01-01 59초 한글 2편, 3편
- `/59` 맨 위에 1편(`fast-`), 2편 읽기 연습(`read-`), 3편 따라 읽기(`along-`). 한국어판과 영어판, 가로와 세로.

## 2027-01-01 한글정음 전체 차례
- `/book/contents`: 본문과 부록의 작은 제목, 표, 그림 306개. 누르면 한글판(다른 언어에서는 영문판)의 그 쪽이 열리고, 오른쪽 작은 링크는 다른 판의 같은 내용. 찾기 칸, 한글아트는 작은 그림으로. 자료는 `src/lib/bookIndex.ts`.
- 쪽수는 이 사이트에 올린 판의 실제 쪽. 책에 인쇄된 차례는 부록에서 두 쪽쯤 앞선 번호라 그대로 쓰지 않음.
- `/book`의 단추와 목차 위, 넘겨보기의 목차에서 들어감. 영문판 부록의 시작 쪽 일곱 곳(`bookPages.ts`)을 바로잡음.

## 2027-01-01 토틀리즈: 모양 보고 고르기, 요즘 색 묶음, 바탕색
- `tool.html`의 '모양 보고 고르기': 쓴 글을 12장씩 그려 보여 주고 누르면 그대로 씀. 처음 24장은 `LK`에 정해 둔 것, 그다음은 `made()`가 섞음. 영문은 모두 같은 크기가 기본, 몇 장만 글자에 맞춰 조절. 바이라인과 아래 글 설정은 바꾸지 않음.
- 색 묶음 13가지(`NEW`, `S.col` 13~25)는 바탕색이 함께 옴. 차례가 링크에 남으므로 새 묶음은 맨 뒤에만 더하고 `route.ts`의 25와 `Wrote.tsx`의 이름도 늘림.
- 바탕색 `S.bg`(기본 흰색). 흰 바탕이 아니면 묻히는 색만 `see()`가 밝게 또는 어둡게 옮김. PNG, 짧은 주소, 미리보기, 영상에 모두 들어감. 예전 링크의 그림은 그대로.
- 타자기체 여덟 가지를 더해 글꼴 53가지(Ribbon, Inked, Worn, Faded, Old Timey, Thin Type, Wide Type, Courier Bold). 모두 SIL OFL, 출처는 `fonts/LICENSES.txt`. TT2020 네 가지는 기본 영문만 남겨 줄임.
- `/totlliz/about`에 한글의 조형미 글(`facts.ts`의 `beauty`, 한국어와 영어). 다른 나라 글자 시험판은 공개 전이라 적지 않음.

## 2027-01-01 한글 입력기
- `/ime`, 메인 메뉴. 오늘 한글과 옛한글을 치고 복사. 하늘아는 Shift+ㅏ. 옛한글 글꼴 여섯 가지(`public/ime`, `LICENSES.txt`). 글쇠 논리는 `src/app/ime/engine.ts`. 설치용 프로그램과 글꼴 내려받기는 넣지 않음(사용자 결정 전).

## 2027-01-01 59초 한글
- `/59`: 59초 영상 두 편(홀소리의 짝, 소리 없음 / 미소 읽기, 소리 있음). 사용자가 따로 만든 웹 화면을 사이트 모양과 14개 언어로 옮김. 영상 자막은 영어 그대로. 영상은 `public/59/`.
- 위 메뉴, 아래 메뉴, 첫 화면의 '59초 만에 깨우치기' 단추, 배우기 화면에서 들어감.
- 낱자 옆에 영문자. 표기는 책과 `ashimeu-hangul.png`의 표를 따름(ㆍ는 [ʌ], 이름은 arae-a).
- 같은 날 `/59`를 책 자료로 다시 짬: 동그라미 세모 네모 → ㅇㅅㅁ → ㄴㄱ → 덧그음과 덧점 → ㆍㅣㅡ와 홀소리 → 5×5 표 → 차례대로 → 묶기 → 한눈표(눌러 읽기) → 영상 → 책 그림. '하늘, 사람, 땅'은 맨 끝에만(사용자: 처음부터 나오면 어렵다). 새 글은 한국어와 영어만, 다른 언어에서는 영어로 나옴. 책 그림은 `public/59/book/`. 입안 사진(67/77쪽), 다른 책에서 온 그림(70/81쪽), 달리는 사람 사진(366/411쪽)은 허락 확인 전이라 뺌.
- `/book/<장>` 제목 아래에 『한글정음』 장별 영상과 중요한 내용(8개 장, 창제원리는 세 편, 모두 열 편). 글은 `src/lib/bookFilms.ts`, 파일은 `public/book-films/<key>_<ko|en>_<h|v>`. `/book` 차례에 '▶ 영상' 단추. 영문판 차례 시작 쪽 다섯 곳 바로잡음.
- `/59/about` 59초 한글 소개(한국어, 영어). 사용자가 말한 내용에 『한글정음』 48·87·102·147·219·221·273쪽, 영문판 57·58·117·155·251·253·311쪽을 더함. 쪽수는 화면에도 적고 `/read`로 이어짐. 59초와 59분은 목표로 씀.
- `/59` 맨 위에 59초 영상(`public/59/fast-{ko,en}-{wide,tall}.mp4`). 같은 차례의 2분 32초 영상(`shapes-…`)은 아래 '천천히 보기'. 한국어 화면은 한국어판, 나머지는 영어판, 휴대폰은 세로판. 전의 두 편은 그 아래에 그대로.
- '아시므'를 'ᄋᆞ시므'(첫 글자 하늘아)로 고치고 영문 표기는 책의 AhSiMeu로 통일(전에는 Ashimeu가 섞임). 주소 `/book/ashimeu`는 그대로. 옛한글은 `globals.css`의 OldHangul 글꼴이 그림.

## 2027-01-01 한국말 샘플 더 넣기, 위홈 단추는 맨 아래로
- `/totlliz/words`에 낱말 79개를 더함: 유행어(화이팅, 대박 등), 먹거리(김치, 떡볶이 등), 소리와 몸짓(찰랑찰랑, 출렁출렁 등 18), 한 글자 말(꽃, 꿈, 힘, 돈 등), 드라마에서 듣는 말(오빠, 언니 등), 고운 우리말. 되풀이하는 말은 그림에서 두 줄로 나눔.
- '위홈과 한글'과 wehome.me는 위쪽 메뉴에 두지 않음(사용자 결정). 모든 화면의 맨 아래 `Footer.tsx` 끝에만 둠.
- 어두운 화면에서 새해 인사 안내 상자의 글씨가 안 보이던 것을 고침.

## 2027-01-01 한국말 샘플 아래에 뜻
- 인사말, 아이돌, 단어, 선물, 완성된 그림, 첫 화면 보기의 한국말 바로 아래에 뜻을 한 줄로 적음(`useMeans.ts`). 보는 사람의 언어로 나오고, 한국어 화면에는 영어로 나옴. 글꼴 이름은 그 아래 줄로 옮김.
- 만든 동영상의 자막은 그대로(한국어 화면에서는 뜻 자막 없음).

## 2027-01-01 오늘 만든 영상과 퀴즈 그림 넣기
- `/totlliz/idol`에 아이돌 새해 인사 네 편(위홈 로고 없음), `/totlliz/oed`에 옥스퍼드 한국말 세로와 가로, `/totlliz/newyear`의 세로 영상은 새 판(첫 화면 '새해 복 많이 받으세요 2027'), 가로 영상은 새 표지. 모두 `Films.tsx`.
- 영상 끝의 위홈 로고는 영문 하나만. 전에 올린 소개, 가로 새해, 짧은 영상 세 편도 끝 화면만 고침.
- `/totlliz`에 `Quiz.tsx`: 다섯 낱말을 보여 주고 '정답 보기'를 누르면 돌린 글자와 그림 세 장이 나옴.
- 운영자 화면의 올린 글 목록(`promo.ts`의 `FIRST`)에 X 세 편과 인스타그램 두 편을 더함. 레딧은 주소를 몰라 비워 둠.
- 올리지 않은 것: 특허와 상표 초안, 보도자료, 전략 글.

## 2027-01-01 휴대폰 사진첩에 저장, 모양 그림
- 아이폰 브라우저는 내려받은 그림을 파일이나 드라이브에만 넣음. 휴대폰에서는 저장 단추가 `PhotoDialog.tsx`를 띄움: 아이폰은 시스템 공유 창의 '이미지 저장', 그 밖은 내려받기, 어디서나 길게 누르기. 도구(iframe)는 `{totlliz:'photo',file,name}` 메시지로 넘김. 동영상 저장도 아이폰에서는 공유 창을 씀. 실제 아이폰에서는 아직 확인하지 못함.
- ㅇ에 태극(tool은 oh 7, reverse도 oh 7). 태극기 가운데의 비율과 기울기(대각선 3:2)로 그리고, 글자가 기울어도 바로 선다. 사괘는 없음. 전체 섞기에도 다섯 번째로 들어감.
- ㅅ에 기도하는 손(tri 8), ㅁ에 달러 지폐(sq 8)와 금고(sq 9). 7은 섞기이므로 번호를 바꾸지 않음. '그림 없음'이나 같은 단추를 다시 눌러 뺌.

## 2027-01-01 그대로 쓴 영문·숫자·기호의 색
- 전에는 늘 검정이었음. 이제 고른 색을 따름(`plainHue`). 하초빨은 꼴, 첫가끝은 차례대로 세 색, 색 묶음은 앞 글자와 다른 색. 전에 만든 공유 주소를 열면 숫자에도 색이 나옴(미리보기 그림은 그대로).

## 2027-01-01 방문자 동영상 만들기
- 도구의 '동영상 만들기'와 인사·생일·아이돌 화면의 '여러 장 골라 동영상 만들기'(최대 5장, 약 21초). 세로 1080×1920. `public/totlliz/film.js`가 방문자의 브라우저에서 그리고 소리까지 만들므로 서버나 AI 비용이 들지 않음. 파일을 서버로 보내지 않음.
- 만드는 길: WebCodecs로 H.264와 AAC를 만들어 직접 mp4로 묶음. 없으면 MediaRecorder(mp4, 그다음 webm)로 재생하며 녹화.
- 하루 제한: `src/app/totlliz/FilmDialog.tsx`의 `FREE_A_DAY`(브라우저마다 10편). 위홈 로그인 회원은 제한 없이 쓰게 하기로 했으나, 위홈에 다른 사이트용 로그인 주소가 없어 아직 연결하지 못함. 연결되면 `dailyLimit`만 바꾸면 됨. 그때까지 화면에 회원 혜택을 적지 않음.
- 아이돌 화면의 영상에는 위홈 꼬리표를 넣지 않음(`fans`).
- 운영자 키: 사용자 요청으로 Vercel의 `ADMIN_KEY`(production)를 새 값으로 바꿈. 값은 저장소에 적지 않고 사용자에게 파일로 전함.
- 화면 한글 자판(`keys.js`)을 다른 입력칸에도 붙일 수 있게 함: `HangulKeys.tsx`. 새해 인사의 '하고 싶은 말'에 붙임.

## 2026-07-11
- 리소스 조사 완료.
  - 책 원본: `/Users/skyblue/hangul/` (repo josanku/hangul, GitHub Pages, CNAME=hangul.hangulmadang.com).
    - KO 전체 본문: `master/*.md` (8,234줄). EN: `chapters-en/*.pdf` (텍스트 없음, 1.5GB PDF).
  - 인프라 참조: `/Users/skyblue/hangulname` (myhangulname.com) = Next.js 16 + Tailwind 4 + Vercel + GitHub josanku.
  - 한글아트: `/Users/skyblue/hangulart` (Next.js, Vercel) + `public/gallery/*.html` (p5.js). ashimeu: `public/ashimeu-hangul.png`.
- 결정: hangul.love = 신규 Next.js 앱 (myhangulname 동일 스택), Vercel 배포, GitHub josanku/hangul-love.
- 도구 확인: node v20.20, npm 10.8, pdftotext OK, gh 로그인(josanku), vercel CLI 없음(npx 사용).
- **EN 본문 추출 완료**: `chapters-en/*.pdf` → `_content/en-raw/*.txt` (pdftotext -layout, 9,254줄). OCR 잔상 소량(정리 필요).
- PLAN.md 작성 완료. (기획서)
- **Next.js 앱 구현 완료**: layout/Nav/Footer, Home, Book(목록+챕터 리더 KO/EN 17개), Learn(아시므+자모조합기), Art(p5 갤러리), Name(myhangulname iframe), About. i18n(KO/EN 토글, localStorage). 디자인: 한지+오방색.
- `npm run build` 성공(26 페이지, 챕터 17개 SSG). 로컬 스모크 테스트 통과.
- **GitHub 퍼블리시**: https://github.com/josanku/hangul-love (public, main). 대용량 PDF는 .gitignore/.vercelignore 로 제외.
- **Vercel 배포 완료**: project `hangul-love` (prj_SwDjaPpRX7JUkpSCFso4RUA0cMCo), org team_XKrY0ZOeDsPMQ9u4wsFQZwXA (myhangulname/hangulart 동일). GitHub 연결 → 이후 push 자동 배포.
  - Live: https://hangul-love.vercel.app (전 페이지 200, 본문 정상 렌더 확인).
  - 첫 배포가 로컬 1.9GB PDF까지 업로드하려다 실패 → `.vercelignore` 추가 후 재배포(업로드 145B) 성공.
- **도메인 hangul.love**: Vercel 프로젝트에 추가 완료. 단, 네임서버가 Cloudflare(troy/violet.ns.cloudflare.com).
  - ⚠️ 남은 수동 1단계: Cloudflare DNS에 `A  hangul.love  76.76.21.21` (프록시 회색구름/DNS only) 추가 → 자동 연결·SSL 발급. (Cloudflare 자격증명이 로컬에 없어 대신 실행 불가.)
- 상태: 콘텐츠·기능·배포 100% 완료. hangul.love 연결만 CF DNS 레코드 1건 남음.

## 2026-07-11 (2차 — 플립북/표지/목차)
- 사용자 요청: ①첫 페이지에 책 표지 ②각 페이지 이미지로 좌우 넘김(플립북) ③상세 목차→해당 페이지 점프.
- **hangul.love 도메인 라이브 확인**: Cloudflare에 `A hangul.love 76.76.21.21`(DNS only) 추가됨 → HTTP 200, SSL 발급 완료. https://hangul.love 정상.
- 페이지 이미지 소스: 사용자가 Google Drive 폴더 2개 제공.
  - EN: "HANGUL, THE COSMIC PHILOSOPHY 202603" 428p (개정판, 로컬 PDF의 'Design Philosophy'와 다른 에디션) → Drive 공개링크 curl 다운로드 → sips 1000px/q68 리사이즈 → `public/pages/en/p-001..428.jpg`.
  - KO: "한글정음-우주비밀코드-20260325" = 로컬 1.9GB PDF와 동일 → pdftoppm 로컬 렌더(scale-to-x 1000) → `public/pages/ko/p-001..388.jpg`.
  - 총 816장, ~80MB. 원본 대용량 PDF는 계속 제외.
- 신규 코드: `lib/bookPages.ts`(페이지 매니페스트+장별 KO/EN 시작페이지), `components/Flipbook.tsx`(좌우 넘김·키보드·스와이프·페이지점프·목차드로어·언어전환), `app/book/read/[lang]/page.tsx`. 홈/`/book` 표지·상세목차 반영.
- `npm run build` 성공(28 라우트), 로컬 이미지 서빙 200 확인.

## 2026-07-12 (3차 — 대표 심볼 · 운영자/공유/좋아요/댓글 · 배포 이슈 해결)
- **대표 심볼(하사땅)**: 하늘(원)·사람(세모)·땅(네모) SVG(`public/brand/hasattang.svg`) → 홈 히어로·나브 로고·OG 공유이미지(`opengraph-image.tsx`). 파비콘은 hangulart.com 것(파란 원+하늘점).
- **운영자/커뮤니티 기능**: `lib/kv.ts`(@vercel/kv+인메모리 폴백, `hl:` 프리픽스), API `/api/track|like|comments|admin/stats|admin/comment`, 컴포넌트 TrackView·Reactions(공유+좋아요)·Comments·Community(홈·배우기·아트·소개·책챕터), `/admin` 대시보드(ADMIN_KEY, 조회수·일별차트·인기페이지·좋아요·댓글삭제). 로컬 스모크 전부 200.
- **KV 저장소**: myhangulname의 Upstash 스토어 `upstash-kv-beige-planet`를 `vercel integration resource connect`로 hangul-love에 연결(env 자동주입). ADMIN_KEY 설정. (myhangulname은 `hg:`, hangul.love는 `hl:` 프리픽스로 키 충돌 없음.)
- **배포 이슈**: 프로젝트 루트에 원본 풀해상도 이미지 폴더(EN 704MB `.jpeg` 등)와 EN PDF가 있었고 `git add -A`로 704MB가 커밋됨 → .git 1GB, 매 푸시 1.4GB 전송 실패(408/EPIPE/broken pipe). 해결: `*.jpeg`+원본폴더를 .gitignore/.vercelignore에 추가, `git reset --mixed origin/main` 후 웹용 `public/pages/*.jpg`만 재커밋(80MB). 재푸시(재시도 루프) → Vercel 자동배포.
- env vars: KV_REST_API_URL/TOKEN/READ_ONLY_TOKEN + ADMIN_KEY (Encrypted, prod/preview/dev).

## 2026-07-14 (4차 — 페이지별 본문 텍스트 + 검색 + 크롤링)
- 요청: 각 페이지 이미지에 본문 텍스트를 함께 제공(클릭 시 텍스트), 검색·AI 크롤 가능하게.
- 페이지 단위 텍스트 추출: 이미지와 동일 에디션 원본 PDF(루트의 KO/EN 1.9GB)에서 pdftotext 한 번에 추출 후 form-feed(\f)로 분할 → `src/content/pages/{ko,en}/p-NNN.txt` (KO 388·EN 428, 3.1MB).
- `/read/[lang]/[n]`: 페이지 이미지 + 본문 텍스트 SSG(816쪽) → 검색/AI 크롤 가능한 HTML. 장(chapter) 문맥·이전/다음·언어전환·플립북 링크.
- 플립북: '본문' 토글 패널(현재 페이지 텍스트 fetch) + 전체보기 링크.
- 검색: `/search` + `/api/search`(전 페이지 인메모리 인덱스, 스니펫·하이라이트·페이지 점프), `/api/pagetext`.
- 크롤링: `sitemap.xml`(816 read 페이지 포함) + `robots.txt`(전체 허용, /admin·/api 차단). 나브에 검색 추가.
- 배포: push → Vercel 자동배포. 프로덕션 확인 — /read 200, 검색 'Sejong' 26건.

## 2026-07-15 (5차 — 제목 변경 + 폰트)
- 제목: HANGUL: The Design Philosophy → **HANGUL, The Cosmic Philosophy** (전역: bookPages/i18n/layout/about/footer/book meta/README).
- 폰트(원본 `/Users/skyblue/birth of hangul/`): 나눔명조옛한글·한컴 훈민정음 가로쓰기(HancomHoonminjeongeumH.otf 28MB) → fonttools/pyftsubset 서브셋+woff2.
  - 본문: `NanumMyeongjoYetHangul.woff2`(868KB, 전체음절+책 한자) → `.serif`(=prose/read/flipbook 텍스트).
  - 홀소리·닿소리·옛한글: `HancomHunminH.woff2`(119KB, 자모블록 U+3130-318F·1100-11FF·A960-A97F·D7B0-D7FF, 모던음절 제외) → `.jamo` 클래스(홈 3점·배우기 스텝·자모조합기 버튼).
  - 서브셋 venv: scratchpad/fontenv. font-display: swap.
- 프로덕션 확인: 폰트 200, 제목 Cosmic Philosophy.

## 2026-07-16 (6차 — 본문 옛한글 깨짐 수정)
- 진단: 서브셋 폰트는 한글 0자 누락(정상). 깨짐 원인 = ①본문에 U+1100 첫가끝(조합형) 자모 72,418자 → 웹폰트 로드 전(폴백)이나 옛한글 미지원 폰트에서 자모가 흩어져 깨짐, ②IPA 발음기호·이모지 107종(원본 폰트에도 없음)은 시스템 폴백.
- HarfBuzz 셰이핑 검증: 서브셋 폰트(woff2 압축해제 후)가 '한글'·'ᄋᆞ(아래아)'·'ᄒᆞᆫ' 모두 notdef 0으로 정상 합성 확인. (uharfbuzz는 woff2 미해제 → 오탐이었음.)
- 수정: ①본문 .txt NFC 정규화(현대 한글 조합형→완성형 14,462자, 어떤 폰트든 정상) ②본문 폰트 `<link rel=preload>`(첫 페인트 전 로드로 폴백 깨짐 방지) ③.serif/.jamo 폴백에 옛한글 지원 폰트(함초롬바탕/HCR Batang/Batang) 추가. 잔여 옛한글 57,956자는 웹폰트가 합성.
- 배포 확인: 프로덕션 HTML에 폰트 preload 포함, /read 본문 정상.

## 2027-01-01 (토틀리즈 한글 메뉴 추가)
- 요청: '토틀리즈 한글' 메뉴를 만들어 써 보는 도구와 소개를 함께 보여 주기.
- `/totlliz`: 위는 도구(`public/totlliz/tool.html`, 원본 v38), 아래는 소개(`public/totlliz/intro.html`, 원본 v9). 같은 출처 iframe을 내용 높이에 맞춰 펼침.
- 원본과 다른 점: 도구의 PNG 저장을 브라우저 내려받기로 연결, 소개의 '도구 열기' 링크를 `/totlliz`로 변경. 새 판을 넣을 때 이 두 가지를 다시 적용할 것.
- 글꼴 woff2는 Tinos 바탕, `public/totlliz/OFL.txt` 동봉. 메뉴·푸터·sitemap에 추가.

## 2027-01-01 (책 PDF 내려받기 링크)
- `/book` 표지 아래에 한글판·영문판 내려받기 단추 추가. 책 판권면에 실린 공식 주소(wehome.me/trust/hangul, hangul-en)로 연결 → 신청서 작성 후 최신판 링크 제공. 주소는 `lib/bookPages.ts`의 `BOOK_DOWNLOAD`.

## 2027-01-01 (토틀리즈 한글 첫 화면)
- 사용자가 보낸 그림(새해 복 많이 받으세요 2027)을 첫 화면으로: Monoton, 삐뚤빼뚤(seed 1), 모두 같은 크기, 첫가끝 하초빨 섞기(tone 1), 아래 글 끔. `tool.html`의 `Object.assign(S,…)`과 textarea 기본 글.
- 원본 새 판을 넣을 때 이 부분도 다시 적용할 것. 예전 첫 화면이 저장된 방문자에게도 새 첫 화면이 나오게 함(글을 바꿔 쓴 방문자는 자기 것 유지).
- 공유: 그림 바로 아래에 '그림 공유'(공유 창이 없는 브라우저는 PNG 저장)와 '링크 복사' 단추. 컴퓨터에서도 보임. 원본과 다른 점이므로 새 판에 다시 적용할 것.
- 첫 화면 ㅇ 모양을 '꽃 하나'(oh:3), '첫소리 ㅇ만'(ohw:1)으로 변경.
- 바이라인 왼쪽에 사이트 주소 hangul.love/totlliz(`#at`)를 화면과 저장·공유 그림에 함께 씀. 좁으면 한 줄 위. 바이라인 단추로 같이 켜고 끔.
- 바이라인을 더 작고(13→11px) 흐리게(#bcbec2→#d0d2d6), 그림 맨 아래로.
- 링크 복사: 쓴 말과 고른 모양을 `#s=`에 담음. 링크로 연 화면이 저장된 내용보다 먼저 나오고, 고치기 전에는 저장된 내용을 덮어쓰지 않음.
- 바이라인 차례: #wehome을 @josanku 앞으로.
- 짧은 링크: '링크 복사'가 `/api/short`로 KV(`hl:s:<id>`)에 상태를 저장하고 `hangul.love/t/<id>`를 복사. `/t/[id]`는 `/totlliz#s=…`로 보냄. 저장 실패 시 긴 링크. 같은 그림은 같은 주소.
- '링크 복사'를 '현재 화면 공유'(쓴 말·모양이 담긴 짧은 주소)와 '토틀리즈 공유'(첫 화면 주소)로 나눔. 휴대폰은 공유 창, 컴퓨터는 주소 복사. '그림 공유'는 그 옆에 둠.

## 2027-01-01 (토틀리즈 한글: 올리기·모아 보기·의견·통계)
- 도구의 '모두에게 올리기' → 페이지가 창을 열어 이름·한마디를 받고 `/api/totlliz/posts`로 저장. 모아 보기 `/totlliz/gallery`(와 `/totlliz` 아래 6개), 글자마다 `/totlliz/p/<id>`(좋아요·의견·공유·이어서 만들기·신고).
- 저장(KV `hl:t:*`): 상태 JSON + 1200×630 JPEG(약 40~80KB, 최대 300KB). 저장소를 myhangulname과 함께 쓰므로 글이 수천 개가 되면 용량을 볼 것.
- 미리보기: `/totlliz/p/<id>/image.jpg`, `/t/<id>/image.jpg`(90일 보관, 그 뒤 사이트 기본 그림). `/t/<id>`는 미리보기 태그가 있는 작은 페이지로 바뀜. 짧은 주소는 상태+그림으로 정해져 남의 링크 그림을 바꿀 수 없음.
- 지우기: 올린 브라우저(localStorage `hl.post.<id>` 열쇠) 또는 `/admin`. 그림은 CDN에 최대 10분 남음.
- 제한(한 시간, IP 해시): 올리기 20, 짧은 주소 100, 의견 60, 신고 20.
- 이용 통계: `/api/totlliz/event` → `hl:t:events`(한국 날짜|종류). 개인 정보 없음. `/admin`의 '토틀리즈 한글 이용'에서 봄(ADMIN_KEY).
- `tool.html`에 더한 것(새 판에 다시 적용): `card()`, `fitted`의 글자 크기 인자, `hit()` 통계, '모두에게 올리기' 단추, 휴대폰 단추 두 줄 배치.

## 토틀리즈 한글 — 한글표 제목과 소개 예시
- 사용자 요청: 한글표 제목에서 '조산구'를 뺌(`tool.html`, `intro.html`, 영어 설명의 'by Jo SanKu'도). 소개 첫 예시를 '영어 없이 살면 안 되나요'에서 '아름다운 한글'로.
- 그대로 둔 것: 바이라인, 소개의 2012년 지하도 벽 문장 인용, `tool.html`의 `OLD`(예전 저장값을 알아보는 데 씀).
- 도구나 소개의 새 판을 넣을 때 다시 적용할 것.
- 사용자 요청: 공유 단추 줄(`#sh`)과 알림 글(`#msg`)을 입력창(`#t`) 아래로 옮김.
- 사용자 요청: 소개(`intro.html` `#def`)에 '영문 12자로 한글 닿홀소리 표현' 추가. 한글표 기본 모양의 닿소리 14자·홀소리 10자가 쓰는 영문을 센 값(A D E F I K L O T U V Z, ㆍ은 점). '바꾸기'와 예외 모양까지 모두 세면 22자. 기본 모양이 바뀌면 다시 셀 것.
- 사용자 요청: 같은 자리에 '홀소리는 I T F 세 자' 추가(하늘 ㆍ은 점이라 세지 않음).
- 사용자 요청: 소개에서 원작가 관련 기사 링크 넷('당시 언론 소개')을 뺌. 작가와 2012년 작품을 밝힌 글은 그대로 둠. 새 판을 넣을 때 링크를 되살리지 말 것.
- 사용자 요청: ㅊ을 모두 T와 V로(뒤집은 T 아래 뒤집은 V, `tool.html`의 `M['ㅊ']`). 'T+K', 'I+K' 두 모양은 없앰. 글꼴 네 벌(woff2)도 1.002판으로 다시 만듦: `scripts/totlliz-font/patch.py`가 바뀐 낱자가 든 온글자 967자만 새로 짜고 나머지는 1.001판과 같은지 확인한다. 소개의 '영문 12자'는 그대로(K는 ㅈ이 씀).
- 사용자 요청: `/totlliz`에 댓글(`#comments`, 저장 경로 `/totlliz`). 짧은 주소로 연 화면에는 좋아요(저장 경로 `/t/<id>`): `/t/<id>`가 `/totlliz?t=<id>#s=…`로 넘기고, 방문자가 글자를 고치면 도구가 `{totlliz:'own'}`을 보내 좋아요 줄을 숨긴다. 좋아요 단추는 `LikeButton.tsx`로 나눔.
- 사용자 요청(SNS·프로모션·소개 나누기·글꼴 저작권):
  - `SNS에 올리기`(도구의 `#sns` → 부모가 `ShareDialog.tsx`를 연다). X, 페이스북, 스레드, 라인, 네이버, WhatsApp, 링크 복사(`SnsLinks.tsx`, `/totlliz/p/<id>`에도 씀)와 그림 파일(인스타그램용). 인스타그램은 웹에서 바로 올리는 주소가 없고, 카카오톡 단추는 카카오 개발자 앱 키와 도메인 등록이 있어야 한다.
  - `Promo.tsx`: 새해 인사, 내 이름, 친구 이름 선물, 나의 아이돌. 도구의 `window.totlliz.draw/open`을 쓴다. 외국 이름은 myhangulname.com의 공개 API로 한글로 바꾼다. 바로 가는 주소: `/totlliz?go=newyear|name|gift|idol`. 실제 연예인 이름은 예시로 쓰지 않았다(이름 사용 허락 문제).
  - 소개를 `/totlliz/about`으로 나눔. `/totlliz#intro`는 그리로 넘긴다. 세 화면 위에 `SubNav`.
  - `og.jpg`: `/totlliz` 링크 미리보기 그림(첫 화면 그림).
  - 글꼴 1.003판: 위홈 정음글꼴 2.11판과 같은 저작권 문구를 넣음(`scripts/totlliz-font/names.py`). Tinos 저작권 표시와 OFL 1.1은 남겨 둠.
- 사용자 요청: 저작권과 상업적 이용 불가 안내(`Rights.tsx`, 써 보기·모두의 글자·소개 아래). 글꼴 파일(OFL)과 방문자가 만든 글자는 대상에서 뺐다. 사용자가 소개 글·그림·한글표에 CC BY-NC-ND 4.0을 붙이기로 했고, 이용 문의는 hangul@wehome.me(글꼴 파일 안의 연락처는 @josanku 그대로).
- 확인: Tinos 1.23(google/fonts `apache/tinos`, 2026-04-27에 OFL 1.340으로 바뀌기 전, 커밋 d4dc6ad9d1)은 Apache 2.0. 제4조가 2차 저작물 전체에 다른 조건을 붙이는 것을 허용하므로 비상업 조건의 글꼴을 새로 만들 수 있다(허가문 사본, 바꿨다는 표시, 원래 저작권·상표 표시 유지). 우리가 쓰는 글자 가운데 윤곽이 다른 것은 D뿐. 이미 OFL로 나간 1.000~1.003판은 거둘 수 없다.
- 사용자 요청: wehome.me 링크를 토틀리즈 위쪽 메뉴(`SubNav`)와 저작권 안내에 넣음.
- 사용자 요청: 주제별 화면 나누기. `/totlliz/newyear`(새해 인사), `/totlliz/name`(내 이름), `/totlliz/idol`(아이돌), `/totlliz/words`(인기 한국 단어). 기본 화면 `/totlliz`에는 네 화면으로 가는 그림 카드(`Promo.tsx`)를 둔다. 전의 `?go=` 주소는 새 화면으로 넘긴다.
  - 공통: `ThemePage.tsx`(틀), `Looks.tsx`(예시 그림, 고르면 도구에 뜸), `Stage.tsx`(도구와 공유·올리기 창), `themes.ts`(모양과 이름 바꾸기). 도구의 `window.totlliz.open` 넷째 값 `quiet`는 글칸에 커서를 두지 않는다.
  - 내 이름: 마이한글네임 공개 API로 나라별 표기, 발음, 이름 뜻을 보여 주고 듣기·복사·말로 하기를 넣음. 친구에게 한글아트로 선물하기는 `/t/<id>?g=1` 주소로 보낸다.
  - 단어: 앞의 세 갈래는 옥스퍼드 영어사전 2021년 9월, 2024년 12월 갱신에 오른 말(언론 보도로 확인).
  - 주의: 마이한글네임은 처음 보는 이름을 하루 200개까지만 바꾼다(`DAILY_LLM_CALL_CAP`). 홍보로 방문이 늘면 올려야 한다.
- 사용자 요청: 새해 인사 화면(`newyear/View.tsx`)에 감성적인 인사말 24개를 저마다 다른 영문 글꼴로 놓음. 정사각형 작은 그림으로 컴퓨터는 한 줄에 여섯, 휴대폰은 셋(`Looks`의 `small`). 도구의 `window.totlliz.draw` 둘째 값은 그림 높이(기본 315, 새 판에 다시 적용).
- 사용자 요청: 글꼴이 없는 기기에서도 똑같이 보이게, 독특한 글꼴 더하기. 도구의 영문 글꼴 45가지를 모두 `public/totlliz/fonts/`에 싣고 기기에 깔린 글꼴(Times New Roman, Helvetica, Apple Chancery, Phosphate, Papyrus)은 쓰지 않는다. 그래서 이름도 실제 글꼴에 맞춰 Chancery(Quintessential), Inline(Bungee Inline), Almendra로 바꿈. 허가문은 `fonts/LICENSES.txt`.
  - 새 글꼴은 `F` 맨 뒤에만 더한다(링크에 번호로 담김). 섞기는 `mx`(섞을 글꼴 수, 기본 25)로 전에 보낸 링크의 그림을 지킨다. 글꼴 파일은 1년 보관하므로 바꿀 때는 파일 이름을 바꾼다.
  - 새해 인사는 30개, 글꼴 30가지.
- 사용자 요청(2027-01-01): 아이돌·생일·옥스퍼드·그림 모음·화면 자판·공유 그림·저작권 문구.
  - `/totlliz/idol`: 방탄소년단·블랙핑크·스트레이 키즈와 멤버, 떠오르는 그룹(2025·2026 신인상: 코르티스, 알파드라이브원, 롱샷) 이름을 한글로 고르고 응원 팻말·새해 인사·생일 축하를 쓴다. 사용자가 실제 이름을 넣자고 해서 앞의 '이름을 쓰지 않는다'는 결정을 바꿈. 가수·소속사와 관계없다는 한 줄을 둠.
  - `/totlliz/birthday`, `/totlliz/oed`(OED 2021-09·2024-12·2025-12에 오른 말과 김치 1976, 출처는 `oed/View.tsx`), `/totlliz/words`는 마음·인사·고운 우리말로 바꿈.
  - `/totlliz/newyear/pictures`: 새해 인사 그림 30장(`public/totlliz/cards`, `greetings.ts` 차례와 같음)과 ZIP. `/totlliz/newyear?n=7`은 일곱째를 도구에 띄운다. 도구의 `draw` 셋째·넷째 값은 너비와 바이라인. 말이 바뀌면 그림과 ZIP을 다시 만든다.
  - `keys.js`: 두벌식 화면 자판. 한국어 화면에서는 감춘다. `ui.js`와 `ui/<언어>.json`: 도구의 단추 말을 페이지의 `<html lang>`에 맞춘다(열쇠는 한국어). 도구의 새 판에는 끝의 `<script>` 두 줄을 다시 넣는다.
  - 언어: 컴포넌트는 `tt(한국어, 영어)`를 쓴다. 다른 언어는 `src/locales/<언어>.json`(열쇠는 영어). `?lang=en`으로 바로 연다.
  - 저작권 안내를 '사전 서면 허가를 받아야 합니다'로 바꿈.
  - 공유 그림: 토틀리즈 모든 화면에 `og-<화면>.jpg`.

## 2027-01-01 (위홈 페이지, 영상)
- `/wehome`: 위홈과 한글 프로젝트 소개. 지금 누릴 수 있는 것과 제안(광화문 현판, 한슬)을 나눠 적음. 사실은 wehome.me/about, /svc/gwm, /svc/hansul 공개 내용만 씀.
- `/totlliz/newyear/pictures/[n]`: 그림마다 주소가 있어 공유하면 그 그림이 썸네일로 뜸.
- 영상: `public/totlliz/film/` (소개 v2는 `/totlliz/about`, 숏폼은 `/totlliz`와 `/totlliz/newyear`). 자동 재생 없음, 누르기 전에는 표지만 받음.
- 소개의 황지희 작가 글을 사용자 말대로 고침: 본인도 이전부터 시도, 앞서 황지희 작가의 작업이 있었음, 참고한 것은 사실. '처음'이라고 쓰지 않음.
- 도구에 '영문만 복사'와 '한글 정답까지 복사' 단추(퀴즈용). 소개의 글꼴 수를 45가지로 고침.
- `/propose` 협력 제안: KV(`hl:prop:*`, 1년 보관) + `/admin` 목록. 메일 알림은 Resend, 환경 변수 `RESEND_API_KEY`와 `PROPOSAL_TO`가 있어야 감(사용자가 넣어야 함). 도메인 인증 없이는 Resend 계정 주인의 메일로만 감.
- 『한글정음』 검색: 그림 위주 쪽(한국어 197, 영어 128)에 설명을 써서 `src/content/captions/{ko,en}.json`에 둠. 쪽 페이지의 alt, 설명, JSON-LD, og:image(그 쪽 그림), 사이트맵 이미지, 본문 검색에 함께 쓰임.

## 2027-01-01 새해 인사 전하기, 새 색과 그림, 뜻 적기, 쓴 글 통계, AI 검색용 소개
- 도구: 사진 색 단추를 빼고(옛 링크는 그대로 그림) 한국 전통색, 단청색, 서울색, 여의도색, BTS색, 블랙핑크색, 캔디색을 더함(`PAL`, `S.col` 6~12). 서울색은 seoul.go.kr의 2024~2027 값, 나머지는 눈으로 고른 값.
- 도구: 세모 ㅅ(`S.tri`)과 네모 ㅁ(`S.sq`) 자리에 그림을 넣음(`TRI`, `SQ`).
- 뜻: 쓴 글을 `meaning.ts`의 목록(인사, 응원, 단어)에서 찾아 방문자 언어로 그림 아래에 적음. 번역기는 없어 목록에 없는 글은 비워 둠.
- 새해 인사 42개. 카드와 ZIP은 `public/totlliz/cards`. 첫 화면과 도구 첫 화면에 `NewYearBanner`. 영상은 모두 v3.
- 쓴 글 통계: `/api/totlliz/wrote` → `/admin`. 저장, 공유, 복사, 올리기를 누른 글만 이름 없이 셈. 메일 주소와 긴 번호가 든 글은 버림.
- AI 검색: `/totlliz/about` 아래 서버가 그리는 글(`about/facts.ts`), `/totlliz/about/en`, `llms.txt`, 화면별 제목과 설명. `scripts/indexnow.mjs`는 아직 돌리지 않음.

## 2027-01-01 14개 언어와 실험작 두 가지
- 화면과 도구의 글을 열두 언어로 더 씀(`src/locales`, `public/totlliz/ui`). 고르기 목록은 `LANGS` 전체. 새 글을 `tt()`로 더하면 열두 언어 파일에도 더해야 하고, 없으면 영어가 나옴. 책 본문, `intro.html`, `/totlliz/about` 아래 글은 한국어와 영어만. 원어민 검수는 받지 않음.
- 일본어, 중국어, 태국어는 띄어쓰기가 없어 `keep-all`을 풀어 줌(`globals.css`).
- 실험작: `/totlliz/reverse`(한글 낱자로 영어), `/totlliz/hanja`(영문 대문자로 한자). 소개 맨 아래에만 링크. 한자 획 자료는 Arphic Public License라 `ARPHICPL.TXT`와 출처 줄을 지우지 말고 CC BY-NC-ND를 붙이지 않음.

## 2027-01-01 홍보 효과 (운영자 화면)
- `/admin` 맨 위 '홍보 효과': 방문을 온 곳별로 세고(`src/lib/promo.ts`의 `SOURCES`), 온 곳마다 글자 만들기와 저장·공유를 셈. 온 사이트의 이름만 보고 전체 주소나 개인 정보는 남기지 않음.
- 링크 끝에 `?from=x-newyear`처럼 붙이면 첫 `-` 앞이 온 곳, 전체가 꼬리표로 세어짐. 새로 올리는 글에는 붙이는 것이 좋음.
- 올린 글의 조회·좋아요·댓글은 화면에서 적음. 유튜브만 `YOUTUBE_API_KEY`(YouTube Data API v3)를 넣으면 저절로 들어옴. X, 페이스북, 링크드인은 자동 수집을 약관이 막아 가져오지 않음.
- 도구(`tool.html`)의 새 판에는 `hit`의 `src:sessionStorage.getItem('hl.src')`를 다시 넣어야 함.

## 2027-01-01 진짜 한글 글꼴
- 사용자 요청: 도구의 글꼴 단추 뒤와 '모양 보고 고르기'에 한글 글꼴 8가지(위홈 정음, 위홈 고듬, 상상토끼 꽃길, 나눔명조 옛한글, 검은고딕, 주아, 송명, 개구)를 더함. 영문으로 바꾸지 않고 쓴 글을 그대로 보여 준다. `F`의 다섯째 값이 있으면 한글 글꼴이고, 섞기에는 들어가지 않는다(`LN`).
- 옛한글은 `chars()`로 온글자를 묶는다. 고른 글꼴에 옛한글이 없으면 그 글자만 고듬으로 그린다.
- 상상토끼 꽃길은 파일을 고치면 안 되므로 받은 그대로 싣는다(글자를 덜어 내지 말 것).

### 조산구 풀체 한글 써보기 (2027-01-01)
- `/pulche`, 메인 메뉴. 화면은 `public/pulche/index.html`(아티팩트에서 옮김, 한국어가 아니면 `?en`으로 단추가 영어). 글꼴은 윤곽으로만 들어 있고 글꼴 파일 내려받기는 두지 않는다.
- 메뉴가 길어져 접히는 너비를 언어마다 다시 잡았다(`Nav.tsx`).

### 글꼴과 모양 보기 (2027-01-01)
- `/totlliz/samples`, 토틀리즈 아래 메뉴. '사랑해요 위홈'과 '위홈'을 글꼴, 색, 바탕, 배치, 그림마다 보여 준다. 목록은 `samples/lists.ts`, 그리기는 도구의 `totlliz.kit/snap/wear`. 도구에 글꼴이나 색을 더하면 저절로 들어간다.
- 메뉴 링크는 `#list`로 끝나 견본 자리로 바로 내려간다.

### 한글정음 2.0 더 알아보기 (2027-01-02)
- 책의 보탬에서 고른 일곱 편(15~21)을 한국어와 영어로 더함. `src/lib/jeongeum.ts`의 `part: 2`. 그림은 새 파일 없이 `/pages/ko/`의 책 쪽 그림을 `.jp-w`로 잘라 보임.
- 해례본에 없는 내용은 글 안에서 조산구의 해석이라고 밝힘. 천부경 비교와 영화·드라마 장면은 넣지 않음.
