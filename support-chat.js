const topics = [
  ['体験版・動作確認', /体験|対応|機種|動作/, '遊ぶ予定の端末とブラウザで無料体験版を開き、起動と操作をお試しください。', 'https://babushot-trial.happy-puppy-7420.chatgpt.site/', '無料体験版を開く'],
  ['購入済み・復旧コード', /復旧|コード|購入済|機種変更|買い直/, '購入済みの表示が出ないときは、買い直す前に復旧コードを使ってください。コードが見つからなければメールでお問い合わせください。', 'https://babushot.happy-puppy-7420.chatgpt.site/recover', '購入の復旧を開く'],
  ['ホーム画面への追加・再追加', /ホーム|アイコン|再追加/, '購入後に本編の画面を開き、ブラウザからホーム画面に追加します。アイコンを消した場合も、購入済みの状態で開いて追加し直せます。', '#home-screen', '画像付きの追加手順を見る'],
  ['支払い方法', /支払|カード|paypay|apple pay|値段|価格/, '本編は税込500円の一回払いです。カードと対応端末のApple Payが利用できます。PayPayは審査完了後に追加予定です。'],
  ['返金・決済トラブル', /返金|請求|二重|キャンセル|決済/, '二重決済、誤請求、購入後に遊べない場合はメールでご連絡ください。確認のうえ対応します。', 'babushot-commerce.html', '返金条件を見る'],
  ['本編が起動しない', /起動|開か|遊べ|エラー|止ま/, '購入済みの表示が出ない場合は復旧コードをお試しください。購入済みの状態でも起動できない場合は、お使いの機種、ブラウザ、画面の表示を添えてメールでご連絡ください。', '#support-email', 'メール窓口へ']
];
const chat = document.querySelector('#support-chat');
const choices = chat.querySelector('.support-choices');
const log = chat.querySelector('[role="log"]');
const form = chat.querySelector('form');
const input = form.querySelector('input');
function reply(question, matches) {
  const item = document.createElement('div');
  const heading = document.createElement('strong');
  heading.textContent = question;
  item.append(heading);
  for (const [, , answer, url, label] of matches) {
    const paragraph = document.createElement('p');
    paragraph.textContent = answer;
    if (url) {
      const link = document.createElement('a');
      link.href = url;
      link.className = 'babushot-disclosure-link';
      link.textContent = label;
      paragraph.append(' ', link);
    }
    item.append(paragraph);
  }
  log.replaceChildren(item);
}
for (const topic of topics) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = topic[0];
  button.addEventListener('click', () => reply(topic[0], [topic]));
  choices.append(button);
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const question = input.value.trim();
  if (!question) return;
  const searchable = question.normalize('NFKC').toLowerCase();
  const matches = topics.filter(topic => topic[1].test(searchable));
  reply(question, matches.length ? matches : [[null, null, '案内が見つかりませんでした。メールでお問い合わせください。', '#support-email', 'メール窓口へ']]);
  input.value = '';
});
chat.hidden = false;
