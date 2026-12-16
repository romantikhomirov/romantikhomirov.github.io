/*
 * Portfolio heroes: four little "match-3 gems" locked in cages next to the G5 project titles.
 * Click a cage to free its hero; freed heroes walk along the bottom of the screen.
 * Red / green / yellow / blue = the four classic match-3 gem colors.
 * No persistence on purpose: reloading the page locks everybody up again.
 * The heroes walk for every visitor (the walking is the whole point of the page toy); they never move unless a cage was opened.
 */
(function () {
  'use strict';
  var CALM = false;   // (reduced-motion "calm" mode was dropped on purpose: heroes should always walk)

  var uid = 0;
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[(Math.random() * a.length) | 0]; }

  /* ------------------------------------------------------------------ sprites */
  // Every sprite is drawn in a 72x74 box (viewBox "-4 -8 72 74") with .body / .legL / .legR / .pL / .pR parts.
  function gem(c, before, after) {
    var id = 'hg' + (uid++);
    return '<defs><linearGradient id="' + id + '" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".5" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></linearGradient></defs>' +
      '<ellipse class="shadow" cx="32" cy="62" rx="20" ry="3.5" fill="#000" opacity=".25"/>' +
      '<g class="legs"><ellipse class="legL" cx="22" cy="59" rx="7" ry="4" fill="' + c[2] + '" stroke="#000" stroke-opacity=".25" stroke-width="1.2"/><ellipse class="legR" cx="42" cy="59" rx="7" ry="4" fill="' + c[2] + '" stroke="#000" stroke-opacity=".25" stroke-width="1.2"/></g>' +
      '<g class="body">' + (before || '') +
      '<path d="M21 17 H43 L56 29 L59 45 L49 58 H15 L5 45 L8 29Z" fill="url(#' + id + ')" stroke="' + c[2] + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M21 17 H43 L50 25 H14Z" fill="#fff" opacity=".32"/><path d="M8 29 L14 25 L11 45 L5 45Z" fill="#fff" opacity=".18"/><path d="M14 25 H50 L53 31 H11Z" fill="#fff" opacity=".12"/>' +
      '<path d="M16 22 q4-4 9-4" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".75"/>' +
      '<circle cx="24" cy="39" r="7.2" fill="#fff"/><circle class="pL" cx="24" cy="39" r="3.5" fill="#1b2a3d"/><circle cx="41" cy="39" r="7.2" fill="#fff"/><circle class="pR" cx="41" cy="39" r="3.5" fill="#1b2a3d"/>' +
      '<path d="M27 49 Q32.5 54 38 49" stroke="#1b2a3d" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="14" cy="47" rx="3.4" ry="2.1" fill="#ff7a8a" opacity=".45"/><ellipse cx="51" cy="47" rx="3.4" ry="2.1" fill="#ff7a8a" opacity=".45"/>' +
      (after || '') + '</g>';
  }

  // Jewels of Rome: RED gem in a Roman legionary helmet (bronze galea, red horsehair crest, cheek guards) with a gold-trimmed scutum
  function rome() {
    var crest = '<path d="M13 16 Q32 -9 51 16 L47 19 Q32 2 17 19Z" fill="#c62828" stroke="#6a0f0f" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<path d="M22 8 L21 17 M27 4.5 L26 15 M32 3.5 L32 14 M37 4.5 L38 15 M42 8 L43 17" stroke="#6a0f0f" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>';
    var helm = '<path d="M11 28 C10 9 54 9 53 28 L50 28 C48 20 16 20 14 28Z" fill="#e4b64a" stroke="#7a5200" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<path d="M14 21 Q32 12 50 21 L50.4 25 Q32 17 13.6 25Z" fill="#c9962b" stroke="#7a5200" stroke-width="1.3"/>' +
      '<path d="M18 16 Q24 11 30 11" stroke="#fff6c8" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M12 26 C5 26 4 33 7 37 C9 40 13 38 14 34Z M52 26 C59 26 60 33 57 37 C55 40 51 38 50 34Z" fill="#e4b64a" stroke="#7a5200" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<circle cx="9.6" cy="31" r="1.5" fill="#7a5200"/><circle cx="54.4" cy="31" r="1.5" fill="#7a5200"/>';
    var shield = '<g transform="translate(-1 0)"><path d="M1 44 H21 V62 Q11 68 1 62Z" fill="#b71c1c" stroke="#e4b64a" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<circle cx="11" cy="53" r="3.4" fill="#e4b64a" stroke="#7a5200" stroke-width="1.2"/><path d="M11 46 V60 M4 53 H18" stroke="#e4b64a" stroke-width="1.8" stroke-linecap="round"/></g>';
    return gem(['#ff9a9a', '#e53935', '#8f1313'], crest, helm + shield);
  }
  // Sherlock: BLUE gem with a deerstalker cap, red scarf and a magnifying glass
  function sherlock() {
    var cap = '<path d="M12 24 C12 6 52 6 52 24 C42 18 22 18 12 24Z" fill="#b89b6a" stroke="#5a4326" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<path d="M14 21 H50 M20 12 V19 M32 8 V18 M44 12 V19" stroke="#8c7048" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M10 25 C4 24 3 34 8 36 C12 32 12 28 14 26Z M54 25 C60 24 61 34 56 36 C52 32 52 28 50 26Z" fill="#a8895a" stroke="#5a4326" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<path d="M16 24 Q32 18 48 24 L47 27 Q32 21 17 27Z" fill="#7a5f38" stroke="#5a4326" stroke-width="1.2"/>' +
      '<circle cx="32" cy="9" r="3" fill="#7a5f38" stroke="#5a4326" stroke-width="1.2"/>';
    var scarf = '<path d="M9 52 Q32 62 55 52 L56 58 Q32 67 8 58Z" fill="#e53935" stroke="#7a1010" stroke-width="1.6" stroke-linejoin="round"/><path d="M42 58 l6 9 4-2 -3-9Z" fill="#e53935" stroke="#7a1010" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="M18 55 l-1 4 M26 57 l-1 4 M34 57 l-1 4" stroke="#fff" stroke-width="1.4" opacity=".7" stroke-linecap="round"/>' +
      '<path d="M27 51 L16 55" stroke="#4a3320" stroke-width="2.6" stroke-linecap="round"/><path d="M10 50 H17 V58 Q13.5 60 10 58Z" fill="#6b4a2a" stroke="#3a2815" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="M49 46 L57 58" stroke="#7a5200" stroke-width="3.4" stroke-linecap="round"/><circle cx="58.5" cy="59.5" r="4.6" fill="#9fd2ff" stroke="#164f9a" stroke-width="1.8"/>' +
      '<circle cx="42" cy="38" r="11.5" fill="#d8f1ff" fill-opacity=".38" stroke="#e4b64a" stroke-width="3"/><circle cx="42" cy="38" r="11.5" fill="none" stroke="#7a5200" stroke-width="1.1"/>' +
      '<path d="M34 33 q3-4 8-4" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".9"/>';
    return gem(['#9fd2ff', '#3a8ee8', '#164f9a'], '', cap + scarf);
  }
  // Twilight Land: GREEN gem (the teal blouse on the cover) with wavy blonde hair, a little red hat and a pearl necklace
  function twilight() {
    var hairBack = '<path d="M10 28 C-1 32 -1 54 9 60 C7 52 9 44 12 38Z M54 28 C65 32 65 54 55 60 C57 52 55 44 52 38Z" fill="#f2c94c" stroke="#a87a10" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<path d="M5 42 q-3 3 0 6 M59 42 q3 3 0 6" stroke="#a87a10" stroke-width="1.3" fill="none" stroke-linecap="round"/>';
    var front = '<path d="M11 28 C11 14 53 14 53 28 C46 23 38 26 32 20 C27 26 18 23 11 28Z" fill="#f2c94c" stroke="#a87a10" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<g transform="rotate(-9 32 18)"><path d="M10 19 Q32 8 54 19 Q32 25 10 19Z" fill="#c62828" stroke="#6a0f0f" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<path d="M20 17 C18 5 46 5 44 17 Q32 21 20 17Z" fill="#d93636" stroke="#6a0f0f" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<path d="M20.4 14.6 Q32 19 43.6 14.6 L43.8 17.6 Q32 21.6 20.2 17.6Z" fill="#fff6dc" stroke="#b79a5a" stroke-width="1"/></g>' +
      '<path d="M27 49.5 Q32.5 54.5 38 49.5 Q32.5 52 27 49.5Z" fill="#d81b4a" stroke="#d81b4a" stroke-width="1" stroke-linejoin="round"/>';
    var pearls = '';
    for (var i = 0; i < 7; i++) { var x = 14 + i * 6, y = 55 + Math.sin(i / 6 * Math.PI) * 5; pearls += '<circle cx="' + x + '" cy="' + y.toFixed(1) + '" r="2.5" fill="#fffaf0" stroke="#b9a77a" stroke-width=".9"/>'; }
    var earr = '<circle cx="8" cy="43" r="2.2" fill="#fffaf0" stroke="#b9a77a" stroke-width=".9"/><circle cx="56" cy="43" r="2.2" fill="#fffaf0" stroke="#b9a77a" stroke-width=".9"/>';
    return gem(['#8ff0b0', '#2fc46a', '#13783a'], hairBack, front + pearls + earr);
  }
  // Spooky Suites: the fluffy orange horned monster from the game's cover art (YELLOW/orange team)
  function spooky() {
    var id = 'mo' + (uid++);
    return '<defs><radialGradient id="' + id + '" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#ffd86a"/><stop offset=".55" stop-color="#ffa62e"/><stop offset="1" stop-color="#e2700f"/></radialGradient>' +
      '<linearGradient id="' + id + 'h" x1="0" x2="1"><stop offset="0" stop-color="#8a6a52"/><stop offset=".5" stop-color="#5a3f2e"/><stop offset="1" stop-color="#3a2a20"/></linearGradient></defs>' +
      '<ellipse class="shadow" cx="32" cy="62" rx="20" ry="3.5" fill="#000" opacity=".25"/>' +
      '<g class="legs"><ellipse class="legL" cx="23" cy="58" rx="7" ry="4.4" fill="#e2700f" stroke="#a8480a" stroke-width="1.6"/><ellipse class="legR" cx="41" cy="58" rx="7" ry="4.4" fill="#e2700f" stroke="#a8480a" stroke-width="1.6"/></g>' +
      '<g class="body">' +
      '<path d="M17 20 C8 16 6 6 12 -2 C13 6 19 10 24 13Z" fill="url(#' + id + 'h)" stroke="#2e1e16" stroke-width="1.8" stroke-linejoin="round"/><path d="M10.5 6 l6 1.6 M12.2 0.6 l5.2 2.4" stroke="#c0392b" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M47 20 C56 16 58 6 52 -2 C51 6 45 10 40 13Z" fill="url(#' + id + 'h)" stroke="#2e1e16" stroke-width="1.8" stroke-linejoin="round"/><path d="M53.5 6 l-6 1.6 M51.8 0.6 l-5.2 2.4" stroke="#c0392b" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M10 40 Q0 38 -2 46 Q4 44 8 48Z" fill="#ffa62e" stroke="#c4540c" stroke-width="1.8" stroke-linejoin="round"/><path d="M54 40 Q64 38 66 46 Q60 44 56 48Z" fill="#ffa62e" stroke="#c4540c" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<path d="M32 14 L36 18 L42 15 L43 21 L50 21 L48 27 L55 31 L51 36 L57 42 L51 46 L54 53 L46 54 L44 60 L38 57 L32 61 L26 57 L20 60 L18 54 L10 53 L13 46 L7 42 L13 36 L9 31 L16 27 L14 21 L21 21 L22 15 L28 18Z" fill="url(#' + id + ')" stroke="#c4540c" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M24 46 L28 41 L32 45 L36 41 L40 46 L38 52 L35 50 L32 56 L29 50 L26 52Z" fill="#fff0cf" stroke="#d9b87a" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<circle cx="23" cy="29" r="8.4" fill="#fff" stroke="#c4540c" stroke-width="1.4"/><g class="pL"><circle cx="23" cy="29" r="5" fill="#2c5fd0"/><circle cx="23" cy="29" r="2.6" fill="#0b1636"/><circle cx="21.6" cy="27.4" r="1.2" fill="#fff"/></g>' +
      '<circle cx="42" cy="29" r="8.4" fill="#fff" stroke="#c4540c" stroke-width="1.4"/><g class="pR"><circle cx="42" cy="29" r="5" fill="#2c5fd0"/><circle cx="42" cy="29" r="2.6" fill="#0b1636"/><circle cx="40.6" cy="27.4" r="1.2" fill="#fff"/></g>' +
      '<path d="M22 38 Q32 53 43 38 Q32 42 22 38Z" fill="#7a1020" stroke="#4a0a14" stroke-width="1.6" stroke-linejoin="round"/><path d="M30 45 Q34 43 38 44 Q38 49 34 49 Q31 48 30 45Z" fill="#ff5a6e"/>' +
      '<path d="M24 38.6 l2 3.6 2-3.2 M38 39 l2 3.4 2-3.4" fill="#fff" stroke="#fff" stroke-width="1" stroke-linejoin="round"/></g>';
  }

  var HEROES = [
    { name: 'Rome', wrong: 'Not my color, citizen!', sit: 'Ave, this seat is mine!', col: '#e53935', bye: 'Vale, friends!', dy: 10, dx: -5, key: 'jewels-of-rome', draw: rome,
      lines: ['Ave!', 'Veni, vidi, vici!', 'All roads lead to Rome', 'Senate approved this move!', 'I\'m a red gem, not a tomato', 'Rome wasn\'t built in one move', 'Hail, citizens!', 'Emperors love a good combo', 'Salve, traveler!', 'Keep calm and match on'],
      free: ['Libertas!', 'Veni, vidi, escapi!', 'Ave, freedom!'] },
    { name: 'Sherlock', wrong: 'Not my case, I mean color!', sit: 'Elementary, I found my seat!', col: '#3a8ee8', bye: 'Until the next case!', key: 'sherlock-hidden', draw: sherlock,
      lines: ['Elementary!', 'The game is afoot!', 'I see a clue!', 'Curious... very curious', 'Come, Watson!', 'Blue gem, red scarf, great style', 'Footprints don\'t lie!', 'Tea and a clue, please!', 'Nothing escapes my magnifying glass', 'Every detail tells a story'],
      free: ['Case closed: I\'m free!', 'Escape? Elementary!', 'Back to the case!'] },
    { name: 'Spooky', wrong: 'Boo! That one\'s not mine!', sit: 'Ahh, such a cozy spot!', col: '#ffb52e', bye: 'Boo-bye!', dy: 10, dx: -5, key: 'spooky-suites', draw: spooky,
      lines: ['Boo!', 'Is it nap time yet?', 'Trick or treat!', 'Any snacks in this suite?', 'Welcome to my haunted suite!', 'Is this room haunted? Yes, by me', 'Scary? Me? I\'m fluffy', 'Cozy nights are the best nights', 'Did somebody say party?', 'Happy haunting!'],
      free: ['Free at last! Rawr!', 'Boo! I\'m out!'] },
    { name: 'Twilight', wrong: 'Gee, that\'s not my color!', sit: 'Swell, a seat with a view!', col: '#2fc46a', bye: 'Toodle-oo!', dy: 10, dx: -5, key: 'twilight-land', draw: twilight,
      lines: ['Swell!', 'Gee whiz!', 'Oh, how delightful!', 'Watch out for the purple mist', 'Hats off to a good mystery!', 'Is my hat on straight?', 'What a mysterious move!', 'I never go out without my hat', 'Twilight is my favorite time of day', 'Purple skies make me smile!'],
      free: ['What a marvelous escape!', 'A hat-tip to freedom!'] }
  ];

  function svgOf(h, inner) {
    var body = h.draw();
    return inner ? body : '<svg class="hsv" viewBox="-4 -8 72 74" width="66" height="68" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
  }

  /* ------------------------------------------------------------------ styles */
  var css = [
    '.hero{position:fixed;left:0;top:0;z-index:99990;width:66px;height:68px;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none;will-change:transform;}',
    '.hero.hidden{display:none;}.hero:active{cursor:grabbing;}',
    '.hero .hci{width:100%;height:100%;transform-origin:50% 100%;}',
    '.hero svg{display:block;overflow:visible;}',
    '.hero .body,.hero .legL,.hero .legR{transform-box:fill-box;transform-origin:50% 100%;}',
    '.hero[data-s=idle] .body{animation:hbreathe 2.6s ease-in-out infinite;}',
    '.hero[data-s=walk] .body{animation:hbob .34s ease-in-out infinite alternate;}',
    '.hero[data-s=walk] .legL{animation:hstepA .34s ease-in-out infinite alternate;}',
    '.hero[data-s=walk] .legR{animation:hstepB .34s ease-in-out infinite alternate;}',
    '.hero[data-s=air] .body{transform:scale(.94,1.08);}',
    '@keyframes hbreathe{50%{transform:scale(1.03,.96);}}',
    '@keyframes hbob{from{transform:translateY(0) rotate(-2deg);}to{transform:translateY(-3px) rotate(2deg);}}',
    '@keyframes hstepA{from{transform:translateY(0);}to{transform:translateY(-4px);}}',
    '@keyframes hstepB{from{transform:translateY(-4px);}to{transform:translateY(0);}}',
    '.hbub{position:absolute;left:50%;bottom:100%;margin-bottom:4px;transform:translateX(-50%);white-space:nowrap;background:#fff;color:#23334D;font:700 13px/1 "Open Sans",Arial,sans-serif;padding:6px 10px;border-radius:12px;box-shadow:0 2px 8px rgba(0,0,0,.25);pointer-events:none;animation:hpop .18s ease-out;}',
    '.hbub:after{content:"";position:absolute;left:50%;top:100%;margin-left:-5px;border:5px solid transparent;border-top-color:#fff;}',
    '@keyframes hpop{from{opacity:0;transform:translateX(-50%) scale(.6);}}',
    '.hcage{position:absolute;z-index:60;width:86px;height:98px;cursor:pointer;transition:filter .2s;user-select:none;-webkit-user-select:none;}',
    '.hcage svg{display:block;overflow:visible;}',
    '.hcage:hover{filter:drop-shadow(0 0 7px #ffe66b) drop-shadow(0 0 14px rgba(255,230,107,.8));}',
    '.hcage:hover .hcsv{animation:hwig .22s ease-in-out infinite alternate;}',
    '.hcage .body{animation:hbreathe 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%;}',
    '.hcage.crack{animation:hcrack .26s ease-in forwards;}',
    '@keyframes hwig{from{transform:rotate(-3deg);}to{transform:rotate(3deg);}}',
    '@keyframes hcrack{0%{transform:scale(1);filter:brightness(1);}40%{transform:scale(1.18) rotate(4deg);filter:brightness(2.2);}100%{transform:scale(1.3) rotate(-6deg);filter:brightness(3);opacity:.2;}}',
    '.hbar{position:fixed;left:0;top:0;z-index:99991;pointer-events:none;will-change:transform;}',
    '#hsw{position:fixed;right:14px;bottom:14px;z-index:99992;height:42px;border-radius:21px;border:0;padding:0 14px 0 16px;gap:9px;cursor:pointer;background:#23334D;color:#fff;font:700 14px/1 "Open Sans",Arial,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.35);display:none;align-items:center;justify-content:center;transition:transform .15s,background .15s;white-space:nowrap;}',
    '#hsw.on{display:flex;animation:hpop2 .3s ease-out;}',
    '#hsw:hover{transform:scale(1.1);background:#2d4468;}',
    '#hsw svg{width:24px;height:24px;display:block;flex:none;}',
    '@keyframes hpop2{from{transform:scale(.3);opacity:0;}}',
    '.calm .hero *,.calm .hcage *,.calm .hcage,.calm .hbub,.calm #hsw{animation:none!important;transition:none!important;}',
    '#hfin{position:absolute;z-index:70;width:520px;text-align:center;color:#fff;font:bold 30px/1.1 "Open Sans Condensed","Open Sans",Arial,sans-serif;}',
    '#hfin .hsub{font-size:18px;opacity:.9;margin-top:6px;}',
    '#hfin .hcap{font:bold 20px/1 "Open Sans Condensed","Open Sans",Arial,sans-serif;margin-bottom:14px;position:relative;top:4px;}',
    '#hfin a.hmail{display:inline-block;margin-top:16px;background:#23334D;color:#fff;text-decoration:none;font:700 17px/1 "Open Sans",Arial,sans-serif;padding:13px 24px;border-radius:24px;box-shadow:0 3px 10px rgba(0,0,0,.3);transition:transform .15s,background .15s;}',
    '#hfin a.hmail:hover{transform:scale(1.06);background:#2d4468;}',
    '.hslots{display:flex;gap:20px;justify-content:center;}',
    '.hslot{position:relative;width:100px;height:100px;border-radius:20px;background:rgba(255,255,255,.2);box-shadow:inset 0 3px 10px rgba(0,0,0,.22);transition:box-shadow .15s,transform .15s,background .15s;}',
    '.hslot:before{content:"";position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px 0 0 -27px;background:var(--c);opacity:.9;clip-path:polygon(25% 3%,75% 3%,97% 28%,100% 62%,84% 97%,16% 97%,0 62%,3% 28%);}',
    '.hslot.near{box-shadow:inset 0 3px 10px rgba(0,0,0,.22),0 0 0 3px var(--c),0 0 18px var(--c);}',
    '.hslot.over{transform:scale(1.08);background:rgba(255,255,255,.34);}',
    '.hslot.full:before{display:none;}',
    '.hslot.locked{cursor:pointer;background:rgba(255,255,255,.12);}',
    '.hslot.locked:before{opacity:.3;}',
    '.hlock{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);white-space:nowrap;color:#fff;font:700 12px/1.3 "Open Sans",Arial,sans-serif;text-align:center;text-shadow:0 1px 3px rgba(0,0,0,.65),0 0 2px rgba(0,0,0,.5);z-index:3;transition:transform .15s;}',
    '.hslot.locked:hover .hlock{transform:translate(-50%,-50%) scale(1.1);}',
    '.hcage.hflash{animation:hflash .55s ease-in-out 4;}',
    '@keyframes hflash{50%{transform:scale(1.18);filter:drop-shadow(0 0 10px #ffe66b) drop-shadow(0 0 22px #ffe66b);}}',
    '#hfin .hnote{position:absolute;left:-60px;width:640px;top:-125px;text-align:center;}',
    '#hfin .hnote .hsub{font-size:21px;line-height:1.35;margin-top:10px;}',
    '#hfin .hnote .hsub a{color:#fff;text-decoration:underline;}',
    '.hslot.pop{animation:hslotpop .4s ease-out;}',
    '@keyframes hslotpop{40%{transform:scale(1.18);}}',
    '.hslot .hero{position:absolute;left:50%;top:auto;bottom:22px;margin-left:-33px;transform:none!important;z-index:2;cursor:default;}',
    '.hslot .hero.hidden{display:block;}',
    '.hballoon{position:absolute;z-index:80;width:260px;height:330px;pointer-events:none;}',
    '.hballoon svg{position:absolute;left:0;top:0;overflow:visible;}',
    '.hballoon .henv{transform-origin:50% 100%;animation:hsway 2.6s ease-in-out infinite alternate;}',
    '.hballoon .hflame{transform-box:fill-box;transform-origin:50% 100%;animation:hflame .18s ease-in-out infinite alternate;}',
    '.hballoon .hero{position:absolute;transform-origin:50% 100%;cursor:default;}',
    '.hballoon .hfront{z-index:5;}',
    '@keyframes hsway{from{transform:rotate(-2.5deg);}to{transform:rotate(2.5deg);}}',
    '@keyframes hflame{from{transform:scale(1,.8);}to{transform:scale(1.1,1.2);}}'
  ].join('\n');

  /* ------------------------------------------------------------------ heroes (walkers) */
  var ents = [], mx = -999, my = -999, G = 1500, last = 0, started = false;
  function vw() { return document.documentElement.clientWidth || innerWidth; }
  function vh() { return document.documentElement.clientHeight || innerHeight; }
  function floorY(e) { return vh() - e.h - 6; }

  function say(e, text, ms) {
    var old = e.el.querySelector('.hbub'); if (old) old.remove();
    var b = document.createElement('div'); b.className = 'hbub'; b.textContent = text; e.el.appendChild(b);
    clearTimeout(e.bt); e.bt = setTimeout(function () { b.remove(); }, Math.max(ms || 0, 2800 + text.length * 60));   // longer lines stay on screen longer
  }
  function setS(e, s) { if (e.s !== s) { e.s = s; e.el.dataset.s = s; } }

  function addHero(h, x, y) {
    var el = document.createElement('div'); el.className = 'hero' + (hidden ? ' hidden' : ''); el.dataset.s = 'idle';
    el.innerHTML = '<div class="hci">' + svgOf(h) + '</div>';
    document.body.appendChild(el);
    var e = { h: 68, w: 66, x: x, y: y, vx: 0, vy: 0, dir: Math.random() < .5 ? -1 : 1, s: 'idle', t: rnd(.5, 1.5), el: el, inner: el.firstChild, hero: h, phys: false, drag: null, speak: rnd(5, 12), speed: rnd(32, 70),
      pl: el.querySelector('.pL'), pr: el.querySelector('.pR') };
    el.addEventListener('pointerdown', function (ev) { down(e, ev); });
    ents.push(e);
    if (!started) { started = true; last = performance.now(); requestAnimationFrame(loop); }
    return e;
  }

  // drag & throw / click to talk
  var dragging = null;
  function down(e, ev) {
    ev.preventDefault(); ev.stopPropagation();
    if (e.seated) { say(e, pick(e.hero.lines)); return; }
    try { e.el.setPointerCapture(ev.pointerId); } catch (x) {}
    e.drag = { dx: ev.clientX - e.x, dy: ev.clientY - e.y, sx: ev.clientX, sy: ev.clientY, moved: false, hist: [] };
    e.phys = false; setS(e, 'air'); dragging = e;
  }
  document.addEventListener('pointermove', function (ev) {
    mx = ev.clientX; my = ev.clientY;
    var e = dragging; if (!e || !e.drag) return;
    var d = e.drag; if (Math.abs(ev.clientX - d.sx) + Math.abs(ev.clientY - d.sy) > 5) d.moved = true;
    e.x = ev.clientX - d.dx; e.y = ev.clientY - d.dy;
    d.hist.push([performance.now(), e.x, e.y]); if (d.hist.length > 6) d.hist.shift();
    markSlots(e, ev.clientX, ev.clientY);
  }, { passive: true });
  function up() {
    var e = dragging; if (!e || !e.drag) return; dragging = null;
    var d = e.drag; e.drag = null;
    markSlots(null);
    var sl = d.moved ? slotAt(mx, my) : null;
    if (sl) {
      if (sl.name === e.hero.name) { seat(e, sl); return; }
      e.phys = true; e.vy = -620; e.vx = (Math.random() < .5 ? -1 : 1) * 260; setS(e, 'air'); say(e, e.hero.wrong, 2000); return;
    }
    if (!d.moved) { e.phys = true; e.vy = -520; e.vx = e.dir * 60; setS(e, 'air'); say(e, pick(e.hero.lines)); return; }
    var h = d.hist, n = h.length, vx = 0, vy = 0;
    if (n > 1) { var dt = (h[n - 1][0] - h[0][0]) / 1000 || .016; vx = (h[n - 1][1] - h[0][1]) / dt; vy = (h[n - 1][2] - h[0][2]) / dt; }
    e.vx = Math.max(-1600, Math.min(1600, vx)); e.vy = Math.max(-1600, Math.min(1600, vy)); e.phys = true; setS(e, 'air');
    if (Math.hypot(e.vx, e.vy) > 900) say(e, pick(['Wheee!', 'Aaaaa!', 'I believe I can fly']), 1400);
  }
  document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);

  /* ---- one conversation for all gems on screen: one voice at a time, everybody gets a turn, nobody speaks twice in a row,
     nobody repeats a line until all their lines have been used, and the pauses between lines vary ---- */
  var talk = { wait: 3, clock: 0, last: null };
  function nextLine(e) {
    if (!e.bag || !e.bag.length) {
      e.bag = e.hero.lines.slice().sort(function () { return Math.random() - .5; });
      if (e.prevLine && e.bag[e.bag.length - 1] === e.prevLine) e.bag.unshift(e.bag.pop());   // never the same line twice across a reshuffle
    }
    return (e.prevLine = e.bag.pop());
  }
  function canTalk(e) { return !e.phys && !e.drag && !e.seated && !e.el.classList.contains('hidden') && (e.s === 'walk' || e.s === 'idle') && !e.el.querySelector('.hbub'); }
  function dialogue(dt) {
    if (CALM || won) return;
    talk.clock += dt;
    if (document.querySelector('.hero .hbub')) return;                  // one voice at a time: the pause starts when the bubble is gone
    talk.wait -= dt; if (talk.wait > 0) return;
    var c = ents.filter(canTalk); if (!c.length) { talk.wait = .8; return; }
    if (c.length > 1) c = c.filter(function (e) { return e !== talk.last; });   // never the same gem twice in a row
    c.sort(function (a, b) { return (a.spoke || 0) - (b.spoke || 0); });         // those who have been quiet the longest go first
    var pool = c.slice(0, Math.max(1, Math.ceil(c.length / 2))), e = pool[Math.floor(Math.random() * pool.length)];
    say(e, nextLine(e), 2400);
    e.spoke = talk.clock; talk.last = e;
    talk.wait = rnd(1.5, 5);                                         // a different, fairly short pause every time
  }
  function loop(t) {
    var dt = Math.min(.05, (t - last) / 1000); last = t;
    if (!document.hidden && !hidden) {
      var W = vw(), H = vh();
      for (var i = 0; i < ents.length; i++) step(ents[i], dt, W, H);
      dialogue(dt);
    }
    requestAnimationFrame(loop);
  }
  function step(e, dt, W, H) {
    var fl = floorY(e);
    if (e.drag) { place(e); return; }
    if (e.phys) {
      e.vy += G * dt; e.x += e.vx * dt; e.y += e.vy * dt;
      if (e.x < 0) { e.x = 0; e.vx = -e.vx * .5; } if (e.x > W - e.w) { e.x = W - e.w; e.vx = -e.vx * .5; }
      if (e.y < 0) { e.y = 0; e.vy = -e.vy * .4; }
      if (e.y >= fl) {
        e.y = fl;
        if (Math.abs(e.vy) > 180) { e.vy = -e.vy * .35; e.vx *= .82; squash(e); }
        else { e.vy = 0; e.vx *= Math.pow(.02, dt); if (Math.abs(e.vx) < 14) { e.vx = 0; e.phys = false; setS(e, 'idle'); e.t = rnd(.8, 2); } }
      }
      if (e.vx) e.dir = e.vx > 0 ? 1 : -1;
    } else {
      e.y = fl;
      e.t -= dt;
      if (e.s === 'walk') {
        e.x += e.dir * e.speed * dt;
        var lo = W * .15, hi = W * .85 - e.w;         // they stay out of the outer 15% of the screen on both sides
        if ((e.x < lo && e.dir < 0) || (e.x > hi && e.dir > 0)) {   // reached the edge zone: turn around, pause, then walk back (a gem that was thrown into the zone just walks out of it)
          e.dir = -e.dir; setS(e, 'idle'); e.t = rnd(.5, 1.4);
        }
        if (e.t <= 0) { setS(e, 'idle'); e.t = rnd(1, 3); }
      } else if (e.t <= 0 && !CALM) {
        setS(e, 'walk'); e.speed = rnd(32, 72); e.t = rnd(3, 7);
        var lo = W * .15, hi = W * .85 - e.w;                       // near an edge a gem simply walks away from it (no turning back and forth)
        if (e.x < lo + 60) e.dir = 1; else if (e.x > hi - 60) e.dir = -1; else if (Math.random() < .3) e.dir = -e.dir;
      }
    }
    place(e);
  }
  function squash(e) {
    e.inner.animate([{ transform: 'scale(1.25,.72)' }, { transform: 'scale(.92,1.1)' }, { transform: 'scale(1)' }], { duration: 260 });
  }
  function place(e) {
    e.el.style.transform = 'translate(' + e.x.toFixed(1) + 'px,' + e.y.toFixed(1) + 'px)';
    e.inner.style.transform = 'scaleX(' + e.dir + ')';
    // pupils follow the cursor
    if (e.pl) {
      var dx = mx - (e.x + e.w / 2), dy = my - (e.y + 30), d = Math.hypot(dx, dy) || 1, k = Math.min(2.6, d / 40);
      var tr = 'translate(' + (dx / d * k * e.dir).toFixed(2) + ' ' + (dy / d * k).toFixed(2) + ')';
      e.pl.setAttribute('transform', tr); e.pr.setAttribute('transform', tr);
    }
  }

  /* ------------------------------------------------------------------ cages */
  var cgId = 0;
  function cageSvg(h) {
    var id = 'cg' + (cgId++), bars = '';
    for (var i = 0; i < 5; i++) bars += '<rect class="cb" x="' + (13 + i * 11) + '" y="15" width="4" height="46" rx="2" fill="url(#' + id + 'b)" stroke="#5a3a00" stroke-width="1.3"/>';
    return '<svg class="hcsv" viewBox="0 0 74 84" width="86" height="98" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="' + id + 'b" x1="0" x2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".5" stop-color="#f0b429"/><stop offset="1" stop-color="#b9770e"/></linearGradient>' +
      '<radialGradient id="' + id + 'g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="37" cy="80" rx="31" ry="3.4" fill="#000" opacity=".28"/>' +
      '<ellipse cx="37" cy="44" rx="30" ry="30" fill="url(#' + id + 'g)"/>' +
      '<svg x="10" y="14" width="54" height="56" viewBox="-4 -8 72 74" overflow="visible">' + svgOf(h, true) + '</svg>' +
      bars +
      '<path d="M8 17 Q37 -6 66 17Z" fill="url(#' + id + 'b)" stroke="#5a3a00" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M16 13 Q30 3 42 5" stroke="#fff6c8" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/>' +
      '<circle cx="37" cy="3.5" r="3.6" fill="none" stroke="#5a3a00" stroke-width="2.2"/><circle cx="37" cy="9" r="2.2" fill="#ffd34d" stroke="#5a3a00" stroke-width="1.4"/>' +
      '<rect x="7" y="58" width="60" height="10" rx="4" fill="url(#' + id + 'b)" stroke="#5a3a00" stroke-width="2.2"/>' +
      '<rect x="12" y="68" width="8" height="7" rx="2" fill="#b9770e" stroke="#5a3a00" stroke-width="1.8"/><rect x="54" y="68" width="8" height="7" rx="2" fill="#b9770e" stroke="#5a3a00" stroke-width="1.8"/>' +
      '<rect x="31" y="59.5" width="12" height="9" rx="2.4" fill="#ff5a6e" stroke="#7a1020" stroke-width="1.8"/><circle cx="37" cy="63" r="1.5" fill="#7a1020"/><rect x="36.2" y="63.5" width="1.6" height="3" fill="#7a1020"/></svg>';
  }
  var cages = [], opened = {};
  function buildCages() {
    cages.forEach(function (c) { c.el.remove(); }); cages = [];
    var host = document.getElementById('xr_xrc1'); if (!host) return;
    var hr = host.getBoundingClientRect(), Z = (host.offsetWidth ? hr.width / host.offsetWidth : 1) || 1;   // Z = page zoom (fit-width)
    HEROES.forEach(function (h) {
      if (opened[h.name]) return;
      var a = document.querySelector('.g5t[href*="' + h.key + '"]'); if (!a) return;
      var r = a.getBoundingClientRect(); if (!r.width) return;
      var el = document.createElement('div'); el.className = 'hcage'; el.innerHTML = cageSvg(h);
      el.style.left = ((r.right - hr.left) / Z + 22 + (h.dx || 0)) + 'px'; el.style.top = ((r.top - hr.top + r.height / 2) / Z - 56 + (h.dy || 0)) + 'px';
      host.appendChild(el);
      var c = { el: el, h: h, pl: el.querySelector('.pL'), pr: el.querySelector('.pR') };
      el.addEventListener('mouseenter', function () { if (c.open) return; var o = el.querySelector('.hbub'); if (o) o.remove(); var b = document.createElement('div'); b.className = 'hbub'; b.textContent = pick(['Let me out!', 'Hello up there!', 'Free me!', 'Psst! Click here!']); el.appendChild(b); });
      el.addEventListener('mouseleave', function () { var o = el.querySelector('.hbub'); if (o) o.remove(); });
      el.addEventListener('click', function (ev) { ev.stopPropagation(); breakCage(c); });
      cages.push(c);
    });
  }
  function breakCage(c) {
    if (c.open) return; c.open = true;
    var r = c.el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var o = c.el.querySelector('.hbub'); if (o) o.remove();
    c.el.classList.add('crack');
    setTimeout(function () {
      // flying bars
      for (var i = 0; i < 10; i++) bar(cx + rnd(-22, 22), cy + rnd(-22, 22), rnd(-300, 300), rnd(-480, -90));
      c.el.remove(); opened[c.h.name] = true;
      var firstSlots = !fin; buildSlots();
      if (firstSlots && fin) [fin, balloonEl].forEach(function (el) { if (el) el.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 900 }); });
      if (hidden) {                                        // freeing a new gem while they are hidden brings everyone back
        hidden = false; ents.forEach(function (x) { x.el.classList.remove('hidden'); }); if (sw) paintSwitch();
      }
      var e = addHero(c.h, cx - 33, cy - 34);
      e.phys = true; e.vy = 650; e.vx = rnd(-160, 160); setS(e, 'air'); say(e, pick(c.h.free), 2800); e.spoke = talk.clock; talk.last = e; talk.wait = Math.max(talk.wait, rnd(3, 5));
      cages.splice(cages.indexOf(c), 1);
      showSwitch();
    }, 260);
  }
  function bar(x, y, vx, vy) {
    var b = document.createElement('div'); b.className = 'hbar';
    b.innerHTML = '<svg width="10" height="30" viewBox="0 0 12 36"><rect x="2" y="1" width="8" height="34" rx="3" fill="#f0b429" stroke="#5a3a00" stroke-width="2"/></svg>';
    document.body.appendChild(b);
    var t = rnd(1.1, 1.7), rot = rnd(-720, 720), g = 1200;
    var kf = [];
    for (var k = 0; k <= 10; k++) { var s = k / 10 * t; kf.push({ transform: 'translate(' + (x + vx * s).toFixed(1) + 'px,' + (y + vy * s + .5 * g * s * s).toFixed(1) + 'px) rotate(' + (rot * s / t).toFixed(0) + 'deg)', opacity: k < 8 ? 1 : 1 - (k - 7) / 3 }); }
    var an = b.animate(kf, { duration: t * 1000, easing: 'linear', fill: 'forwards' });
    an.onfinish = function () { b.remove(); };
  }
  function cageLook() {
    cages.forEach(function (c) {
      var r = c.el.getBoundingClientRect(); if (r.bottom < -50 || r.top > innerHeight + 50) return;
      var dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height * .55), d = Math.hypot(dx, dy) || 1, k = Math.min(3.2, d / 60);
      var tr = 'translate(' + (dx / d * k).toFixed(2) + ' ' + (dy / d * k).toFixed(2) + ')';
      c.pl.setAttribute('transform', tr); c.pr.setAttribute('transform', tr);
    });
  }

  /* ------------------------------------------------------------------ hide / show switch (appears after the first hero is freed) */
  var hidden = false, sw = null, won = false;
  var EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z"/><circle cx="12" cy="12" r="3.2"/></svg>';
  var EYE_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z"/><circle cx="12" cy="12" r="3.2"/><path d="M3 3l18 18"/></svg>';
  function paintSwitch() {
    var t = hidden ? 'Show the gems' : 'Hide the gems';
    sw.innerHTML = '<span>' + t + '</span>' + (hidden ? EYE : EYE_OFF); sw.title = t; sw.setAttribute('aria-label', t);
  }
  function showSwitch() {
    if (won) return;
    if (!sw) {
      sw = document.createElement('button'); sw.id = 'hsw'; sw.type = 'button';
      sw.addEventListener('click', function () {
        hidden = !hidden;
        ents.forEach(function (e) { e.el.classList.toggle('hidden', hidden); });
        paintSwitch();
      });
      document.body.appendChild(sw);
      paintSwitch();
    }
    sw.classList.add('on');
  }


  /* ------------------------------------------------------------------ parking slots at the very bottom + the balloon finale */
  var slots = [], fin = null, hostEl = null, balloonEl = null;
  var SLOT_ORDER = ['Rome', 'Spooky', 'Twilight', 'Sherlock'];     // red, yellow, green, blue
  function heroByName(n) { for (var i = 0; i < HEROES.length; i++) if (HEROES[i].name === n) return HEROES[i]; }
  function zoomOf(host) { return (host.offsetWidth ? host.getBoundingClientRect().width / host.offsetWidth : 1) || 1; }
  function anyFreed() { for (var k in opened) if (opened[k]) return true; return false; }
  function buildSlots() {
    if (won || !anyFreed()) return;          // the parking block only exists once at least one gem is free
    var host = document.getElementById('xr_xrc1'); if (!host) return;
    hostEl = host;
    if (fin) fin.remove();
    var seatedNow = slots.filter(function (sl) { return sl.hero; });
    fin = document.createElement('div'); fin.id = 'hfin';
    fin.style.left = '340px'; fin.style.top = (host.offsetHeight - 237) + 'px';
    fin.innerHTML = '<div class="hcap">Park the gems here</div><div class="hslots"></div>';
    var row = fin.querySelector('.hslots'), old = slots; slots = [];
    SLOT_ORDER.forEach(function (n) {
      var h = heroByName(n), el = document.createElement('div'); el.className = 'hslot'; el.style.setProperty('--c', h.col); el.setAttribute('data-name', n);
      if (!opened[n]) {                                          // this gem is still in its cage: say so and offer a way up to it
        el.classList.add('locked');
        el.insertAdjacentHTML('beforeend', '<div class="hlock">&#11014;&#65039; Not freed<br>yet</div>');
        el.addEventListener('click', function () { gotoCage(n); });
      }
      row.appendChild(el);
      var prev = old.filter(function (o) { return o.name === n; })[0], sl = { el: el, name: n, hero: null };
      if (prev && prev.hero) { sl.hero = prev.hero; el.appendChild(prev.hero.el); el.classList.add('full'); }
      slots.push(sl);
    });
    host.appendChild(fin);
    if (!balloonEl) {                                   // the balloon is part of the page from the start, so it is clear what the gems are for
      balloonEl = document.createElement('div'); balloonEl.className = 'hballoon';
      balloonEl.innerHTML = BALLOON_BACK;
      var front = document.createElement('div'); front.className = 'hballoon hfront'; front.style.cssText = 'left:0;top:0;'; front.innerHTML = BALLOON_FRONT; balloonEl.appendChild(front);
      host.appendChild(balloonEl);
    }
    balloonEl.style.left = (parseFloat(fin.style.left) + 130) + 'px'; balloonEl.style.top = (parseFloat(fin.style.top) - 334) + 'px';
  }
  function gotoCage(name) {
    var c = cages.filter(function (x) { return x.h.name === name; })[0]; if (!c) return;
    var r = c.el.getBoundingClientRect();
    window.scrollTo({ top: Math.max(0, r.top + (window.pageYOffset || 0) - innerHeight / 2 + r.height / 2), behavior: 'smooth' });
    setTimeout(function () { c.el.classList.add('hflash'); setTimeout(function () { c.el.classList.remove('hflash'); }, 2300); }, 600);
  }
  function slotAt(x, y) {
    for (var i = 0; i < slots.length; i++) {
      var sl = slots[i]; if (sl.hero) continue;
      var r = sl.el.getBoundingClientRect(), pad = 16;
      if (x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad) return sl;
    }
    return null;
  }
  function markSlots(e, x, y) {
    slots.forEach(function (sl) {
      var near = !!e && !sl.hero && sl.name === e.hero.name;
      sl.el.classList.toggle('near', near);
      sl.el.classList.toggle('over', !!e && !sl.hero && slotAt(x, y) === sl);
    });
  }
  function seat(e, sl) {
    var i = ents.indexOf(e); if (i >= 0) ents.splice(i, 1);
    e.seated = true; sl.hero = e; e.slot = sl;
    sl.el.appendChild(e.el); sl.el.classList.add('full', 'pop'); e.el.classList.remove('hidden');
    e.el.style.transform = ''; e.inner.style.transform = 'scaleX(1)'; setS(e, 'idle');
    setTimeout(function () { sl.el.classList.remove('pop'); }, 450);
    say(e, e.hero.sit, 2200);
    if (slots.every(function (x) { return x.hero; })) setTimeout(finale, 900);
  }
  function seatedLook() {
    slots.forEach(function (sl) {
      var e = sl.hero; if (!e || !e.pl) return;
      var r = sl.el.getBoundingClientRect(); if (r.bottom < -50 || r.top > innerHeight + 50) return;
      var dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height * .45), d = Math.hypot(dx, dy) || 1, k = Math.min(2.6, d / 40);
      var tr = 'translate(' + (dx / d * k).toFixed(2) + ' ' + (dy / d * k).toFixed(2) + ')';
      e.pl.setAttribute('transform', tr); e.pr.setAttribute('transform', tr);
    });
  }

  var BALLOON_BACK = '<svg width="260" height="330" viewBox="0 0 260 330"><defs><clipPath id="hbc"><path d="M130 4 C40 4 4 70 22 130 C34 170 70 200 100 222 H160 C190 200 226 170 238 130 C256 70 220 4 130 4Z"/></clipPath>' +
    '<radialGradient id="hbs" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>' +
    '<g class="henv"><g clip-path="url(#hbc)"><rect x="0" y="0" width="65" height="240" fill="#e53935"/><rect x="65" y="0" width="65" height="240" fill="#ffb52e"/><rect x="130" y="0" width="65" height="240" fill="#2fc46a"/><rect x="195" y="0" width="65" height="240" fill="#3a8ee8"/>' +
    '<path d="M65 0 C40 60 60 160 100 224 M130 0 V224 M195 0 C220 60 200 160 160 224" stroke="#fff" stroke-opacity=".55" stroke-width="2.4" fill="none"/>' +
    '<rect x="0" y="92" width="260" height="14" fill="#fff" opacity=".85"/><ellipse cx="90" cy="70" rx="46" ry="62" fill="url(#hbs)"/></g>' +
    '<path d="M130 4 C40 4 4 70 22 130 C34 170 70 200 100 222 H160 C190 200 226 170 238 130 C256 70 220 4 130 4Z" fill="none" stroke="#23334D" stroke-width="3.4" stroke-linejoin="round"/>' +
    '<path d="M100 222 H160 L152 236 H108Z" fill="#8a5a2a" stroke="#23334D" stroke-width="2.6" stroke-linejoin="round"/></g>' +
    '<path class="hflame" d="M130 252 C118 240 124 232 130 222 C136 232 142 240 130 252Z" fill="#ffb52e" stroke="#e53935" stroke-width="2"/>' +
    '<path d="M108 236 L82 270 M152 236 L178 270 M120 236 L112 270 M140 236 L148 270" stroke="#23334D" stroke-width="2.4" stroke-linecap="round"/>' +
    '<rect x="62" y="262" width="136" height="64" rx="10" fill="#6b4420" stroke="#23334D" stroke-width="3"/></svg>';
  var BALLOON_FRONT = '<svg width="260" height="330" viewBox="0 0 260 330"><path d="M62 292 H198 V316 Q198 326 188 326 H72 Q62 326 62 316Z" fill="#c58a4a" stroke="#23334D" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M62 304 H198 M62 316 H198 M84 292 V326 M106 292 V326 M128 292 V326 M150 292 V326 M172 292 V326" stroke="#8a5a2a" stroke-width="2" opacity=".8"/>' +
    '<rect x="58" y="284" width="144" height="12" rx="6" fill="#d9a05a" stroke="#23334D" stroke-width="3"/></svg>';

  function finale() {
    if (won || !hostEl || !balloonEl) return;
    won = true;
    if (sw) { sw.remove(); sw = null; }
    var host = hostEl, Z = zoomOf(host), b = balloonEl, riders = [];
    fin.querySelector('.hcap').textContent = '';
    slots.forEach(function (sl) { sl.el.classList.add('pop'); });          // flash all four slots like a match
    setTimeout(function () {
      var spots = [88, 116, 144, 172], bb = b.getBoundingClientRect();
      slots.forEach(function (sl, i) {
        setTimeout(function () {
          var e = sl.hero, r = e.el.getBoundingClientRect();
          var sx = (r.left - bb.left) / Z, sy = (r.top - bb.top) / Z;       // start, relative to the balloon box
          var tx = spots[i] - 33, ty = 292 - 68;                           // target inside the basket
          b.appendChild(e.el); e.el.classList.add('riding'); e.el.style.cssText = 'left:' + tx + 'px;top:' + ty + 'px;transform:scale(.76);z-index:3;';
          var dx = sx - tx, dy = sy - ty;
          e.el.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(1)' }, { transform: 'translate(' + dx * .5 + 'px,' + (dy * .5 - 90) + 'px) scale(.9)', offset: .5 }, { transform: 'translate(0,0) scale(.76)' }], { duration: 700, easing: 'ease-in-out' });
          sl.el.classList.remove('full'); sl.hero = null; riders.push(e);
        }, i * 520);
      });
      // all aboard: the balloon rises just a little, and the gems say goodbye one at a time
      setTimeout(function () {
        var rise = b.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-55px)' }], { duration: 7000, easing: 'ease-in-out', fill: 'forwards' });
        setTimeout(function () { say(riders[1], riders[1].hero.bye || 'Bye!', 2600); }, 450);   // only the 2nd gem says the final goodbye
        setTimeout(function () { dissolve(b); }, 450 + 1900);
      }, 4 * 520 + 350);
    }, 600);
  }
  function dissolve(b) {
    // the balloon, the slots and the caption melt away; a plain line of text stays where they were
    var row = fin.querySelector('.hslots'), cap = fin.querySelector('.hcap'), opt = { duration: 1800, fill: 'forwards', easing: 'ease-in' };
    b.animate([{ opacity: 1 }, { opacity: 0 }], opt).onfinish = function () { b.remove(); balloonEl = null; };
    row.animate([{ opacity: 1 }, { opacity: 0 }], opt).onfinish = function () {
      row.remove(); cap.remove();
      var n = document.createElement('div'); n.className = 'hnote';
      n.innerHTML = '<div>Let&#8217;s build something fun together!</div><div class="hsub">Message me on <a href="https://www.linkedin.com/in/romantikhomirov" target="_blank" rel="noopener">LinkedIn</a> or email me at <a href="mailto:ispitatel@gmail.com">ispitatel@gmail.com</a></div>';
      fin.appendChild(n);
      n.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 1200 });
    };
  }

  /* ------------------------------------------------------------------ init */
  function init() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    if (CALM) document.documentElement.classList.add('calm');
    buildCages(); buildSlots();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { buildCages(); buildSlots(); });
    addEventListener('load', function () { setTimeout(function () { buildCages(); buildSlots(); }, 300); });
    var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(buildCages, 200); });
    var tick = 0;
    (function look() { cageLook(); seatedLook(); setTimeout(look, 90); })();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
