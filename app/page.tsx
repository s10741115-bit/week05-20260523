'use client';

import { useState, useEffect } from 'react';

interface ScoreEntry {
  id: string;
  name: string;
  score: number;
}

export default function Home() {
  const [scores, setScores] = useState<ScoreEntry[]>([]);
  const [name, setName] = useState('');
  const [score, setScore] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // 1. 取得打字速度排行榜 (GET /api/scores)
  const fetchScores = async () => {
    try {
      const res = await fetch('/api/scores');
      if (res.ok) {
        const data = await res.json();
        setScores(data);
      }
    } catch (err) {
      console.error('讀取排行榜失敗：', err);
    }
  };

  useEffect(() => {
    fetchScores();
  }, []);

  // 2. 送出打字速度 (POST /api/scores)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !score) {
      setMessage('⚠️ 請輸入學員姓名與打字 WPM 數值！');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const res = await fetch('/api/scores', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          score: parseInt(score, 10),
        }),
      });

      if (res.ok) {
        setMessage('⚡ 數據上傳成功！網絡傳輸完成！');
        setName('');
        setScore('');
        fetchScores(); // 重新整理排行榜
      } else {
        const data = await res.json();
        setMessage(`❌ 上傳失敗：${data.error || '未知錯誤'}`);
      }
    } catch (err) {
      setMessage('❌ 連線終端機伺服器失敗...');
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <main style={styles.container}>
      {/* 載入 Google Fonts 高科技字體 Share Tech Mono */}
      <link
        href="https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap"
        rel="stylesheet"
      />

      <div style={styles.mainHub}>
        {/* 高科技裝甲邊角裝飾與標籤 */}
        <div style={styles.hudHeader}>
          <span style={styles.hudStatus}>[ 系統狀態: 運作中 ]</span>
          <span style={styles.hudVersion}>核心版本 V.2.46</span>
        </div>

        {/* 科技感大標題 */}
        <div style={styles.titleSection}>
          <h1 style={styles.title}>
            <span style={styles.glitchPrefix}>//</span> 終端打字速度監測儀
          </h1>
          <p style={styles.subtitle}>學員每分鐘字數 (WPM) 數據紀錄系統</p>
        </div>

        {/* 傳輸控制台表單 */}
        <form onSubmit={handleSubmit} style={styles.consoleForm}>
          <div style={styles.consoleLabel}>[ 啟動數據傳輸控制台 ]</div>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>學員識別標記 (學生姓名)</label>
            <input
              type="text"
              placeholder="請輸入學員姓名"
              value={name}
              onChange={(e) => setName(e.target.value.slice(0, 15))}
              style={styles.input}
              maxLength={15}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>打字速率 (WPM 每分鐘字數)</label>
            <input
              type="number"
              placeholder="請輸入 WPM 數值"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              style={styles.input}
              min="1"
              max="300"
              required
            />
          </div>

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? '封包安全傳輸中...' : '⚡ 啟動數據傳輸'}
          </button>
        </form>

        {/* 連線反饋訊息 */}
        {message && <div style={styles.consoleMessage}>{message}</div>}

        {/* 終端機排行榜區塊 */}
        <div style={styles.monitorSection}>
          <div style={styles.monitorHeader}>
            <span style={styles.monitorTitle}>// 極速打字存檔庫</span>
            <span style={styles.blinker}>● 即時掃描中</span>
          </div>
          
          <div style={styles.board}>
            {scores.length === 0 ? (
              <p style={styles.emptyText}>儲存模組中尚無任何數據</p>
            ) : (
              scores.map((item, index) => {
                const isTop1 = index === 0;
                const isTop2 = index === 1;
                const isTop3 = index === 2;

                return (
                  <div
                    key={item.id}
                    style={{
                      ...styles.row,
                      ...(isTop1 ? styles.rowFirst : {}),
                    }}
                  >
                    <div style={{
                      ...styles.rankCol,
                      color: isTop1 ? '#ff007f' : isTop2 ? '#00f0ff' : isTop3 ? '#39ff14' : '#8892b0'
                    }}>
                      {isTop1 ? '名次 01' : isTop2 ? '名次 02' : isTop3 ? '名次 03' : `名次 ${index + 1 < 10 ? `0${index + 1}` : index + 1}`}
                    </div>
                    <div style={{
                      ...styles.nameCol,
                      color: isTop1 ? '#ffffff' : '#ccd6f6'
                    }}>
                      {item.name}
                    </div>
                    <div style={{
                      ...styles.wpmCol,
                      color: isTop1 ? '#ff007f' : isTop2 ? '#00f0ff' : '#ccd6f6'
                    }}>
                      {item.score} WPM
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* 底部邊框飾角 */}
        <div style={styles.hudFooter}>
          <span style={styles.footerText}>安全加密協定已啟用</span>
          <span style={styles.footerText}>連線埠 3000 // 核心連線正常</span>
        </div>
      </div>
    </main>
  );
}

// 🎨 極致 Cyberpunk 科技風 CSS-in-JS 樣式
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    backgroundColor: '#07080d',
    backgroundImage: 'radial-gradient(circle at center, #0d111b 0%, #050608 100%)',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
    color: '#ccd6f6',
    fontFamily: '"Share Tech Mono", "Microsoft JhengHei", monospace',
    boxSizing: 'border-box',
  },
  mainHub: {
    border: '2px solid #00f0ff',
    borderRadius: '10px',
    padding: '30px 20px',
    backgroundColor: 'rgba(10, 12, 22, 0.9)',
    boxShadow: '0 0 25px rgba(0, 240, 255, 0.15), inset 0 0 15px rgba(0, 240, 255, 0.05)',
    maxWidth: '580px',
    width: '100%',
    position: 'relative',
  },
  hudHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '13px',
    color: '#8892b0',
    borderBottom: '1px solid rgba(0, 240, 255, 0.2)',
    paddingBottom: '8px',
    marginBottom: '20px',
  },
  hudStatus: {
    color: '#39ff14',
    textShadow: '0 0 5px rgba(57, 255, 20, 0.5)',
  },
  hudVersion: {
    letterSpacing: '1px',
  },
  titleSection: {
    textAlign: 'center',
    marginBottom: '25px',
  },
  title: {
    fontSize: '26px',
    color: '#ffffff',
    margin: '0 0 8px 0',
    letterSpacing: '1px',
    textShadow: '0 0 10px rgba(255, 255, 255, 0.3)',
  },
  glitchPrefix: {
    color: '#ff007f',
    marginRight: '8px',
    textShadow: '0 0 5px #ff007f',
  },
  subtitle: {
    fontSize: '13px',
    color: '#00f0ff',
    letterSpacing: '1.5px',
    margin: 0,
    textShadow: '0 0 5px rgba(0, 240, 255, 0.4)',
  },
  consoleForm: {
    backgroundColor: '#0c0e18',
    border: '1px solid rgba(0, 240, 255, 0.3)',
    borderRadius: '6px',
    padding: '20px',
    marginBottom: '25px',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    boxShadow: 'inset 0 0 10px rgba(0, 240, 255, 0.05)',
  },
  consoleLabel: {
    fontSize: '13px',
    color: '#ff007f',
    fontWeight: 'bold',
    letterSpacing: '1px',
    borderBottom: '1px dashed rgba(255, 0, 127, 0.3)',
    paddingBottom: '6px',
    marginBottom: '5px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '13px',
    color: '#8892b0',
    letterSpacing: '0.5px',
  },
  input: {
    width: '100%',
    padding: '12px 15px',
    backgroundColor: '#050608',
    border: '1px solid rgba(0, 240, 255, 0.4)',
    borderRadius: '4px',
    color: '#ffffff',
    fontFamily: '"Share Tech Mono", "Microsoft JhengHei", monospace',
    fontSize: '16px',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'all 0.2s ease',
  },
  button: {
    width: '100%',
    padding: '14px',
    backgroundColor: '#ff007f',
    border: 'none',
    borderRadius: '4px',
    color: '#ffffff',
    fontFamily: '"Share Tech Mono", "Microsoft JhengHei", monospace',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    letterSpacing: '1px',
    boxShadow: '0 0 10px rgba(255, 0, 127, 0.3)',
    transition: 'all 0.15s ease',
    marginTop: '5px',
  },
  consoleMessage: {
    fontSize: '14px',
    color: '#39ff14',
    textAlign: 'center',
    marginBottom: '20px',
    textShadow: '0 0 5px rgba(57, 255, 20, 0.5)',
    padding: '8px',
    backgroundColor: 'rgba(57, 255, 20, 0.05)',
    border: '1px solid rgba(57, 255, 20, 0.2)',
    borderRadius: '4px',
  },
  monitorSection: {
    backgroundColor: '#0c0e18',
    border: '1px solid rgba(0, 240, 255, 0.3)',
    borderRadius: '6px',
    padding: '15px',
    boxShadow: 'inset 0 0 10px rgba(0, 240, 255, 0.05)',
  },
  monitorHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid rgba(0, 240, 255, 0.2)',
    paddingBottom: '10px',
    marginBottom: '15px',
  },
  monitorTitle: {
    fontSize: '15px',
    color: '#00f0ff',
    fontWeight: 'bold',
    letterSpacing: '1px',
  },
  blinker: {
    fontSize: '12px',
    color: '#ff007f',
  },
  board: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 12px',
    borderBottom: '1px solid rgba(136, 146, 176, 0.1)',
    fontSize: '16px',
  },
  rowFirst: {
    backgroundColor: 'rgba(255, 0, 127, 0.05)',
    border: '1px solid rgba(255, 0, 127, 0.3)',
    borderRadius: '4px',
  },
  rankCol: {
    width: '22%',
    textAlign: 'left',
    fontWeight: 'bold',
  },
  nameCol: {
    width: '48%',
    textAlign: 'left',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    fontWeight: 'bold',
  },
  wpmCol: {
    width: '30%',
    textAlign: 'right',
    fontWeight: 'bold',
  },
  emptyText: {
    fontSize: '14px',
    color: '#8892b0',
    margin: '20px 0',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  hudFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '12px',
    color: '#8892b0',
    borderTop: '1px solid rgba(0, 240, 255, 0.2)',
    paddingTop: '8px',
    marginTop: '25px',
  },
  footerText: {
    letterSpacing: '0.5px',
  },
};
