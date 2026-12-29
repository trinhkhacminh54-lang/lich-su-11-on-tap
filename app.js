const mc = [
["Giai cấp lãnh đạo chủ yếu của Cách mạng tư sản Anh thế kỷ XVII là:",["Tư sản","Quý tộc mới","Công nhân","Nông dân"],"B","Quý tộc mới cùng tư sản là lực lượng lãnh đạo Cách mạng tư sản Anh."],
["Tiền đề tư tưởng quan trọng của các cuộc cách mạng tư sản là:",["Chủ nghĩa Mác","Chủ nghĩa trọng thương","Chủ nghĩa dân tộc","Chủ nghĩa duy vật biện chứng"],"C","Chủ nghĩa dân tộc, tự do và bình đẳng là tư tưởng tập hợp quần chúng."],
["Nhiệm vụ cơ bản của các cuộc cách mạng tư sản là:",["Xóa bỏ chế độ phong kiến","Xây dựng chủ nghĩa cộng sản","Thiết lập thống trị thuộc địa","Xóa bỏ giai cấp công nhân"],"A","Cách mạng tư sản nhằm xóa bỏ phong kiến, mở đường cho tư bản phát triển."],
["Cách mạng tư sản thường giải phóng lực lượng sản xuất ở:",["Công nghiệp","Nông nghiệp","Dịch vụ","Nông nghiệp và công nghiệp"],"D","Mở rộng kinh tế tư bản chủ nghĩa trong nông nghiệp và công nghiệp."],
["Kết quả cơ bản của các cuộc cách mạng tư sản là:",["Mở đường cho chủ nghĩa tư bản phát triển","Hoàn thành chủ nghĩa xã hội","Xóa bỏ hoàn toàn bất bình đẳng","Xóa bỏ quyền tư hữu"],"A","Kết quả quan trọng là lật đổ phong kiến và thiết lập chế độ tư sản."],
["Giai cấp đối kháng chủ yếu của giai cấp tư sản trong thời kỳ cách mạng tư sản là:",["Tăng lữ phong kiến","Quý tộc phong kiến","Nông nô","Công nhân"],"B","Quý tộc phong kiến là lực lượng bảo vệ chế độ cũ."],
["Nước đầu tiên tiến hành cách mạng tư sản là:",["Anh","Pháp","Mỹ","Đức"],"A","Cách mạng tư sản Anh diễn ra từ giữa thế kỷ XVII."],
["Chủ nghĩa tư bản hiện đại được xây dựng trên cơ sở:",["Sản xuất tư bản chủ nghĩa phát triển","Nền kinh tế tự cung tự cấp","Chế độ phong kiến","Công xã nông thôn"],"A","Chủ nghĩa tư bản hiện đại dựa trên nền sản xuất tư bản chủ nghĩa."],
["Tiềm năng lớn của chủ nghĩa tư bản hiện đại là:",["Khoa học công nghệ phát triển","Bất bình đẳng xã hội","Khủng hoảng tài chính","Mâu thuẫn giai cấp"],"A","Tiềm năng phát triển gắn với khoa học, công nghệ và thị trường."],
["Thách thức của chủ nghĩa tư bản hiện đại là:",["Phân hóa giàu nghèo","Phát triển khoa học","Tăng trưởng kinh tế","Tiến bộ công nghệ"],"A","Bất bình đẳng và phân hóa giàu nghèo là thách thức xã hội."],
["Chủ nghĩa tư bản được xác lập ở Bắc Mỹ từ:",["Cách mạng Mỹ","Cách mạng Pháp","Cách mạng Anh","Cách mạng Nga"],"A","Cách mạng Mỹ năm 1775–1783 góp phần xác lập chủ nghĩa tư bản."],
["Giai đoạn phát triển đầu tiên của chủ nghĩa tư bản là:",["Tự do cạnh tranh","Độc quyền","Độc quyền nhà nước","Tư bản tài chính"],"A","Chủ nghĩa tư bản phát triển qua giai đoạn tự do cạnh tranh trước."],
["Giai đoạn độc quyền xuất hiện vào khoảng:",["Cuối thế kỷ XIX","Đầu thế kỷ XVI","Thế kỷ XVIII","Giữa thế kỷ XVII"],"A","Từ cuối thế kỷ XIX chủ nghĩa tư bản chuyển sang giai đoạn độc quyền."],
["Tơ-rớt là hình thức tổ chức độc quyền tiêu biểu ở:",["Mỹ","Anh","Pháp","Nhật"],"A","Tơ-rớt là tổ chức độc quyền tiêu biểu ở Mỹ."],
["Nguyên nhân hình thành tổ chức độc quyền là:",["Tích tụ và tập trung tư bản","Giảm quy mô sản xuất","Xóa bỏ cạnh tranh","Cấm thương mại quốc tế"],"A","Tích tụ và tập trung tư bản dẫn đến độc quyền."],
["Tuyên ngôn thành lập Liên Xô được thông qua cùng văn kiện nào?",["Hiệp ước Liên bang","Sắc lệnh Hòa bình","Hiến pháp 1936","Sắc lệnh Ruộng đất"],"A","Cả Tuyên ngôn và Hiệp ước Liên bang được thông qua năm 1922."],
["Liên bang Cộng hòa Xã hội chủ nghĩa Xô viết được thành lập vào năm:",["1922","1917","1924","1936"],"A","Liên Xô được thành lập ngày 30-12-1922."],
["Cơ sở tư tưởng chỉ đạo việc thành lập Liên bang Xô viết là quyền:",["Dân tộc tự quyết","Phân biệt chủng tộc","Cưỡng chế dân tộc","Bài trừ tôn giáo"],"A","Lê-nin đề cao quyền dân tộc tự quyết, bình đẳng và tự nguyện."],
["Hiến pháp Liên Xô năm 1924 xác định quan hệ giữa các nước cộng hòa dựa trên:",["Tự nguyện và bình đẳng","Cưỡng chế","Phân biệt quyền lợi","Độc quyền trung ương"],"A","Hiến pháp ghi nhận sự hợp tác trên cơ sở tự nguyện và bình đẳng."],
["Ý nghĩa chủ yếu của sự ra đời Liên Xô là:",["Tăng cường vị thế của phong trào cộng sản thế giới","Xóa bỏ chủ nghĩa tư bản toàn thế giới","Kết thúc chiến tranh","Thành lập Liên hợp quốc"],"A","Liên Xô là nhà nước công nông đầu tiên, cổ vũ phong trào cách mạng thế giới."],
["Sau Chiến tranh thế giới thứ hai, các nước Đông Âu có xu hướng:",["Đi lên chủ nghĩa xã hội","Quay về phong kiến","Trở thành thuộc địa Mỹ","Gia nhập khối Đồng Minh"],"A","Sau chiến tranh, các nước Đông Âu lập nhà nước dân chủ nhân dân."],
["Sự kiện mở đầu hệ thống xã hội chủ nghĩa sau 1945 là:",["Các nhà nước dân chủ nhân dân Đông Âu ra đời","Cách mạng Ai Cập","Cách mạng Cu-ba","Chiến tranh Triều Tiên"],"A","Sự ra đời của các nhà nước dân chủ nhân dân là mốc hình thành hệ thống."],
["Thắng lợi của Hồng quân Liên Xô tạo điều kiện cho sự ra đời nhà nước dân chủ nhân dân ở:",["Đông Âu","Tây Âu","Nam Phi","Mỹ Latinh"],"A","Hồng quân đã giải phóng nhiều nước Đông Âu khỏi phát-xít."],
["Năm 1949, Trung Quốc thành lập:",["Cộng hòa Nhân dân Trung Hoa","Đài Loan","Trung Hoa Dân Quốc","Hồng Kông"],"A","Trung Quốc thành lập Nước Cộng hòa Nhân dân Trung Hoa vào 1-10-1949."],
["Cu-ba trở thành quốc gia xã hội chủ nghĩa vào năm:",["1961","1959","1962","1975"],"A","Cách mạng Cu-ba thành công 1959; 1961 tuyên bố xã hội chủ nghĩa."],
["Thắng lợi Cách mạng Cu-ba góp phần:",["Mở rộng chủ nghĩa xã hội ở Mỹ Latinh","Xóa bỏ phong trào giải phóng dân tộc","Kết thúc Chiến tranh lạnh","Hình thành khối NATO"],"A","Cu-ba trở thành biểu tượng của chủ nghĩa xã hội ở Tây bán cầu."],
["Từ 1945 đến giữa những năm 1970, chủ nghĩa xã hội ở Đông Âu:",["Phát triển","Tan rã hoàn toàn","Không tồn tại","Chuyển sang tư bản chủ nghĩa"],"A","Giai đoạn này Đông Âu chủ yếu phát triển từ nền kinh tế thấp."],
["Từ những năm 1980, Đông Âu lâm vào khủng hoảng chủ yếu ở lĩnh vực:",["Kinh tế – xã hội","Văn hóa cổ điển","Ngoại giao cổ đại","Khoa học – kĩ thuật thời cổ"],"A","Sản xuất suy thoái, đời sống nhân dân khó khăn."],
["Nguyên nhân chủ quan của sự sụp đổ ở Đông Âu và Liên Xô là:",["Cải tổ chậm trễ, thiếu dân chủ, quản lí kém","Thắng lợi Cu-ba","Phát triển khoa học","Nâng cao đời sống"],"A","Nhiều sai lầm chủ quan trong mô hình quản lí, cải tổ đã tác động."],
["Nguyên nhân khách quan quan trọng dẫn đến khủng hoảng là:",["Chưa bắt kịp tiến bộ khoa học – công nghệ","Phát triển giáo dục","Nâng cao dân chủ","Tăng trưởng kinh tế"],"A","Khả năng bắt kịp khoa học – công nghệ bị hạn chế."],
["Liên Xô tan rã vào:",["Tháng 12-1991","Tháng 10-1917","Tháng 1-1945","Tháng 12-1989"],"A","Nhà nước Liên bang Xô viết tan rã ngày 26-12-1991."],
["Từ năm 1991, chủ nghĩa xã hội tiếp tục được duy trì chủ yếu ở:",["Trung Quốc, Việt Nam, Lào, Cu-ba","Nga, Anh, Đức","Nhật, Mỹ, Hàn Quốc","Liên Xô cũ"],"A","Bốn quốc gia này tiếp tục con đường xây dựng chủ nghĩa xã hội."],
["Kinh tế Trung Quốc phát triển mạnh nhất sau:",["Cải cách, mở cửa năm 1978","Chiến tranh thế giới thứ hai","Cách mạng văn hóa","Nội chiến Mỹ"],"A","Cải cách, mở cửa 1978 là bước ngoặt của Trung Quốc."],
["Tháng 12-1978, Trung Quốc:",["Đề ra đường lối cải cách, mở cửa","Thành lập Liên Xô","Gia nhập WTO","Hủy bỏ nhà nước Xô viết"],"A","Hội nghị Trung ương 3 khóa XI đề ra đường lối cải cách, mở cửa."],
["Từ năm 1978, Trung Quốc xây dựng mô hình:",["Chủ nghĩa xã hội đặc sắc Trung Quốc","Chủ nghĩa tư bản tự do","Chủ nghĩa phong kiến","Chủ nghĩa thực dân"],"A","Trung Quốc xác định con đường xã hội chủ nghĩa mang đặc sắc Trung Quốc."],
["Năm 2010, Trung Quốc trở thành nền kinh tế lớn thứ hai thế giới theo:",["GDP danh nghĩa","Diện tích","Dân số","Xuất khẩu nông nghiệp"],"A","Năm 2010 Trung Quốc vượt Nhật Bản theo GDP danh nghĩa."],
["Thành tựu quan trọng của Trung Quốc trong khoa học công nghệ là:",["Hệ thống định vị Bắc Đẩu","Kính thiên văn Galileo","Tàu Apollo","Máy bay Concorde"],"A","Bắc Đẩu là hệ thống định vị toàn cầu do Trung Quốc phát triển."],
["Việt Nam bắt đầu đổi mới toàn diện từ năm:",["1986","1978","1991","1954"],"A","Đại hội VI năm 1986 khởi xướng công cuộc đổi mới."],
["Bài học lớn từ Liên Xô và Đông Âu đối với Việt Nam là:",["Đổi mới phù hợp thực tiễn, giữ mục tiêu chủ nghĩa xã hội","Bỏ đổi mới","Quay lại cơ chế kế hoạch hoàn toàn","Chia rẽ dân tộc"],"A","Việt Nam cần đổi mới hiệu quả, không đánh đổi mục tiêu xã hội chủ nghĩa."],
["Chế độ phong kiến Đông Nam Á vào thế kỷ XIX:",["Khủng hoảng, suy thoái","Phát triển mạnh","Hoàn toàn ổn định","Đang hình thành"],"A","Nhiều nước phong kiến Đông Nam Á đi vào khủng hoảng, suy thoái."],
["Đối tượng xâm lược đầu tiên của thực dân phương Tây ở Đông Nam Á là:",["Đông Nam Á hải đảo","Đông Nam Á lục địa","Trung Á","Đông Bắc Á"],"A","Tàu bè phương Tây dễ tiếp cận quần đảo và ven biển."],
["Nguyên nhân Đông Nam Á hải đảo trở thành đối tượng đầu tiên là:",["Vị trí ven biển, nhiều đảo, nguồn hàng phong phú","Khu vực đóng kín","Không có thương nhân","Không có cảng biển"],"A","Vị trí địa lý ven biển và nguồn tài nguyên là ưu thế thu hút."],
["Quá trình xâm lược Đông Nam Á từ đầu thế kỷ XVI gắn với quốc gia:",["Bồ Đào Nha","Đức","Ý","Nga"],"A","Bồ Đào Nha là một trong những thế lực phương Tây đầu tiên."],
["Thế kỷ XVI, thực dân xâm lược Phi-líp-pin là:",["Tây Ban Nha","Anh","Hà Lan","Pháp"],"A","Tây Ban Nha bắt đầu xâm lược Phi-líp-pin từ thế kỷ XVI."],
["Phi-líp-pin sau Chiến tranh Mỹ–Tây Ban Nha năm 1898 thuộc:",["Mỹ","Anh","Pháp","Nhật"],"A","Hoa Kỳ trở thành chủ sở hữu Phi-líp-pin sau chiến tranh."],
["Hà Lan xâm lược:",["In-đô-nê-xi-a","Miến Điện","Cam-pu-chia","Phi-líp-pin"],"A","Hà Lan thực hiện thống trị lâu dài ở In-đô-nê-xi-a."],
["Thực dân Anh biến Miến Điện thành thuộc địa cùng với:",["Mã Lai","Xiêm","Việt Nam","Lào"],"A","Anh thống trị Mã Lai và Miến Điện."],
["Cuối thế kỷ XIX, Pháp hoàn thành thống trị ở:",["Ba nước Đông Dương","Đông Nam Á hải đảo","Miến Điện","Ma-lai-xi-a"],"A","Đông Dương gồm Việt Nam, Lào và Cam-pu-chia."],
["Nước duy nhất ở Đông Nam Á không trở thành thuộc địa là:",["Xiêm","In-đô-nê-xi-a","Phi-líp-pin","Miến Điện"],"A","Xiêm duy trì độc lập nhờ cải cách và ngoại giao linh hoạt."],
["Nguyên nhân Xiêm không trở thành thuộc địa là:",["Cải cách, ngoại giao linh hoạt","Không có vị trí chiến lược","Không chịu ảnh hưởng tư bản","Miễn cưỡng chống ngoại xâm"],"A","Xiêm hiện đại hóa nhà nước và chủ động giảng hòa để giữ độc lập."],
["Chính sách “chia để trị” nhằm:",["Gây mâu thuẫn để dễ cai trị","Thống nhất dân tộc","Phát triển giáo dục","Bảo vệ bản sắc địa phương"],"A","Thực dân chia cắt đơn vị hành chính và dân cư để làm suy yếu đoàn kết."],
["Chính sách cai trị kinh tế của thực dân là:",["Vơ vét tài nguyên","Phát triển công nghiệp nặng","Cân bằng lợi ích","Cải cách ruộng đất cho nông dân"],"A","Thực dân chủ yếu bóc lột tài nguyên, sức lao động và ruộng đất."],
["Chính sách cai trị chính trị chủ yếu là:",["Thiết lập bộ máy thuộc địa","Thực hiện dân chủ phổ thông","Trao quyền tự chủ","Bầu cử tự do"],"A","Thực dân thiết lập bộ máy cai trị do người phương Tây nắm."],
["Chính sách ngu dân nhằm:",["Giữ nhân dân trong tình trạng mù chữ","Nâng cao dân trí","Phát triển khoa học","Phổ cập giáo dục"],"A","Hạn chế giáo dục làm nhân dân khó tổ chức đấu tranh."],
["Chính sách cai trị văn hóa – xã hội của thực dân thường:",["Đầu độc văn hóa bản địa","Bảo tồn hoàn toàn văn hóa","Trao quyền học hành","Xóa bỏ thuế khóa"],"A","Thực dân truyền bá văn hóa ngoại lai và kìm hãm văn hóa bản địa."],
["Chính sách thuế khóa của thực dân chủ yếu nhằm:",["Bóc lột nhân dân bản địa","Hỗ trợ nông dân","Phát triển công nghiệp","Xây dựng phúc lợi"],"A","Thuế khóa nặng làm nhân dân thuộc địa bị bần cùng hóa."],
["Cướp ruộng đất lập đồn điền là chính sách:",["Kinh tế","Giáo dục","Ngoại giao","Tôn giáo"],"A","Đây là chính sách chiếm đoạt ruộng đất và sức lao động."],
["Chính quyền thực dân cấm hoặc hạn chế giáo dục để:",["Duy trì thống trị và ngu dân","Tăng dân trí","Phát triển công nghệ","Đào tạo trí thức"],"A","Hạn chế giáo dục làm giảm khả năng nhận thức và đấu tranh."],
["Ra-ma V đứng trước đe dọa xâm lược của:",["Thực dân phương Tây","Quân Mông Cổ","Nhật Bản năm 1592","Quân Hán"],"A","Xiêm chịu áp lực từ Anh và Pháp từ giữa thế kỷ XIX."],
["Ra-ma V tiến hành cải cách hành chính tham khảo mô hình:",["Quân chủ lập hiến Đức","Cộng hòa Mỹ","Phong kiến Trung Quốc","Chủ nghĩa xã hội Liên Xô"],"A","Xiêm coi mô hình quân chủ lập hiến của Đức là phù hợp."],
["Từ năm 1892, Ra-ma V tổ chức lại:",["Bộ máy hành chính","Chế độ nô lệ","Giai cấp phong kiến","Mô hình thuộc địa"],"A","Cuộc cải cách hành chính lập 12 bộ và hội đồng chính phủ."],
["Năm 1892, Xiêm thành lập:",["Hội đồng Chính phủ gồm 12 bộ trưởng","Quốc hội bầu trực tiếp","Nhà nước cộng hòa","Chính phủ liên minh nhân dân"],"A","Hội đồng Chính phủ gồm 12 bộ trưởng tham gia cải cách hành chính."],
["Ra-ma V ban hành chương trình giáo dục đầu tiên nhằm:",["Hiện đại hóa giáo dục","Thực hiện chủ nghĩa thực dân","Cấm giáo dục","Xóa bỏ chữ viết"],"A","Chương trình giáo dục đầu tiên là một phần của cải cách."],
["Công cuộc cải cách ở Xiêm giúp Xiêm:",["Giữ độc lập chủ quyền","Trở thành thuộc địa Pháp","Chia đôi lãnh thổ","Tan rã nhà nước"],"A","Cải cách nội lực và ngoại giao linh hoạt giữ Xiêm không bị thuộc địa."],
["Một bài học từ cải cách Xiêm đối với Việt Nam là:",["Chủ động đổi mới để tăng nội lực","Phụ thuộc hoàn toàn nước ngoài","Giảm giáo dục","Kìm hãm kinh tế"],"A","Phải kết hợp đổi mới nội lực, ngoại giao và bảo vệ chủ quyền."],
["Chiến tranh thế giới thứ hai kết thúc năm:",["1945","1918","1939","1950"],"A","Chiến tranh kết thúc năm 1945."],
["Hệ thống xã hội chủ nghĩa hình thành sau 1945 chủ yếu ở:",["Đông Âu và châu Á","Tây Âu","Bắc Mỹ","Tây Phi"],"A","Hệ thống chủ nghĩa xã hội hình thành ở Đông Âu và một số nước châu Á."],
["Nhà nước dân chủ nhân dân đầu tiên ở Đông Âu xuất hiện sau:",["Chiến tranh thế giới thứ hai","Chiến tranh Mỹ–Tây Ban Nha","Cách mạng Nga","Cách mạng Pháp"],"A","Thắng lợi của phe Đồng Minh là điều kiện cho nhà nước dân chủ nhân dân."],
["Cộng hòa Dân chủ Đức được thành lập ngày:",["7-10-1949","1-1-1959","30-4-1975","2-9-1945"],"A","Cộng hòa Dân chủ Đức được thành lập ngày 7-10-1949."],
["Trong 1950–1970, Liên Xô chủ yếu:",["Giúp đỡ các nước xã hội chủ nghĩa","Thực dân hóa châu Âu","Xóa bỏ công nghiệp","Hỗ trợ chủ nghĩa tư bản"],"A","Liên Xô hỗ trợ kinh tế, chính trị và quân sự cho phe xã hội chủ nghĩa."],
["Chủ nghĩa tư bản phát triển sớm ở:",["Tây Âu","Đông Nam Á","Trung Phi","Nam Mỹ"],"A","Tây Âu là nơi chủ nghĩa tư bản hình thành và phát triển sớm."],
["Sự phát triển thuộc địa giúp tư bản:",["Mở rộng thị trường và thu tài nguyên","Giảm thị trường","Xóa bỏ cạnh tranh","Hạn chế công nghệ"],"A","Thuộc địa cung cấp nguyên liệu, thị trường và lao động rẻ."],
["Chính sách “chia để trị” của thực dân xuất hiện vì:",["Phục vụ mục đích thống trị","Phát triển dân chủ","Bảo vệ dân tộc","Tăng quyền tự do"],"A","Mục đích là làm các dân tộc trong thuộc địa mâu thuẫn và dễ cai trị."],
["Một tác động tiêu cực của chính sách khai thác thuộc địa là:",["Làm suy thoái nền kinh tế truyền thống","Hiện đại hóa hoàn toàn","Hình thành kinh tế cân đối","Cải thiện thu nhập bền vững"],"A","Kinh tế thuộc địa lệ thuộc và mất cân đối."],
["Một tác động tích cực gián tiếp của thực dân là:",["Truyền nhập một số kỹ thuật và giao lưu văn hóa","Xóa bỏ mâu thuẫn giai cấp","Hủy bỏ bóc lột","Trao quyền tự trị"],"A","Xã hội thuộc địa tiếp nhận một số kỹ thuật và tư tưởng mới."],
["Kinh nghiệm phòng vệ chủ quyền Việt Nam cần:",["Tăng cường nội lực và đoàn kết dân tộc","Phụ thuộc nước lớn","Mở cửa vô điều kiện","Chia rẽ dân tộc"],"A","Độc lập, tự chủ gắn với đoàn kết và nội lực."],
["Cải cách kinh tế ở Trung Quốc gắn với:",["Mở rộng quan hệ kinh tế đối ngoại","Đóng cửa hoàn toàn","Xóa bỏ thị trường","Quay lại kinh tế tự cung"],"A","Trung Quốc mở cửa và tiếp thu kinh nghiệm quản lí hiện đại."],
["Ý nghĩa thắng lợi Cách mạng Cu-ba là:",["Cổ vũ phong trào giải phóng dân tộc","Giúp chủ nghĩa tư bản phát triển","Chấm dứt toàn bộ xung đột","Xóa bỏ đế quốc"],"A","Cu-ba cổ vũ phong trào cách mạng Mỹ Latinh và thế giới."],
["Bài học kinh nghiệm từ cải cách Trung Quốc cho Việt Nam là:",["Đổi mới nhưng giữ mục tiêu xã hội chủ nghĩa","Thay đổi mục tiêu độc lập dân tộc","Xóa bỏ chủ nghĩa xã hội","Kết thúc cải cách"],"A","Cần đổi mới kinh tế, khoa học và quản lí mà giữ định hướng xã hội chủ nghĩa."],
["Bài học chung từ lịch sử thuộc địa là:",["Kiên định độc lập, tự chủ và phát huy nội lực","Phụ thuộc hoàn toàn nước ngoài","Chia rẻ dân tộc","Thực dân hóa nền kinh tế"],"A","Độc lập và tự chủ là nền tảng để phát triển và bảo vệ đất nước."]
];

