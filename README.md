# 최광범 · Choihello 포트폴리오

https://choihello.github.io/ — 운영 중인 서비스와 도구, 공모전 출품작을 모은 한 장짜리 포트폴리오입니다. 빌드 단계가 없습니다.

```bash
python3 -m http.server 5190   # 그다음 http://localhost:5190 을 엽니다
```

`index.html`을 바로 열어도 보이지만, 웹 글꼴은 `http://`로 열 때 가장 정확합니다.

## 파일

| 파일 | 내용 |
| --- | --- |
| `index.html` | 내용 전부 (프로젝트 카드, 문구, 링크) |
| `styles.css` | 색·글꼴 토큰은 맨 위 `:root`에 있습니다 |
| `main.js` | 첫 화면 다이얼 돌리기(끌기·화살표·글쇠·가로 휠), 연결 주소 복사 버튼 |
| `assets/fonts/` | 제목 글꼴 Hahmlet(OFL) 700·800에서 제목에 쓴 글자만 남긴 woff2 (`scripts/subset-fonts.py`) |
| `assets/shots/` | 프로젝트 화면. `이름.webp`(1200px)와 `이름-600.webp` 두 벌 (`scripts/make-shots.py`) |
| `assets/og.jpg` | 링크 공유 미리보기 (1200×630) |

## 어떤 프로젝트를 넣었나

- 3개월 넘게 커밋이 없고 지금 돌아가는 서비스도 없는 저장소, 포크 저장소는 뺐습니다.
- 공모전에 낸 작품은 기간과 상관없이 넣었습니다.
- 소스가 비공개인 프로젝트는 코드 링크 없이 "소스 비공개"로 표시했습니다.

## 용량을 지키려고 하는 일

처음엔 사이트 전체가 약 2.1MB였고, 대부분이 화면 사진(JPEG 1.1MB)과 제목 글꼴(구글 글꼴 Hahmlet 약 440KB)이었습니다.

| 고칠 때 | 다시 돌릴 것 | 필요한 것 |
| --- | --- | --- |
| 제목(카드·섹션·원칙 제목, 첫 화면·연락 제목)을 고치거나 더함 | `python3 scripts/subset-fonts.py` | `pip install fonttools brotli` |
| 화면 사진을 새로 넣음 (1200px 너비로 찍기) | `python3 scripts/make-shots.py 사진.png` → `index.html`에 다른 카드처럼 `srcset`·`sizes` 적기 | `pip install pillow` |

- 제목 글꼴을 다시 안 만들면 새로 들어간 글자만 대체 글꼴로 보입니다. 본문 글꼴(IBM Plex Sans KR)은 구글 글꼴이 글자 조각을 나눠 보내서 그대로 둡니다.
- 공유 미리보기 `assets/og.jpg`는 SNS가 가장 잘 읽는 JPEG로 둡니다.

## 고칠 때

- 화면 짜임: 첫 화면과 맨 끝 연락 칸은 밤하늘이고, 그 사이 본문은 지평선(`.horizon`) 위로 올라온 밝은 바탕입니다.
  첫 화면에는 작품 화면 열두 장이 지평선 위로 다이얼(`.fan`)처럼 둘러서 있습니다. 끌거나 화살표·좌우 글쇠로 돌리고,
  끝까지 가면 처음으로 이어집니다. 한 장을 누르면 그 작품 소개로 갑니다.
  작품을 더하거나 빼려면 `index.html`의 `.fan__item`을 고치세요(왼쪽부터 서비스 중요한 순서, 도구, 공모전).
  한 장 사이 각도와 원 크기는 `styles.css`의 `--step`·`--r`과 `main.js`의 `STEP_DEG`·`R_PER_W`를 같이 바꿔야 합니다.
  작품은 상자 없이 사진과 글을 나란히 두고, 사진 아래 줄(`.shot__cap`)에 커밋 수·날짜를 고정폭 글꼴로 적습니다.
- 첫 화면을 고치면 `assets/og.jpg`(1200×630)도 새로 찍으세요. 머리 줄을 빼고 첫 화면 위쪽을 찍은 그림입니다.
- 커밋 수·날짜는 손으로 적은 값입니다. 고칠 때 `index.html`에서 사진 아래 줄(`.shot__cap .meta`)을 바꾸세요.
- `styles.css`·`main.js`를 고치면 `index.html`에서 그 파일 주소 뒤 `?v=` 값을 바꾸세요. 안 바꾸면 브라우저가 예전 파일을 그대로 써서 화면이 깨질 수 있어요.
- GitHub Pages가 `main` 브랜치 루트를 그대로 내보냅니다. `main`에 올리면 1~2분 뒤 반영됩니다.
- 주소를 바꾸면 `index.html` 위쪽 `og:url`·`og:image`·`canonical`의 절대 주소도 함께 바꾸세요.
