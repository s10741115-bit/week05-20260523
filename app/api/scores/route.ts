import { NextResponse } from 'next/server';

// 記憶體中的排行榜，伺服器重啟會重置，但超級簡單好用！
// 預設提供一些可愛的學生打字速度（WPM）資料
let scoreBoard = [
  { id: '1', name: '⚡ Alan (Class A)', score: 105 },
  { id: '2', name: '⌨️ Grace (Class B)', score: 92 },
  { id: '3', name: '💻 Bob (Class A)', score: 78 },
];

// GET: 取得依分數（WPM）排序好的排行榜
export async function GET() {
  const sortedScores = [...scoreBoard].sort((a, b) => b.score - a.score);
  return NextResponse.json(sortedScores);
}

// POST: 加入新分數 (WPM)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, score } = body;

    if (!name || typeof score !== 'number') {
      return NextResponse.json({ error: '學生名稱或 WPM 格式錯了喔！' }, { status: 400 });
    }

    const newEntry = {
      id: Date.now().toString(),
      name: name.trim(),
      score: score,
    };

    scoreBoard.push(newEntry);

    return NextResponse.json({ success: true, data: newEntry });
  } catch (error) {
    return NextResponse.json({ error: '後端控制台出錯啦！' }, { status: 500 });
  }
}

