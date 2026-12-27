import type { CompositionId } from "./compositions";
import { detectPlaceType, type PlaceType } from "./detect";
import { HELPERS } from "./helpers";
import type { TransitionId } from "./transitions";

export type Group = "intro" | "wide" | "medium" | "close" | "special";

export type ShotId = `${PlaceType | "general"}-${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9}`;

export type Shot = {
  id: ShotId;
  group: Group;
  title: string;
  what: string;
  how: string;
  seconds: number;
  size: string;
  angle: string;
  composition: string;
  layout: CompositionId;
  helper?: string;
  next?: TransitionId;
};

export type Suggestion = {
  placeType: PlaceType | null;
  placeLabel: string | null;
  story: string;
  shots: Shot[];
};

export const LABELS: Record<PlaceType, string> = {
  cafe: "Quán cà phê",
  beach: "Bãi biển",
  street: "Đường phố",
  indoor: "Trong nhà",
  nature: "Thiên nhiên",
  market: "Chợ",
  temple: "Chùa, đền",
  church: "Nhà thờ",
  restaurant: "Quán ăn, nhà hàng",
  hotel: "Khách sạn, homestay",
  lake: "Hồ nước",
  landmark: "Công trình",
};

type Row = [title: string, what: string, how: string, seconds: number, size: string, angle: string, composition: string, layout: CompositionId];

const GROUPS: Group[] = ["intro", "intro", "wide", "wide", "medium", "medium", "close", "close", "special"];

const TRANSITION_PLAN: Record<PlaceType | "general", TransitionId[]> = {
  cafe: ["cut", "cut", "action", "cut", "cut", "sound", "cut", "match"],
  beach: ["cut", "sound", "cut", "cut", "cut", "cut", "cut", "cut"],
  street: ["cut", "cut", "exit", "cut", "cover", "cut", "whip", "cut"],
  indoor: ["cut", "cut", "exit", "cut", "sound", "cut", "cut", "cut"],
  nature: ["cut", "cut", "cut", "cut", "cut", "cut", "sound", "whip"],
  market: ["sound", "cut", "action", "cut", "cut", "cut", "cut", "cut"],
  temple: ["cut", "cut", "cut", "cut", "cut", "sound", "cut", "cut"],
  church: ["cut", "cut", "cut", "exit", "cut", "cut", "cut", "cut"],
  restaurant: ["cut", "cut", "cut", "cut", "action", "sound", "cut", "cut"],
  hotel: ["cut", "cut", "cut", "exit", "cut", "cut", "cut", "cut"],
  lake: ["cut", "cut", "exit", "cut", "cut", "action", "sound", "cut"],
  landmark: ["cut", "cut", "cut", "cut", "cut", "cover", "cut", "whip"],
  general: ["cut", "cut", "action", "cut", "cut", "sound", "cut", "cover"],
};

const set = (key: PlaceType | "general", story: string, order: number[], rows: Row[]) => ({
  story,
  shots: order.map((n, i): Shot => {
    const [title, what, how, seconds, size, angle, composition, layout] = rows[n - 1];
    const id = `${key}-${n}` as ShotId;
    return { id, group: GROUPS[i], title, what, how, seconds, size, angle, composition, layout, helper: HELPERS[id], next: TRANSITION_PLAN[key][i] };
  }),
});

