import React from "react";

const Header: React.FC = () => {
  return (
    <header
      style={{
        backgroundColor: "#F0F8FF", // 밝은 하늘색 배경
        color: "#1A237E",           // 진한 네이비 텍스트 (가독성 우수)
        padding: "16px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
      }}
    >
      <h1 style={{ margin: 0, fontSize: "1.5rem", fontWeight: 700 }}>
        영수증 지출 관리
      </h1>
      <nav style={{ display: "flex", gap: "16px" }}>
        <a href="/" style={{ color: "#1A237E", textDecoration: "none", fontWeight: 600 }}>
          홈
        </a>
        <a href="/history" style={{ color: "#1A237E", textDecoration: "none", fontWeight: 600 }}>
          내역
        </a>
        <a href="/stats" style={{ color: "#1A237E", textDecoration: "none", fontWeight: 600 }}>
          통계
        </a>
      </nav>
    </header>
  );
};

export default Header;
