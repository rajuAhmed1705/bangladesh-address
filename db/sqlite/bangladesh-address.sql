-- Bangladesh Address Database
-- Generated: 2026-12-29T22:47:13.711Z
-- Source: https://github.com/rajuAhmed1705/bangladesh-address

PRAGMA foreign_keys = OFF;

-- ----------------------------
-- Table: divisions
-- ----------------------------
DROP TABLE IF EXISTS thanas;
DROP TABLE IF EXISTS upazilas;
DROP TABLE IF EXISTS districts;
DROP TABLE IF EXISTS divisions;

CREATE TABLE divisions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  name_bn TEXT DEFAULT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------
-- Table: districts
-- ----------------------------
CREATE TABLE districts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  division_id INTEGER NOT NULL,
  name TEXT NOT NULL UNIQUE,
  name_bn TEXT DEFAULT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (division_id) REFERENCES divisions(id) ON DELETE CASCADE
);

CREATE INDEX idx_districts_division ON districts(division_id);

-- ----------------------------
-- Table: upazilas
-- ----------------------------
CREATE TABLE upazilas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  district_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  name_bn TEXT DEFAULT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (district_id) REFERENCES districts(id) ON DELETE CASCADE
);

CREATE INDEX idx_upazilas_district ON upazilas(district_id);
CREATE INDEX idx_upazilas_name ON upazilas(name);

-- ----------------------------
-- Table: thanas
-- ----------------------------
CREATE TABLE thanas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  district_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  name_bn TEXT DEFAULT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (district_id) REFERENCES districts(id) ON DELETE CASCADE
);

CREATE INDEX idx_thanas_district ON thanas(district_id);
CREATE INDEX idx_thanas_name ON thanas(name);

PRAGMA foreign_keys = ON;

-- ----------------------------
-- Data: divisions
-- ----------------------------
INSERT INTO divisions (id, name, name_bn) VALUES (1, 'Barisal', 'বরিশাল');
INSERT INTO divisions (id, name, name_bn) VALUES (2, 'Chattogram', 'চট্টগ্রাম');
INSERT INTO divisions (id, name, name_bn) VALUES (3, 'Dhaka', 'ঢাকা');
INSERT INTO divisions (id, name, name_bn) VALUES (4, 'Khulna', 'খুলনা');
INSERT INTO divisions (id, name, name_bn) VALUES (5, 'Mymensingh', 'ময়মনসিংহ');
INSERT INTO divisions (id, name, name_bn) VALUES (6, 'Rajshahi', 'রাজশাহী');
INSERT INTO divisions (id, name, name_bn) VALUES (7, 'Rangpur', 'রংপুর');
INSERT INTO divisions (id, name, name_bn) VALUES (8, 'Sylhet', 'সিলেট');

-- ----------------------------
-- Data: districts
-- ----------------------------
INSERT INTO districts (id, division_id, name, name_bn) VALUES (1, 4, 'Bagerhat', 'বাগেরহাট');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (2, 2, 'Bandarban', 'বান্দরবান');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (3, 1, 'Barguna', 'বরগুনা');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (4, 1, 'Barisal', 'বরিশাল');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (5, 1, 'Bhola', 'ভোলা');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (6, 6, 'Bogra', 'বগুড়া');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (7, 2, 'Brahmanbaria', 'ব্রাহ্মণবাড়িয়া');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (8, 2, 'Chandpur', 'চাঁদপুর');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (9, 6, 'Chapainawabganj', 'চাঁপাইনবাবগঞ্জ');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (10, 2, 'Chattogram', 'চট্টগ্রাম');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (11, 4, 'Chuadanga', 'চুয়াডাঙ্গা');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (12, 2, 'Comilla', 'কুমিল্লা');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (13, 2, 'Cox''s Bazar', 'কক্সবাজার');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (14, 3, 'Dhaka', 'ঢাকা');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (15, 7, 'Dinajpur', 'দিনাজপুর');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (16, 3, 'Faridpur', 'ফরিদপুর');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (17, 2, 'Feni', 'ফেনী');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (18, 7, 'Gaibandha', 'গাইবান্ধা');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (19, 3, 'Gazipur', 'গাজীপুর');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (20, 3, 'Gopalganj', 'গোপালগঞ্জ');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (21, 8, 'Habiganj', 'হবিগঞ্জ');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (22, 5, 'Jamalpur', 'জামালপুর');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (23, 4, 'Jessore', 'যশোর');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (24, 1, 'Jhalokati', 'ঝালকাঠি');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (25, 4, 'Jhenaidah', 'ঝিনাইদহ');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (26, 6, 'Joypurhat', 'জয়পুরহাট');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (27, 2, 'Khagrachari', 'খাগড়াছড়ি');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (28, 4, 'Khulna', 'খুলনা');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (29, 3, 'Kishoreganj', 'কিশোরগঞ্জ');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (30, 7, 'Kurigram', 'কুড়িগ্রাম');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (31, 4, 'Kushtia', 'কুষ্টিয়া');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (32, 2, 'Lakshmipur', 'লক্ষ্মীপুর');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (33, 7, 'Lalmonirhat', 'লালমনিরহাট');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (34, 3, 'Madaripur', 'মাদারীপুর');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (35, 4, 'Magura', 'মাগুরা');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (36, 3, 'Manikganj', 'মানিকগঞ্জ');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (37, 4, 'Meherpur', 'মেহেরপুর');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (38, 8, 'Moulvibazar', 'মৌলভীবাজার');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (39, 3, 'Munshiganj', 'মুন্সীগঞ্জ');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (40, 5, 'Mymensingh', 'ময়মনসিংহ');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (41, 6, 'Naogaon', 'নওগাঁ');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (42, 4, 'Narail', 'নড়াইল');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (43, 3, 'Narayanganj', 'নারায়ণগঞ্জ');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (44, 3, 'Narsingdi', 'নরসিংদী');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (45, 6, 'Natore', 'নাটোর');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (46, 5, 'Netrokona', 'নেত্রকোণা');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (47, 7, 'Nilphamari', 'নীলফামারী');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (48, 2, 'Noakhali', 'নোয়াখালী');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (49, 6, 'Pabna', 'পাবনা');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (50, 7, 'Panchagarh', 'পঞ্চগড়');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (51, 1, 'Patuakhali', 'পটুয়াখালী');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (52, 1, 'Pirojpur', 'পিরোজপুর');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (53, 3, 'Rajbari', 'রাজবাড়ী');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (54, 6, 'Rajshahi', 'রাজশাহী');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (55, 2, 'Rangamati', 'রাঙ্গামাটি');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (56, 7, 'Rangpur', 'রংপুর');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (57, 4, 'Satkhira', 'সাতক্ষীরা');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (58, 3, 'Shariatpur', 'শরীয়তপুর');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (59, 5, 'Sherpur', 'শেরপুর');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (60, 6, 'Sirajganj', 'সিরাজগঞ্জ');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (61, 8, 'Sunamganj', 'সুনামগঞ্জ');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (62, 8, 'Sylhet', 'সিলেট');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (63, 3, 'Tangail', 'টাঙ্গাইল');
INSERT INTO districts (id, division_id, name, name_bn) VALUES (64, 7, 'Thakurgaon', 'ঠাকুরগাঁও');

