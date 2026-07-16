(function(){
"use strict";

/* ---------- サイト内検索インデックス ---------- */
var PAGES=[
 {t:"無線LANとは？Wi-Fiとの違い",u:"/basic/what-is-wifi.html",c:"基礎",k:"wifi とは 違い 初心者 ssid ビーコン 仕組み"},
 {t:"2.4GHz・5GHz・6GHzの違いと使い分け",u:"/basic/frequency.html",c:"基礎",k:"周波数 帯域 バンド 2.4 5 6 ghz 干渉 電子レンジ 使い分け a g"},
 {t:"ルーター/中継機/AP/メッシュの違い",u:"/basic/devices.html",c:"基礎",k:"機器 違い アクセスポイント リピーター どれ"},
 {t:"Wi-Fiの規格を整理【11b〜Wi-Fi 7】",u:"/basic/standards.html",c:"基礎",k:"規格 一覧 11ac 11ax 11n 11be ieee 802.11 世代 歴史"},
 {t:"通信モード：インフラ vs アドホック",u:"/basic/mode.html",c:"基礎",k:"インフラストラクチャ アドホック p2p"},
 {t:"アクセス制御：CSMA/CAのしくみ",u:"/basic/access.html",c:"基礎",k:"csma ca cd 衝突 隠れ端末 rts cts"},
 {t:"通信フレームの構造",u:"/basic/frame.html",c:"基礎",k:"フレーム mac ヘッダ fcs"},
 {t:"変調技術:スペクトラム拡散とOFDM",u:"/basic/modulation.html",c:"基礎",k:"変調 dsss fhss ofdm ofdma スペクトラム拡散"},
 {t:"Wi-Fi 6（11ax）とは",u:"/spec/wifi6.html",c:"規格",k:"wifi6 11ax ofdma mu-mimo twt 1024qam"},
 {t:"Wi-Fi 6Eとは",u:"/spec/wifi6e.html",c:"規格",k:"wifi6e 6ghz 拡張"},
 {t:"Wi-Fi 7（11be）とは",u:"/spec/wifi7.html",c:"規格",k:"wifi7 11be mlo 320mhz 4096qam 最新"},
 {t:"Wi-Fi 6とWi-Fi 7の違い、買い替えるべき？",u:"/spec/wifi6-vs-wifi7.html",c:"規格",k:"wifi6 wifi7 比較 違い 買い替え どっち"},
 {t:"MIMO・MU-MIMO・ビームフォーミング",u:"/spec/mimo.html",c:"規格",k:"mimo アンテナ ビームフォーミング ストリーム"},
 {t:"チャネルと帯域幅（20〜320MHz）",u:"/spec/channel.html",c:"規格",k:"チャネル 帯域幅 干渉 ボンディング 混雑"},
 {t:"WPA2とWPA3の違いと必須設定",u:"/security/wpa.html",c:"セキュリティ",k:"wpa2 wpa3 暗号化 設定 パスワード"},
 {t:"タダ乗り・のぞき見のリスクと対策",u:"/security/risks.html",c:"セキュリティ",k:"タダ乗り 盗聴 不正利用 勝手に使われる 対策"},
 {t:"公衆Wi-Fiを安全に使う方法",u:"/security/public-wifi.html",c:"セキュリティ",k:"公衆 フリーwifi カフェ ホテル vpn 危険"},
 {t:"ゲスト用Wi-Fi・IoT機器の分離",u:"/security/guest.html",c:"セキュリティ",k:"ゲスト 来客 分離 ネットワーク"},
 {t:"Wi-Fi暗号化の歴史：WEPからWPA3まで",u:"/security/encryption.html",c:"セキュリティ",k:"wep wpa tkip aes 暗号化 歴史"},
 {t:"MACフィルタ・SSIDステルスは効く？",u:"/security/myths.html",c:"セキュリティ",k:"macアドレス フィルタリング ステルス 効果"},
 {t:"失敗しないWi-Fiルーターの選び方",u:"/choose/router.html",c:"選び方",k:"ルーター おすすめ 選び方 買い替え 一人暮らし 戸建て マンション ゲーミング"},
 {t:"メッシュWi-Fiの選び方とおすすめ",u:"/choose/mesh/",c:"選び方",k:"メッシュ おすすめ 台数 戸建て バックホール"},
 {t:"Wi-Fi中継機の選び方とおすすめ",u:"/choose/extender/",c:"選び方",k:"中継機 リピーター おすすめ 置き場所 速度半減"},
 {t:"Wi-Fiが遅い・重い 原因と対処法",u:"/trouble/slow/",c:"お悩み",k:"遅い 重い 夜 速度 改善 ipv6"},
 {t:"Wi-Fiがよく切れる・不安定な原因と対策",u:"/trouble/disconnect/",c:"お悩み",k:"切れる 不安定 切断 干渉"},
 {t:"2階・離れた部屋にWi-Fiが届かない時の対処",u:"/trouble/range/",c:"お悩み",k:"届かない 2階 電波 弱い 範囲 部屋"},
 {t:"スマート家電・IoT機器がつながらない時の対処",u:"/trouble/iot/",c:"お悩み",k:"iot 家電 カメラ つながらない 接続できない 2.4ghz"},
 {t:"用語辞典",u:"/words/",c:"辞典",k:"用語 意味 一覧"},
 {t:"用語：OFDMA",u:"/words/#tech",c:"辞典",k:"ofdma とは"},
 {t:"用語：MLO",u:"/words/#tech",c:"辞典",k:"mlo マルチリンク とは"},
 {t:"用語：バンドステアリング",u:"/words/#device",c:"辞典",k:"バンドステアリング とは"},
 {t:"用語：SSID",u:"/words/#device",c:"辞典",k:"ssid essid とは"},
 {t:"用語：WPA3",u:"/words/#security",c:"辞典",k:"wpa3 とは"},
 {t:"用語：VPN",u:"/words/#security",c:"辞典",k:"vpn とは"},
 {t:"運営者について",u:"/about/",c:"サイト情報",k:"運営 会社 について"},
 {t:"お問い合わせ",u:"/contact/",c:"サイト情報",k:"問い合わせ 連絡 メール"}
];

function ready(fn){
  if(document.readyState!=="loading"){fn();}
  else{document.addEventListener("DOMContentLoaded",fn);}
}

ready(function(){

  /* ---------- モバイル用ハンバーガーメニュー ---------- */
  var inner=document.querySelector(".site-header .inner");
  var nav=document.querySelector("nav.gnav");
  if(inner&&nav){
    var btn=document.createElement("button");
    btn.className="menu-btn";
    btn.setAttribute("aria-label","メニューを開く");
    btn.innerHTML="&#9776;";
    btn.addEventListener("click",function(){
      var open=nav.classList.toggle("open");
      btn.setAttribute("aria-label",open?"メニューを閉じる":"メニューを開く");
    });
    inner.appendChild(btn);
    document.addEventListener("click",function(e){
      if(!inner.contains(e.target)){nav.classList.remove("open");}
    });
  }

  /* ---------- パンくず構造化データ ---------- */
  var bcEl=document.querySelector(".breadcrumb");
  if(bcEl){
    var items=[],pos=1;
    bcEl.querySelectorAll("a").forEach(function(a){
      items.push({"@type":"ListItem","position":pos++,"name":a.textContent.trim(),"item":new URL(a.getAttribute("href"),location.origin).href});
    });
    var parts=bcEl.textContent.split("›");
    var last=parts[parts.length-1].trim();
    if(last){items.push({"@type":"ListItem","position":pos,"name":last});}
    if(items.length>1){
      var s=document.createElement("script");
      s.type="application/ld+json";
      s.textContent=JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":items});
      document.head.appendChild(s);
    }
  }

  /* ---------- FAQ構造化データ ---------- */
  var qEls=document.querySelectorAll(".faq-q");
  if(qEls.length){
    var faqs=[];
    qEls.forEach(function(q){
      var a=q.nextElementSibling;
      if(a&&a.classList.contains("faq-a")){
        faqs.push({"@type":"Question","name":q.textContent.replace(/^Q\.\s*/,"").trim(),
          "acceptedAnswer":{"@type":"Answer","text":a.textContent.trim()}});
      }
    });
    if(faqs.length){
      var f=document.createElement("script");
      f.type="application/ld+json";
      f.textContent=JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqs});
      document.head.appendChild(f);
    }
  }

  /* ---------- サイト内検索 ---------- */
  var input=document.getElementById("site-search");
  var box=document.getElementById("search-results");
  if(input&&box){
    function norm(s){return s.toLowerCase().replace(/[ー－\s]+/g," ").trim();}
    function search(q){
      q=norm(q);
      if(!q){return [];}
      var tokens=q.split(" ").filter(Boolean);
      return PAGES.filter(function(p){
        var hay=norm(p.t+" "+p.k+" "+p.c);
        return tokens.every(function(tk){return hay.indexOf(tk)!==-1;});
      }).slice(0,8);
    }
    function render(list){
      box.innerHTML="";
      if(!input.value.trim()){box.classList.remove("show");return;}
      if(!list.length){
        box.innerHTML='<div class="none">見つかりませんでした。<a href="/words/">用語辞典</a>もお試しください。</div>';
        box.classList.add("show");return;
      }
      list.forEach(function(p){
        var a=document.createElement("a");
        a.href=p.u;
        a.innerHTML='<span class="cat">'+p.c+'</span><span>'+p.t+'</span>';
        box.appendChild(a);
      });
      box.classList.add("show");
    }
    input.addEventListener("input",function(){render(search(input.value));});
    input.addEventListener("keydown",function(e){
      if(e.key==="Enter"){
        var r=search(input.value);
        if(r.length){location.href=r[0].u;}
      }
    });
    var go=document.getElementById("search-go");
    if(go){go.addEventListener("click",function(){
      var r=search(input.value);
      if(r.length){location.href=r[0].u;}else{render([]);}
    });}
    document.addEventListener("click",function(e){
      if(!box.contains(e.target)&&e.target!==input){box.classList.remove("show");}
    });
  }

});
})();
