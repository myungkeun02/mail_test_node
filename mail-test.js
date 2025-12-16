import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

// 환경 변수 로드
dotenv.config();

/**
 * 네이버 SMTP를 사용한 메일 발송 테스트 함수
 */
async function sendTestEmail() {
  // 환경 변수에서 설정값 가져오기
  const naverEmail = process.env.NAVER_EMAIL;
  const naverPassword = process.env.NAVER_PASSWORD;
  const toEmail = process.env.TO_EMAIL || naverEmail; // 받는 사람 이메일 (기본값: 보내는 사람과 동일)

  // 필수 환경 변수 확인
  if (!naverEmail || !naverPassword) {
    console.error('❌ 오류: NAVER_EMAIL과 NAVER_PASSWORD 환경 변수를 설정해주세요.');
    console.log('\n.env 파일을 생성하고 다음 내용을 추가하세요:');
    console.log('NAVER_EMAIL=your_email@naver.com');
    console.log('NAVER_PASSWORD=your_app_password');
    console.log('TO_EMAIL=recipient@example.com (선택사항)');
    process.exit(1);
  }

  console.log('📧 네이버 SMTP 메일 발송 테스트 시작...\n');
  console.log(`보내는 사람: ${naverEmail}`);
  console.log(`받는 사람: ${toEmail}\n`);

  try {
    // 네이버 SMTP 트랜스포터 생성
    const transporter = nodemailer.createTransport({
      host: 'smtp.naver.com',
      port: 587,
      secure: false, // TLS 사용
      auth: {
        user: naverEmail,
        pass: naverPassword, // 네이버 앱 비밀번호 사용
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    // 연결 테스트
    console.log('🔌 SMTP 서버 연결 확인 중...');
    await transporter.verify();
    console.log('✅ SMTP 서버 연결 성공!\n');

    // 메일 옵션 설정
    const mailOptions = {
      from: `"테스트 발신자" <${naverEmail}>`,
      to: toEmail,
      subject: '네이버 SMTP 테스트 메일',
      text: '이것은 네이버 SMTP를 통한 테스트 메일입니다.',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #03C75A;">✅ 네이버 SMTP 테스트 성공!</h2>
          <p>이 메일은 <strong>Node.js</strong>와 <strong>nodemailer</strong>를 사용하여 발송되었습니다.</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
          <p style="color: #666; font-size: 14px;">
            발송 시간: ${new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })}
          </p>
        </div>
      `,
    };

    // 메일 발송
    console.log('📤 메일 발송 중...');
    const info = await transporter.sendMail(mailOptions);

    console.log('\n✅ 메일 발송 성공!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`📨 메시지 ID: ${info.messageId}`);
    console.log(`📧 받는 사람: ${toEmail}`);
    console.log(`⏰ 발송 시간: ${new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    // 응답 정보 출력 (선택사항)
    console.log('📋 상세 정보:');
    console.log(JSON.stringify(info, null, 2));

  } catch (error) {
    console.error('\n❌ 메일 발송 실패:');
    console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    if (error.code === 'EAUTH') {
      console.error('인증 실패: 네이버 이메일 주소와 앱 비밀번호를 확인해주세요.');
      console.error('\n💡 네이버 앱 비밀번호 설정 방법:');
      console.error('1. 네이버 로그인 → 내정보 → 보안설정');
      console.error('2. 2단계 인증 설정 → 앱 비밀번호 생성');
      console.error('3. 생성된 앱 비밀번호를 .env 파일의 NAVER_PASSWORD에 입력');
    } else if (error.code === 'ECONNECTION') {
      console.error('연결 실패: 네트워크 연결을 확인해주세요.');
    } else {
      console.error(`오류 코드: ${error.code || 'UNKNOWN'}`);
      console.error(`오류 메시지: ${error.message}`);
    }
    
    console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    console.error('전체 오류 정보:');
    console.error(error);
    
    process.exit(1);
  }
}

// 메인 실행
sendTestEmail();

