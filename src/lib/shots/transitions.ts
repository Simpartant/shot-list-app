export type TransitionId = "cut" | "action" | "match" | "cover" | "whip" | "exit" | "sound";

export const TRANSITIONS: Record<TransitionId, { name: string; end?: string; start?: string; edit: string }> = {
  cut: { name: "Cắt thẳng", edit: "Nối thẳng hai cảnh." },
  action: {
    name: "Cắt theo hành động",
    end: "bắt đầu một động tác rõ ràng và làm cho hết.",
    start: "lặp lại đúng động tác cuối của cảnh trước rồi làm tiếp.",
    edit: "Cắt ở giữa động tác.",
  },
  match: {
    name: "Cắt khớp hình",
    end: "để miệng ly tròn ở giữa khung.",
    start: "canh miệng ống giấy vào giữa khung, đúng chỗ miệng ly.",
    edit: "Cắt khi hai hình trùng vị trí.",
  },
  cover: {
    name: "Che ống kính",
    end: "đưa tay hoặc một vật che kín ống kính.",
    start: "che kín ống kính, bấm quay rồi mở ra.",
    edit: "Cắt lúc khung hình tối.",
  },
  whip: {
    name: "Lia nhanh",
    end: "lia nhanh sang phải rồi mới dừng quay.",
    start: "bấm quay, lia nhanh tiếp sang phải rồi dừng vào chủ thể.",
    edit: "Cắt giữa hai đoạn nhoè.",
  },
  exit: {
    name: "Ra và vào khung",
    end: "đi hẳn ra khỏi khung, về phía mép phải của màn hình máy quay.",
    start: "để khung trống một nhịp rồi vào từ mép trái của màn hình.",
    edit: "Cắt lúc khung trống.",
  },
  sound: {
    name: "Âm thanh đi trước",
    start: "thu dư vài giây tiếng tại chỗ.",
    edit: "Cho tiếng cảnh sau vào sớm hơn hình.",
  },
};