const tf = [
["Cách mạng tư sản là cuộc đấu tranh nhằm thành lập chế độ tư sản thay thế phong kiến.","Đúng","Cách mạng tư sản lật đổ quyền lực phong kiến và mở đường cho chủ nghĩa tư bản."],
["Chủ nghĩa tư bản từ thế kỷ XIX đến đầu thế kỷ XX chuyển từ giai đoạn độc quyền sang tự do cạnh tranh.","Sai","Ngược lại, chủ nghĩa tư bản chuyển từ tự do cạnh tranh sang độc quyền."],
["Liên bang Xô viết được thành lập trên cơ sở quyền dân tộc tự quyết và nguyên tắc bình đẳng.","Đúng","Lê-nin đề cao quyền dân tộc tự quyết, bình đẳng và tự nguyện."],
["Sự tan rã của Liên Xô hoàn toàn không liên quan đến khủng hoảng kinh tế và sai lầm quản lí.","Sai","Suy thoái kinh tế, thiếu dân chủ và sai lầm cải tổ là nguyên nhân quan trọng."],
["Cách mạng Cu-ba góp phần mở rộng chủ nghĩa xã hội sang khu vực Mỹ Latinh.","Đúng","Cu-ba là quốc gia xã hội chủ nghĩa đầu tiên ở Tây bán cầu."],
["Chủ nghĩa xã hội ở Đông Âu phát triển ổn định, không trải qua khủng hoảng từ năm 1980.","Sai","Từ những năm 1980, nhiều nước Đông Âu rơi vào khủng hoảng."],
["Trung Quốc hoàn thành xây dựng chủ nghĩa xã hội đặc sắc Trung Quốc vào năm 1978.","Sai","1978 chỉ mở đầu cải cách; mục tiêu đó vẫn đang được xây dựng."],
["Công cuộc cải cách, mở cửa Trung Quốc kết hợp cơ chế thị trường với mục tiêu phát triển chủ nghĩa xã hội.","Đúng","Trung Quốc vận dụng kinh tế thị trường dưới định hướng xã hội chủ nghĩa."],
["Đông Nam Á hải đảo là khu vực thực dân phương Tây xâm lược sau Đông Nam Á lục địa.","Sai","Thực dân phương Tây xâm lược Đông Nam Á hải đảo trước."],
["Thực dân phương Tây xâm lược Đông Nam Á chủ yếu nhằm tìm thị trường, tài nguyên và thuộc địa.","Đúng","Đây là mục đích kinh tế cơ bản của chủ nghĩa thực dân."],
["Chính sách chia để trị của thực dân tạo ra mâu thuẫn và chia rẽ trong thuộc địa.","Đúng","Chính sách này làm yếu khối đoàn kết chống thực dân."],
["Chính quyền thực dân khuyến khích phổ cập giáo dục để xóa tình trạng mù chữ.","Sai","Thực dân chủ trương hạn chế giáo dục để dễ cai trị và bóc lột."],
["Ra-ma V sử dụng cải cách hành chính để tăng nội lực và bảo vệ độc lập của Xiêm.","Đúng","Cải cách bộ máy, giáo dục và kinh tế là nội lực giữ độc lập."],
["Xiêm trở thành thuộc địa của thực dân Anh vào cuối thế kỷ XIX.","Sai","Xiêm là nước duy nhất không trở thành thuộc địa."],
["Mô hình cải cách của Ra-ma V đã hoàn toàn bỏ vai trò của nhà vua.","Sai","Nhà vua vẫn giữ quyền lực tối cao trong hệ thống nhà nước."],
["Kinh nghiệm cải cách Xiêm không có ý nghĩa trong bảo vệ chủ quyền Việt Nam.","Sai","Việc chủ động đổi mới, tăng nội lực và ngoại giao có ý nghĩa tham khảo."],
["Chính sách kinh tế thuộc địa thường bóc lột tài nguyên và sức lao động bản địa.","Đúng","Đó là đặc trưng chủ yếu của chính sách kinh tế thực dân."],
["Các nước giành độc lập đã tự động khắc phục mọi hậu quả của chủ nghĩa thực dân.","Sai","Nhiều hậu quả kinh tế, văn hóa cần thời gian dài và chính sách phù hợp."],
["Việt Nam có thể vận dụng kinh nghiệm Trung Quốc trong khi giữ mục tiêu xã hội chủ nghĩa.","Đúng","Việt Nam đổi mới kinh tế và hội nhập mà giữ định hướng xã hội chủ nghĩa."],
["Bài học lịch sử Đông Nam Á là kết hợp nội lực với chủ động hội nhập để bảo vệ độc lập.","Đúng","Kết hợp nội lực, ngoại giao và hội nhập quốc tế có vai trò quan trọng."]
];

