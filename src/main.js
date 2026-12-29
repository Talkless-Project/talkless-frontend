import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  const [status, setStatus] = useState('연결 확인 중');

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/status', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('연결 실패');
        return response.json();
      })
      .then((result) => setStatus(result.status === 'ok' ? '연결됨' : '응답 확인 필요'))
      .catch((error) => {
        if (error.name !== 'AbortError') setStatus('연결되지 않음');
      });
    return () => controller.abort();
  }, []);

  return React.createElement('main', null,
    React.createElement('h1', null, 'Talkless'),
    React.createElement('p', null, '프로젝트와 업무의 흐름을 함께 관리합니다.'),
    React.createElement('p', { role: 'status' }, `백엔드: ${status}`),
    React.createElement('p', null, '회원가입과 업무 관리 기능은 준비 중입니다.')
  );
}

createRoot(document.getElementById('root')).render(React.createElement(App));