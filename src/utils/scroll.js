/* Cuon muot trong trang tap trung mot cho. Chi mot diem truy cap DOM de
   component giu kieu khai bao (khong goi querySelector rai rac). */
export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
