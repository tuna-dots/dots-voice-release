# 닷츠 보이스

닷츠와 ChatGPT의 답변을 낭독하고 닷츠 통화의 목소리를 바꾸는 비공식 Windows 앱입니다. 한국어 목소리는 원문을 읽고, 일본어 목소리는 일본어로 번역해 읽습니다.

## 다운로드

<!-- dots-app -->
**[닷츠 보이스 v2026.12.30.1 다운로드](https://github.com/tuna-dots/dots-voice-release/releases/download/dots-voice-v2026.12.30.1/DotsVoice-v2026.12.30.1.zip)** · [릴리스 안내](https://github.com/tuna-dots/dots-voice-release/releases/tag/dots-voice-v2026.12.30.1)
<!-- /dots-app -->

- **기존 798MB 배포판**을 쓰는 경우 트레이에서 앱을 종료하고 새 ZIP의 `DotsVoice` 폴더를 기존 폴더에 합쳐 덮어쓰세요. `DotsVoice.exe` 옆에 `steam-voices`가 남아 있어야 합니다. 공식 샘플 310개가 모두 일치하면 다시 다운로드하지 않습니다. 키와 로그인, 개인 설정은 유지됩니다.
- **이미 분리판을 설치했다면** 앱의 업데이트 화면에서 확인할 수 있습니다. 기존 `voice-pack`을 계속 사용합니다.
- **처음 설치하거나 기존 팩이 불완전한 경우** 보이스팩 자동 업데이트를 켜면 기본 310종과 추가 일본어 목소리 8종을 받습니다. 업데이트 후 일본어 168종과 한국어 150종을 사용할 수 있습니다. 수동 설치는 <!-- dots-voices -->[보이스팩 ZIP](https://github.com/tuna-dots/dots-voice-release/releases/download/dots-voice-v2026.12.22/DotsVoice-Voices-v2026.12.22.zip)<!-- /dots-voices -->의 `DotsVoice` 폴더를 본체와 합친 뒤 **업데이트 → 지금 확인 및 설치**를 눌러 추가 목소리를 받으세요. 음성 합성에는 인터넷 연결이 필요합니다.

**업데이트**에서 본체와 보이스팩을 따로 관리할 수 있습니다. 시작할 때와 6시간마다 새 버전을 확인하며, 학생별로 올라온 변경은 해당 학생의 언어별 음성만 받습니다. 본체는 설정 창을 닫고 통화와 낭독이 끝나면 재시작합니다. 데스크탑 샬레 릴리스는 별도로 관리됩니다.

## 사용 가이드

[![노아와 주고받는 세 번의 대화 · 35초 낭독 예시](docs/guide/preview.png)](https://raw.githubusercontent.com/tuna-dots/dots-voice-release/main/docs/guide/quickstart.mp4)

[채팅 낭독 예시 내려받기 · MP4](https://raw.githubusercontent.com/tuna-dots/dots-voice-release/main/docs/guide/quickstart.mp4) · [사용법 이미지 10장 내려받기 · ZIP](https://raw.githubusercontent.com/tuna-dots/dots-voice-release/main/docs/guide/images.zip)

한국어로 받은 답변을 노아가 일본어로 읽는 35초 예시입니다. 채팅 화면과 대화는 시연용으로 구성했고, 닷츠 보이스로 합성한 음성을 사용했습니다. 실제 낭독이 시작되는 시간은 네트워크와 서비스 상태에 따라 달라집니다.

### Fish Audio API 키 발급받기

한국어와 일본어 모두 음성 합성에 본인의 Fish Audio API 키가 필요합니다.

1. 닷츠 보이스에서 **계정 및 번역 → Fish Audio → 키 발급**을 누릅니다. 브라우저가 열리지 않으면 [Fish Audio API 키 관리](https://fish.audio/ko/app/developers/api-keys/)로 직접 이동하세요.
2. Fish Audio에 가입하거나 로그인하고 **API 키 생성**을 누릅니다. 화면 안내에 따라 키를 생성한 뒤 표시된 키를 복사합니다.
3. 닷츠 보이스로 돌아와 **API 키** 칸에 붙여 넣고 **저장 및 적용**을 누릅니다.
4. **시험 재생 → 샘플 재생**으로 확인합니다. 한국어만 사용한다면 번역 계정 연결은 건너뛰세요.

키는 채팅이나 스크린샷에 공개하지 마세요. 모델에 따라 API 이용료가 발생할 수 있습니다. [Fish Audio 대시보드에서 사용량과 요금 확인하기](https://fish.audio/app/developers/)

### 일본어 번역 연결하기

한국어 목소리만 쓰면 이 단계는 건너뛰세요. 일본어로 들으려면 **계정 및 번역 → 일본어 번역 → 번역 서비스**에서 두 가지 중 하나만 선택합니다.

**[03 · ChatGPT로 연결](docs/guide/03.png)**

1. **ChatGPT**를 고르고 **Continue with ChatGPT**를 누릅니다.
2. 브라우저에서 로그인한 뒤 앱에 **구독 사용 가능**이 표시되는지 확인합니다.
3. **ChatGPT 번역 모델**을 선택하고 **저장 및 적용**을 누릅니다. 처음에는 **자동(속도 우선)**으로 두어도 됩니다. 모델 목록이 비어 있으면 **목록 새로고침**을 누르세요.

**[04 · Gemini API로 연결](docs/guide/04.png)**

1. [Google AI Studio의 API 키 페이지](https://aistudio.google.com/apikey)에서 본인 프로젝트의 키를 복사합니다. 키가 없으면 프로젝트를 선택해 생성하세요. [Google의 키 발급 안내](https://ai.google.dev/gemini-api/docs/api-key?hl=ko)도 참고할 수 있습니다.
2. 닷츠 보이스에서 **Gemini API**를 고르고 **Gemini API 키**를 누릅니다. 복사한 키를 붙여 넣고 확인합니다. Fish Audio 키와 별도로 입력해야 합니다.
3. **저장 및 적용**을 누르고 **키 저장됨**을 확인합니다. 이 표시는 키가 저장됐다는 뜻입니다.

**[07 · 번역 시험하기](docs/guide/07.png)**

일본어 목소리를 선택한 뒤 **시험 재생 → 문장 입력해서 재생**에서 짧은 한국어 문장을 입력하고 **번역하고 재생**을 누릅니다. 일본어 번역문과 음성이 나오는지 확인하세요. **샘플 재생**만으로는 번역 연결을 확인할 수 없습니다.

<details>
<summary>단계별 이미지 10장 펼치기</summary>

![01 설치](docs/guide/01.png)

![02 Fish Audio 키 발급](docs/guide/02.png)

![03 ChatGPT 번역 연결](docs/guide/03.png)

![04 Gemini 번역 연결](docs/guide/04.png)

![05 오디오 장치](docs/guide/05.png)

![06 목소리와 언어](docs/guide/06.png)

![07 시험 재생](docs/guide/07.png)

![08 자동 낭독](docs/guide/08.png)

![09 목소리 지정](docs/guide/09.png)

![10 중지와 업데이트](docs/guide/10.png)

</details>

## 처음 실행하기

1. Windows 11에서 ZIP을 모두 풀고 `DotsVoice/DotsVoice.exe`를 실행합니다.
2. [Fish Audio 키를 발급받아 앱에 저장합니다.](#fish-audio-api-키-발급받기) 일본어로 들으려면 [ChatGPT 또는 Gemini API를 연결합니다.](#일본어-번역-연결하기)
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
