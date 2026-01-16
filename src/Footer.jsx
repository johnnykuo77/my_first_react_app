// 1. 定義組件 (就是一個回傳 HTML 的函式)
function Footer({ footer_title }) {
  return (
    <div id="footer">
      <h2>{footer_title}</h2>
      <ul>
        <li>隱私權政策</li>
        <li>關於我們</li>
      </ul>
    </div>
  );
}

// 2. 匯出組件，讓別人可以用
export default Footer;