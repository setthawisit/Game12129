# Prompt Sky Academy — Sky Prompt Runner

เกม Web App หน้าเดียวสำหรับงาน Assignment: สร้าง Web App ด้วย AI

## โครงสร้าง
- `index.html` — หน้าเว็บและโครงสร้าง UI
- `styles.css` — Responsive UI
- `game.js` — game state, controls, collision, score, sound effects และระบบสุ่มเพลง
- `assets/sky-academy-bg.png` — ภาพฉากต้นฉบับที่สร้างสำหรับโปรเจกต์
- `assets/music/` — โฟลเดอร์สำหรับไฟล์เพลงที่ผู้จัดทำมีสิทธิ์ใช้งาน

## วิธีรัน
เปิด `index.html` ในเบราว์เซอร์ หรือ deploy ทั้งโฟลเดอร์ด้วย GitHub Pages / Netlify / Cloudflare Pages

## เพลง Background
โค้ดรองรับเพลงแบบสุ่มจากรายการใน `TRACKS` ใน `game.js`
แต่ **ไม่ได้บรรจุไฟล์เพลงของ NewJeans ใน repository นี้** เพราะเพลงดังกล่าวเป็นงานมีลิขสิทธิ์
หากผู้จัดทำมีสิทธิ์ใช้งาน ให้ใส่ไฟล์ตามชื่อที่กำหนดไว้ใน `assets/music/`

รายการที่เตรียมไว้:
Attention, Hype Boy, Cookie, Hurt, Ditto, OMG, New Jeans,
Super Shy, ETA, Cool With You, ASAP, Get Up, Zero,
Be Who You Are, GODS, How Sweet, Bubble Gum, Supernatural, Right Now

## เสียง Effect
เกมสร้างเสียงเก็บไอเท็มและเสียงโดน Bug ด้วย Web Audio API จึงไม่ต้องมีไฟล์เสียงหรือ API key

## เกณฑ์ใบงานที่รองรับ
- หน้าเดียว
- โต้ตอบด้วยปุ่ม, คีย์บอร์ด และ touch/pointer
- มี state: คะแนน, เวลา, HP, เหรียญ, high score
- Responsive สำหรับมือถือ
- มีวิธีเล่นอยู่ในหน้าเว็บ
- ไม่มี login, database, payment หรือ API key
