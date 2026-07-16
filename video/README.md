# Remotion application

이 폴더에는 렌더 가능한 Remotion 코드만 둡니다. 프로젝트 기획과 승인 기준은 상위 `VIDEO_BRIEF.md`를 기준으로 합니다.

## Commands

```powershell
npm ci                 # 잠긴 버전으로 의존성 설치
npm run dev            # Remotion Studio
npm run lint           # ESLint + TypeScript
npm run still:check    # 대표 프레임 렌더
npm run render:preview # 절반 크기 초안 렌더
npm run media:inspect  # 초안 코덱·크기·fps·오디오 확인
npm run render         # 최종 크기 렌더
```

생성 파일은 `out/`에 저장되며 Git에 포함되지 않습니다.

