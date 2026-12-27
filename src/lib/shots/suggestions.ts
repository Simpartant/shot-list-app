import { detectPlaceType, type PlaceType } from "./detect";

export type Shot = { title: string; size: string; angle: string; composition: string };

export type Suggestion = {
  placeType: PlaceType | null;
  placeLabel: string | null;
  shots: Shot[];
};

const LABELS: Record<PlaceType, string> = {
  cafe: "Quán cà phê",
  beach: "Bãi biển",
  street: "Đường phố",
  indoor: "Trong nhà",
  nature: "Thiên nhiên",
};

const shot = (title: string, size: string, angle: string, composition: string): Shot => ({
  title,
  size,
  angle,
  composition,
});

// Dữ liệu mẫu cho bản đầu, chưa gọi AI.
const SHOTS: Record<PlaceType | "general", Shot[]> = {
  cafe: [
    shot("Mở cảnh qua cửa kính", "Toàn cảnh", "Ngang tầm mắt", "Khung trong khung: đặt chủ thể giữa khung cửa"),
    shot("Rót cà phê", "Đặc tả", "Góc cao", "Dòng cà phê chạy theo một phần ba dọc, nền mờ"),
    shot("Góc bàn từ trên xuống", "Cận cảnh", "Từ trên xuống", "Xếp ly, sổ, điện thoại theo đường chéo"),
    shot("Người ngồi bên cửa sổ", "Trung cảnh", "Ngang tầm mắt", "Quy tắc một phần ba, chừa khoảng trống phía ánh sáng"),
    shot("Qua vai nhìn ra phố", "Trung cảnh", "Qua vai", "Vai làm tiền cảnh mờ, nét ở khung cảnh ngoài kính"),
  ],
  beach: [
    shot("Đường chân trời", "Toàn cảnh", "Ngang tầm mắt", "Đặt chân trời ở một phần ba dưới, chủ thể nhỏ giữa trời rộng"),
    shot("Dấu chân trên cát", "Đặc tả", "Từ trên xuống", "Vệt dấu chân làm đường dẫn chạy chéo khung"),
    shot("Bước ra phía sóng", "Trung cảnh", "Góc thấp", "Chủ thể giữa khung, sóng làm tiền cảnh"),
    shot("Đi dọc mép nước", "Toàn cảnh", "Góc cao", "Mép sóng chia khung theo đường chéo"),
    shot("Gió và tóc", "Cận cảnh", "Ngang tầm mắt", "Mặt ở một phần ba, chừa khoảng nhìn ra biển"),
  ],
  street: [
    shot("Phố hút sâu", "Toàn cảnh", "Ngang tầm mắt", "Một điểm tụ, chủ thể đứng gần điểm tụ"),
    shot("Bước chân trên vỉa hè", "Cận cảnh", "Góc thấp", "Chân đi ngang khung, nền nhòe"),
    shot("Nhìn từ ban công", "Toàn cảnh", "Góc cao", "Dùng vạch đường và bóng đổ làm hình khối"),
    shot("Đi giữa dòng người", "Trung cảnh", "Qua vai", "Chủ thể nét, người qua lại làm tiền cảnh mờ"),
    shot("Phản chiếu cửa hàng", "Trung cảnh", "Ngang tầm mắt", "Lấy bóng phản chiếu chồng lên phố phía sau"),
  ],
  indoor: [
    shot("Toàn bộ căn phòng", "Toàn cảnh", "Góc cao", "Đặt máy ở góc phòng để thấy chiều sâu"),
    shot("Qua khung cửa", "Trung cảnh", "Ngang tầm mắt", "Khung trong khung bằng cửa phòng"),
    shot("Đôi tay đang làm việc", "Đặc tả", "Từ trên xuống", "Tay ở giữa, mặt bàn gọn làm khoảng trống"),
    shot("Ánh sáng cửa sổ", "Cận cảnh", "Ngang tầm mắt", "Nửa mặt sáng, nửa tối, chừa khoảng phía cửa sổ"),
    shot("Nhân vật giữa phòng", "Trung cảnh", "Góc thấp", "Bố cục đối xứng theo tường và đồ đạc"),
  ],
  nature: [
    shot("Người nhỏ giữa cảnh lớn", "Toàn cảnh", "Góc thấp", "Chủ thể ở một phần ba dưới, cây hoặc núi chiếm phần lớn khung"),
    shot("Lối đi dẫn vào", "Toàn cảnh", "Ngang tầm mắt", "Dùng lối mòn làm đường dẫn tới chủ thể"),
    shot("Qua tán lá", "Trung cảnh", "Ngang tầm mắt", "Lá mờ làm tiền cảnh, viền quanh chủ thể"),
    shot("Chạm vào lá", "Đặc tả", "Góc cao", "Tay đi vào từ góc khung, nền mờ"),
    shot("Ngước nhìn bầu trời", "Cận cảnh", "Góc thấp", "Mặt ở cạnh dưới, chừa trời phía trên"),
  ],
  general: [
    shot("Mở cảnh giới thiệu nơi chốn", "Toàn cảnh", "Ngang tầm mắt", "Quy tắc một phần ba, có chủ thể để thấy tỉ lệ"),
    shot("Chủ thể bước vào khung", "Trung cảnh", "Góc thấp", "Để trống một bên rồi cho chủ thể đi vào"),
    shot("Chi tiết đặc trưng", "Đặc tả", "Ngang tầm mắt", "Một vật tiêu biểu của nơi này ở giữa khung, nền mờ"),
    shot("Nhìn bao quát từ trên", "Toàn cảnh", "Góc cao", "Tìm đường thẳng hoặc hình lặp lại làm đường dẫn"),
    shot("Theo sau nhân vật", "Trung cảnh", "Qua vai", "Vai làm tiền cảnh, hướng nhìn dẫn vào chiều sâu"),
  ],
};

export function suggestShots(location: string): Suggestion {
  const placeType = detectPlaceType(location);
  return {
    placeType,
    placeLabel: placeType ? LABELS[placeType] : null,
    shots: SHOTS[placeType ?? "general"],
  };
}
