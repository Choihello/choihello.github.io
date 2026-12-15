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
3. 갤러리는 본문에서 제목과 이미지를 읽습니다. 첫 줄에 강조할 작품은 `main.js`의 `featured` 배열에 제목 ID를 순서대로 적습니다. 나머지는 본문 순서로 표시합니다.
4. 문구를 바꿨다면 아래 명령으로 글꼴을 갱신합니다. 스타일이나 동작을 바꿨다면 `index.html`에서 해당 파일의 `?v=` 값도 바꿉니다.

```bash
python3 -m pip install fonttools brotli
python3 scripts/subset-fonts.py
```

스크립트는 Pretendard Variable 1.3.9에서 페이지에 필요한 글자를 추려 `assets/fonts/folio.woff2`를 만듭니다. 파생 글꼴명은 SeoulFolio이며 [SIL OFL 1.1](assets/fonts/OFL.txt)이 적용됩니다.

## 디자인과 동작

- `styles.css`의 `:root`에 색, 서체, 간격을 정의했습니다. 첫 화면과 연락 영역은 서울 야경 픽셀 아트인 `assets/seoul.webp`를 공유합니다.
- 갤러리는 터치, 마우스 드래그, 트랙패드, 버튼, 방향키로 이동합니다. 작품을 선택하면 본문으로 이동합니다. 화면 사진을 누르면 크게 열리며 Esc로 닫습니다.
- 자바스크립트 없이도 본문과 섹션 메뉴를 사용할 수 있습니다. 시스템의 동작 줄이기 설정을 지원합니다.
- 링크 공유 미리보기는 `assets/og.jpg`(1200×630)입니다. 첫 화면을 바꿀 때 갱신합니다.

## 수록 기준

- 운영 중인 서비스가 없고 3개월 넘게 커밋이 없는 저장소와 포크 저장소는 제외합니다.
- 공모전 출품작은 기간에 관계없이 수록합니다. 비공개 프로젝트는 코드 링크 없이 표시합니다.
- 커밋 수와 날짜는 자동으로 집계하지 않습니다. `index.html`의 작품별 `.meta`와 하단 기준일을 함께 확인합니다.
