const messenger = "https://m.me/kroodaworksheet";

const products = [
  { title:"กลุ่ม VIP สื่ออนุบาล", price:"259 บาท", category:"VIP", image:"assets/products/vip259.png", featured:true, description:"คลังใบงานและสื่ออนุบาลแก้ไขได้กว่า 11,000 ไฟล์ พร้อมอัปเดตต่อเนื่อง ช่วยลดเวลาเตรียมงานครู", contents:["ใบงานอนุบาล 1–3","คณิต ภาษาไทย และภาษาอังกฤษ","สื่อทำมือ ป้ายนิเทศ และสื่อตกแต่ง","ไฟล์ PDF, PowerPoint และไฟล์แก้ไขได้"] },
  { title:"VIP สิทธิ์ขายต่อเชิงพาณิชย์", price:"699 บาท", category:"VIP", image:"assets/products/vip699.png", featured:true, contain:true, description:"เปลี่ยนคลังสื่อให้เป็นโอกาสสร้างรายได้ รับสิทธิ์นำผลงานในแพ็กไปขายต่อเชิงพาณิชย์ เหมาะสำหรับครูและคนทำสื่อดิจิทัล", contents:["คลังสื่อคุณภาพกว่า 11,000 ไฟล์","ไฟล์พร้อมนำไปใช้งาน","สิทธิ์ขายต่อเชิงพาณิชย์ตามเงื่อนไขของแพ็ก","อัปเดตสื่อใหม่อย่างต่อเนื่อง"] },
  { title:"กลุ่ม VIP ปกวิชาการ", price:"199 บาท", category:"VIP", image:"assets/products/vip199-academic.png", featured:true, contain:true, description:"รวมปกวิชาการและเทมเพลตสวยเป็นระเบียบ แก้ไขใน Canva ได้ ช่วยให้งานดูน่าเชื่อถือและเป็นมืออาชีพ", contents:["ปกวิชาการและเทมเพลต","แบบปกงานแผน โครงการ และกิจกรรม","แก้ไขข้อความและองค์ประกอบใน Canva","ดาวน์โหลดใช้ได้ทุกอุปกรณ์"] },
  { title:"ชุด eBook AI สำหรับครู 3 เล่ม", price:"179 บาท", category:"ชุดพิเศษ", image:"assets/products/ai3-complete.png", featured:true, description:"ได้คู่มือ ChatGPT, Gemini และ Claude ครบ 3 เล่ม พร้อมตัวอย่างใช้งานจริงสำหรับแผนการสอน ใบงาน ข้อสอบ สื่อ งานวิจัย และเอกสารครู", contents:["ChatGPT: Prompt แผนการสอน ใบงาน และเกณฑ์ประเมิน","Gemini: สร้างภาพ สื่อ แบบทดสอบ และตัวอย่างในชั้นเรียน","Claude: งานวิจัย/PA เอกสาร และการแก้ปัญหาในชั้นเรียน","เหมาะกับครูทุกระดับ อาจารย์ นักศึกษาครู และมือใหม่"] },
  { title:"100 ไอเดียทำเงินจากมือถือ", price:"199 บาท", category:"สร้างรายได้", image:"assets/products/ebook-01.png", description:"เปิดโลกช่องทางสร้างรายได้ด้วยมือถือ เลือกสิ่งที่ถนัดและเริ่มลงมือได้โดยไม่ต้องมีทุนก้อนใหญ่", contents:["งานคอนเทนต์และนายหน้าออนไลน์","ฟรีแลนซ์และงานบริการ","สินค้าดิจิทัลและงานออกแบบ","แผนเริ่มต้นและต่อยอดรายได้"] },
  { title:"ก้าวทันโลกด้วย AI", price:"199 บาท", category:"AI", image:"assets/products/ebook-02.png", description:"เรียนรู้ AI ตั้งแต่พื้นฐานจนประยุกต์ช่วยงาน คิดคอนเทนต์ และประหยัดเวลา แม้ไม่เก่งเทคโนโลยีก็ทำตามได้", contents:["รู้จัก AI และเครื่องมือยอดนิยม","เขียน Prompt ให้ได้คำตอบตรงใจ","ช่วยทำงาน วางแผน และสร้างคอนเทนต์","ความเป็นส่วนตัวและการตรวจสอบข้อมูล"] },
  { title:"รายได้เสริม เริ่มได้ทันที", price:"199 บาท", category:"สร้างรายได้", image:"assets/products/ebook-03.png", description:"เปลี่ยนทักษะและเวลาว่างให้กลายเป็นเงิน พร้อมแนวทางตั้งราคา หาลูกค้ากลุ่มแรก และแผนลงมือทำทีละขั้น", contents:["ประเมินทักษะ เวลา และเงินทุน","งานออนไลน์ ออฟไลน์ บริการ และงานขาย","การตั้งราคาและหาลูกค้า","แผนลงมือทำ 30 วัน"] },
  { title:"ล้มแล้วรู้", price:"199 บาท", category:"พัฒนาตัวเอง", image:"assets/products/ebook-04.png", description:"เปลี่ยนความผิดพลาดเป็นบทเรียน เรียนรู้วิธีคืนความมั่นใจ สร้างวินัย และกลับมาเริ่มใหม่อย่างแข็งแรงกว่าเดิม", contents:["17 บทเรียนจากความล้มเหลว","ให้อภัยและเข้าใจตัวเอง","บทเรียนเรื่องชีวิต งาน และการเงิน","แผนเริ่มต้นใหม่ใน 90 วัน"] },
  { title:"สร้างรายได้จากนายหน้า TikTok", price:"199 บาท", category:"สร้างรายได้", image:"assets/products/ebook-05.png", description:"พาเริ่ม TikTok Affiliate ตั้งแต่เลือกสินค้า คิด Hook ถ่ายคลิป ติดตะกร้า ไปจนถึงอ่านสถิติและทำอย่างสม่ำเสมอ", contents:["สมัครและรู้จักระบบ Affiliate","เลือกกลุ่มผู้ชมและสินค้า","คิด Hook และถ่ายคลิป","ติดตะกร้า ค่าคอมมิชชัน และสถิติ"] },
  { title:"สอนลูกให้รอบด้าน", price:"199 บาท", category:"ครอบครัว", image:"assets/products/ebook-06.png", description:"คู่มือช่วยพ่อแม่ส่งเสริมลูกครบด้าน ทั้งอารมณ์ สังคม ภาษา ความคิด วินัย และการดูแลลูกในโลกดิจิทัล", contents:["พัฒนาร่างกาย อารมณ์ และสังคม","ส่งเสริมภาษาและความคิด","วินัยและการช่วยเหลือตัวเอง","กิจกรรมที่ทำร่วมกับลูกได้"] },
  { title:"คู่มือสูตรกาแฟและเครื่องดื่ม", price:"199 บาท", category:"สูตรอาชีพ", image:"assets/products/ebook-07.png", description:"รวมสูตรเครื่องดื่มยอดนิยม เทคนิคปรับรสและคำนวณต้นทุน เหมาะทั้งทำดื่มเองและเริ่มร้านเล็กๆ", contents:["พื้นฐานวัตถุดิบและอุปกรณ์","กาแฟร้อนและกาแฟเย็น","เมนูไม่มีกาแฟ โซดา และปั่น","ต้นทุน ราคา และการเตรียมเปิดร้าน"] },
  { title:"สูตรลับเบเกอรี่ลดต้นทุน", price:"199 บาท", category:"สูตรอาชีพ", image:"assets/products/ebook-08.png", description:"ทำเบเกอรี่ให้อร่อยและคุมต้นทุนง่ายขึ้น ด้วยสูตรแป้งสำเร็จรูปและรสชาติขายดี ลดขั้นตอนและลดของเสีย", contents:["เตรียมแป้งสำเร็จรูป","สูตรบัตเตอร์เค้ก","สูตรเผือก ฟักทอง และธัญพืช","ปรับปริมาณสูตรและเก็บรักษา"] },
  { title:"สูตรเบเกอรี่แบบนึ่งและอบ", price:"199 บาท", category:"สูตรอาชีพ", image:"assets/products/ebook-09.png", description:"มีเตาอบหรือไม่มีก็ทำขนมได้ รวมสูตรนึ่งและอบพร้อมเทคนิคแก้ปัญหา เหมาะสำหรับมือใหม่และคนอยากทำขาย", contents:["วัตถุดิบและอุปกรณ์","สูตรเค้กและขนมแบบนึ่ง","สูตรเค้ก ขนมปัง และของว่างแบบอบ","เวลา อุณหภูมิ และการแก้ปัญหา"] },
  { title:"ทำสติ๊กเกอร์ไลน์ด้วย AI", price:"199 บาท", category:"AI", image:"assets/products/ebook-10.png", description:"เปลี่ยนไอเดียเป็นสติ๊กเกอร์ไลน์ ตั้งแต่ออกแบบคาแรกเตอร์ด้วย AI จัดไฟล์ ไปจนถึงส่งขายบน LINE Creators Market", contents:["วางคอนเซปต์คาแรกเตอร์","เขียน Prompt สร้างภาพ","ลบพื้นหลังและจัดขนาดไฟล์","อัปโหลด ส่งตรวจ และเริ่มขาย"] }
];

