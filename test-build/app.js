document.addEventListener('DOMContentLoaded', function() {
    console.log('Test build loaded successfully!');
    
    const testButton = document.getElementById('testButton');
    if (testButton) {
      testButton.addEventListener('click', function() {
        alert('버튼이 작동합니다! 테스트 빌드가 정상적으로 실행 중입니다.');
      });
    }
    
    // 현재 시간 표시를 위한 요소 추가
    const header = document.querySelector('header');
    const timeDisplay = document.createElement('p');
    timeDisplay.style.fontSize = '14px';
    timeDisplay.style.marginTop = '10px';
    header.appendChild(timeDisplay);
    
    // 시간 업데이트 함수
    function updateTime() {
      const now = new Date();
      timeDisplay.textContent = `현재 시간: ${now.toLocaleString()}`;
    }
    
    // 초기 시간 설정 및 1초마다 업데이트
    updateTime();
    setInterval(updateTime, 1000);
  });