-- ----------------------------
-- Data: upazilas
-- ----------------------------
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (1, 3, 'Amtali', 'আমতলী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (2, 3, 'Bamna', 'বামনা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (3, 3, 'Barguna Sadar', 'বরগুনা সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (4, 3, 'Betagi', 'বেতাগী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (5, 3, 'Patharghata', 'পাথরঘাটা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (6, 3, 'Taltali', 'তালতলী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (7, 4, 'Muladi', 'মুলাদী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (8, 4, 'Babuganj', 'বাবুগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (9, 4, 'Agailjhara', 'আগৈলঝাড়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (10, 4, 'Barisal Sadar', 'বরিশাল সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (11, 4, 'Bakerganj', 'বাকেরগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (12, 4, 'Banaripara', 'বানারীপাড়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (13, 4, 'Gaurnadi', 'গৌরনদী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (14, 4, 'Hizla', 'হিজলা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (15, 4, 'Mehendiganj', 'মেহেন্দিগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (16, 4, 'Wazirpur', 'উজিরপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (17, 5, 'Bhola Sadar', 'ভোলা সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (18, 5, 'Burhanuddin', 'বোরহানউদ্দিন');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (19, 5, 'Char Fasson', 'চরফ্যাশন');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (20, 5, 'Daulatkhan', 'দৌলতখান');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (21, 5, 'Lalmohan', 'লালমোহন');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (22, 5, 'Manpura', 'মনপুরা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (23, 5, 'Tazumuddin', 'তজুমদ্দিন');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (24, 24, 'Jhalokati Sadar', 'ঝালকাঠি সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (25, 24, 'Kathalia', 'কাঁঠালিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (26, 24, 'Nalchity', 'নলছিটি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (27, 24, 'Rajapur', 'রাজাপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (28, 51, 'Bauphal', 'বাউফল');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (29, 51, 'Dashmina', 'দশমিনা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (30, 51, 'Galachipa', 'গলাচিপা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (31, 51, 'Kalapara', 'কলাপাড়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (32, 51, 'Mirzaganj', 'মির্জাগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (33, 51, 'Patuakhali Sadar', 'পটুয়াখালী সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (34, 51, 'Dumki', 'দুমকি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (35, 51, 'Rangabali', 'রাঙ্গাবালী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (36, 52, 'Bhandaria', 'ভান্ডারিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (37, 52, 'Kaukhali', 'কাউখালী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (38, 52, 'Mathbaria', 'মঠবাড়িয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (39, 52, 'Nazirpur', 'নাজিরপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (40, 52, 'Nesarabad', 'নেছারাবাদ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (41, 52, 'Pirojpur Sadar', 'পিরোজপুর সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (42, 52, 'Zianagar', 'জিয়ানগর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (43, 2, 'Bandarban Sadar', 'বান্দরবান সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (44, 2, 'Thanchi', 'থানচি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (45, 2, 'Lama', 'লামা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (46, 2, 'Naikhongchhari', 'নাইক্ষ্যংছড়ি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (47, 2, 'Ali kadam', 'আলীকদম');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (48, 2, 'Rowangchhari', 'রোয়াংছড়ি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (49, 2, 'Ruma', 'রুমা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (50, 7, 'Brahmanbaria Sadar', 'ব্রাহ্মণবাড়িয়া সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (51, 7, 'Ashuganj', 'আশুগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (52, 7, 'Nasirnagar', 'নাসিরনগর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (53, 7, 'Nabinagar', 'নবীনগর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (54, 7, 'Sarail', 'সরাইল');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (55, 7, 'Kasba', 'কসবা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (56, 7, 'Akhaura', 'আখাউড়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (57, 7, 'Bancharampur', 'বাঞ্ছারামপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (58, 7, 'Bijoynagar', 'বিজয়নগর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (59, 8, 'Chandpur Sadar', 'চাঁদপুর সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (60, 8, 'Faridganj', 'ফরিদগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (61, 8, 'Haimchar', 'হাইমচর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (62, 8, 'Haziganj', 'হাজীগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (63, 8, 'Kachua', 'কচুয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (64, 8, 'Matlab Uttar', 'মতলব উত্তর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (65, 8, 'Matlab Dakkhin', 'মতলব দক্ষিণ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (66, 8, 'Shahrasti', 'শাহরাস্তি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (67, 10, 'Anwara', 'আনোয়ারা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (68, 10, 'Banshkhali', 'বাঁশখালী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (69, 10, 'Boalkhali', 'বোয়ালখালী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (70, 10, 'Chandanaish', 'চন্দনাইশ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (71, 10, 'Fatikchhari', 'ফটিকছড়ি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (72, 10, 'Hathazari', 'হাটহাজারী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (73, 10, 'Lohagara', 'লোহাগাড়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (74, 10, 'Mirsharai', 'মীরসরাই');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (75, 10, 'Patiya', 'পটিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (76, 10, 'Rangunia', 'রাঙ্গুনিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (77, 10, 'Raozan', 'রাউজান');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (78, 10, 'Sandwip', 'সন্দ্বীপ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (79, 10, 'Satkania', 'সাতকানিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (80, 10, 'Sitakunda', 'সীতাকুন্ড');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (81, 10, 'Karnaphuli', 'কর্ণফুলী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (82, 12, 'Barura', 'বরুড়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (83, 12, 'Brahmanpara', 'ব্রাহ্মণপাড়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (84, 12, 'Burichong', 'বুড়িচং');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (85, 12, 'Chandina', 'চান্দিনা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (86, 12, 'Chauddagram', 'চৌদ্দগ্রাম');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (87, 12, 'Daudkandi', 'দাউদকান্দি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (88, 12, 'Debidwar', 'দেবিদ্বার');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (89, 12, 'Homna', 'হোমনা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (90, 12, 'Comilla Sadar', 'আদর্শ সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (91, 12, 'Laksam', 'লাকসাম');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (92, 12, 'Monohorgonj', 'মনোহরগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (93, 12, 'Meghna', 'মেঘনা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (94, 12, 'Muradnagar', 'মুরাদনগর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (95, 12, 'Nangalkot', 'নাঙ্গলকোট');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (96, 12, 'Comilla Sadar South', 'সদর দক্ষিণ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (97, 12, 'Titas', 'তিতাস');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (98, 12, 'Lalmai', 'লালমাই');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (99, 13, 'Chakaria', 'চকরিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (100, 13, 'Cox''s Bazar Sadar', 'কক্সবাজার সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (101, 13, 'Kutubdia', 'কুতুবদিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (102, 13, 'Maheshkhali', 'মহেশখালী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (103, 13, 'Ramu', 'রামু');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (104, 13, 'Teknaf', 'টেকনাফ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (105, 13, 'Ukhia', 'উখিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (106, 13, 'Pekua', 'পেকুয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (107, 17, 'Feni Sadar', 'ফেনী সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (108, 17, 'Chagalnaiya', 'ছাগলনাইয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (109, 17, 'Daganbhyan', 'দাগনভূঞা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (110, 17, 'Parshuram', 'পরশুরাম');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (111, 17, 'Fhulgazi', 'ফুলগাজী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (112, 17, 'Sonagazi', 'সোনাগাজী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (113, 27, 'Dighinala', 'দীঘিনালা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (114, 27, 'Khagrachhari', 'খাগড়াছড়ি সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (115, 27, 'Lakshmichhari', 'লক্ষীছড়ি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (116, 27, 'Mahalchhari', 'মহালছড়ি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (117, 27, 'Manikchhari', 'মানিকছড়ি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (118, 27, 'Matiranga', 'মাটিরাঙ্গা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (119, 27, 'Panchhari', 'পানছড়ি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (120, 27, 'Ramgarh', 'রামগড়');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (121, 27, 'Guimara', 'গুইমারা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (122, 32, 'Lakshmipur Sadar', 'লক্ষ্মীপুর সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (123, 32, 'Raipur', 'রায়পুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (124, 32, 'Ramganj', 'রামগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (125, 32, 'Ramgati', 'রামগতি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (126, 32, 'Komol Nagar', 'কমলনগর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (127, 48, 'Noakhali Sadar', 'নোয়াখালী সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (128, 48, 'Begumganj', 'বেগমগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (129, 48, 'Chatkhil', 'চাটখিল');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (130, 48, 'Companyganj', 'কোম্পানীগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (131, 48, 'Shenbag', 'সেনবাগ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (132, 48, 'Hatia', 'হাতিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (133, 48, 'Kobirhat', 'কবিরহাট');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (134, 48, 'Sonaimuri', 'সোনাইমুড়ী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (135, 48, 'Suborno Char', 'সুবর্ণচর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (136, 55, 'Rangamati Sadar', 'রাঙ্গামাটি সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (137, 55, 'Belaichhari', 'বিলাইছড়ি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (138, 55, 'Bagaichhari', 'বাঘাইছড়ি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (139, 55, 'Barkal', 'বরকল');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (140, 55, 'Juraichhari', 'জুরাছড়ি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (141, 55, 'Rajasthali', 'রাজস্থলী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (142, 55, 'Kaptai', 'কাপ্তাই');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (143, 55, 'Langadu', 'লংগদু');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (144, 55, 'Nannerchar', 'নানিয়ারচর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (145, 55, 'Kaukhali', 'কাউখালী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (146, 14, 'Dhamrai', 'ধামরাই');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (147, 14, 'Dohar', 'দোহার');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (148, 14, 'Keraniganj', 'কেরাণীগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (149, 14, 'Nawabganj', 'নবাবগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (150, 14, 'Savar', 'সাভার');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (151, 16, 'Faridpur Sadar', 'ফরিদপুর সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (152, 16, 'Boalmari', 'বোয়ালমারী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (153, 16, 'Alfadanga', 'আলফাডাঙ্গা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (154, 16, 'Madhukhali', 'মধুখালী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (155, 16, 'Bhanga', 'ভাঙ্গা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (156, 16, 'Nagarkanda', 'নগরকান্দা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (157, 16, 'Charbhadrasan', 'চরভদ্রাসন');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (158, 16, 'Sadarpur', 'সদরপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (159, 16, 'Shaltha', 'সালথা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (160, 19, 'Gazipur Sadar-Joydebpur', 'গাজীপুর সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (161, 19, 'Kaliakior', 'কালিয়াকৈর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (162, 19, 'Kapasia', 'কাপাসিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (163, 19, 'Sripur', 'শ্রীপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (164, 19, 'Kaliganj', 'কালীগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (165, 20, 'Gopalganj Sadar', 'গোপালগঞ্জ সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (166, 20, 'Kashiani', 'কাশিয়ানী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (167, 20, 'Kotalipara', 'কোটালীপাড়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (168, 20, 'Muksudpur', 'মুকসুদপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (169, 20, 'Tungipara', 'টুঙ্গিপাড়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (170, 22, 'Dewanganj', 'দেওয়ানগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (171, 22, 'Baksiganj', 'বকশীগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (172, 22, 'Islampur', 'ইসলামপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (173, 22, 'Jamalpur Sadar', 'জামালপুর সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (174, 22, 'Madarganj', 'মাদারগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (175, 22, 'Melandaha', 'মেলান্দহ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (176, 22, 'Sarishabari', 'সরিষাবাড়ী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (177, 29, 'Astagram', 'অষ্টগ্রাম');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (178, 29, 'Bajitpur', 'বাজিতপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (179, 29, 'Bhairab', 'ভৈরব');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (180, 29, 'Hossainpur', 'হোসেনপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (181, 29, 'Itna', 'ইটনা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (182, 29, 'Karimganj', 'করিমগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (183, 29, 'Katiadi', 'কটিয়াদী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (184, 29, 'Kishoreganj Sadar', 'কিশোরগঞ্জ সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (185, 29, 'Kuliarchar', 'কুলিয়ারচর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (186, 29, 'Mithamain', 'মিঠামইন');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (187, 29, 'Nikli', 'নিকলী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (188, 29, 'Pakundia', 'পাকুন্দিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (189, 29, 'Tarail', 'তাড়াইল');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (190, 34, 'Madaripur Sadar', 'মাদারীপুর সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (191, 34, 'Kalkini', 'কালকিনি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (192, 34, 'Rajoir', 'রাজৈর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (193, 34, 'Shibchar', 'শিবচর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (194, 34, 'Dasar', 'ডাসার');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (195, 36, 'Manikganj Sadar', 'মানিকগঞ্জ সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (196, 36, 'Singair', 'সিংগাইর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (197, 36, 'Shibalaya', 'শিবালয়');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (198, 36, 'Saturia', 'সাটুরিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (199, 36, 'Harirampur', 'হরিরামপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (200, 36, 'Ghior', 'ঘিওর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (201, 36, 'Daulatpur', 'দৌলতপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (202, 39, 'Lohajang', 'লৌহজং');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (203, 39, 'Sreenagar', 'শ্রীনগর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (204, 39, 'Munshiganj Sadar', 'মুন্সীগঞ্জ সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (205, 39, 'Sirajdikhan', 'সিরাজদিখান');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (206, 39, 'Tongibari', 'টংগিবাড়ী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (207, 39, 'Gazaria', 'গজারিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (208, 40, 'Bhaluka', 'ভালুকা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (209, 40, 'Trishal', 'ত্রিশাল');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (210, 40, 'Haluaghat', 'হালুয়াঘাট');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (211, 40, 'Muktagachha', 'মুক্তাগাছা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (212, 40, 'Dhobaura', 'ধোবাউড়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (213, 40, 'Fulbaria', 'ফুলবাড়ীয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (214, 40, 'Gaffargaon', 'গফরগাঁও');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (215, 40, 'Gauripur', 'গৌরীপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (216, 40, 'Ishwarganj', 'ঈশ্বরগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (217, 40, 'Mymensingh Sadar', 'ময়মনসিংহ সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (218, 40, 'Nandail', 'নান্দাইল');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (219, 40, 'Phulpur', 'ফুলপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (220, 40, 'Tarakanda', 'তারাকান্দা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (221, 43, 'Araihazar', 'আড়াইহাজার');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (222, 43, 'Sonargaon', 'সোনারগাঁ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (223, 43, 'Bandar', 'বন্দর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (224, 43, 'Narayanganj Sadar', 'নারায়ণগঞ্জ সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (225, 43, 'Rupganj', 'রূপগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (226, 44, 'Belabo', 'বেলাবো');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (227, 44, 'Monohardi', 'মনোহরদী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (228, 44, 'Narsingdi Sadar', 'নরসিংদী সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (229, 44, 'Palash', 'পলাশ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (230, 44, 'Raipura', 'রায়পুরা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (231, 44, 'Shibpur', 'শিবপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (232, 46, 'Kendua', 'কেন্দুয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (233, 46, 'Atpara', 'আটপাড়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (234, 46, 'Barhatta', 'বারহাট্টা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (235, 46, 'Durgapur', 'দুর্গাপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (236, 46, 'Kalmakanda', 'কলমাকান্দা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (237, 46, 'Madan', 'মদন');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (238, 46, 'Mohanganj', 'মোহনগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (239, 46, 'Netrokona Sadar', 'নেত্রকোণা সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (240, 46, 'Purbadhala', 'পূর্বধলা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (241, 46, 'Khaliajuri', 'খালিয়াজুরী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (242, 53, 'Baliakandi', 'বালিয়াকান্দি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (243, 53, 'Goalandaghat', 'গোয়ালন্দ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (244, 53, 'Pangsha', 'পাংশা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (245, 53, 'Kalukhali', 'কালুখালী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (246, 53, 'Rajbari Sadar', 'রাজবাড়ী সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (247, 58, 'Shariatpur Sadar', 'শরীয়তপুর সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (248, 58, 'Damudya', 'ডামুড্যা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (249, 58, 'Naria', 'নড়িয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (250, 58, 'Jajira', 'জাজিরা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (251, 58, 'Bhedarganj', 'ভেদরগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (252, 58, 'Gosairhat', 'গোসাইরহাট');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (253, 59, 'Jhenaigati', 'ঝিনাইগাতী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (254, 59, 'Nakla', 'নকলা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (255, 59, 'Nalitabari', 'নালিতাবাড়ী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (256, 59, 'Sherpur Sadar', 'শেরপুর সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (257, 59, 'Sreebardi', 'শ্রীবরদী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (258, 63, 'Tangail Sadar', 'টাঙ্গাইল সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (259, 63, 'Sakhipur', 'সখিপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (260, 63, 'Basail', 'বাসাইল');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (261, 63, 'Madhupur', 'মধুপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (262, 63, 'Ghatail', 'ঘাটাইল');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (263, 63, 'Kalihati', 'কালিহাতী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (264, 63, 'Nagarpur', 'নাগরপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (265, 63, 'Mirzapur', 'মির্জাপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (266, 63, 'Gopalpur', 'গোপালপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (267, 63, 'Delduar', 'দেলদুয়ার');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (268, 63, 'Bhuapur', 'ভূঞাপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (269, 63, 'Dhanbari', 'ধনবাড়ী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (270, 1, 'Bagerhat Sadar', 'বাগেরহাট সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (271, 1, 'Chitalmari', 'চিতলমারী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (272, 1, 'Fakirhat', 'ফকিরহাট');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (273, 1, 'Kachua', 'কচুয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (274, 1, 'Mollahat', 'মোল্লাহাট');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (275, 1, 'Mongla', 'মোংলা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (276, 1, 'Morrelganj', 'মোরেলগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (277, 1, 'Rampal', 'রামপাল');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (278, 1, 'Sarankhola', 'শরণখোলা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (279, 11, 'Damurhuda', 'দামুড়হুদা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (280, 11, 'Chuadanga Sadar', 'চুয়াডাঙ্গা সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (281, 11, 'Jibannagar', 'জীবননগর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (282, 11, 'Alamdanga', 'আলমডাঙ্গা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (283, 23, 'Abhaynagar', 'অভয়নগর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (284, 23, 'Keshabpur', 'কেশবপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (285, 23, 'Bagherpara', 'বাঘারপাড়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (286, 23, 'Jessore Sadar', 'যশোর সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (287, 23, 'Chaugachha', 'চৌগাছা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (288, 23, 'Manirampur', 'মণিরামপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (289, 23, 'Jhikargachha', 'ঝিকরগাছা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (290, 23, 'Sharsha', 'শার্শা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (291, 25, 'Jhenaidah Sadar', 'ঝিনাইদহ সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (292, 25, 'Maheshpur', 'মহেশপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (293, 25, 'Kaliganj', 'কালীগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (294, 25, 'Kotchandpur', 'কোটচাঁদপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (295, 25, 'Shailkupa', 'শৈলকুপা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (296, 25, 'Harinakunda', 'হরিণাকুন্ডু');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (297, 28, 'Terokhada', 'তেরখাদা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (298, 28, 'Batiaghata', 'বটিয়াঘাটা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (299, 28, 'Dacope', 'দাকোপ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (300, 28, 'Dumuria', 'ডুমুরিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (301, 28, 'Dighalia', 'দিঘলিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (302, 28, 'Koyra', 'কয়রা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (303, 28, 'Paikgachha', 'পাইকগাছা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (304, 28, 'Phultala', 'ফুলতলা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (305, 28, 'Rupsa', 'রূপসা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (306, 31, 'Kushtia Sadar', 'কুষ্টিয়া সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (307, 31, 'Kumarkhali', 'কুমারখালী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (308, 31, 'Daulatpur', 'দৌলতপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (309, 31, 'Mirpur', 'মিরপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (310, 31, 'Bheramara', 'ভেড়ামারা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (311, 31, 'Khoksa', 'খোকসা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (312, 35, 'Magura Sadar', 'মাগুরা সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (313, 35, 'Mohammadpur', 'মহম্মদপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (314, 35, 'Shalikha', 'শালিখা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (315, 35, 'Sreepur', 'শ্রীপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (316, 37, 'Gangni', 'গাংনী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (317, 37, 'Mujibnagar', 'মুজিবনগর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (318, 37, 'Meherpur Sadar', 'মেহেরপুর সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (319, 42, 'Narail Sadar', 'নড়াইল সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (320, 42, 'Lohagara', 'লোহাগড়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (321, 42, 'Kalia', 'কালিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (322, 57, 'Satkhira Sadar', 'সাতক্ষীরা সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (323, 57, 'Assasuni', 'আশাশুনি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (324, 57, 'Debhata', 'দেবহাটা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (325, 57, 'Tala', 'তালা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (326, 57, 'Kalaroa', 'কলারোয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (327, 57, 'Kaliganj', 'কালিগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (328, 57, 'Shyamnagar', 'শ্যামনগর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (329, 6, 'Adamdighi', 'আদমদীঘি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (330, 6, 'Bogra Sadar', 'বগুড়া সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (331, 6, 'Sherpur', 'শেরপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (332, 6, 'Dhunat', 'ধুনট');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (333, 6, 'Dhupchanchia', 'দুপচাঁচিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (334, 6, 'Gabtali', 'গাবতলী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (335, 6, 'Kahaloo', 'কাহালু');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (336, 6, 'Nandigram', 'নন্দীগ্রাম');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (337, 6, 'Sahajanpur', 'শাজাহানপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (338, 6, 'Sariakandi', 'সারিয়াকান্দি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (339, 6, 'Shibganj', 'শিবগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (340, 6, 'Sonatala', 'সোনাতলা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (341, 6, 'Mokamtola', 'মোকামতলা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (342, 26, 'Joypurhat Sadar', 'জয়পুরহাট সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (343, 26, 'Akkelpur', 'আক্কেলপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (344, 26, 'Kalai', 'কালাই');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (345, 26, 'Khetlal', 'ক্ষেতলাল');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (346, 26, 'Panchbibi', 'পাঁচবিবি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (347, 41, 'Naogaon Sadar', 'নওগাঁ সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (348, 41, 'Mohadevpur', 'মহাদেবপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (349, 41, 'Manda', 'মান্দা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (350, 41, 'Niamatpur', 'নিয়ামতপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (351, 41, 'Atrai', 'আত্রাই');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (352, 41, 'Raninagar', 'রাণীনগর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (353, 41, 'Patnitala', 'পত্নীতলা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (354, 41, 'Dhamoirhat', 'ধামইরহাট');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (355, 41, 'Sapahar', 'সাপাহার');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (356, 41, 'Porsha', 'পোরশা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (357, 41, 'Badalgachhi', 'বদলগাছী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (358, 45, 'Natore Sadar', 'নাটোর সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (359, 45, 'Baraigram', 'বড়াইগ্রাম');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (360, 45, 'Bagatipara', 'বাগাতিপাড়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (361, 45, 'Lalpur', 'লালপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (362, 45, 'Gurudaspur', 'গুরুদাসপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (363, 45, 'Singra', 'সিংড়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (364, 45, 'Naldanga', 'নলডাঙ্গা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (365, 9, 'Bholahat', 'ভোলাহাট');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (366, 9, 'Gomastapur', 'গোমস্তাপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (367, 9, 'Nachole', 'নাচোল');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (368, 9, 'Chapainawabganj Sadar', 'চাঁপাইনবাবগঞ্জ সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (369, 9, 'Shibganj', 'শিবগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (370, 49, 'Atgharia', 'আটঘরিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (371, 49, 'Bera', 'বেড়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (372, 49, 'Bhangura', 'ভাঙ্গুড়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (373, 49, 'Chatmohar', 'চাটমোহর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (374, 49, 'Faridpur', 'ফরিদপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (375, 49, 'Ishwardi', 'ঈশ্বরদী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (376, 49, 'Pabna Sadar', 'পাবনা সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (377, 49, 'Santhia', 'সাঁথিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (378, 49, 'Sujanagar', 'সুজানগর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (379, 54, 'Bagha', 'বাঘা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (380, 54, 'Bagmara', 'বাগমারা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (381, 54, 'Charghat', 'চারঘাট');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (382, 54, 'Durgapur', 'দুর্গাপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (383, 54, 'Godagari', 'গোদাগাড়ী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (384, 54, 'Mohanpur', 'মোহনপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (385, 54, 'Paba', 'পবা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (386, 54, 'Puthia', 'পুঠিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (387, 54, 'Tanore', 'তানোর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (388, 60, 'Sirajganj Sadar', 'সিরাজগঞ্জ সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (389, 60, 'Belkuchi', 'বেলকুচি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (390, 60, 'Chauhali', 'চৌহালী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (391, 60, 'Kamarkhanda', 'কামারখন্দ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (392, 60, 'Kazipur', 'কাজিপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (393, 60, 'Raiganj', 'রায়গঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (394, 60, 'Shahjadpur', 'শাহজাদপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (395, 60, 'Tarash', 'তাড়াশ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (396, 60, 'Ullahpara', 'উল্লাপাড়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (397, 15, 'Birampur', 'বিরামপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (398, 15, 'Birganj', 'বীরগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (399, 15, 'Biral', 'বিরল');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (400, 15, 'Bochaganj', 'বোচাগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (401, 15, 'Chirirbandar', 'চিরিরবন্দর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (402, 15, 'Phulbari', 'ফুলবাড়ী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (403, 15, 'Ghoraghat', 'ঘোড়াঘাট');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (404, 15, 'Hakimpur', 'হাকিমপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (405, 15, 'Kaharole', 'কাহারোল');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (406, 15, 'Khansama', 'খানসামা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (407, 15, 'Dinajpur Sadar', 'দিনাজপুর সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (408, 15, 'Nawabganj', 'নবাবগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (409, 15, 'Parbatipur', 'পার্বতীপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (410, 18, 'Fulchhari', 'ফুলছড়ি');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (411, 18, 'Gaibandha Sadar', 'গাইবান্ধা সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (412, 18, 'Gobindaganj', 'গোবিন্দগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (413, 18, 'Palashbari', 'পলাশবাড়ী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (414, 18, 'Sadullapur', 'সাদুল্লাপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (415, 18, 'Saghata', 'সাঘাটা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (416, 18, 'Sundarganj', 'সুন্দরগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (417, 30, 'Kurigram Sadar', 'কুড়িগ্রাম সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (418, 30, 'Nageshwari', 'নাগেশ্বরী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (419, 30, 'Bhurungamari', 'ভূরুঙ্গামারী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (420, 30, 'Phulbari', 'ফুলবাড়ী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (421, 30, 'Rajarhat', 'রাজারহাট');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (422, 30, 'Ulipur', 'উলিপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (423, 30, 'Chilmari', 'চিলমারী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (424, 30, 'Rowmari', 'রৌমারী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (425, 30, 'Char Rajibpur', 'চর রাজিবপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (426, 33, 'Lalmonirhat Sadar', 'লালমনিরহাট সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (427, 33, 'Aditmari', 'আদিতমারী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (428, 33, 'Kaliganj', 'কালীগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (429, 33, 'Hatibandha', 'হাতীবান্ধা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (430, 33, 'Patgram', 'পাটগ্রাম');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (431, 47, 'Nilphamari Sadar', 'নীলফামারী সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (432, 47, 'Saidpur', 'সৈয়দপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (433, 47, 'Jaldhaka', 'জলঢাকা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (434, 47, 'Kishoreganj', 'কিশোরগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (435, 47, 'Domar', 'ডোমার');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (436, 47, 'Dimla', 'ডিমলা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (437, 50, 'Panchagarh Sadar', 'পঞ্চগড় সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (438, 50, 'Debiganj', 'দেবীগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (439, 50, 'Boda', 'বোদা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (440, 50, 'Atwari', 'আটোয়ারী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (441, 50, 'Tetulia', 'তেঁতুলিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (442, 56, 'Badarganj', 'বদরগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (443, 56, 'Mithapukur', 'মিঠাপুকুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (444, 56, 'Gangachara', 'গংগাচড়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (445, 56, 'Kaunia', 'কাউনিয়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (446, 56, 'Rangpur Sadar', 'রংপুর সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (447, 56, 'Pirgachha', 'পীরগাছা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (448, 56, 'Pirganj', 'পীরগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (449, 56, 'Taraganj', 'তারাগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (450, 64, 'Thakurgaon Sadar', 'ঠাকুরগাঁও সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (451, 64, 'Pirganj', 'পীরগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (452, 64, 'Baliadangi', 'বালিয়াডাঙ্গী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (453, 64, 'Haripur', 'হরিপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (454, 64, 'Ranisankail', 'রাণীশংকৈল');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (455, 21, 'Ajmiriganj', 'আজমিরীগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (456, 21, 'Baniachang', 'বানিয়াচং');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (457, 21, 'Bahubal', 'বাহুবল');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (458, 21, 'Chunarughat', 'চুনারুঘাট');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (459, 21, 'Habiganj Sadar', 'হবিগঞ্জ সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (460, 21, 'Lakhai', 'লাখাই');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (461, 21, 'Madhabpur', 'মাধবপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (462, 21, 'Nabiganj', 'নবীগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (463, 21, 'Shaistagonj', 'শায়েস্তাগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (464, 38, 'Moulvibazar Sadar', 'মৌলভীবাজার সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (465, 38, 'Barlekha', 'বড়লেখা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (466, 38, 'Juri', 'জুড়ী');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (467, 38, 'Kamalganj', 'কমলগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (468, 38, 'Kulaura', 'কুলাউড়া');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (469, 38, 'Rajnagar', 'রাজনগর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (470, 38, 'Sreemangal', 'শ্রীমঙ্গল');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (471, 61, 'Bishwamvarpur', 'বিশ্বম্ভরপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (472, 61, 'Chhatak', 'ছাতক');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (473, 61, 'Derai', 'দিরাই');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (474, 61, 'Dharampasha', 'ধর্মপাশা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (475, 61, 'Dowarabazar', 'দোয়ারাবাজার');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (476, 61, 'Jagannathpur', 'জগন্নাথপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (477, 61, 'Jamalganj', 'জামালগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (478, 61, 'Sulla', 'শাল্লা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (479, 61, 'Sunamganj Sadar', 'সুনামগঞ্জ সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (480, 61, 'Shanthiganj', 'শান্তিগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (481, 61, 'Tahirpur', 'তাহিরপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (482, 62, 'Sylhet Sadar', 'সিলেট সদর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (483, 62, 'Beanibazar', 'বিয়ানীবাজার');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (484, 62, 'Bishwanath', 'বিশ্বনাথ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (485, 62, 'Dakshin Surma', 'দক্ষিণ সুরমা');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (486, 62, 'Balaganj', 'বালাগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (487, 62, 'Companiganj', 'কোম্পানীগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (488, 62, 'Fenchuganj', 'ফেঞ্চুগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (489, 62, 'Golapganj', 'গোলাপগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (490, 62, 'Gowainghat', 'গোয়াইনঘাট');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (491, 62, 'Jaintiapur', 'জৈন্তাপুর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (492, 62, 'Kanaighat', 'কানাইঘাট');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (493, 62, 'Zakiganj', 'জকিগঞ্জ');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (494, 62, 'Osmaninagar', 'ওসমানীনগর');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (495, 13, 'Eidgaon', 'ঈদগাঁও');
INSERT INTO upazilas (id, district_id, name, name_bn) VALUES (496, 61, 'Madhyanagar', 'মধ্যনগর');

-- ----------------------------
-- Data: thanas
-- ----------------------------
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (1, 14, 'Kotwali', 'কোতোয়ালী');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (2, 14, 'Mohammadpur', 'মোহাম্মদপুর');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (3, 14, 'Lalbagh', 'লালবাগ');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (4, 14, 'Sutrapur', 'সূত্রাপুর');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (5, 14, 'Motijheel', 'মতিঝিল');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (6, 14, 'Demra', 'ডেমরা');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (7, 14, 'Sabujbagh', 'সবুজবাগ');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (8, 14, 'Mirpur', 'মিরপুর');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (9, 14, 'Gulshan', 'গুলশান');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (10, 14, 'Uttara', 'উত্তরা');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (11, 14, 'Pallabi', 'পল্লবী');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (12, 14, 'Cantonment', 'ক্যান্টনমেন্ট');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (13, 14, 'Dhanmondi', 'ধানমন্ডি');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (14, 14, 'Tejgaon', 'তেজগাঁও');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (15, 14, 'Ramna', 'রমনা');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (16, 10, 'Kotwali', 'কোতোয়ালী');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (17, 10, 'Panchlaish', 'পাঁচলাইশ');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (18, 10, 'Chandgaon', 'চান্দগাঁও');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (19, 10, 'Bandar', 'বন্দর');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (20, 10, 'Pahartali', 'পাহাড়তলী');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (21, 10, 'Double Mooring', 'ডবলমুরিং');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (22, 54, 'Boalia', 'বোয়ালিয়া');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (23, 54, 'Rajpara', 'রাজপাড়া');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (24, 28, 'Khulna Sadar', 'খুলনা সদর');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (25, 28, 'Sonadanga', 'সোনাডাঙ্গা');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (26, 28, 'Daulatpur', 'দৌলতপুর');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (27, 28, 'Khalishpur', 'খালিশপুর');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (28, 28, 'Khanjahan Ali', 'খানজাহান আলী');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (29, 28, 'Labanchora', 'লবণচরা');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (30, 28, 'Horintana', 'হরিণটানা');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (31, 28, 'Aranghata', 'আড়ংঘাটা');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (32, 19, 'Tongi East', 'টঙ্গী পূর্ব');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (33, 19, 'Tongi West', 'টঙ্গী পশ্চিম');
INSERT INTO thanas (id, district_id, name, name_bn) VALUES (34, 43, 'Siddirgonj', 'সিদ্ধিরগঞ্জ');