let questions = [];
mc.forEach((q,i)=>questions.push({id:i+1,type:"multiple",text:q[0],options:q[1],answer:q[2],explanation:q[3]}));
tf.forEach((q,i)=>questions.push({id:81+i,type:"tf",text:q[0],options:["Đúng","Sai"],answer:q[1],explanation:q[2]}));

let current=0, answers={}, submitted=false;
const $=s=>document.querySelector(s);

function optionLabel(i){return String.fromCharCode(65+i)}
function getAnswerText(q){
  if(q.type==="tf") return q.answer;
  return q.options[q.answer.charCodeAt(0)-65];
}
function render(){
  const q=questions[current];
  $("#questionNumber").textContent=`Câu ${current+1} / ${questions.length}`;
  $("#questionType").textContent=q.type==="tf"?"Câu đúng – sai":"Câu nhiều lựa chọn";
  $("#questionText").textContent=q.text;
  const chosen=answers[q.id];
  $("#answers").innerHTML=q.options.map((opt,i)=>{
    const letter=q.type==="tf"?(opt==="Đúng"?"Đ":"S"):optionLabel(i);
    let cls=chosen===opt?"selected":"";
    const correctAnswer=getAnswerText(q);
    if(submitted){
      if(opt===correctAnswer) cls+=" correct";
      else if(chosen===opt) cls+=" wrong";
    }
    return `<button class="answer ${cls}" data-value="${opt}" ${submitted?"disabled":""}>
      <span class="answer-letter">${letter}</span><span>${opt}</span>
    </button>`;
  }).join("");
  document.querySelectorAll(".answer").forEach(btn=>{
    btn.addEventListener("click",()=>{
      if(submitted)return;
      answers[q.id]=btn.dataset.value;
      render();
      updateGrid();
    });
  });
  const exp=$("#explanation");
  exp.hidden=!submitted;
  exp.textContent=submitted?`Đáp án: ${getAnswerText(q)}. ${q.explanation}`:"";
  $("#prevBtn").disabled=current===0;
  $("#nextBtn").textContent=current===questions.length-1?"Câu cuối":"Câu tiếp theo →";
  updateGrid();
}

