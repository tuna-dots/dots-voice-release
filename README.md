# 닷츠 보이스

닷츠와 ChatGPT의 답변을 낭독하고 닷츠 통화의 목소리를 바꾸는 비공식 Windows 앱입니다. 한국어 목소리는 원문을 읽고, 일본어 목소리는 일본어로 번역해 읽습니다.

## 다운로드

<!-- dots-app -->
**[닷츠 보이스 v2026.12.22.1 다운로드](https://github.com/tuna-dots/dots-voice-release/releases/download/dots-voice-v2026.12.22.1/DotsVoice-v2026.12.22.1.zip)** · [릴리스 안내](https://github.com/tuna-dots/dots-voice-release/releases/tag/dots-voice-v2026.12.22.1)
<!-- /dots-app -->

- **기존 798MB 배포판**을 쓰는 경우 트레이에서 앱을 종료하고 새 ZIP의 `DotsVoice` 폴더를 기존 폴더에 합쳐 덮어쓰세요. `DotsVoice.exe` 옆에 `steam-voices`가 남아 있어야 합니다. 공식 샘플 310개가 모두 일치하면 다시 다운로드하지 않습니다. 키와 로그인, 개인 설정은 유지됩니다.
- **이미 분리판을 설치했다면** 앱의 업데이트 화면에서 확인할 수 있습니다. 기존 `voice-pack`을 계속 사용합니다.
- **처음 설치하거나 기존 팩이 불완전한 경우** 자동 업데이트가 켜져 있으면 전체 팩을 받습니다. 일본어 160개와 한국어 150개를 지원합니다. 수동 설치는 <!-- dots-voices -->[보이스팩 ZIP](https://github.com/tuna-dots/dots-voice-release/releases/download/dots-voice-v2026.12.22/DotsVoice-Voices-v2026.12.22.zip)<!-- /dots-voices -->의 `DotsVoice` 폴더를 본체와 합치세요. 음성 합성에는 인터넷 연결이 필요합니다.

**업데이트**에서 본체와 보이스팩을 따로 관리할 수 있습니다. 시작할 때와 6시간마다 새 버전을 확인하며, 학생별로 올라온 변경은 해당 학생의 언어별 음성만 받습니다. 본체는 설정 창을 닫고 통화와 낭독이 끝나면 재시작합니다. 데스크탑 샬레 릴리스는 별도로 관리됩니다.

## 사용 가이드

[![닷츠 보이스 설치부터 자동 낭독까지 · 48초 영상](docs/guide/preview.png)](https://raw.githubusercontent.com/tuna-dots/dots-voice-release/main/docs/guide/quickstart.mp4)

[예시 영상 내려받기 · MP4](https://raw.githubusercontent.com/tuna-dots/dots-voice-release/main/docs/guide/quickstart.mp4) · [사용법 이미지 8장 내려받기 · ZIP](https://raw.githubusercontent.com/tuna-dots/dots-voice-release/main/docs/guide/images.zip)

설치부터 자동 낭독 설정까지 48초로 정리했습니다. 조작 화면은 설명용으로 재구성했습니다. 31초부터 실제 일본어 낭독을 들을 수 있습니다.

<details>
<summary>단계별 이미지 8장 펼치기</summary>

![01 설치](docs/guide/01.png)

![02 계정과 번역](docs/guide/02.png)

![03 오디오 장치](docs/guide/03.png)

![04 목소리와 언어](docs/guide/04.png)

![05 시험 재생](docs/guide/05.png)

![06 자동 낭독](docs/guide/06.png)

![07 목소리 지정](docs/guide/07.png)

![08 중지와 업데이트](docs/guide/08.png)

</details>

## 처음 실행하기

1. Windows 11에서 ZIP을 모두 풀고 `DotsVoice/DotsVoice.exe`를 실행합니다.
2. **계정 및 번역**에 본인의 Fish Audio API 키를 입력합니다. 일본어 번역을 사용할 경우 ChatGPT 또는 Gemini API도 연결합니다.
3. **목소리**와 **오디오 장치**를 고른 뒤 **저장 및 적용**을 누릅니다.
4. **시험 재생 → 샘플 재생**으로 확인합니다. 직접 입력한 문장을 들어 보려면 **시험 재생 → 문장 입력해서 재생**을 선택합니다.

## 주요 기능

- 닷츠, 일반 ChatGPT, 워크, 코덱스 답변의 자동 낭독을 각각 켜고 끌 수 있습니다.
- 용도, 프로젝트, 대화별로 목소리를 지정할 수 있습니다.
- Windows 알림 권한을 설정하면 닫힌 닷츠 대화 알림과 코덱스 행동 허가 요청도 읽을 수 있습니다.
- 앱 상단과 Windows 트레이에서 낭독을 중지할 수 있습니다.

## 계정과 음성 합성

키와 로그인 정보는 각 사용자의 Windows 프로필에 저장됩니다. 읽을 텍스트와 음성 참조 샘플은 합성을 위해 Fish Audio로 전송됩니다. 일본어 번역을 사용할 때는 원문이 선택한 번역 서비스로 전송됩니다.

닷츠 보이스는 비공식 Windows 앱입니다.
