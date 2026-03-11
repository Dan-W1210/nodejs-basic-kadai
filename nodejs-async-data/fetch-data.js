console.log('fetchData()関数を実行します。');
fetchData();
console.log('fetchData()関数を実行しました。');

let count = 0;

const interval = setInterval(() => {
  count++;
  console.log(`別の処理を実行中...${count}`);

  if (count === 10) {
    clearInterval(interval);
  }
}, 500);

async function fetchData() {
    try {
      console.log('ユーザーデータの取得を開始します。');

      const res = await fetch('https://jsonplaceholder.typicode.com/users', {
        method: 'GET'
      });

      const data = await res.json();

      console.log('データの取得が完了しました。取得件数', data.length, '件');

      console.log('ユーザーデータ一覧：');
      data.forEach(user => {
        console.log(user.name);
      });

      console.log('ユーザーデータの取得が終了しました。');
      } catch (error) {
      console.error('エラー発生：', error);
    }
}