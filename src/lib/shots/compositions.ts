export type CompositionId =
  | "thirds" | "center" | "leading" | "diagonal" | "frame" | "layers" | "space" | "fill" | "triangle";

export const COMPOSITIONS: Record<CompositionId, { name: string; what: string; how: string }> = {
  thirds: { name: "Một phần ba", what: "Chủ thể hoặc chân trời nằm trên đường chia ba khung.", how: "Bật lưới của camera, đặt mắt hoặc chân trời lên đường lưới." },
  center: { name: "Chính giữa, đối xứng", what: "Chủ thể ở giữa, hai bên cân nhau.", how: "Đứng đúng trục giữa, giữ máy không nghiêng." },
  leading: { name: "Đường dẫn", what: "Một đường trong cảnh dẫn mắt tới chủ thể.", how: "Tìm lối đi, lan can hay mép nước và cho đường bắt đầu từ cạnh dưới." },
  diagonal: { name: "Đường chéo", what: "Chủ thể hoặc dãy đồ vật chạy xéo khung.", how: "Đứng lệch góc thay vì đứng vuông trước cảnh." },
  frame: { name: "Khung trong khung", what: "Cửa, cửa sổ hay vòm lá bao quanh chủ thể.", how: "Lùi lại cho mép khung lọt vào hình, rồi chạm lấy nét vào chủ thể." },
  layers: { name: "Tiền cảnh, nhiều lớp", what: "Có vật ở gần, chủ thể và nền để thấy chiều sâu.", how: "Đặt máy sau một vật, cách ống kính ít nhất một gang tay." },
  space: { name: "Chừa khoảng trống", what: "Nhiều chỗ trống quanh hoặc trước chủ thể.", how: "Để trống phía người đang nhìn hoặc đi tới." },
  fill: { name: "Lấp đầy khung", what: "Chi tiết hoặc hoa văn chiếm trọn hình.", how: "Tiến lại gần thay vì zoom. Nơi không lại gần được thì mới zoom." },
  triangle: { name: "Tam giác", what: "Ba vật hoặc ba điểm tạo thành tam giác.", how: "Xếp ba món cao thấp khác nhau, lệch hàng." },
};
