import { get as idbGet } from 'idb-keyval';
import { v4 as uuidv4 } from 'uuid';
import useStore from '../store/useStore';

// --- DEFAULT PHOTOS ---
// Danh sách ảnh với caption và tag
// tag: "image" (ảnh thông thường) hoặc "letter" (thư/thiệp)
export const DEFAULT_PHOTOS = [
    { url: "/photos/1.jpg", caption: "bên em anh vui thế này nè", tag: "image" },
    { url: "/photos/2.jpeg", caption: "Em tạo dáng đẹp wó!", tag: "image" },
    { url: "/photos/3.jpeg", caption: "N-Nàng thơ *-*", tag: "image" },
    { url: "/photos/4.jpeg", caption: "Em đang nhìn anh hen!", tag: "image" },
    { url: "/photos/5.jpeg", caption: "Dễ thương thiệt lun", tag: "image" },
    { url: "/photos/6.jpeg", caption: "Nhà mình che mưa!", tag: "image" },
    { url: "/photos/7.jpeg", caption: "aaaaaa em cười đẹp!", tag: "image" },
    { url: "/photos/8.jpeg", caption: "Chúc mừng bé yêu tốt nghiệp nhaa!", tag: "image" },
    { url: "/photos/9.jpeg", caption: "Dạ nàng UEH", tag: "image" },
    { url: "/photos/10.jpeg", caption: "Về làm mẫu ảnh cho nhà anh liền", tag: "image" },
    { url: "/photos/11.jpg", caption: "Em đến resort r saoo", tag: "image" },
    { url: "/photos/12.jpg", caption: "Em phồng má ^^", tag: "image" },
    { url: "/photos/13.jpg", caption: "C-Cho anh cắn saooo", tag: "image" },
    { url: "/photos/14.jpg", caption: "yêu em wáaa", tag: "image" },
    { url: "/photos/15.jpg", caption: "Nhà mình nhớ lau gương!", tag: "image" },
    { url: "/photos/16.jpg", caption: "Tóc em uốn đẹp nha!", tag: "image" },
    { url: "/photos/17.jpg", caption: "Mời nhà mình đi chơi với anh!", tag: "image" },
    { url: "/photos/18.jpg", caption: "aaaa nhà mình điệu đà", tag: "image" },
    { url: "/photos/19.jpg", caption: "Haloo em ^^", tag: "image" },
    { url: "/photos/20.jpg", caption: "Nháy mắt blink blink!", tag: "image" },
    { url: "/photos/21.jpg", caption: "Hiiii emmm!", tag: "image" },
    // 1 Letter ẩn - cần xem 5 ảnh để unlock
    { url: "/photos/22.png", caption: "Thư đầu tay", tag: "letter", letterId: "letter-1", locked: true },
    // Thêm ảnh mới ở đây:
    // { url: "/photos/anh-gia-dinh.jpg", caption: "Gia đình sum họp", tag: "image" },
    // { url: "/photos/thu-gui-em.jpg", caption: "Thư gửi Em", tag: "letter" },
];

// --- STORAGE INITIALIZATION ---
export const initStorage = async () => {
    const storedKeys = await idbGet('photo-keys') || [];
    if (storedKeys.length === 0) {
        const initialPhotos = DEFAULT_PHOTOS.map(photo => ({
            id: uuidv4(),
            url: photo.url,
            caption: photo.caption,
            tag: photo.tag || 'image',
            letterId: photo.letterId, // letter-1, letter-2, letter-3
            locked: photo.locked || false, // Letters bị khóa ban đầu
            viewed: false,
            isDefault: true
        }));
        useStore.getState().setPhotos(initialPhotos);
    } else {
        useStore.getState().setPhotos(DEFAULT_PHOTOS.map(photo => ({
            id: uuidv4(),
            url: photo.url,
            caption: photo.caption,
            tag: photo.tag || 'image',
            letterId: photo.letterId,
            locked: photo.locked || false,
            viewed: false,
            isDefault: true
        })));
    }
};

