// 1. 定義組件 (就是一個回傳 HTML 的函式)
function Navbar() {
  return (
    <nav className="navbar">
      <h2>我是選單 title</h2>
      <ul>
        <li>首頁</li>
        <li>產品</li>
      </ul>
    </nav>
  );
}

// 2. 匯出組件，讓別人可以用
export default Navbar;