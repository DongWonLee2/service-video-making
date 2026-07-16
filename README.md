# Remotion service-intro workflow template

IT 서비스 소개 영상을 반복 제작하기 위한 로컬 우선 Remotion 템플릿입니다. 기획을 먼저 확정하고, 장면 단위로 구현한 뒤, 정적 프레임과 저해상도 초안 렌더를 거쳐 최종본을 만드는 흐름을 담고 있습니다.

## Quick start

이 프로젝트는 [Remotion](https://www.remotion.dev/)과 React로 영상을 코드로 만드는 프로젝트입니다. Remotion을 전역으로 설치할 필요는 없으며, `video/package.json`에 필요한 버전이 고정되어 있습니다.

필요한 것:

- Node.js LTS와 npm
- Git (저장소를 복제하는 경우)

```powershell
git clone https://github.com/DongWonLee2/service-video-making.git
cd service-video-making/video
npm ci
npm run dev
```

`npm run dev`를 실행하면 Remotion Studio가 열립니다. 여기서 `ServiceIntroTemplate` 컴포지션을 미리보고 타임라인을 확인할 수 있습니다.

Windows PowerShell에서 `npm.ps1` 실행 정책 오류가 나면, 같은 명령을 `npm.cmd ci`, `npm.cmd run dev`처럼 실행하세요.

## Render commands

`video/` 폴더에서 실행합니다.

```powershell
npm run lint           # ESLint + TypeScript 검사
npm run still:check    # 대표 프레임 렌더
npm run render:preview # 절반 크기 초안 MP4 렌더
npm run media:inspect  # 렌더한 MP4의 코덱·크기·fps 확인
npm run render         # 최종 크기 MP4 렌더
```

렌더 결과는 `video/out/`에 생성되며 Git에는 포함되지 않습니다.

## Repository structure

```text
.
├─ AGENTS.md                         # Codex 작업 규칙
├─ VIDEO_BRIEF.md                    # 프로젝트별 기획 원본
├─ .agents/skills/grill-video-brief # 브리프 인터뷰 스킬
└─ video/
   ├─ public/assets/                 # 승인된 미디어 자산
   ├─ scripts/                       # 렌더 결과 검사 도구
   └─ src/
      ├─ components/                 # 재사용 시각 요소
      ├─ compositions/               # 전체 타임라인
      ├─ config/                     # 해상도·fps·장면 길이
      ├─ design/                     # 색상·간격·타이포 토큰
      └─ scenes/                     # 장면 구현
```

## Workflow

1. `VIDEO_BRIEF.md`의 `TBD` 항목을 채우고 상태를 `approved`로 변경합니다.
2. `video/src/design/tokens.ts`와 `video/src/config/video.ts`를 프로젝트에 맞게 수정합니다.
3. 승인된 장면 계획에 맞춰 `video/src/scenes/TemplateScenes.tsx`를 교체합니다.
4. 모든 미디어를 `video/public/assets/`에 넣고 `ATTRIBUTION.md`에 출처와 라이선스를 기록합니다.
5. 아래 검증 명령을 순서대로 실행합니다.

```powershell
cd video
npm ci
npm run dev
npm run lint
npm run still:check
npm run render:preview
npm run media:inspect
npm run render
```

`ServiceIntroTemplate` 컴포지션은 외부 자산 없이 실행되는 구조 예시입니다. 문구, 색상, 장면 수와 길이는 승인된 브리프에 맞춰 교체하세요.

## GitHub readiness

- `node_modules/`, `video/out/`, 환경 변수 파일, 운영체제 임시 파일은 Git에서 제외됩니다.
- 실제 서비스 캡처, 고객 정보, API 키, 상업용 폰트·음원은 올리기 전에 라이선스와 공개 가능 여부를 확인하세요.
- 이 저장소에는 라이선스 파일이 없습니다. 공개 저장소로 배포하려면 의도에 맞는 `LICENSE`를 추가하세요.

## Third-party software

이 프로젝트는 `remotion` 4.0.489을 의존성으로 사용합니다. Remotion은 이 저장소에 복사되어 있지 않고 `npm ci` 실행 시 설치됩니다. 사용 조건은 [Remotion License](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md)를 따릅니다.
