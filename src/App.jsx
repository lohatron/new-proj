import React from "react";

const wrap = {
  background: "linear-gradient(180deg,#D6491F,#0c0c0c)",
  minHeight: "100vh",
  color: "white",
  fontFamily: "sans-serif",
};

const container = {
  width: "1260px",
  margin: "auto",
  display: "flex",
  flexDirection: "column",
  gap: "50px",

};

const nav = {
  width: "100%",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "20px 0",
};

const navLeft = {
  fontSize: "26px",
  fontWeight: "bold",
  cursor: "pointer",
};

const navRight = {
  display: "flex",
  gap: "25px",
  fontSize: "16px",
  cursor: "pointer",
};

const section = {
  width: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  padding: "30px 0",
};

const title = {
  fontSize: "38px",
  fontWeight: "bold",
  color: "white",
  maxWidth: "600px",
};

const text = {
  fontSize: "16px",
  color: "#ddd",
  maxWidth: "600px",
  marginTop: "20px",
};

const btnWrap = {
  display: "flex",
  gap: "20px",
  marginTop: "30px",
};

const btn = {
  padding: "10px 25px",
  borderRadius: "25px",
  border: "none",
  cursor: "pointer",
};

const bigImg = { width: "500px", borderRadius: "12px" };

function App() {
  return (
    <div style={wrap}>
      <div style={container}>

        <div style={nav}>
          <div style={navLeft}>MI</div>
          <ul style={navRight}>
            <li>Главная</li>
            <div>Модель</div>
            <div>Характеристики</div>
            <div>Контакты</div>
          </ul>
        </div>

        
        <div style={{display:"flex",alignItems:"center"}}>
            <div style={section}>
          <h1 style={title}>Стильный электросамокат c мощный аккумулятором</h1>
          <p style={text}>Lorem ipsum dolor sit amet consectetur.</p>

          <div style={btnWrap}>
            <button style={{ ...btn, background: "white", color: "black" }}>Белый</button>
            <button style={{ ...btn, background: "black", color: "white" }}>Черный</button>
          </div>
        </div>

        
        <img style={bigImg}
          src="src/assets/9bc497fd281a91ad7a0d08bbf11ac5bda944ddc1.png"
          alt="img"
        />
        </div>
      </div>
    </div>
  );
}

export default App;
