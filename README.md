# 최광범 · Choihello 포트폴리오

[choihello.github.io](https://choihello.github.io/)에서 창업지원 실무를 위해 만든 서비스와 도구, 공모전 출품작을 소개합니다. 빌드 과정 없이 GitHub Pages가 `main` 브랜치 루트를 배포합니다.

## 로컬 미리보기

```bash
python3 -m http.server 5190 --bind 127.0.0.1
```

[로컬 포트폴리오](http://127.0.0.1:5190/)에서 확인합니다. 사이트 구동에는 외부 스크립트나 폰트 서버가 필요 없습니다.

## 프로젝트 추가하기

1. `index.html`의 해당 섹션에 기존 `article`을 참고해 작품을 추가합니다. 제목에 고유한 `id`를 주고 `aria-labelledby`에도 같은 값을 씁니다. 작품 수와 설명도 갱신합니다.
2. 1200px 너비로 화면을 찍고 `python3 scripts/make-shots.py 사진.png`를 실행합니다. Pillow가 필요합니다. `assets/shots/`의 원본과 600px 파일을 `srcset`에 지정하고 화면을 설명하는 대체 텍스트를 작성합니다.
3. 프로젝트 목록은 본문에서 제목, 이미지, 기술 목록을 읽습니다. `main.js`의 `summaries`에 한 줄 설명을 적습니다. 목록 첫 줄은 `order`에서 정하고, 나머지는 본문 순서로 표시합니다.
4. 문구를 바꿨다면 아래 명령으로 글꼴을 갱신합니다. 스타일이나 동작을 바꿨다면 `index.html`에서 해당 파일의 `?v=` 값도 바꿉니다.

```bash
python3 -m pip install fonttools brotli
python3 scripts/subset-fonts.py
```

스크립트는 Pretendard Variable 1.3.9에서 페이지에 필요한 글자를 추려 `assets/fonts/folio.woff2`를 만듭니다. 파생 글꼴명은 SeoulFolio이며 [SIL OFL 1.1](assets/fonts/OFL.txt)이 적용됩니다.

## 디자인과 동작

- `styles.css`의 `:root`에 색, 서체, 간격을 정의했습니다. 첫 화면은 CSS로 만든 노트북 안에 실제 서비스 화면을 표시합니다.
- 대표 서비스는 `main.js`의 `featured` 배열로 지정합니다. 첫 서비스는 `index.html`의 미리 불러올 이미지, 노트북 화면, 주소와 설명도 함께 바꿉니다. 버튼이나 좌우 방향키, 드래그로 화면을 전환합니다.
- 기술 로고를 누르면 본문의 `.stack`에 해당 기술이 적힌 프로젝트를 표시합니다. 기술 로고는 [Simple Icons 15.0.0](https://github.com/simple-icons/simple-icons/tree/15.0.0)에서 가져왔습니다. [CC0](assets/icons/LICENSE.md)가 적용되며 각 상표의 권리는 소유자에게 있습니다.
- 프로젝트 카드를 누르면 원래 글과 링크를 상세 창에서 읽을 수 있습니다. 화면 사진은 한 번 더 눌러 확대하고, Esc 또는 닫기 버튼으로 돌아갑니다. 프로젝트 주소와 기존 섹션 주소로 바로 접근할 수 있습니다.
- 자바스크립트 없이도 본문과 섹션 메뉴를 사용할 수 있습니다. 시스템의 동작 줄이기 설정을 지원합니다.
- 링크 공유 미리보기는 `assets/og.jpg`(1200×630)입니다. 첫 화면을 바꿀 때 갱신합니다.

## 수록 기준

- 운영 중인 서비스가 없고 3개월 넘게 커밋이 없는 저장소와 포크 저장소는 제외합니다.
- 공모전 출품작은 기간에 관계없이 수록합니다. 비공개 프로젝트는 코드 링크 없이 표시합니다.
- 커밋 수와 날짜는 자동으로 집계하지 않습니다. `index.html`의 작품별 `.meta`와 하단 기준일을 함께 확인합니다.
