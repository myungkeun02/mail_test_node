# 네이버 SMTP 메일 발송 테스트

네이버 SMTP를 사용하여 메일을 발송하는 간단한 테스트 모듈입니다.

## 📋 사전 준비

### 1. 네이버 앱 비밀번호 생성

네이버 SMTP를 사용하려면 **앱 비밀번호**가 필요합니다. 일반 비밀번호로는 인증이 되지 않습니다.

1. [네이버 로그인](https://nid.naver.com/nidlogin.login) 후 접속
2. **내정보** → **보안설정** 이동
3. **2단계 인증** 설정 (아직 설정하지 않은 경우)
4. **앱 비밀번호** 메뉴에서 새 앱 비밀번호 생성
5. 생성된 16자리 비밀번호 복사 (한 번만 표시되므로 주의!)

## 🚀 설치 및 실행

### 1. 의존성 설치

```bash
yarn install
```

### 2. 환경 변수 설정

`.env.example` 파일을 참고하여 `.env` 파일을 생성하세요:

```bash
cp .env.example .env
```

`.env` 파일을 열어 다음 내용을 입력하세요:

```env
NAVER_EMAIL=your_email@naver.com
NAVER_PASSWORD=your_app_password
TO_EMAIL=recipient@example.com
```

**중요:**
- `NAVER_EMAIL`: 네이버 이메일 주소
- `NAVER_PASSWORD`: 네이버 앱 비밀번호 (일반 비밀번호 아님!)
- `TO_EMAIL`: 받는 사람 이메일 (선택사항, 생략 시 보내는 사람과 동일)

### 3. 테스트 실행

```bash
yarn test
```

또는

```bash
node mail-test.js
```

## 📧 사용 예시

### 기본 사용

```javascript
import sendTestEmail from './mail-test.js';

sendTestEmail();
```

### 환경 변수 없이 직접 실행

환경 변수 대신 코드에서 직접 설정하려면 `mail-test.js` 파일을 수정하세요:

```javascript
const naverEmail = 'your_email@naver.com';
const naverPassword = 'your_app_password';
const toEmail = 'recipient@example.com';
```

## 🔧 네이버 SMTP 설정 정보

- **SMTP 서버**: smtp.naver.com
- **포트**: 587 (TLS)
- **보안**: STARTTLS
- **인증**: 필수 (네이버 계정 + 앱 비밀번호)

## ⚠️ 주의사항

1. **앱 비밀번호 필수**: 일반 비밀번호로는 인증이 되지 않습니다.
2. **2단계 인증 필요**: 앱 비밀번호를 생성하려면 2단계 인증이 설정되어 있어야 합니다.
3. **환경 변수 보안**: `.env` 파일은 절대 Git에 커밋하지 마세요. (`.gitignore`에 포함됨)

## 🐛 문제 해결

### 인증 실패 (EAUTH)

- 네이버 앱 비밀번호를 사용하고 있는지 확인
- 앱 비밀번호가 올바른지 확인 (16자리)
- 2단계 인증이 설정되어 있는지 확인

### 연결 실패 (ECONNECTION)

- 네트워크 연결 확인
- 방화벽 설정 확인
- 네이버 SMTP 서버 상태 확인

## 📦 의존성

- `nodemailer`: 메일 발송 라이브러리
- `dotenv`: 환경 변수 관리

## 📝 라이선스

ISC