const vipGrid = document.getElementById("vipGrid");
const productGrid = document.getElementById("productGrid");
const filters = document.getElementById("categoryFilters");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
let selectedCategory = "ทั้งหมด";

function productCard(product){
  const items = product.contents.map(item => `<li>${item}</li>`).join("");
  const ref = encodeURIComponent(product.title);
  return `<article class="product-card ${product.featured ? "featured" : ""}">
    <div class="cover ${product.contain ? "contain" : ""}"><img src="${product.image}" alt="ปก ${product.title}" loading="lazy"></div>
    <div class="product-body"><span class="category">${product.category}</span><h3>${product.title}</h3><p>${product.description}</p>
    <details class="toc"><summary>ดูรายละเอียด / หัวข้อภายใน</summary><ul>${items}</ul></details>
    <div class="product-bottom"><b>${product.price}</b><a href="${messenger}?ref=${ref}" target="_blank" rel="noopener" aria-label="สนใจซื้อ ${product.title}">สนใจซื้อ <span>→</span></a></div></div>
  </article>`;
}

function renderVip(){ vipGrid.innerHTML = products.filter(p => p.category === "VIP").map(productCard).join(""); }

function renderFilters(){
  const categories = ["ทั้งหมด", ...new Set(products.filter(p => p.category !== "VIP").map(p => p.category))];
  filters.innerHTML = categories.map(category => `<button type="button" class="${category === selectedCategory ? "active" : ""}" data-category="${category}">${category}</button>`).join("");
  filters.querySelectorAll("button").forEach(button => button.addEventListener("click", () => { selectedCategory = button.dataset.category; renderFilters(); renderProducts(); }));
}

function renderProducts(){
  const query = searchInput.value.trim().toLowerCase();
  const visible = products.filter(p => p.category !== "VIP").filter(p => selectedCategory === "ทั้งหมด" || p.category === selectedCategory).filter(p => `${p.title} ${p.category} ${p.description} ${p.contents.join(" ")}`.toLowerCase().includes(query));
  productGrid.innerHTML = visible.map(productCard).join("");
  emptyState.hidden = visible.length !== 0;
}

document.getElementById("menuButton").addEventListener("click", event => { const nav = document.getElementById("mainNav"); const open = nav.classList.toggle("open"); event.currentTarget.setAttribute("aria-expanded", String(open)); });
document.querySelectorAll("#mainNav a").forEach(link => link.addEventListener("click", () => { document.getElementById("mainNav").classList.remove("open"); document.getElementById("menuButton").setAttribute("aria-expanded", "false"); }));
searchInput.addEventListener("input", renderProducts);
renderVip(); renderFilters(); renderProducts();
