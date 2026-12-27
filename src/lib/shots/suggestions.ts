import { detectPlaceType, type PlaceType } from "./detect";

export type Subject = "scene" | "detail" | "person";

export type ShotId = `${PlaceType | "general"}-${1 | 2 | 3 | 4 | 5}`;

export type Shot = {
  id: ShotId;
  subject: Subject;
  title: string;
  what: string;
  how: string;
  seconds: number;
  size: string;
  angle: string;
  composition: string;
};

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

type Row = [title: string, what: string, how: string, seconds: number, size: string, angle: string, composition: string];

// Thứ tự cố định của mọi bộ: 2 cảnh, 2 chi tiết, 1 người.
const SUBJECTS: Subject[] = ["scene", "scene", "detail", "detail", "person"];

const set = (key: PlaceType | "general", rows: Row[]): Shot[] =>
  rows.map(([title, what, how, seconds, size, angle, composition], i) => ({
    id: `${key}-${i + 1}` as ShotId,
    subject: SUBJECTS[i],
    title,
    what,
    how,
    seconds,
    size,
    angle,
    composition,
  }));

// Dữ liệu mẫu, chưa gọi AI.
const SHOTS: Record<PlaceType | "general", Shot[]> = {
  cafe: set("cafe", [
    ["Mặt tiền quán", "Cửa quán, biển hiệu và vài chiếc bàn phía trước.", "Đứng bên kia lối đi, cầm máy ngang mắt, giữ yên.", 4, "Toàn cảnh", "Ngang tầm mắt", "Cửa quán ở giữa"],
    ["Toàn không gian quán", "Bàn ghế, quầy pha chế và ánh sáng từ cửa sổ.", "Lùi vào một góc, giơ máy cao hơn đầu, lia chậm từ trái sang phải.", 6, "Toàn cảnh", "Góc cao", "Lấy góc phòng để có chiều sâu"],
    ["Rót cà phê", "Dòng cà phê chảy từ bình xuống ly.", "Kê máy ngang miệng ly, bấm quay rồi tự rót hoặc nhờ nhân viên rót.", 4, "Đặc tả", "Ngang tầm mắt", "Dòng rót ở một phần ba"],
    ["Bàn nhìn từ trên", "Ly cà phê, cuốn sổ và điện thoại trên mặt bàn.", "Một tay giữ máy thẳng xuống bàn, tay kia đưa vào cầm ly.", 4, "Cận cảnh", "Từ trên xuống", "Xếp đồ theo đường chéo"],
    ["Ngồi bên cửa sổ", "Một người uống cà phê, nhìn ra ngoài.", "Kê máy cách hai bước, ngang mắt người ngồi, bấm quay rồi ngồi vào.", 5, "Trung cảnh", "Ngang tầm mắt", "Người ở một phần ba, nhìn về phía sáng"],
  ]),
  beach: set("beach", [
    ["Đường chân trời", "Trời rộng, biển và một đường chân trời thẳng.", "Giữ máy ngang mắt, chỉnh để đường chân trời nằm ở một phần ba dưới.", 5, "Toàn cảnh", "Ngang tầm mắt", "Chân trời ở một phần ba dưới"],
    ["Bờ cát uốn cong", "Mép sóng chạy cong dọc bờ biển.", "Đứng chỗ cao, chúc máy xuống, lia chậm theo bờ.", 6, "Toàn cảnh", "Góc cao", "Mép sóng chạy chéo khung"],
    ["Dấu chân trên cát", "Một hàng dấu chân in trên cát ướt.", "Giơ máy thẳng xuống, đi chậm dọc theo dấu chân.", 4, "Cận cảnh", "Từ trên xuống", "Dấu chân đi chéo khung"],
    ["Sóng tràn lên", "Bọt sóng ập tới sát ống kính.", "Chỉ quay khi sóng nhỏ, bọc máy chống nước, ngồi xổm nhìn ra biển và lùi trước khi sóng tới.", 4, "Cận cảnh", "Góc thấp", "Bọt sóng ở tiền cảnh"],
    ["Đi dọc mép nước", "Một người đi chân trần cạnh sóng.", "Kê máy trên cát khô, cao ngang ngực, bấm quay rồi đi ngang qua khung.", 6, "Trung cảnh", "Ngang tầm mắt", "Chừa khoảng trống phía trước mặt"],
  ]),
  street: set("street", [
    ["Phố hút sâu", "Con đường và hai dãy nhà thu về một điểm.", "Đứng ở mép vỉa hè nơi an toàn, máy ngang mắt, giữ yên.", 5, "Toàn cảnh", "Ngang tầm mắt", "Điểm tụ ở giữa"],
    ["Phố nhìn từ ban công", "Mái nhà, mặt đường và xe chạy bên dưới.", "Lên tầng hai, chúc máy xuống, giữ yên cho xe chạy qua.", 6, "Toàn cảnh", "Góc cao", "Vạch đường làm đường chéo"],
    ["Biển hiệu và ngọn đèn", "Biển hiệu cũ và đèn đường in trên nền trời.", "Đứng ngay dưới, ngước máy lên, zoom vừa đủ.", 3, "Cận cảnh", "Góc thấp", "Biển lệch một bên"],
    ["Gạch vỉa hè", "Hoa văn gạch và một bước chân đi ngang.", "Giơ máy thẳng xuống, giữ yên, chờ chân bước qua.", 3, "Đặc tả", "Từ trên xuống", "Ô gạch lặp đều"],
    ["Đi giữa phố đông", "Lưng và vai người đi trước, phố phía trước.", "Đi sau bạn đi cùng một bước, máy ngang vai. Đi một mình thì cầm máy sau vai mình.", 6, "Trung cảnh", "Qua vai", "Vai làm tiền cảnh"],
  ]),
  indoor: set("indoor", [
    ["Toàn bộ căn phòng", "Ghế sofa, cửa sổ và đèn trong phòng.", "Lùi sát góc phòng, giơ máy cao hơn đầu, giữ yên.", 5, "Toàn cảnh", "Góc cao", "Góc phòng tạo chiều sâu"],
    ["Nhìn qua khung cửa", "Căn phòng phía trong, viền bởi khung cửa.", "Đứng ngoài cửa, máy ngang mắt, bước chậm vào.", 5, "Trung cảnh", "Ngang tầm mắt", "Khung trong khung"],
    ["Đồ vật trên bàn", "Vài món nhỏ: chậu cây, sách, ly.", "Giơ máy thẳng xuống, giữ yên.", 3, "Cận cảnh", "Từ trên xuống", "Ba món thành tam giác"],
    ["Vệt nắng trên tường", "Vệt sáng từ cửa sổ cắt ngang tường.", "Đứng cách tường một bước, máy ngang vệt sáng, giữ yên.", 3, "Cận cảnh", "Ngang tầm mắt", "Vệt sáng chạy chéo"],
    ["Đôi tay đang làm việc", "Hai tay gõ máy tính trên bàn.", "Kê máy sau vai, chúc xuống bàn phím, bấm quay rồi gõ.", 4, "Cận cảnh", "Qua vai", "Vai làm tiền cảnh"],
  ]),
  nature: set("nature", [
    ["Toàn cảnh núi đồi", "Nhiều lớp núi, rừng và trời.", "Tìm chỗ cao, lia thật chậm từ trái sang phải.", 8, "Toàn cảnh", "Góc cao", "Ba lớp gần, giữa, xa"],
    ["Lối mòn dẫn vào", "Lối đi nhỏ luồn giữa hai hàng cây.", "Đứng giữa lối, máy ngang mắt, bước chậm tới.", 6, "Toàn cảnh", "Ngang tầm mắt", "Lối đi làm đường dẫn"],
    ["Giọt nước trên lá", "Một giọt nước đọng trên lá xanh.", "Ghé thật gần, chạm màn hình để lấy nét, nín thở khi quay.", 3, "Đặc tả", "Góc cao", "Giọt nước ở một phần ba"],
    ["Ngước qua tán cây", "Tán lá vây quanh một khoảng trời.", "Đứng dưới gốc, ngửa máy lên, xoay chậm.", 5, "Trung cảnh", "Góc thấp", "Lá làm viền, trời ở giữa"],
    ["Người nhỏ giữa núi", "Một người đứng nhỏ trước dãy núi lớn.", "Kê máy thấp, bấm quay, đi ra xa rồi đứng yên.", 5, "Toàn cảnh", "Góc thấp", "Người ở một phần ba dưới"],
  ]),
  market: set("market", [
    ["Đi xuyên lối chợ", "Hai dãy sạp chạy sâu vào trong, người mua đi ở giữa.", "Đứng giữa lối, máy ngang ngực, bước chậm tới trước.", 6, "Toàn cảnh", "Ngang tầm mắt", "Hai dãy sạp dẫn vào giữa"],
    ["Toàn chợ từ trên cao", "Mái che nhiều màu san sát nhau.", "Lên lầu hoặc cầu thang, chúc máy xuống, lia chậm.", 5, "Toàn cảnh", "Góc cao", "Mái che lặp lại"],
    ["Rổ cà chua đầy màu", "Một rổ hàng lấp kín khung, màu càng tươi càng tốt.", "Giơ máy thẳng xuống rổ, giữ yên rồi xoay máy thật chậm.", 3, "Cận cảnh", "Từ trên xuống", "Rổ ở giữa, lấp đầy khung"],
    ["Khoảnh khắc trả tiền", "Hai bàn tay và tờ tiền, không cần thấy mặt.", "Xin phép người bán, một tay cầm máy, bấm quay rồi tay kia đưa tiền.", 3, "Đặc tả", "Góc cao", "Hai tay gặp nhau ở giữa"],
    ["Người bán bên sạp", "Người bán đứng sau sạp hàng của mình.", "Xin phép trước, đứng đối diện, máy ngang mắt họ.", 5, "Trung cảnh", "Ngang tầm mắt", "Sạp làm tiền cảnh"],
  ]),
  temple: set("temple", [
    ["Cổng vào", "Cổng và mái đối xứng.", "Đứng chính giữa, máy thấp ngang hông, ngước nhẹ.", 5, "Toàn cảnh", "Góc thấp", "Đối xứng hai bên"],
    ["Sân và mái", "Sân gạch, mái và lư hương.", "Đứng ở bậc cao, chúc máy xuống, lia chậm.", 6, "Toàn cảnh", "Góc cao", "Mái ở một phần ba trên"],
    ["Khói hương hoặc ánh nến", "Khói hương hoặc ngọn nến trên nền tối.", "Ghé gần, lấy nền tối phía sau, giữ yên.", 5, "Cận cảnh", "Ngang tầm mắt", "Khói đi lên khoảng tối"],
    ["Hoa văn chạm khắc", "Một mảng chạm trên cửa hoặc cột.", "Đứng thẳng trước hoa văn, zoom vào, lia chậm dọc theo.", 4, "Đặc tả", "Ngang tầm mắt", "Hoa văn lấp đầy khung"],
    ["Đứng trước hiên", "Một người đứng yên, nhỏ trước mái hiên.", "Nơi được phép quay, kê máy phía xa rồi tự đứng trước hiên, tránh người đang lễ.", 5, "Toàn cảnh", "Ngang tầm mắt", "Người nhỏ ở giữa"],
  ]),
  lake: set("lake", [
    ["Mặt hồ soi bóng", "Cây và trời in bóng xuống nước.", "Chọn lúc lặng gió, máy ngang mắt, giữ yên.", 5, "Toàn cảnh", "Ngang tầm mắt", "Đường bờ ở giữa, hai nửa đối xứng"],
    ["Đường ven hồ", "Lối đi uốn theo bờ nước.", "Đứng chỗ cao, chúc máy xuống, lia theo đường cong.", 6, "Toàn cảnh", "Góc cao", "Bờ hồ làm đường dẫn"],
    ["Gợn sóng", "Những vòng sóng lan trên mặt nước.", "Giơ máy thẳng xuống nước, thả nhẹ một chiếc lá.", 4, "Đặc tả", "Từ trên xuống", "Vòng sóng ở giữa"],
    ["Cành rủ sát nước", "Cành lá rủ xuống gần mặt hồ.", "Ngồi thấp, ngước nhẹ, chờ gió lay.", 4, "Cận cảnh", "Góc thấp", "Cành ở phía trên"],
    ["Ngồi bên bờ", "Vai một người đang nhìn ra hồ.", "Kê máy sau lưng mình, ngang vai khi ngồi, bấm quay rồi ngồi vào.", 5, "Trung cảnh", "Qua vai", "Vai làm tiền cảnh"],
  ]),
  landmark: set("landmark", [
    ["Toàn bộ công trình", "Công trình từ chân tới đỉnh, trời phía trên.", "Đi đủ xa, máy thấp, nghiêng nhẹ lên.", 5, "Toàn cảnh", "Góc thấp", "Công trình ở một phần ba"],
    ["Giữa phố xá", "Công trình cao vượt lên các nhà xung quanh.", "Tìm chỗ cao, giữ máy yên để xe cộ chạy qua.", 6, "Toàn cảnh", "Góc cao", "So chiều cao với xung quanh"],
    ["Vật liệu và đường nét", "Ô cửa hoặc gạch đá lặp đều.", "Đứng thẳng trước tường, zoom vào, lia chậm lên.", 4, "Đặc tả", "Ngang tầm mắt", "Đường lặp lại lấp đầy khung"],
    ["Ngước từ chân lên", "Các cạnh công trình hội tụ lên trời.", "Đứng sát chân, ngửa máy, nghiêng dần lên.", 4, "Trung cảnh", "Góc thấp", "Đường thẳng chụm phía trên"],
    ["Người làm thước đo", "Một người đứng nhỏ cạnh chân công trình.", "Kê máy ở xa, bấm quay rồi tự bước vào khung.", 5, "Toàn cảnh", "Ngang tầm mắt", "Người ở một phần ba dưới"],
  ]),
  general: set("general", [
    ["Mở cảnh giới thiệu", "Toàn bộ nơi này trong một khung.", "Tìm chỗ đứng an toàn đủ xa để thấy hết, máy ngang mắt, giữ yên.", 5, "Toàn cảnh", "Ngang tầm mắt", "Thấy rõ không gian"],
    ["Bao quát từ trên", "Lối đi và hình khối nhìn từ trên xuống.", "Tìm chỗ cao, chúc máy xuống, lia chậm.", 6, "Toàn cảnh", "Góc cao", "Đường đi làm đường dẫn"],
    ["Chi tiết đặc trưng", "Một vật mà nhìn là biết đang ở đâu.", "Ghé sát vật đó, chạm lấy nét, giữ yên.", 3, "Đặc tả", "Ngang tầm mắt", "Vật ở giữa, nền mờ"],
    ["Bề mặt và chất liệu", "Hoa văn hoặc bề mặt riêng của nơi này.", "Giơ máy thẳng xuống, lia chậm.", 3, "Cận cảnh", "Từ trên xuống", "Hoa văn lấp đầy khung"],
    ["Theo sau nhân vật", "Lưng nhân vật đi vào không gian.", "Đi sau bạn đi cùng một bước, máy ngang vai. Đi một mình thì cầm máy sau vai mình.", 6, "Trung cảnh", "Qua vai", "Vai làm tiền cảnh"],
  ]),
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
