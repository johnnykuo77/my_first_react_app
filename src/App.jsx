import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Navbar'; // 引入組件 Navbar
import Footer from './Footer'; // 引入組件 Footer
import Home from './home.jsx';
import { Routes, Route, Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
 

function App() {
  const [count, setCount] = useState(5);
  const [account, setAccount] = useState('');
  const [pwd, setPwd] = useState('');
  const [isOn, setIsOn] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // 記錄登入狀態
  const [userName, setUserName] = useState('');      // 記錄登入者的名字
  
  // 取得目前路徑
  const location = useLocation();
  const navigate = useNavigate(); // 初始化導航功能

  // 處理輸入變動的函式
  const handleChangeAccount = (event) => {
    // event.target.value 就是目前使用者在輸入框打的字
    setAccount(event.target.value);
  };
  const handleChangePwd = (event) => {
    setPwd(event.target.value);
  };
  const handleLogin = async () => {
    // 準備要傳送的物件
    const loginData = {
      account: account,
      password: pwd
    };

    try {
      const response = await fetch('http://localhost/login.php', {
        method: 'POST', // 指定使用 POST 方法
        headers: {
          'Content-Type': 'application/json' // 告訴 PHP 我傳的是 JSON
        },
        body: JSON.stringify(loginData) // 把 JS 物件轉成字串傳送
      });

      const result = await response.json(); // 解析 PHP 回傳的 JSON

      if (result.success) {
        //alert("🎉 " + result.message);
        // 這裡可以做導向，例如：setIsLoggedIn(true)
        setIsLoggedIn(true);
        setUserName(result.name);
        localStorage.setItem('token', 'some-random-string');
        localStorage.setItem('userName', result.name);
        // 執行跳轉至後台
        navigate('/home');
      } else {
        alert("❌ " + result.message);
      }
    } catch (error) {
      console.error("連線錯誤：", error);
      alert("伺服器連線失敗");
    }
  };
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    
    if (savedToken) {
      setIsLoggedIn(true);
      setUserName(localStorage.getItem('userName') || '');
    }
  }, []);

  const handleLogout = () => {
    // 登出時清除 localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    setIsLoggedIn(false);
  };

  return (
    <>

      <div>
        
        <p>目前路徑：{location.pathname}</p>

        <Navbar />
        <nav>
          <ul>
            <li><Link to="/home">首頁</Link> </li>
            <li><a href="/home">a首頁</a></li>
          </ul> 
          
          
         {/* <Link to="/dashboard">後台</Link>*/}
        </nav>
        {isLoggedIn ? <Home /> : (
          <div>
            <input 
              type="text" 
              placeholder="請輸入你的帳號"
              value={account} 
              onChange={handleChangeAccount} 
            />
            <input 
              type="text" 
              placeholder="請輸入你的密碼"
              value={pwd} 
              onChange={handleChangePwd} 
            />

            <button style={{ display: 'block' }} onClick={() => setAccount('')}>清空</button>
            <button style={{ display: 'block' }} onClick={() => alert('你的帳號:' + account + ' 你的密碼:' + pwd)}>輸出結果</button>
            <button style={{ display: 'block' }} onClick={handleLogin}>登入</button>
          </div>
        )} 
        <Routes>
          <Route 
            path="/home" 
            element={isLoggedIn ? <Home /> : <Navigate to="/" />} 
          />
        </Routes>
      </div>

      
        {isLoggedIn ? (
        <div>
          <h1>歡迎回來，{userName}！</h1>
          <p>這是你的後台管理介面。</p>
          <button onClick={handleLogout}>登出</button>
        </div>
        ) : null}    
        {/*<div>
          <a href="https://vite.dev" target="_blank">
            <img src={viteLogo} className="logo" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </div>
        <h1>Vite + React</h1>
        <div className="card">
          <button onClick={() => setCount((count) => count + 2)}>
            count is {count}
          </button>
          <button onClick={() => setIsOn((isOn) => !isOn)}>
            燈現在是 : {isOn ? '開' : '關'}
          </button>
          <p>
            Edit <code>src/App.jsx</code> and save to test HMR
          </p>
        </div>
        <p className="read-the-docs">
          Click on the Vite and React logos to learn more
        </p>
        */}
      <Footer footer_title="我是footer title" />    
    </>
  )
}

export default App