function updateGrid(){
  $("#questionGrid").innerHTML=questions.map((q,i)=>{
    let cls=answers[q.id]?"done":"";
    if(submitted&&answers[q.id]){
      cls+=answers[q.id]===getAnswerText(q)?" right":" wrong";
    }
    if(i===current)cls+=" current";
    return `<button class="grid-btn ${cls}" data-index="${i}">${i+1}</button>`;
  }).join("");
  document.querySelectorAll(".grid-btn").forEach(b=>b.addEventListener("click",()=>{
    current=Number(b.dataset.index);render();
  }));
  const count=Object.keys(answers).length;
  $("#answeredCount").textContent=`${count}/100`;
  $("#sidePercent").textContent=`${count}%`;
  $("#sideBar").style.width=`${count}%`;
}

function submit(){
  if(submitted)return;
  submitted=true;
  let correct=0;
  questions.forEach(q=>{if(answers[q.id]===getAnswerText(q))correct++});
  const total=questions.length, wrong=Object.keys(answers).length-correct, unanswered=total-Object.keys(answers).length;
  const point=(correct/total*10).toFixed(1);
  $("#modalSummary").textContent=`Bạn đạt ${point} điểm — đúng ${correct}/${total} câu.`;
  $("#resultModal").hidden=false;
  $("#scoreValue").textContent=point;
  $("#correctCount").textContent=correct;
  $("#wrongCount").textContent=wrong;
  $("#unansweredCount").textContent=unanswered;
  $("#scoreDetail").textContent=`Đúng ${correct} câu, sai ${wrong} câu, chưa làm ${unanswered} câu.`;
  $("#scoreTitle").textContent=point>=8?"Kết quả tốt":point>=5?"Cần ôn tập thêm":"Cần ôn lại kiến thức";
  $("#retryBtn").hidden=false;
  render();
}

