const products=[
{name:'300 Prompt AI สำหรับครู',price:199,desc:'รวม Prompt ครอบคลุมงานสอน ใบงาน แผนการสอน และเอกสารวิชาการ',cls:'c1'},
{name:'คู่มือ ChatGPT สำหรับครู',price:199,desc:'เริ่มต้นใช้งาน ChatGPT ตั้งแต่พื้นฐาน พร้อมตัวอย่างใช้งานจริง',cls:'c2'},
{name:'17 วิธีเป็นเศรษฐีด้วย AI',price:199,desc:'แนวทางใช้ AI สร้างสินค้าและต่อยอดรายได้ออนไลน์',cls:'c3'},
{name:'7 เคล็ดลับการจัดการเวลา',price:199,desc:'จัดลำดับงาน ลดความวุ่นวาย และเพิ่มเวลาสำหรับสิ่งสำคัญ',cls:'c1'},
{name:'50 กิจกรรมส่งเสริมพัฒนาการเด็กปฐมวัย',price:199,desc:'กิจกรรมฝึกกล้ามเนื้อ ภาษา ความคิด อารมณ์ และทักษะสังคม',cls:'c2'},
{name:'คู่มือเริ่มต้นธุรกิจกาแฟและเบเกอรี่',price:199,desc:'วางแผนเมนู คำนวณต้นทุน ตั้งราคา และเริ่มขายอย่างเป็นระบบ',cls:'c3'}];
const grid=document.getElementById('productGrid');const search=document.getElementById('search');
function render(){const q=search.value.toLowerCase();grid.innerHTML=products.filter(p=>(p.name+p.desc).toLowerCase().includes(q)).map(p=>`<article class='product'><div class='cover ${p.cls}'>${p.name}</div><h3>${p.name}</h3><p>${p.desc}</p><div class='price'>${p.price} บาท</div></article>`).join('')}
search.addEventListener('input',render);render();