const STORIES: Record<PlaceType | "general", { story: string; shots: Shot[] }> = {
  cafe: set("cafe", "Một buổi ngồi quán", [1, 2, 6, 7, 8, 5, 3, 4, 9], [
    ["Mặt tiền quán", "Cửa quán, biển hiệu và vài chiếc bàn phía trước.", "Đứng bên kia lối đi, cầm máy ngang mắt, giữ yên.", 4, "Toàn cảnh", "Ngang tầm mắt", "Cửa quán là chủ thể", "center"],
    ["Toàn không gian quán", "Bàn ghế, quầy pha chế và ánh sáng từ cửa sổ.", "Lùi vào một góc, để một chiếc bàn lọt vào sát máy, giơ máy cao hơn đầu, lia chậm từ trái sang phải. Xin phép quán, chọn góc không rõ mặt khách.", 6, "Toàn cảnh", "Góc cao", "Bàn gần máy, quầy phía sau", "layers"],
    ["Rót thêm cà phê", "Dòng cà phê chảy từ bình xuống ly.", "Kê máy ngang miệng ly, bấm quay rồi tự rót.", 4, "Đặc tả", "Ngang tầm mắt", "Dòng rót trên đường dọc", "thirds"],
    ["Bàn nhìn từ trên", "Ly cà phê, cuốn sổ và điện thoại trên mặt bàn.", "Một tay giữ máy thẳng xuống bàn, tay kia đưa vào cầm ly.", 4, "Cận cảnh", "Từ trên xuống", "Xếp đồ từ góc này sang góc kia", "diagonal"],
    ["Ngồi bên cửa sổ", "Một người uống cà phê, nhìn ra ngoài.", "Kê máy cách hai bước, ngang mắt người ngồi, bấm quay rồi ngồi vào.", 5, "Trung cảnh", "Ngang tầm mắt", "Người nhìn về phía sáng", "thirds"],
    ["Bước vào quán", "Bạn đẩy cửa bước vào quán.", "Kê máy trong quán nhìn ra cửa, bấm quay rồi đi ra và bước vào.", 5, "Toàn cảnh", "Ngang tầm mắt", "Người trong khung cửa", "frame"],
    ["Chọn chỗ ngồi", "Bạn đi tới bàn và kéo ghế ngồi.", "Kê máy ở góc quán, ngang hông, bấm quay rồi đi vào khung.", 6, "Toàn cảnh", "Góc thấp", "Bàn lệch một bên", "thirds"],
    ["Gọi món ở quầy", "Bạn và người pha chế trao đổi qua quầy.", "Xin phép quán, kê máy đầu quầy, ngang ngực.", 5, "Trung cảnh", "Ngang tầm mắt", "Hai người hai bên quầy", "center"],
    ["Nhìn từ đáy ly", "Gương mặt bạn nhìn vào ly cà phê đã cạn.", "Bấm quay, đặt máy ngửa trên bàn, cuộn giấy thành ống tròn quanh ống kính rồi cúi nhìn vào.", 3, "Cận cảnh", "Góc thấp", "Miệng ly là khung tròn", "frame"],
  ]),
  beach: set("beach", "Một buổi ra biển", [1, 2, 6, 7, 5, 8, 3, 4, 9], [
    ["Đường chân trời", "Trời rộng, biển và một đường chân trời thẳng.", "Giữ máy ngang mắt, chỉnh để đường chân trời nằm ở một phần ba dưới.", 5, "Toàn cảnh", "Ngang tầm mắt", "Chân trời ở đường dưới", "thirds"],
    ["Bờ cát uốn cong", "Mép sóng chạy cong dọc bờ biển.", "Đứng chỗ cao, chúc máy xuống, lia chậm theo bờ.", 6, "Toàn cảnh", "Góc cao", "Đi theo mép sóng", "diagonal"],
    ["Dấu chân trên cát", "Một hàng dấu chân in trên cát ướt.", "Giơ máy thẳng xuống, đi chậm dọc theo dấu chân.", 4, "Cận cảnh", "Từ trên xuống", "Đi theo dấu chân", "diagonal"],
    ["Sóng tràn lên", "Bọt sóng ập tới sát ống kính.", "Chỉ quay khi sóng nhỏ, bọc máy chống nước, ngồi xổm nhìn ra biển và lùi trước khi sóng tới.", 4, "Cận cảnh", "Góc thấp", "Bọt sóng sát máy", "layers"],
    ["Đi dọc mép nước", "Một người đi chân trần cạnh sóng.", "Kê máy trên cát khô, cao ngang ngực, bấm quay rồi đi ngang qua khung.", 6, "Trung cảnh", "Ngang tầm mắt", "Trống phía trước mặt", "space"],
    ["Chạy ra biển", "Bạn chạy từ bãi cát tới mép nước.", "Kê máy trên cát khô trong tầm mắt, bấm quay rồi chạy tới mép nước thì dừng.", 6, "Toàn cảnh", "Ngang tầm mắt", "Trống phía biển cho người chạy tới", "space"],
    ["Ngồi nhìn biển", "Bạn ngồi trên cát, nhìn ra khơi.", "Kê máy sau lưng, thấp ngang cát, bấm quay rồi ngồi vào.", 6, "Toàn cảnh", "Góc thấp", "Người nhỏ giữa trời rộng", "space"],
    ["Cười trong gió", "Bạn quay lại nhìn máy, tóc bay.", "Cầm máy duỗi tay hoặc kê ngang ngực, đứng nghiêng đón gió.", 4, "Trung cảnh", "Ngang tầm mắt", "Mặt lệch một bên", "thirds"],
    ["Mặt trời trong tay", "Hai ngón tay kẹp lấy mặt trời.", "Một tay cầm máy, tay kia đưa hai ngón trước ống kính. Chỉ quay khi nắng thấp, nhìn qua màn hình.", 3, "Cận cảnh", "Ngang tầm mắt", "Mặt trời ngay giữa hai ngón", "center"],
  ]),
  street: set("street", "Một vòng dạo phố", [1, 2, 6, 7, 5, 8, 3, 4, 9], [
    ["Phố hút sâu", "Con đường và hai dãy nhà thu về một điểm.", "Đứng ở mép vỉa hè nơi an toàn, máy ngang mắt, giữ yên.", 5, "Toàn cảnh", "Ngang tầm mắt", "Đường và dãy nhà tụ về xa", "leading"],
    ["Phố nhìn từ ban công", "Mái nhà, mặt đường và xe chạy bên dưới.", "Lên tầng hai, chúc máy xuống, giữ yên cho xe chạy qua. Cầm hai tay, không đưa máy ra ngoài lan can.", 6, "Toàn cảnh", "Góc cao", "Theo vạch đường", "diagonal"],
    ["Biển hiệu và ngọn đèn", "Biển hiệu cũ và đèn đường in trên nền trời.", "Đứng ngay dưới, ngước máy lên, zoom vừa đủ.", 3, "Cận cảnh", "Góc thấp", "Biển lệch một bên", "thirds"],
    ["Gạch vỉa hè", "Hoa văn gạch và một bước chân đi ngang.", "Giơ máy thẳng xuống, rồi tự bước một chân qua khung.", 3, "Đặc tả", "Từ trên xuống", "Ô gạch lặp đều", "fill"],
    ["Đi giữa phố đông", "Lưng và vai người đi trước, phố phía trước.", "Cầm máy sau vai mình, đi chậm.", 6, "Trung cảnh", "Qua vai", "Vai ở gần máy", "layers"],
    ["Dạo trên vỉa hè", "Bạn đi ngang qua các cửa hiệu.", "Kê máy sát tường, bấm quay rồi đi ngang khung.", 6, "Toàn cảnh", "Ngang tầm mắt", "Trống phía người đi tới", "space"],
    ["Đợi qua đường", "Bạn đứng ở mép vỉa hè chờ xe qua.", "Kê máy phía sau trên vỉa hè, không đứng dưới lòng đường.", 5, "Toàn cảnh", "Góc thấp", "Theo vạch qua đường", "leading"],
    ["Mua ly nước ven đường", "Bạn nhận ly nước từ xe đẩy.", "Xin phép người bán, kê máy bên cạnh xe, ngang ngực.", 5, "Trung cảnh", "Ngang tầm mắt", "Xe đẩy ở gần", "layers"],
    ["Phố trong vũng nước", "Nhà và đèn phản chiếu trong vũng nước.", "Hạ máy sát vũng nước trên vỉa hè, xoay ngược điện thoại cho ống kính xuống thấp.", 4, "Cận cảnh", "Góc thấp", "Bóng phản chiếu là chính", "fill"],
  ]),
  indoor: set("indoor", "Một buổi ở nhà", [1, 2, 6, 7, 8, 5, 3, 4, 9], [
    ["Toàn bộ căn phòng", "Ghế sofa, cửa sổ và đèn trong phòng.", "Lùi sát góc phòng, giơ máy cao hơn đầu, giữ yên.", 5, "Toàn cảnh", "Góc cao", "Theo mép sàn và trần về góc phòng", "leading"],
    ["Nhìn qua khung cửa", "Căn phòng phía trong, viền bởi khung cửa.", "Đứng ngoài cửa, máy ngang mắt, bước chậm vào.", 5, "Toàn cảnh", "Ngang tầm mắt", "Khung cửa bao quanh phòng", "frame"],
    ["Đồ vật trên bàn", "Vài món nhỏ: chậu cây, sách, ly.", "Giơ máy thẳng xuống, giữ yên.", 3, "Cận cảnh", "Từ trên xuống", "Cây, sách, ly", "triangle"],
    ["Vệt nắng trên tường", "Vệt sáng từ cửa sổ cắt ngang tường.", "Đứng cách tường một bước, máy ngang vệt sáng, giữ yên.", 3, "Cận cảnh", "Ngang tầm mắt", "Đi theo vệt sáng", "diagonal"],
    ["Ngồi làm việc", "Bạn ngồi gõ máy tính bên bàn.", "Kê máy sau vai, chúc xuống bàn phím, bấm quay rồi gõ.", 4, "Trung cảnh", "Qua vai", "Vai ở gần máy", "layers"],
    ["Mở cửa bước vào", "Bạn mở cửa và bước vào phòng.", "Kê máy trong phòng nhìn ra cửa, bấm quay rồi bước vào.", 5, "Toàn cảnh", "Ngang tầm mắt", "Người trong khung cửa", "frame"],
    ["Ngồi xuống sofa", "Bạn đi ngang phòng rồi ngồi xuống.", "Kê máy ở góc phòng, cao ngang ngực.", 6, "Toàn cảnh", "Góc cao", "Sofa ở giữa, chừa lối đi", "center"],
    ["Pha một ly nước", "Bạn đứng ở bếp rót nước vào ly.", "Kê máy bên hông bàn bếp, ngang ngực.", 5, "Trung cảnh", "Ngang tầm mắt", "Người lệch một bên", "thirds"],
    ["Nhìn từ trong tủ lạnh", "Bạn mở tủ và với tay lấy đồ.", "Bấm quay, đặt máy lên khăn khô trong ngăn mát (không dùng ngăn đá), đóng rồi mở cửa lấy đồ. Lấy máy ra ngay và lau khô.", 4, "Trung cảnh", "Góc thấp", "Kệ tủ làm khung", "frame"],
  ]),
  nature: set("nature", "Một chuyến đi bộ", [1, 2, 6, 5, 7, 8, 9, 3, 4], [
    ["Toàn cảnh núi đồi", "Nhiều lớp núi, rừng và trời.", "Tìm chỗ cao, lia thật chậm từ trái sang phải. Không đứng sát mép vực.", 8, "Toàn cảnh", "Góc cao", "Ba lớp gần, giữa, xa", "layers"],
    ["Lối mòn dẫn vào", "Lối đi nhỏ luồn giữa hai hàng cây.", "Đứng giữa lối, máy ngang mắt, bước chậm tới.", 6, "Toàn cảnh", "Ngang tầm mắt", "Theo lối mòn", "leading"],
    ["Giọt nước trên lá", "Một giọt nước đọng trên lá xanh.", "Ghé thật gần, chạm màn hình để lấy nét, nín thở khi quay.", 3, "Đặc tả", "Góc cao", "Giọt nước lệch một bên", "thirds"],
    ["Ngước qua tán cây", "Tán lá vây quanh một khoảng trời.", "Đứng dưới gốc, ngửa máy lên, xoay chậm.", 5, "Trung cảnh", "Góc thấp", "Lá viền quanh khoảng trời", "frame"],
    ["Người nhỏ giữa núi", "Một người đứng nhỏ trước dãy núi lớn.", "Kê máy thấp, bấm quay, đi ra xa trên chỗ đất bằng rồi đứng yên. Không ra sát mép vực.", 5, "Toàn cảnh", "Góc thấp", "Người ở đường lưới dưới", "thirds"],
    ["Đi trên lối mòn", "Bạn đeo balô đi vào rừng.", "Kê máy bên đường, bấm quay rồi đi ngang qua và xa dần.", 7, "Toàn cảnh", "Ngang tầm mắt", "Người đi xa dần", "leading"],
    ["Nghỉ bên đường", "Bạn ngồi nghỉ, uống nước.", "Kê máy trên đá hoặc balô, ngang mắt khi ngồi.", 5, "Trung cảnh", "Ngang tầm mắt", "Người lệch một bên", "thirds"],
    ["Đưa tay chạm lá", "Bạn vừa đi vừa chạm vào lá cây.", "Cầm máy sau vai mình, đi chậm.", 4, "Trung cảnh", "Qua vai", "Tay dẫn vào khung", "layers"],
    ["Buộc dây giày", "Hai tay thắt lại dây giày.", "Ngồi xuống, kê máy sát đất cách một gang tay.", 4, "Cận cảnh", "Góc thấp", "Giày chiếm phần lớn hình", "fill"],
  ]),
  market: set("market", "Một buổi đi chợ", [2, 1, 6, 7, 8, 5, 3, 4, 9], [
    ["Đi xuyên lối chợ", "Hai dãy sạp chạy sâu vào trong, người mua đi ở giữa.", "Chọn lúc vắng, đi chậm sát một bên lối, máy ngang ngực, nhường người mua bán.", 6, "Toàn cảnh", "Ngang tầm mắt", "Hai dãy sạp dẫn vào giữa", "leading"],
    ["Toàn chợ từ trên cao", "Mái che nhiều màu san sát nhau.", "Lên lầu hoặc cầu thang, chúc máy xuống, lia chậm. Cầm hai tay, không đưa máy ra ngoài lan can.", 5, "Toàn cảnh", "Góc cao", "Mái che lặp lại", "fill"],
    ["Rổ cà chua đầy màu", "Một rổ hàng lấp kín khung, màu càng tươi càng tốt.", "Giơ máy thẳng xuống rổ, giữ yên rồi xoay máy thật chậm. Xin phép người bán trước.", 3, "Cận cảnh", "Từ trên xuống", "Rổ tràn ra mép hình", "fill"],
    ["Khoảnh khắc trả tiền", "Hai bàn tay và tờ tiền, không cần thấy mặt.", "Xin phép người bán, một tay cầm máy, bấm quay rồi tay kia đưa tiền.", 3, "Đặc tả", "Góc cao", "Hai tay gặp nhau ở giữa", "center"],
    ["Người bán bên sạp", "Người bán đứng sau sạp hàng của mình.", "Xin phép trước, đứng đối diện, máy ngang mắt họ.", 5, "Trung cảnh", "Ngang tầm mắt", "Sạp ở gần máy", "layers"],
    ["Dạo giữa các sạp", "Bạn xách giỏ đi ngang dãy sạp.", "Xin phép ban quản lý nếu cần, chọn lúc vắng, kê máy gọn một bên sau một rổ hàng và chừa lối đi, bấm quay rồi đi ngang khung. Không quay cận mặt người lạ.", 6, "Toàn cảnh", "Ngang tầm mắt", "Rổ gần máy, sạp phía sau", "layers"],
    ["Dừng lại trước sạp", "Bạn đứng ngắm hàng, người bán đứng đối diện.", "Xin phép người bán, kê máy gọn bên sạp, bấm quay rồi bước vào. Giữ lối đi thoáng.", 5, "Toàn cảnh", "Ngang tầm mắt", "Hai người hai bên sạp", "center"],
    ["Chọn rau quả", "Bạn cầm quả lên xem.", "Cầm máy sau vai mình, tay kia chọn hàng.", 5, "Trung cảnh", "Qua vai", "Tay và hàng ở giữa", "layers"],
    ["Nhìn từ trong rổ", "Mặt bạn cúi xuống giữa vòng rau quả.", "Xếp rau quả bạn đã mua vào rổ, bấm quay, đặt máy ngửa trên khăn ở giữa rồi cúi nhìn vào.", 3, "Cận cảnh", "Góc thấp", "Rau quả viền quanh mặt", "frame"],
  ]),
  temple: set("temple", "Một lần viếng", [1, 2, 6, 5, 7, 8, 3, 4, 9], [
    ["Cổng vào", "Cổng và mái đối xứng.", "Nơi được phép quay, chờ lối vắng rồi đứng chính giữa, máy thấp ngang hông, ngước nhẹ. Quay xong tránh sang bên.", 5, "Toàn cảnh", "Góc thấp", "Cổng ở trục giữa", "center"],
    ["Sân và mái", "Sân gạch, mái và lư hương.", "Đứng ở bậc cao, chúc máy xuống, lia chậm.", 6, "Toàn cảnh", "Góc cao", "Mái ở một phần ba trên", "thirds"],
    ["Khói hương hoặc ánh nến", "Khói hương hoặc ngọn nến trên nền tối.", "Đứng cách lửa một cánh tay rồi zoom vào, để lửa lệch xuống một góc, không đưa máy phía trên ngọn lửa.", 5, "Cận cảnh", "Ngang tầm mắt", "Khói đi lên khoảng tối", "space"],
    ["Hoa văn chạm khắc", "Một mảng chạm trên cửa hoặc cột.", "Đứng thẳng trước hoa văn, zoom vào, lia chậm dọc theo.", 4, "Đặc tả", "Ngang tầm mắt", "Hoa văn phủ kín hình", "fill"],
    ["Đứng trước hiên", "Một người đứng yên, nhỏ trước mái hiên.", "Nơi được phép quay, kê máy phía xa rồi tự đứng trước hiên, tránh người đang lễ.", 5, "Toàn cảnh", "Ngang tầm mắt", "Người nhỏ ngay giữa hiên", "center"],
    ["Bước qua cổng", "Bạn đi chậm qua cổng vào sân.", "Nơi được phép quay, kê máy trong sân, bấm quay rồi bước vào.", 6, "Toàn cảnh", "Ngang tầm mắt", "Người trong khung cổng", "frame"],
    ["Thắp nén hương", "Bạn đứng châm hương hoặc thắp nến.", "Kê máy bên hông, ngang ngực, không chắn lối người khác.", 5, "Trung cảnh", "Ngang tầm mắt", "Người lệch một bên", "thirds"],
    ["Chắp tay", "Bạn chắp tay, cúi đầu.", "Nơi được phép quay, đặt máy sau cây nến hoặc lư hương, cách lửa một cánh tay, để nó lọt vào mép hình, bấm quay rồi mới chắp tay. Chỉ quay chính mình, giữ yên lặng.", 5, "Trung cảnh", "Ngang tầm mắt", "Nến gần máy, người ở giữa", "layers"],
    ["Mái in trong nước", "Mái và trời phản chiếu trong chậu hoặc ao.", "Hạ máy sát mặt nước, giữ chắc tay.", 4, "Cận cảnh", "Góc thấp", "Bóng mái ở giữa", "center"],
  ]),
  church: set("church", "Một lần ghé nhà thờ", [1, 2, 3, 4, 5, 6, 7, 8, 9], [
    ["Mặt tiền và tháp chuông", "Mặt tiền đối xứng, tháp vươn lên trời.", "Đứng chính giữa sân, máy thấp ngang hông, ngước nhẹ, giữ yên.", 5, "Toàn cảnh", "Góc thấp", "Tháp ở trục giữa", "center"],
    ["Sân nhà thờ", "Sân, hàng cây và mái nhà thờ.", "Đứng ở bậc cao được phép, chúc máy xuống, lia chậm.", 6, "Toàn cảnh", "Góc cao", "Nhà thờ lệch một bên", "thirds"],
    ["Đứng trước cửa chính", "Một người đứng yên, nhỏ trước cánh cửa lớn.", "Ngoài giờ lễ, kê máy phía xa rồi tự đứng trước cửa, ăn mặc kín đáo.", 5, "Toàn cảnh", "Ngang tầm mắt", "Người nhỏ ngay giữa cửa", "center"],
    ["Bước qua cổng", "Bạn đi chậm qua cổng vào sân.", "Nơi được phép quay, kê máy trong sân nhìn ra cổng, bấm quay rồi bước vào.", 6, "Toàn cảnh", "Ngang tầm mắt", "Người trong khung cổng", "frame"],
    ["Đi dọc hông nhà thờ", "Bạn đi cạnh dãy cửa sổ lặp lại.", "Kê máy đầu lối đi, ngang hông, bấm quay rồi đi chậm về phía xa.", 6, "Trung cảnh", "Ngang tầm mắt", "Dãy cửa dẫn về xa", "leading"],
    ["Ngồi ghế đá ngước nhìn", "Bạn ngồi trong sân, nhìn lên tháp chuông.", "Kê máy bên hông ghế, ngang ngực, bấm quay rồi ngồi xuống và nhìn lên. Chỉ quay chính mình.", 5, "Trung cảnh", "Ngang tầm mắt", "Người một bên, tháp bên kia", "thirds"],
    ["Cửa sổ kính màu", "Những ô kính màu nhìn từ bên ngoài hoặc hiên.", "Đứng thẳng trước ô kính, zoom vào cho kính phủ kín hình, giữ yên. Không quay trong giờ lễ.", 4, "Đặc tả", "Ngang tầm mắt", "Kính màu phủ kín hình", "fill"],
    ["Hoa văn trên cửa", "Tay nắm hoặc mảng chạm trên cửa gỗ.", "Để một nhành lá sát máy, zoom vào chi tiết trên cửa, giữ chắc tay.", 4, "Cận cảnh", "Ngang tầm mắt", "Lá gần máy, chi tiết ở giữa", "layers"],
    ["Thánh giá giữa trời", "Đỉnh tháp nhỏ trên khoảng trời trống.", "Đứng xa, ngước máy, để đỉnh tháp thấp ở một góc, chừa trời phía trên.", 4, "Cận cảnh", "Góc thấp", "Đỉnh tháp lệch góc, trời để trống", "space"],
  ]),
  restaurant: set("restaurant", "Một bữa ăn ngon", [1, 2, 3, 4, 5, 6, 7, 8, 9], [
    ["Mặt tiền quán", "Cửa quán, biển hiệu và bàn ghế phía trước.", "Đứng bên kia lối đi, máy ngang mắt, giữ yên.", 4, "Toàn cảnh", "Ngang tầm mắt", "Cửa quán ở giữa", "center"],
    ["Không gian quán", "Bàn ăn gần máy, bếp và đèn phía sau.", "Xin phép quán, lùi vào một góc, để một chiếc bàn lọt vào sát máy, lia chậm, tránh quay rõ mặt khách khác.", 6, "Toàn cảnh", "Góc cao", "Bàn gần máy, bếp phía sau", "layers"],
    ["Bước vào quán", "Bạn đi qua cửa vào quán.", "Xin phép quán, kê máy phía trong nhìn ra cửa, bấm quay rồi bước vào.", 5, "Toàn cảnh", "Ngang tầm mắt", "Người trong khung cửa", "frame"],
    ["Ngồi vào bàn", "Bạn kéo ghế và ngồi xuống.", "Kê máy bên hông bàn, cách hai bước, bấm quay rồi ngồi vào.", 5, "Toàn cảnh", "Ngang tầm mắt", "Người lệch một bên", "thirds"],
    ["Gắp miếng đầu tiên", "Bạn gắp thức ăn và nếm.", "Kê máy đối diện, ngang mặt bàn, bấm quay rồi mới gắp.", 5, "Trung cảnh", "Ngang tầm mắt", "Người ở đường lưới trên", "thirds"],
    ["Chan nước hoặc chấm", "Bạn chan nước dùng hoặc chấm nước chấm.", "Kê máy bên hông bát, chếch xuống, bấm quay rồi làm thật chậm.", 4, "Trung cảnh", "Góc cao", "Tay đi chéo vào bát", "diagonal"],
    ["Khói bốc từ món", "Hơi nóng bay lên từ món vừa bưng ra.", "Quay ngay khi món mới ra, đặt nền tối phía sau, giữ máy yên, chừa chỗ cho khói bay.", 4, "Cận cảnh", "Ngang tầm mắt", "Món thấp, khói có chỗ bay", "space"],
    ["Đũa gắp sát món", "Đầu đũa nhấc một miếng khỏi bát.", "Một tay cầm máy, ghé sát, tay kia nhấc đũa chậm.", 3, "Đặc tả", "Ngang tầm mắt", "Miếng ăn ở giữa", "center"],
    ["Cả bàn nhìn từ trên", "Các món bày kín mặt bàn.", "Đứng dậy, giơ máy thẳng xuống bàn, giữ chắc hai tay.", 4, "Cận cảnh", "Từ trên xuống", "Bát đĩa phủ kín hình", "fill"],
  ]),
  hotel: set("hotel", "Một ngày nghỉ", [1, 2, 3, 4, 5, 6, 7, 8, 9], [
    ["Mặt tiền chỗ nghỉ", "Toàn bộ tòa nhà và lối vào.", "Đứng đủ xa ở chỗ an toàn, máy ngang mắt, giữ yên.", 5, "Toàn cảnh", "Ngang tầm mắt", "Lối vào ở giữa", "center"],
    ["Căn phòng nhìn từ cửa", "Giường, cửa sổ và ánh sáng trong phòng.", "Đứng ở cửa, máy ngang ngực, tiến chậm một bước. Quay trước khi bày đồ ra.", 6, "Toàn cảnh", "Ngang tầm mắt", "Cạnh phòng dẫn vào trong", "leading"],
    ["Kéo rèm đón sáng", "Bạn kéo rèm, ánh sáng tràn vào phòng.", "Kê máy phía sau phòng, bấm quay rồi đi tới kéo rèm.", 5, "Toàn cảnh", "Ngang tầm mắt", "Người ở đường lưới bên", "thirds"],
    ["Bước vào phòng", "Bạn mở cửa và đi vào.", "Kê máy trong phòng nhìn ra cửa, bấm quay rồi mở cửa bước vào.", 5, "Toàn cảnh", "Ngang tầm mắt", "Người trong khung cửa", "frame"],
    ["Ngả người lên giường", "Bạn nằm ngả xuống giường.", "Kê máy cuối giường, ngang nệm, bấm quay rồi ngả xuống từ từ.", 4, "Trung cảnh", "Ngang tầm mắt", "Người nằm chéo khung", "diagonal"],
    ["Ngồi ngắm ra cửa sổ", "Bạn ngồi nhìn ra ngoài.", "Kê máy phía sau lệch một bên, ngang vai, bấm quay rồi ngồi vào.", 6, "Trung cảnh", "Ngang tầm mắt", "Trống phía người nhìn", "space"],
    ["Đèn đầu giường", "Ngọn đèn vàng cạnh gối.", "Tắt bớt đèn khác, ghé sát, bật đèn khi đang quay.", 3, "Cận cảnh", "Ngang tầm mắt", "Đèn lệch một bên", "thirds"],
    ["Khăn và đồ dùng xếp sẵn", "Khăn gấp và đồ dùng trên giường hoặc kệ.", "Giơ máy thẳng xuống, lia chậm dọc theo đồ.", 3, "Đặc tả", "Từ trên xuống", "Đồ xếp kín hình", "fill"],
    ["Cảnh ngoài cửa sổ qua khung", "Phong cảnh nhìn qua khung cửa sổ tối.", "Đứng lùi trong phòng, lấy nét ra xa, để khung cửa bao quanh. Không quay vào cửa sổ nhà người khác.", 5, "Toàn cảnh", "Ngang tầm mắt", "Cảnh nằm trong khung cửa", "frame"],
  ]),
  lake: set("lake", "Một buổi ven hồ", [1, 2, 6, 7, 5, 8, 3, 4, 9], [
    ["Mặt hồ soi bóng", "Cây và trời in bóng xuống nước.", "Chọn lúc lặng gió, máy ngang mắt, giữ yên.", 5, "Toàn cảnh", "Ngang tầm mắt", "Đường bờ ngang giữa hình", "center"],
    ["Đường ven hồ", "Lối đi uốn theo bờ nước.", "Đứng chỗ cao, chúc máy xuống, lia theo đường cong.", 6, "Toàn cảnh", "Góc cao", "Theo bờ hồ", "leading"],
    ["Gợn sóng", "Những vòng sóng lan trên mặt nước.", "Giơ máy thẳng xuống nước, thả nhẹ một chiếc lá. Đứng chỗ bờ chắc, đeo dây giữ máy.", 4, "Đặc tả", "Từ trên xuống", "Vòng sóng ở giữa", "center"],
    ["Cành rủ sát nước", "Cành lá rủ xuống gần mặt hồ.", "Ngồi thấp, ngước nhẹ, chờ gió lay.", 4, "Cận cảnh", "Góc thấp", "Cành gần máy, bờ xa phía sau", "layers"],
    ["Ngồi bên bờ", "Vai một người đang nhìn ra hồ.", "Kê máy sau lưng mình, ngang vai khi ngồi, bấm quay rồi ngồi vào.", 5, "Trung cảnh", "Qua vai", "Vai ở gần máy", "layers"],
    ["Đi bộ ven hồ", "Bạn đi dọc bờ hồ.", "Kê máy trên ghế đá, bấm quay rồi đi ngang khung.", 6, "Toàn cảnh", "Ngang tầm mắt", "Người lệch một bên", "thirds"],
    ["Ngồi ghế đá", "Bạn ngồi nhìn ra mặt nước.", "Kê máy phía sau ở xa, bấm quay rồi ngồi vào.", 6, "Toàn cảnh", "Ngang tầm mắt", "Người nhỏ, trống phía mặt nước", "space"],
    ["Thả chiếc lá", "Bạn cúi người thả lá xuống nước.", "Kê máy ngang hông bên cạnh, đứng chỗ bờ chắc.", 5, "Trung cảnh", "Ngang tầm mắt", "Người và mặt nước cân nhau", "thirds"],
    ["Bóng mình dưới nước", "Bóng bạn rung theo gợn sóng.", "Đứng chỗ bờ chắc, chúc máy xuống mặt nước, giữ chặt máy. Đeo dây giữ máy.", 4, "Cận cảnh", "Góc cao", "Bóng ở giữa gợn sóng", "center"],
  ]),
  landmark: set("landmark", "Một lần ghé thăm", [1, 2, 6, 5, 7, 8, 3, 9, 4], [
    ["Toàn bộ công trình", "Công trình từ chân tới đỉnh, trời phía trên.", "Đi đủ xa, máy thấp, nghiêng nhẹ lên.", 5, "Toàn cảnh", "Góc thấp", "Công trình lệch một bên", "thirds"],
    ["Giữa phố xá", "Công trình cao vượt lên các nhà xung quanh.", "Tìm chỗ cao, giữ máy yên để xe cộ chạy qua.", 6, "Toàn cảnh", "Góc cao", "So chiều cao với xung quanh", "center"],
    ["Vật liệu và đường nét", "Ô cửa hoặc gạch đá lặp đều.", "Đứng thẳng trước tường, zoom vào, lia chậm lên.", 4, "Đặc tả", "Ngang tầm mắt", "Đường nét lặp lại", "fill"],
    ["Ngước từ chân lên", "Các cạnh công trình hội tụ lên trời.", "Đứng sát chân, ngửa máy, nghiêng dần lên.", 4, "Trung cảnh", "Góc thấp", "Đường thẳng chụm phía trên", "leading"],
    ["Người làm thước đo", "Một người đứng nhỏ cạnh chân công trình.", "Kê máy ở xa, bấm quay rồi tự bước vào khung.", 5, "Toàn cảnh", "Ngang tầm mắt", "Người ở đường lưới dưới", "thirds"],
    ["Tiến về công trình", "Bạn đi về phía công trình.", "Kê máy thấp, bấm quay rồi đi thẳng về phía trước.", 7, "Toàn cảnh", "Góc thấp", "Người nhỏ dưới công trình", "leading"],
    ["Dừng lại ngước nhìn", "Bạn đứng lại, ngẩng đầu ngắm.", "Kê máy bên hông, ngang ngực.", 4, "Trung cảnh", "Góc thấp", "Trống phía người ngước nhìn", "space"],
    ["Ngắm qua khung tay", "Ngón tay bạn đóng khung công trình.", "Một tay cầm máy, tay kia làm khung trước ống kính.", 4, "Trung cảnh", "Qua vai", "Màn hình trong khung hình", "frame"],
    ["Tay chạm tường", "Bàn tay lướt trên bề mặt công trình.", "Chỉ chạm nơi được phép, ghé máy sát tay, đi chậm.", 4, "Cận cảnh", "Ngang tầm mắt", "Tay lệch một bên", "thirds"],
  ]),
  general: set("general", "Một lần ghé qua", [1, 2, 6, 7, 5, 8, 3, 4, 9], [
    ["Mở cảnh giới thiệu", "Toàn bộ nơi này trong một khung.", "Tìm chỗ đứng an toàn đủ xa để thấy hết, máy ngang mắt, giữ yên.", 5, "Toàn cảnh", "Ngang tầm mắt", "Chân trời ở đường lưới dưới", "thirds"],
    ["Bao quát từ trên", "Lối đi và hình khối nhìn từ trên xuống.", "Tìm chỗ cao, chúc máy xuống, lia chậm.", 6, "Toàn cảnh", "Góc cao", "Đi theo con đường", "leading"],
    ["Chi tiết đặc trưng", "Một vật mà nhìn là biết đang ở đâu.", "Ghé sát vật đó, chạm lấy nét, giữ yên.", 3, "Đặc tả", "Ngang tầm mắt", "Vật ở giữa, nền mờ", "center"],
    ["Bề mặt và chất liệu", "Hoa văn hoặc bề mặt riêng của nơi này.", "Giơ máy thẳng xuống, lia chậm.", 3, "Cận cảnh", "Từ trên xuống", "Hoa văn phủ kín hình", "fill"],
    ["Theo sau nhân vật", "Lưng nhân vật đi vào không gian.", "Cầm máy sau vai mình, đi chậm.", 6, "Trung cảnh", "Qua vai", "Vai ở gần máy", "layers"],
    ["Đi vào không gian", "Bạn bước vào và nhìn quanh.", "Kê máy phía trong, bấm quay rồi bước vào.", 6, "Toàn cảnh", "Ngang tầm mắt", "Người đi xa dần", "leading"],
    ["Dừng lại giữa khung", "Bạn đứng giữa nơi này, xoay một vòng chậm.", "Kê máy xa, ngang hông.", 5, "Toàn cảnh", "Góc thấp", "Người ở giữa", "center"],
    ["Làm quen với nơi này", "Bạn cầm, xem hoặc thử một thứ ở đây.", "Kê máy bên hông, ngang ngực.", 5, "Trung cảnh", "Ngang tầm mắt", "Người lệch một bên", "thirds"],
    ["Nhìn qua khe hở", "Cảnh được nhìn qua lá, cửa hoặc song sắt.", "Đưa vật gần sát ống kính, lấy nét vào phía xa.", 3, "Cận cảnh", "Ngang tầm mắt", "Vật gần làm khung", "frame"],
  ]),
};

export function suggestShots(location: string, type?: PlaceType | null): Suggestion {
  const placeType = type === undefined ? detectPlaceType(location) : type;
  return {
    placeType,
    placeLabel: placeType ? LABELS[placeType] : null,
    ...STORIES[placeType ?? "general"],
  };
}
