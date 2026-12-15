# 최광범 · Choihello 포트폴리오

[choihello.github.io](https://choihello.github.io/)에서 창업지원 실무를 위해 만든 서비스와 도구, 공모전 출품작을 소개합니다. 빌드 과정 없이 GitHub Pages가 `main` 브랜치 루트를 배포합니다.

## 로컬 미리보기

```bash
python3 -m http.server 5190 --bind 127.0.0.1
```

[로컬 포트폴리오](http://127.0.0.1:5190/)에서 확인합니다. 사이트 구동에는 외부 스크립트나 폰트 서버가 필요 없습니다.

## 프로젝트 추가하기

1. `index.html`의 해당 분야에서 `.entries`에 제목, 작업 요약, 기술을 적고 분야 메뉴의 개수를 고칩니다. 기본 화면에서 분야별 첫 두 항목은 크게 보입니다.
2. `.records`에 상세 설명과 외부 링크를 담은 `article`을 추가합니다. 목록 주소와 본문 ID를 맞춥니다. 예를 들어 `href="#p-kw"`는 `id="p-kw"`를 열고, 제목의 `id="title-kw"`는 본문의 `aria-labelledby`와 짝을 이룹니다.
3. 1200px 너비로 화면을 찍고 `python3 scripts/make-shots.py 사진.png`를 실행합니다. Pillow가 필요합니다. `assets/shots/`의 원본과 600px 파일을 `srcset`에 지정하고 상세 화면에 대체 텍스트를 작성합니다.
4. 문구를 바꿨다면 아래 명령으로 글꼴을 갱신합니다. 스타일이나 동작을 바꿨다면 `index.html`에서 해당 파일의 `?v=` 값도 바꿉니다.

```bash
python3 -m pip install fonttools brotli
python3 scripts/subset-fonts.py
```

스크립트는 Pretendard Variable 1.3.9에서 페이지에 필요한 글자를 추려 `assets/fonts/folio.woff2`를 만듭니다. 파생 글꼴명은 SeoulFolio이며 [SIL OFL 1.1](assets/fonts/OFL.txt)이 적용됩니다.

## 디자인과 동작

- 웹 서비스 개발, AI·업무 자동화, 데이터 분석·시각화, 정책·콘텐츠 기획 순서로 작업을 소개합니다. 분야 메뉴에서 현재 읽고 있는 위치를 확인할 수 있습니다.
- 갤러리와 목록은 같은 HTML을 사용합니다. 데이터 분석의 개선 전후 그래프는 이전 측정값을 기준으로 길이를 비교합니다. 수치를 고칠 때 `--ratio`의 분자와 분모도 고칩니다.
- 프로젝트를 선택하면 상세 창에서 전체 화면 사진, 기술 선택의 이유, 관련 링크를 볼 수 있습니다. 화살표 버튼으로 작품을 옮겨 보고, 사진을 눌러 확대하고, Esc로 원래 화면으로 돌아갑니다.
- 자바스크립트 없이도 분야 메뉴와 상세 주소를 사용할 수 있습니다. 시스템의 동작 줄이기 설정을 지원합니다.
- 기술 로고 출처는 [Simple Icons 15.0.0](https://github.com/simple-icons/simple-icons/tree/15.0.0)입니다. [CC0](assets/icons/LICENSE.md)가 적용되며 각 상표의 권리는 소유자에게 있습니다.
- 링크 공유 미리보기는 `assets/og.jpg`(1200×630)입니다. 첫 화면을 바꿀 때 갱신합니다.

## 수록 기준

- 운영 중인 서비스가 없고 3개월 넘게 커밋이 없는 저장소와 포크 저장소는 제외합니다.
- 공모전 출품작은 기간에 관계없이 수록합니다. 비공개 프로젝트는 코드 링크 없이 표시합니다.
- 커밋 수와 날짜는 자동으로 집계하지 않습니다. `index.html`의 작품별 `.meta`와 하단 기준일을 함께 확인합니다.