function restartQuiz(){
  for(let i=questions.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [questions[i],questions[j]]=[questions[j],questions[i]];
  }
  current=0;
  answers={};
  submitted=false;
  $("#retryBtn").hidden=true;
  render();
  showView("practice");
}

$("#prevBtn").addEventListener("click",()=>{if(current>0){current--;render()}});
$("#nextBtn").addEventListener("click",()=>{if(current<questions.length-1){current++;render()}});
$("#submitBtn").addEventListener("click",submit);
$("#closeModal").addEventListener("click",()=>$("#resultModal").hidden=true);
$("#modalResult").addEventListener("click",()=>{
  $("#resultModal").hidden=true;
  showView("overview");
});
$("#reviewBtn").addEventListener("click",()=>showView("practice"));
$("#retryBtn").addEventListener("click",restartQuiz);

function showView(view){
  document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(n=>n.classList.remove("active"));
  if(view==="overview"){
    $("#overviewView").classList.add("active");
    document.querySelector('[data-view="overview"]').classList.add("active");
  }else{
    $("#practiceView").classList.add("active");
    document.querySelector('[data-view="practice"]').classList.add("active");
  }
}
document.querySelectorAll(".nav-item").forEach(btn=>btn.addEventListener("click",()=>showView(btn.dataset.view)));
$("#shuffleBtn").addEventListener("click",()=>{
  if(submitted)return;
  restartQuiz();
});
$("#menuBtn").addEventListener("click",()=>document.querySelector(".sidebar").classList.toggle("open"));

render();
