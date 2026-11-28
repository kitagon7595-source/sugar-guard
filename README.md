# Sugar Guard — Your Nutrition Companion

ต้นแบบแอปดูแลโภชนาการสำหรับคนที่อยากคุมน้ำตาล (โปรเจกต์มื้อพอดี) ร่วมกับ SUN Fuel Kitchen

## วิธีเปิด
เปิด `index.html` ด้วย Chrome หรือ Edge ได้เลย ไม่ต้องติดตั้งเพิ่ม
(ฟอนต์ Prompt และ Anuphan โหลดจาก Google Fonts ถ้าออฟไลน์จะใช้ฟอนต์สำรอง)

## โครงสร้างไฟล์
```
sugar-guard/
├─ index.html   โครงหน้า หัวเว็บ เมนูนำทาง ส่วนท้าย และกล่องยืนยัน
├─ styles.css   หน้าตาทั้งหมด (เรียงตามลำดับการพัฒนา บล็อกหลังปรับต่อจากบล็อกก่อน)
├─ app.js       การทำงานทั้งหมด: ข้อมูลเมนู สูตร ราคา โภชนาการ, หน้าต่าง ๆ, สมาชิก, ตะกร้า,
│               Bowl Builder, BMI, พลังงานต่อวัน, บันทึกน้ำตาล/CGM, โฆษณาอนิเมชัน
└─ images/      รูปเมนู (sun-*.jpg มาจาก SUN Fuel Kitchen) และมาสคอต
```

## หน้าหลักใน app.js (ดูที่ `const pages={...}`)
| หน้า | ฟังก์ชัน |
|---|---|
| หน้าแรก | `home()` |
| สมาชิก / ชำระเงิน | `memberPage()`, `checkoutPage()` |
| ปรึกษา | `chat()`, `consultGate()`, `bookingCard()` |
| เมนู / สูตร / บันทึกมื้อ | `favorites()`, `recipe()`, `log()` |
| Bowl Builder | `bowl()`, `showBowl()` (ข้อมูลวัตถุดิบ `BUILD`) |
| เดลิเวอรี | `delivery()`, `cartPanel()` |
| BMI / พลังงาน / น้ำตาล | `bmiPage()`, `energyPage()`, `glucosePage()` |
| ผลตรวจ / รายงาน / ประวัติ | `resultsPage()`, `report()`, `history()` |
| ครอบครัว / ฟีเจอร์ใหม่ / ตั้งค่า | `family()`, `future()`, `settings()` |

## ข้อมูลที่ปรับได้ง่าย
- ราคาเมนู: `menuPrices`
- แพ็กเกจสมาชิก ค่าแรกเข้า ปรึกษารายครั้ง: `PLANS`, `JOIN_FEE`, `SINGLE_CONSULT`
- ราคาโบวล์และโปรตีนพรีเมียม: `bowlBasePrice`, `premium`
- ฉากโฆษณา: `promoReel()`

## หมายเหตุ
- ข้อมูลผู้ใช้ทั้งหมด (บัญชี มื้อ ผลตรวจ น้ำตาล ตะกร้า) เก็บใน localStorage ของเบราว์เซอร์ ไม่มีเซิร์ฟเวอร์
- การชำระเงิน เดลิเวอรี ปรึกษา และข้อมูล CGM เป็นโหมดสาธิต
- ต้นแบบเพื่อการศึกษา ไม่ใช่การวินิจฉัยหรือรักษาโรค

## มาสคอต น้องพอดี
รูปมาสคอต 10 ท่าอยู่ใน `images/pordee/` (welcome, app, serving, tracking, thinking, sugar-ok, water, active, tips, thanks) พร้อม hero.jpg และ avatar.jpg ใช้ในหน้าแรก คำแนะนำประจำแต่ละหน้า หน้า "รู้จักมื้อพอดี" (#about) และ "ร้านน้องพอดี" (#shop) ตาม Lean Canvas / BMC ของกลุ่ม TALENT-X
