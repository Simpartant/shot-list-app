import { detectPlaceType, type PlaceType } from "./detect";

export type Subject = "scene" | "detail" | "person";

export type Shot = { subject: Subject; title: string; size: string; angle: string; composition: string };

export type Suggestion = {
  placeType: PlaceType | null;
  placeLabel: string | null;
  shots: Shot[];
};

export const LABELS: Record<PlaceType, string> = {
  cafe: "Quán cà phê",
  beach: "Bãi biển",
  street: "Đường phố",
  indoor: "Trong nhà",
  nature: "Thiên nhiên",
  market: "Chợ",
  temple: "Đền chùa, nhà thờ",
  lake: "Hồ nước",
  landmark: "Công trình",
};

const shot = (subject: Subject, title: string, size: string, angle: string, composition: string): Shot => ({
  subject,
  title,
  size,
  angle,
  composition,
});

// Dữ liệu mẫu, chưa gọi AI. Mỗi bộ: 2 cảnh, 2 chi tiết, 1 người.
const SHOTS: Record<PlaceType | "general", Shot[]> = {
  cafe: [
    shot("scene", "Mặt tiền quán", "Toàn cảnh", "Ngang tầm mắt", "Khung trong khung: lấy cửa và biển hiệu làm viền"),
    shot("scene", "Không gian trong quán", "Toàn cảnh", "Góc cao", "Đặt máy ở góc phòng để thấy chiều sâu"),
    shot("detail", "Rót cà phê", "Đặc tả", "Góc cao", "Dòng cà phê chạy theo một phần ba dọc, nền mờ"),
    shot("detail", "Góc bàn từ trên xuống", "Cận cảnh", "Từ trên xuống", "Xếp ly, sổ, điện thoại theo đường chéo"),
    shot("person", "Người ngồi bên cửa sổ", "Trung cảnh", "Ngang tầm mắt", "Quy tắc một phần ba, chừa khoảng trống phía ánh sáng"),
  ],
  beach: [
    shot("scene", "Đường chân trời", "Toàn cảnh", "Ngang tầm mắt", "Đặt chân trời ở một phần ba dưới, trời rộng"),
    shot("scene", "Bờ cát uốn", "Toàn cảnh", "Góc cao", "Mép sóng chia khung theo đường chéo"),
    shot("detail", "Dấu chân trên cát", "Đặc tả", "Từ trên xuống", "Vệt dấu chân làm đường dẫn chạy chéo khung"),
    shot("detail", "Sóng tràn lên cát", "Cận cảnh", "Góc thấp", "Sát mặt cát, bọt sóng tiến vào tiền cảnh"),
    shot("person", "Đi dọc mép nước", "Trung cảnh", "Ngang tầm mắt", "Chủ thể ở một phần ba, chừa khoảng nhìn ra biển"),
  ],
  street: [
    shot("scene", "Phố hút sâu", "Toàn cảnh", "Ngang tầm mắt", "Một điểm tụ ở cuối đường"),
    shot("scene", "Nhìn từ ban công", "Toàn cảnh", "Góc cao", "Dùng vạch đường và bóng đổ làm hình khối"),
    shot("detail", "Biển hiệu và ngọn đèn", "Cận cảnh", "Góc thấp", "Chữ lệch một phần ba, trời làm nền"),
    shot("detail", "Vỉa hè từ trên xuống", "Đặc tả", "Từ trên xuống", "Lấy hoa văn gạch làm nhịp lặp"),
    shot("person", "Đi giữa dòng người", "Trung cảnh", "Qua vai", "Vai làm tiền cảnh, người qua lại mờ"),
  ],
  indoor: [
    shot("scene", "Toàn bộ căn phòng", "Toàn cảnh", "Góc cao", "Đặt máy ở góc phòng để thấy chiều sâu"),
    shot("scene", "Qua khung cửa", "Trung cảnh", "Ngang tầm mắt", "Khung trong khung bằng cửa phòng"),
    shot("detail", "Đồ vật trên bàn", "Cận cảnh", "Từ trên xuống", "Gom vật nhỏ thành tam giác, chừa khoảng trống"),
    shot("detail", "Vệt nắng trên tường", "Đặc tả", "Ngang tầm mắt", "Đường sáng chạy chéo khung"),
    shot("person", "Đôi tay đang làm việc", "Trung cảnh", "Qua vai", "Tay ở một phần ba, mặt bàn gọn"),
  ],
  nature: [
    shot("scene", "Khung cảnh rộng", "Toàn cảnh", "Góc cao", "Chia lớp tiền cảnh, giữa, xa"),
    shot("scene", "Lối đi dẫn vào", "Toàn cảnh", "Ngang tầm mắt", "Dùng lối mòn làm đường dẫn"),
    shot("detail", "Giọt nước trên lá", "Đặc tả", "Góc cao", "Giọt nước ở một phần ba, nền mờ"),
    shot("detail", "Ngước qua tán cây", "Cận cảnh", "Góc thấp", "Cành lá làm viền, trời ở giữa"),
    shot("person", "Người nhỏ giữa cảnh lớn", "Toàn cảnh", "Góc thấp", "Chủ thể ở một phần ba dưới, cây hoặc núi chiếm phần lớn khung"),
  ],
  market: [
    shot("scene", "Lối đi giữa sạp", "Toàn cảnh", "Ngang tầm mắt", "Hai dãy sạp dẫn vào điểm tụ"),
    shot("scene", "Toàn chợ từ trên cao", "Toàn cảnh", "Góc cao", "Mái che và sạp tạo hình khối lặp lại"),
    shot("detail", "Rổ rau quả", "Cận cảnh", "Từ trên xuống", "Màu lặp lại lấp đầy khung"),
    shot("detail", "Tay trao tiền", "Đặc tả", "Góc cao", "Hai bàn tay gặp nhau ở một phần ba"),
    shot("person", "Người bán bên sạp", "Trung cảnh", "Ngang tầm mắt", "Sạp hàng làm tiền cảnh, người ở một phần ba"),
  ],
  temple: [
    shot("scene", "Cổng vào", "Toàn cảnh", "Góc thấp", "Đối xứng, cổng ở chính giữa"),
    shot("scene", "Sân và mái", "Toàn cảnh", "Góc cao", "Mái cong hoặc vòm chiếm một phần ba trên"),
    shot("detail", "Khói hương hoặc nến", "Cận cảnh", "Ngang tầm mắt", "Khói bay vào khoảng tối"),
    shot("detail", "Hoa văn chạm khắc", "Đặc tả", "Ngang tầm mắt", "Lấp đầy khung bằng hoa văn"),
    shot("person", "Người đứng trước hiên", "Toàn cảnh", "Ngang tầm mắt", "Người nhỏ, giữ yên tĩnh và tôn trọng nơi thờ tự"),
  ],
  lake: [
    shot("scene", "Mặt hồ soi bóng", "Toàn cảnh", "Ngang tầm mắt", "Đường bờ giữa khung, bóng đối xứng"),
    shot("scene", "Đường ven hồ", "Toàn cảnh", "Góc cao", "Bờ hồ uốn làm đường dẫn"),
    shot("detail", "Gợn nước", "Đặc tả", "Từ trên xuống", "Sóng lăn tăn làm nhịp lặp"),
    shot("detail", "Cành rủ sát nước", "Cận cảnh", "Góc thấp", "Cành ở một phần ba trên, nền nước mờ"),
    shot("person", "Ngồi bên bờ", "Trung cảnh", "Qua vai", "Vai làm tiền cảnh, hướng nhìn ra hồ"),
  ],
  landmark: [
    shot("scene", "Toàn bộ công trình", "Toàn cảnh", "Góc thấp", "Chừa trời phía trên, công trình ở một phần ba"),
    shot("scene", "Công trình trong phố xá", "Toàn cảnh", "Góc cao", "Cho thấy quy mô so với xung quanh"),
    shot("detail", "Vật liệu và đường nét", "Đặc tả", "Ngang tầm mắt", "Lấp đầy khung bằng đường lặp lại"),
    shot("detail", "Ngước từ chân lên", "Cận cảnh", "Góc thấp", "Đường thẳng hội tụ về phía trên"),
    shot("person", "Người làm thước đo", "Toàn cảnh", "Ngang tầm mắt", "Người nhỏ ở một phần ba dưới"),
  ],
  general: [
    shot("scene", "Mở cảnh giới thiệu nơi chốn", "Toàn cảnh", "Ngang tầm mắt", "Quy tắc một phần ba, thấy rõ không gian"),
    shot("scene", "Nhìn bao quát từ trên", "Toàn cảnh", "Góc cao", "Tìm đường thẳng hoặc hình lặp lại làm đường dẫn"),
    shot("detail", "Chi tiết đặc trưng", "Đặc tả", "Ngang tầm mắt", "Một vật tiêu biểu của nơi này ở giữa, nền mờ"),
    shot("detail", "Bề mặt và chất liệu", "Cận cảnh", "Từ trên xuống", "Lấp đầy khung bằng hoa văn"),
    shot("person", "Theo sau nhân vật", "Trung cảnh", "Qua vai", "Vai làm tiền cảnh, hướng nhìn dẫn vào chiều sâu"),
  ],
};

/** `type` bỏ trống thì đoán theo tên; null là dùng bộ chung. */
export function suggestShots(location: string, type?: PlaceType | null): Suggestion {
  const placeType = type === undefined ? detectPlaceType(location) : type;
  return {
    placeType,
    placeLabel: placeType ? LABELS[placeType] : null,
    shots: SHOTS[placeType ?? "general"],
  };
}
