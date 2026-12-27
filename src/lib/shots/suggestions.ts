import { detectPlaceType, type PlaceType } from "./detect";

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
  temple: "Đền chùa, nhà thờ",
  lake: "Hồ nước",
  landmark: "Công trình",
};

type Row = [title: string, what: string, how: string, seconds: number, size: string, angle: string, composition: string];

// Công thức 9 shot, theo thứ tự dựng: 2 giới thiệu, 2 toàn, 2 trung, 2 cận, 1 đặc biệt.
const GROUPS: Group[] = ["intro", "intro", "wide", "wide", "medium", "medium", "close", "close", "special"];

const set = (key: PlaceType | "general", story: string, order: number[], rows: Row[]) => ({
  story,
  shots: order.map((n, i): Shot => {
    const [title, what, how, seconds, size, angle, composition] = rows[n - 1];
    return { id: `${key}-${n}` as ShotId, group: GROUPS[i], title, what, how, seconds, size, angle, composition };
  }),
});

// Dữ liệu mẫu, chưa gọi AI.
const STORIES: Record<PlaceType | "general", { story: string; shots: Shot[] }> = {
  cafe: set("cafe", "Một buổi ngồi quán", [1, 2, 6, 7, 8, 5, 3, 4, 9], [
    ["Mặt tiền quán", "Cửa quán, biển hiệu và vài chiếc bàn phía trước.", "Đứng bên kia lối đi, cầm máy ngang mắt, giữ yên.", 4, "Toàn cảnh", "Ngang tầm mắt", "Cửa quán ở giữa"],
    ["Toàn không gian quán", "Bàn ghế, quầy pha chế và ánh sáng từ cửa sổ.", "Lùi vào một góc, giơ máy cao hơn đầu, lia chậm từ trái sang phải. Xin phép quán, chọn góc không rõ mặt khách.", 6, "Toàn cảnh", "Góc cao", "Lấy góc phòng để có chiều sâu"],
    ["Rót thêm cà phê", "Dòng cà phê chảy từ bình xuống ly.", "Kê máy ngang miệng ly, bấm quay rồi tự rót hoặc nhờ nhân viên rót.", 4, "Đặc tả", "Ngang tầm mắt", "Dòng rót ở một phần ba"],
    ["Bàn nhìn từ trên", "Ly cà phê, cuốn sổ và điện thoại trên mặt bàn.", "Một tay giữ máy thẳng xuống bàn, tay kia đưa vào cầm ly.", 4, "Cận cảnh", "Từ trên xuống", "Xếp đồ theo đường chéo"],
    ["Ngồi bên cửa sổ", "Một người uống cà phê, nhìn ra ngoài.", "Kê máy cách hai bước, ngang mắt người ngồi, bấm quay rồi ngồi vào.", 5, "Trung cảnh", "Ngang tầm mắt", "Người ở một phần ba, nhìn về phía sáng"],
    ["Bước vào quán", "Bạn đẩy cửa bước vào quán.", "Kê máy trong quán nhìn ra cửa, bấm quay rồi đi ra và bước vào.", 5, "Toàn cảnh", "Ngang tầm mắt", "Người trong khung cửa"],
    ["Chọn chỗ ngồi", "Bạn đi tới bàn và kéo ghế ngồi.", "Kê máy ở góc quán, ngang hông, bấm quay rồi đi vào khung.", 6, "Toàn cảnh", "Góc thấp", "Bàn ở một phần ba"],
    ["Gọi món ở quầy", "Bạn và người pha chế trao đổi qua quầy.", "Xin phép quán, kê máy đầu quầy, ngang ngực.", 5, "Trung cảnh", "Ngang tầm mắt", "Hai người hai bên quầy"],
    ["Nhìn từ đáy ly", "Gương mặt bạn nhìn vào ly cà phê đã cạn.", "Đặt máy ngửa trên bàn, cuộn giấy thành ống tròn quanh ống kính rồi cúi nhìn vào.", 3, "Cận cảnh", "Góc thấp", "Miệng ly làm khung tròn"],
  ]),
  beach: set("beach", "Một buổi ra biển", [1, 2, 6, 7, 5, 8, 3, 4, 9], [
    ["Đường chân trời", "Trời rộng, biển và một đường chân trời thẳng.", "Giữ máy ngang mắt, chỉnh để đường chân trời nằm ở một phần ba dưới.", 5, "Toàn cảnh", "Ngang tầm mắt", "Chân trời ở một phần ba dưới"],
    ["Bờ cát uốn cong", "Mép sóng chạy cong dọc bờ biển.", "Đứng chỗ cao, chúc máy xuống, lia chậm theo bờ.", 6, "Toàn cảnh", "Góc cao", "Mép sóng chạy chéo khung"],
    ["Dấu chân trên cát", "Một hàng dấu chân in trên cát ướt.", "Giơ máy thẳng xuống, đi chậm dọc theo dấu chân.", 4, "Cận cảnh", "Từ trên xuống", "Dấu chân đi chéo khung"],
    ["Sóng tràn lên", "Bọt sóng ập tới sát ống kính.", "Chỉ quay khi sóng nhỏ, bọc máy chống nước, ngồi xổm nhìn ra biển và lùi trước khi sóng tới.", 4, "Cận cảnh", "Góc thấp", "Bọt sóng ở tiền cảnh"],
    ["Đi dọc mép nước", "Một người đi chân trần cạnh sóng.", "Kê máy trên cát khô, cao ngang ngực, bấm quay rồi đi ngang qua khung.", 6, "Trung cảnh", "Ngang tầm mắt", "Chừa khoảng trống phía trước mặt"],
    ["Chạy ra biển", "Bạn chạy từ bãi cát tới mép nước.", "Kê máy trên cát khô trong tầm mắt, bấm quay rồi chạy tới mép nước thì dừng.", 6, "Toàn cảnh", "Ngang tầm mắt", "Người chạy vào chiều sâu"],
    ["Ngồi nhìn biển", "Bạn ngồi trên cát, nhìn ra khơi.", "Kê máy sau lưng, thấp ngang cát, bấm quay rồi ngồi vào.", 6, "Toàn cảnh", "Góc thấp", "Người nhỏ giữa trời rộng"],
    ["Cười trong gió", "Bạn quay lại nhìn máy, tóc bay.", "Cầm máy duỗi tay hoặc kê ngang ngực, đứng nghiêng đón gió.", 4, "Trung cảnh", "Ngang tầm mắt", "Mặt ở một phần ba"],
    ["Mặt trời trong tay", "Hai ngón tay kẹp lấy mặt trời.", "Một tay cầm máy, tay kia đưa hai ngón trước ống kính. Chỉ quay khi nắng thấp, nhìn qua màn hình.", 3, "Cận cảnh", "Ngang tầm mắt", "Mặt trời giữa hai ngón"],
  ]),
  street: set("street", "Một vòng dạo phố", [1, 2, 6, 7, 5, 8, 3, 4, 9], [
    ["Phố hút sâu", "Con đường và hai dãy nhà thu về một điểm.", "Đứng ở mép vỉa hè nơi an toàn, máy ngang mắt, giữ yên.", 5, "Toàn cảnh", "Ngang tầm mắt", "Điểm tụ ở giữa"],
    ["Phố nhìn từ ban công", "Mái nhà, mặt đường và xe chạy bên dưới.", "Lên tầng hai, chúc máy xuống, giữ yên cho xe chạy qua. Cầm hai tay, không đưa máy ra ngoài lan can.", 6, "Toàn cảnh", "Góc cao", "Vạch đường làm đường chéo"],
    ["Biển hiệu và ngọn đèn", "Biển hiệu cũ và đèn đường in trên nền trời.", "Đứng ngay dưới, ngước máy lên, zoom vừa đủ.", 3, "Cận cảnh", "Góc thấp", "Biển lệch một bên"],
    ["Gạch vỉa hè", "Hoa văn gạch và một bước chân đi ngang.", "Giơ máy thẳng xuống, rồi tự bước một chân qua khung.", 3, "Đặc tả", "Từ trên xuống", "Ô gạch lặp đều"],
    ["Đi giữa phố đông", "Lưng và vai người đi trước, phố phía trước.", "Đi sau bạn đi cùng một bước, máy ngang vai. Đi một mình thì cầm máy sau vai mình.", 6, "Trung cảnh", "Qua vai", "Vai làm tiền cảnh"],
    ["Dạo trên vỉa hè", "Bạn đi ngang qua các cửa hiệu.", "Kê máy sát tường, bấm quay rồi đi ngang khung.", 6, "Toàn cảnh", "Ngang tầm mắt", "Người đi từ trái sang phải"],
    ["Đợi qua đường", "Bạn đứng ở mép vỉa hè chờ xe qua.", "Kê máy phía sau trên vỉa hè, không đứng dưới lòng đường.", 5, "Toàn cảnh", "Góc thấp", "Vạch qua đường dẫn mắt"],
    ["Mua ly nước ven đường", "Bạn nhận ly nước từ xe đẩy.", "Xin phép người bán, kê máy bên cạnh xe, ngang ngực.", 5, "Trung cảnh", "Ngang tầm mắt", "Xe đẩy làm tiền cảnh"],
    ["Phố trong vũng nước", "Nhà và đèn phản chiếu trong vũng nước.", "Hạ máy sát vũng nước trên vỉa hè, xoay ngược điện thoại cho ống kính xuống thấp.", 4, "Cận cảnh", "Góc thấp", "Bóng phản chiếu lấp khung"],
  ]),
  indoor: set("indoor", "Một buổi ở nhà", [1, 2, 6, 7, 8, 5, 3, 4, 9], [
    ["Toàn bộ căn phòng", "Ghế sofa, cửa sổ và đèn trong phòng.", "Lùi sát góc phòng, giơ máy cao hơn đầu, giữ yên.", 5, "Toàn cảnh", "Góc cao", "Góc phòng tạo chiều sâu"],
    ["Nhìn qua khung cửa", "Căn phòng phía trong, viền bởi khung cửa.", "Đứng ngoài cửa, máy ngang mắt, bước chậm vào.", 5, "Toàn cảnh", "Ngang tầm mắt", "Khung trong khung"],
    ["Đồ vật trên bàn", "Vài món nhỏ: chậu cây, sách, ly.", "Giơ máy thẳng xuống, giữ yên.", 3, "Cận cảnh", "Từ trên xuống", "Ba món thành tam giác"],
    ["Vệt nắng trên tường", "Vệt sáng từ cửa sổ cắt ngang tường.", "Đứng cách tường một bước, máy ngang vệt sáng, giữ yên.", 3, "Cận cảnh", "Ngang tầm mắt", "Vệt sáng chạy chéo"],
    ["Ngồi làm việc", "Bạn ngồi gõ máy tính bên bàn.", "Kê máy sau vai, chúc xuống bàn phím, bấm quay rồi gõ.", 4, "Trung cảnh", "Qua vai", "Vai làm tiền cảnh"],
    ["Mở cửa bước vào", "Bạn mở cửa và bước vào phòng.", "Kê máy trong phòng nhìn ra cửa, bấm quay rồi bước vào.", 5, "Toàn cảnh", "Ngang tầm mắt", "Người trong khung cửa"],
    ["Ngồi xuống sofa", "Bạn đi ngang phòng rồi ngồi xuống.", "Kê máy ở góc phòng, cao ngang ngực.", 6, "Toàn cảnh", "Góc cao", "Sofa ở giữa, chừa lối đi"],
    ["Pha một ly nước", "Bạn đứng ở bếp rót nước vào ly.", "Kê máy bên hông bàn bếp, ngang ngực.", 5, "Trung cảnh", "Ngang tầm mắt", "Người ở một phần ba"],
    ["Nhìn từ trong tủ lạnh", "Bạn mở tủ và với tay lấy đồ.", "Bấm quay, đặt máy lên khăn khô trong ngăn mát (không dùng ngăn đá), đóng rồi mở cửa lấy đồ. Lấy máy ra ngay và lau khô.", 4, "Trung cảnh", "Góc thấp", "Kệ tủ làm khung"],
  ]),
  nature: set("nature", "Một chuyến đi bộ", [1, 2, 6, 5, 7, 8, 9, 3, 4], [
    ["Toàn cảnh núi đồi", "Nhiều lớp núi, rừng và trời.", "Tìm chỗ cao, lia thật chậm từ trái sang phải. Không đứng sát mép vực.", 8, "Toàn cảnh", "Góc cao", "Ba lớp gần, giữa, xa"],
    ["Lối mòn dẫn vào", "Lối đi nhỏ luồn giữa hai hàng cây.", "Đứng giữa lối, máy ngang mắt, bước chậm tới.", 6, "Toàn cảnh", "Ngang tầm mắt", "Lối đi làm đường dẫn"],
    ["Giọt nước trên lá", "Một giọt nước đọng trên lá xanh.", "Ghé thật gần, chạm màn hình để lấy nét, nín thở khi quay.", 3, "Đặc tả", "Góc cao", "Giọt nước ở một phần ba"],
    ["Ngước qua tán cây", "Tán lá vây quanh một khoảng trời.", "Đứng dưới gốc, ngửa máy lên, xoay chậm.", 5, "Trung cảnh", "Góc thấp", "Lá làm viền, trời ở giữa"],
    ["Người nhỏ giữa núi", "Một người đứng nhỏ trước dãy núi lớn.", "Kê máy thấp, bấm quay, đi ra xa rồi đứng yên.", 5, "Toàn cảnh", "Góc thấp", "Người ở một phần ba dưới"],
    ["Đi trên lối mòn", "Bạn đeo balô đi vào rừng.", "Kê máy bên đường, bấm quay rồi đi ngang qua và xa dần.", 7, "Toàn cảnh", "Ngang tầm mắt", "Người đi vào chiều sâu"],
    ["Nghỉ bên đường", "Bạn ngồi nghỉ, uống nước.", "Kê máy trên đá hoặc balô, ngang mắt khi ngồi.", 5, "Trung cảnh", "Ngang tầm mắt", "Người ở một phần ba"],
    ["Đưa tay chạm lá", "Bạn vừa đi vừa chạm vào lá cây.", "Cầm máy sau vai mình, đi chậm.", 4, "Trung cảnh", "Qua vai", "Tay dẫn vào khung"],
    ["Buộc dây giày", "Hai tay thắt lại dây giày.", "Ngồi xuống, kê máy sát đất cách một gang tay.", 4, "Cận cảnh", "Góc thấp", "Giày lấp một nửa khung"],
  ]),
  market: set("market", "Một buổi đi chợ", [2, 1, 6, 7, 8, 5, 3, 4, 9], [
    ["Đi xuyên lối chợ", "Hai dãy sạp chạy sâu vào trong, người mua đi ở giữa.", "Đứng giữa lối, máy ngang ngực, bước chậm tới trước.", 6, "Toàn cảnh", "Ngang tầm mắt", "Hai dãy sạp dẫn vào giữa"],
    ["Toàn chợ từ trên cao", "Mái che nhiều màu san sát nhau.", "Lên lầu hoặc cầu thang, chúc máy xuống, lia chậm. Cầm hai tay, không đưa máy ra ngoài lan can.", 5, "Toàn cảnh", "Góc cao", "Mái che lặp lại"],
    ["Rổ cà chua đầy màu", "Một rổ hàng lấp kín khung, màu càng tươi càng tốt.", "Giơ máy thẳng xuống rổ, giữ yên rồi xoay máy thật chậm. Xin phép người bán trước.", 3, "Cận cảnh", "Từ trên xuống", "Rổ ở giữa, lấp đầy khung"],
    ["Khoảnh khắc trả tiền", "Hai bàn tay và tờ tiền, không cần thấy mặt.", "Xin phép người bán, một tay cầm máy, bấm quay rồi tay kia đưa tiền.", 3, "Đặc tả", "Góc cao", "Hai tay gặp nhau ở giữa"],
    ["Người bán bên sạp", "Người bán đứng sau sạp hàng của mình.", "Xin phép trước, đứng đối diện, máy ngang mắt họ.", 5, "Trung cảnh", "Ngang tầm mắt", "Sạp làm tiền cảnh"],
    ["Dạo giữa các sạp", "Bạn xách giỏ đi ngang dãy sạp.", "Xin phép ban quản lý nếu cần, đứng nép một bên, chọn lúc vắng, không quay cận mặt người lạ.", 6, "Toàn cảnh", "Ngang tầm mắt", "Sạp làm lớp sau"],
    ["Dừng lại trước sạp", "Bạn đứng ngắm hàng, người bán đứng đối diện.", "Xin phép người bán, kê máy gọn bên sạp, bấm quay rồi bước vào. Giữ lối đi thoáng.", 5, "Toàn cảnh", "Ngang tầm mắt", "Hai người hai bên sạp"],
    ["Chọn rau quả", "Bạn cầm quả lên xem.", "Cầm máy sau vai mình, tay kia chọn hàng.", 5, "Trung cảnh", "Qua vai", "Tay và hàng ở giữa"],
    ["Nhìn từ trong rổ", "Mặt bạn cúi xuống giữa vòng rau quả.", "Xếp rau quả bạn đã mua vào rổ, đặt máy ngửa trên khăn ở giữa, cúi nhìn vào.", 3, "Cận cảnh", "Góc thấp", "Rau quả làm viền tròn"],
  ]),
  temple: set("temple", "Một lần viếng", [1, 2, 6, 5, 7, 8, 3, 4, 9], [
    ["Cổng vào", "Cổng và mái đối xứng.", "Đứng chính giữa, máy thấp ngang hông, ngước nhẹ.", 5, "Toàn cảnh", "Góc thấp", "Đối xứng hai bên"],
    ["Sân và mái", "Sân gạch, mái và lư hương.", "Đứng ở bậc cao, chúc máy xuống, lia chậm.", 6, "Toàn cảnh", "Góc cao", "Mái ở một phần ba trên"],
    ["Khói hương hoặc ánh nến", "Khói hương hoặc ngọn nến trên nền tối.", "Đứng cách lửa một cánh tay rồi zoom vào, không đưa máy phía trên ngọn lửa.", 5, "Cận cảnh", "Ngang tầm mắt", "Khói đi lên khoảng tối"],
    ["Hoa văn chạm khắc", "Một mảng chạm trên cửa hoặc cột.", "Đứng thẳng trước hoa văn, zoom vào, lia chậm dọc theo.", 4, "Đặc tả", "Ngang tầm mắt", "Hoa văn lấp đầy khung"],
    ["Đứng trước hiên", "Một người đứng yên, nhỏ trước mái hiên.", "Nơi được phép quay, kê máy phía xa rồi tự đứng trước hiên, tránh người đang lễ.", 5, "Toàn cảnh", "Ngang tầm mắt", "Người nhỏ ở giữa"],
    ["Bước qua cổng", "Bạn đi chậm qua cổng vào sân.", "Nơi được phép quay, kê máy trong sân, bấm quay rồi bước vào.", 6, "Toàn cảnh", "Ngang tầm mắt", "Người trong khung cổng"],
    ["Thắp nén hương", "Bạn đứng châm hương hoặc thắp nến.", "Kê máy bên hông, ngang ngực, không chắn lối người khác.", 5, "Trung cảnh", "Ngang tầm mắt", "Người ở một phần ba"],
    ["Chắp tay", "Bạn chắp tay, cúi đầu.", "Đặt máy sau vai hoặc bên cạnh, chỉ quay chính mình, giữ yên lặng.", 5, "Trung cảnh", "Qua vai", "Vai làm tiền cảnh"],
    ["Mái in trong nước", "Mái và trời phản chiếu trong chậu hoặc ao.", "Hạ máy sát mặt nước, giữ chắc tay.", 4, "Cận cảnh", "Góc thấp", "Bóng mái ở giữa"],
  ]),
  lake: set("lake", "Một buổi ven hồ", [1, 2, 6, 7, 5, 8, 3, 4, 9], [
    ["Mặt hồ soi bóng", "Cây và trời in bóng xuống nước.", "Chọn lúc lặng gió, máy ngang mắt, giữ yên.", 5, "Toàn cảnh", "Ngang tầm mắt", "Đường bờ ở giữa, hai nửa đối xứng"],
    ["Đường ven hồ", "Lối đi uốn theo bờ nước.", "Đứng chỗ cao, chúc máy xuống, lia theo đường cong.", 6, "Toàn cảnh", "Góc cao", "Bờ hồ làm đường dẫn"],
    ["Gợn sóng", "Những vòng sóng lan trên mặt nước.", "Giơ máy thẳng xuống nước, thả nhẹ một chiếc lá. Đứng chỗ bờ chắc, đeo dây giữ máy.", 4, "Đặc tả", "Từ trên xuống", "Vòng sóng ở giữa"],
    ["Cành rủ sát nước", "Cành lá rủ xuống gần mặt hồ.", "Ngồi thấp, ngước nhẹ, chờ gió lay.", 4, "Cận cảnh", "Góc thấp", "Cành ở phía trên"],
    ["Ngồi bên bờ", "Vai một người đang nhìn ra hồ.", "Kê máy sau lưng mình, ngang vai khi ngồi, bấm quay rồi ngồi vào.", 5, "Trung cảnh", "Qua vai", "Vai làm tiền cảnh"],
    ["Đi bộ ven hồ", "Bạn đi dọc bờ hồ.", "Kê máy trên ghế đá, bấm quay rồi đi ngang khung.", 6, "Toàn cảnh", "Ngang tầm mắt", "Người ở một phần ba"],
    ["Ngồi ghế đá", "Bạn ngồi nhìn ra mặt nước.", "Kê máy phía sau ở xa, bấm quay rồi ngồi vào.", 6, "Toàn cảnh", "Ngang tầm mắt", "Ghế và người nhỏ bên hồ"],
    ["Thả chiếc lá", "Bạn cúi người thả lá xuống nước.", "Kê máy ngang hông bên cạnh, đứng chỗ bờ chắc.", 5, "Trung cảnh", "Ngang tầm mắt", "Người và mặt nước chia đôi"],
    ["Bóng mình dưới nước", "Bóng bạn rung theo gợn sóng.", "Đứng chỗ bờ chắc, chúc máy xuống mặt nước, giữ chặt máy. Đeo dây giữ máy.", 4, "Cận cảnh", "Góc cao", "Bóng ở giữa gợn sóng"],
  ]),
  landmark: set("landmark", "Một lần ghé thăm", [1, 2, 6, 5, 7, 8, 3, 9, 4], [
    ["Toàn bộ công trình", "Công trình từ chân tới đỉnh, trời phía trên.", "Đi đủ xa, máy thấp, nghiêng nhẹ lên.", 5, "Toàn cảnh", "Góc thấp", "Công trình ở một phần ba"],
    ["Giữa phố xá", "Công trình cao vượt lên các nhà xung quanh.", "Tìm chỗ cao, giữ máy yên để xe cộ chạy qua.", 6, "Toàn cảnh", "Góc cao", "So chiều cao với xung quanh"],
    ["Vật liệu và đường nét", "Ô cửa hoặc gạch đá lặp đều.", "Đứng thẳng trước tường, zoom vào, lia chậm lên.", 4, "Đặc tả", "Ngang tầm mắt", "Đường lặp lại lấp đầy khung"],
    ["Ngước từ chân lên", "Các cạnh công trình hội tụ lên trời.", "Đứng sát chân, ngửa máy, nghiêng dần lên.", 4, "Trung cảnh", "Góc thấp", "Đường thẳng chụm phía trên"],
    ["Người làm thước đo", "Một người đứng nhỏ cạnh chân công trình.", "Kê máy ở xa, bấm quay rồi tự bước vào khung.", 5, "Toàn cảnh", "Ngang tầm mắt", "Người ở một phần ba dưới"],
    ["Tiến về công trình", "Bạn đi về phía công trình.", "Kê máy thấp, bấm quay rồi đi thẳng về phía trước.", 7, "Toàn cảnh", "Góc thấp", "Người nhỏ dưới công trình"],
    ["Dừng lại ngước nhìn", "Bạn đứng lại, ngẩng đầu ngắm.", "Kê máy bên hông, ngang ngực.", 4, "Trung cảnh", "Góc thấp", "Chừa trống phía trên"],
    ["Ngắm qua khung tay", "Ngón tay bạn đóng khung công trình.", "Một tay cầm máy, tay kia làm khung trước ống kính.", 4, "Trung cảnh", "Qua vai", "Màn hình trong khung hình"],
    ["Tay chạm tường", "Bàn tay lướt trên bề mặt công trình.", "Chỉ chạm nơi được phép, ghé máy sát tay, đi chậm.", 4, "Cận cảnh", "Ngang tầm mắt", "Tay ở một phần ba"],
  ]),
  general: set("general", "Một lần ghé qua", [1, 2, 6, 7, 5, 8, 3, 4, 9], [
    ["Mở cảnh giới thiệu", "Toàn bộ nơi này trong một khung.", "Tìm chỗ đứng an toàn đủ xa để thấy hết, máy ngang mắt, giữ yên.", 5, "Toàn cảnh", "Ngang tầm mắt", "Thấy rõ không gian"],
    ["Bao quát từ trên", "Lối đi và hình khối nhìn từ trên xuống.", "Tìm chỗ cao, chúc máy xuống, lia chậm.", 6, "Toàn cảnh", "Góc cao", "Đường đi làm đường dẫn"],
    ["Chi tiết đặc trưng", "Một vật mà nhìn là biết đang ở đâu.", "Ghé sát vật đó, chạm lấy nét, giữ yên.", 3, "Đặc tả", "Ngang tầm mắt", "Vật ở giữa, nền mờ"],
    ["Bề mặt và chất liệu", "Hoa văn hoặc bề mặt riêng của nơi này.", "Giơ máy thẳng xuống, lia chậm.", 3, "Cận cảnh", "Từ trên xuống", "Hoa văn lấp đầy khung"],
    ["Theo sau nhân vật", "Lưng nhân vật đi vào không gian.", "Đi sau bạn đi cùng một bước, máy ngang vai. Đi một mình thì cầm máy sau vai mình.", 6, "Trung cảnh", "Qua vai", "Vai làm tiền cảnh"],
    ["Đi vào không gian", "Bạn bước vào và nhìn quanh.", "Kê máy phía trong, bấm quay rồi bước vào.", 6, "Toàn cảnh", "Ngang tầm mắt", "Người đi vào chiều sâu"],
    ["Dừng lại giữa khung", "Bạn đứng giữa nơi này, xoay một vòng chậm.", "Kê máy xa, ngang hông.", 5, "Toàn cảnh", "Góc thấp", "Người ở giữa"],
    ["Làm quen với nơi này", "Bạn cầm, xem hoặc thử một thứ ở đây.", "Kê máy bên hông, ngang ngực.", 5, "Trung cảnh", "Ngang tầm mắt", "Người ở một phần ba"],
    ["Nhìn qua khe hở", "Cảnh được nhìn qua lá, cửa hoặc song sắt.", "Đưa vật gần sát ống kính, lấy nét vào phía xa.", 3, "Cận cảnh", "Ngang tầm mắt", "Vật gần làm khung"],
  ]),
};

/** `type` bỏ trống thì đoán theo tên; null là dùng bộ chung. */
export function suggestShots(location: string, type?: PlaceType | null): Suggestion {
  const placeType = type === undefined ? detectPlaceType(location) : type;
  return {
    placeType,
    placeLabel: placeType ? LABELS[placeType] : null,
    ...STORIES[placeType ?? "general"],
  };
}
