"use client";

import { useEffect, useState } from "react";

const products = [
  { name: "루미에르 네크리스", type: "NECKLACE", price: "168,000", pos: "50% 37%" },
  { name: "오닉스 드롭 이어링", type: "EARRINGS", price: "128,000", pos: "72% 25%" },
  { name: "실버 링크 브레이슬릿", type: "BRACELET", price: "148,000", pos: "67% 72%" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState(0);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 1800);
    return () => clearTimeout(timer);
  }, [notice]);

  const addToCart = (name: string) => {
    setCart((value) => value + 1);
    setNotice(`${name} 상품을 장바구니에 담았습니다.`);
  };

  return (
    <main>
      <div className="announcement">신규 회원 10% 혜택 · 무료 배송</div>
      <header className="header">
        <a className="logo" href="#top" aria-label="오닉스 홈">ONYX</a>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="주 메뉴">
          {["NEW", "COLLECTION", "NECKLACE", "EARRINGS", "BRACELET", "JOURNAL"].map((item) => (
            <a href={item === "JOURNAL" ? "#story" : "#collection"} key={item} onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
        </nav>
        <div className="utilities">
          <button aria-label="검색" onClick={() => setNotice("검색 기능을 준비 중입니다.")}>⌕</button>
          <button aria-label="계정" onClick={() => setNotice("로그인 페이지를 준비 중입니다.")}>♙</button>
          <button className="bag" aria-label={`장바구니 ${cart}개`} onClick={() => setNotice(`장바구니에 ${cart}개의 상품이 있습니다.`)}>
            □<span>{cart}</span>
          </button>
          <button className="menu" aria-label="메뉴" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow">THE QUIET SIGNATURE</p>
          <h1>빛보다 오래 남는<br />당신만의 선</h1>
          <p className="hero-description">절제된 형태와 깊은 광택.<br />매일의 순간을 선명하게 만드는 오닉스 주얼리.</p>
          <a className="primary-button" href="#collection">컬렉션 보기 <span>→</span></a>
          <a className="text-link" href="#story">브랜드 스토리</a>
        </div>
        <div className="slide-index" aria-hidden="true">
          <span>01</span><i /><span>02</span><span>03</span>
        </div>
        <p className="hero-caption">SIGNATURE 01 / SILVER 925</p>
      </section>

      <section className="intro" id="story">
        <p className="section-label">OUR PHILOSOPHY</p>
        <h2>조용하지만 분명한 존재감</h2>
        <p>오닉스는 유행보다 오래 남는 균형을 만듭니다. 매일 착용할수록 자연스러워지는 곡선, 피부 위에서 가장 아름답게 빛나는 비율을 연구합니다.</p>
      </section>

      <section className="collection" id="collection">
        <div className="section-heading">
          <div><p className="section-label">NEW COLLECTION</p><h2>Quiet Signature</h2></div>
          <a href="#collection">전체 보기 <span>→</span></a>
        </div>
        <div className="product-grid">
          {products.map((product, index) => (
            <article className="product-card" key={product.name}>
              <div className="product-image" style={{ backgroundPosition: product.pos }}>
                <span>0{index + 1}</span>
                <button onClick={() => addToCart(product.name)} aria-label={`${product.name} 장바구니 담기`}>＋</button>
              </div>
              <p className="product-type">{product.type}</p>
              <div className="product-meta"><h3>{product.name}</h3><p>₩ {product.price}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="editorial">
        <div className="editorial-image" />
        <div className="editorial-copy">
          <p className="section-label">ONYX JOURNAL 01</p>
          <h2>일상에 스며드는<br />하나의 빛</h2>
          <p>단정한 셔츠부터 이브닝 드레스까지. 오닉스의 시그니처 실버는 당신의 하루를 따라 자연스럽게 변화합니다.</p>
          <a className="dark-button" href="#collection">스타일링 제안 보기 <span>→</span></a>
        </div>
      </section>

      <footer>
        <a className="logo" href="#top">ONYX</a>
        <p>매일의 태도를 완성하는 컨템포러리 주얼리</p>
        <div><a href="#collection">이용약관</a><a href="#collection">개인정보처리방침</a><a href="mailto:hello@onyx-jewelry.kr">고객문의</a></div>
        <small>© 2026 ONYX JEWELRY. ALL RIGHTS RESERVED.</small>
      </footer>
      {notice && <div className="toast" role="status">{notice}</div>}
    </main>
  );
}
