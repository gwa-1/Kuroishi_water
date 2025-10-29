// ページが読み込まれたら実行
window.addEventListener("load", () => {
  // bodyにクラスを追加してスクロール禁止
  document.body.classList.add("stop-scroll");

  // 4.5秒後にクラスを外してスクロールを許可
  setTimeout(() => {
    document.body.classList.remove("stop-scroll");
  }, 4500); // 4500ms = 4.5秒
});