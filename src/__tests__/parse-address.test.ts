import { allDistricts, getDivisionOfDistrict, thanaData, upazilaData } from "../index";
import districtData from "../json/bd-district.json";
import postalData from "../json/bd-postal.json";
import { ParsedAddress, parseAddress } from "../parse-address";

// Invented addresses in the style people type them, with every field expected.
const ADDRESSES: [string, ParsedAddress][] = [
  // English
  ["House 12, Road 5, Dhanmondi, Dhaka 1209", { house: "12", road: "5", postcode: "1209", thana: "Dhanmondi", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["House 12 Road 5 Dhanmondi Dhaka 1209", { house: "12", road: "5", postcode: "1209", thana: "Dhanmondi", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["House#12, Road#5/A, Block-C, Banani, Dhaka-1213, Bangladesh", { house: "12", road: "5/A", block: "C", postcode: "1213", district: "Dhaka", division: "Dhaka", area: "Banani", confidence: "medium", unparsed: "" }],
  ["H-7, R-11, Sector 7, Uttara, Dhaka", { house: "7", road: "11", thana: "Uttara", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "Sector 7" }],
  ["Flat 4B, House 1209, Road No. 3, Gulshan, Dhaka 1212", { flat: "4B", house: "1209", road: "3", postcode: "1212", thana: "Gulshan", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["45 Satmasjid Road, Dhanmondi, Dhaka-1209", { postcode: "1209", thana: "Dhanmondi", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "45 Satmasjid Road" }],
  ["Satmasjid Road 1209", { postcode: "1209", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "Satmasjid Road" }],
  ["Vill: Rampur, P.O: Savar-1340, P.S: Savar, Dist: Dhaka", { postcode: "1340", village: "Rampur", postOffice: "Savar", upazila: "Savar", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["Village Rampur Post Hatimara Upazila Savar District Dhaka", { village: "Rampur", postOffice: "Hatimara", upazila: "Savar", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["Savar Upazila, Dhaka District, Dhaka Division", { upazila: "Savar", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["Kaliganj", { candidates: [{ upazila: "Kaliganj", district: "Gazipur", division: "Dhaka" }, { upazila: "Kaliganj", district: "Jhenaidah", division: "Khulna" }, { upazila: "Kaliganj", district: "Satkhira", division: "Khulna" }, { upazila: "Kaliganj", district: "Lalmonirhat", division: "Rangpur" }], confidence: "low", unparsed: "" }],
  ["Kaliganj, Gazipur", { upazila: "Kaliganj", district: "Gazipur", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["Kaliganj 1720", { postcode: "1720", upazila: "Kaliganj", district: "Gazipur", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["Sherpur, Bogura", { upazila: "Sherpur", district: "Bogra", division: "Rajshahi", confidence: "high", unparsed: "" }],
  ["Sadar, Bogra", { upazila: "Bogra Sadar", district: "Bogra", division: "Rajshahi", confidence: "high", unparsed: "" }],
  ["Barguna, Barishal", { district: "Barguna", division: "Barisal", confidence: "medium", unparsed: "" }],
  ["Kaliakair, Dhaka", { district: "Dhaka", division: "Dhaka", area: "Kaliakair", confidence: "medium", unparsed: "" }],
  ["Shibganj, Rajshahi", { candidates: [{ upazila: "Shibganj", district: "Bogra", division: "Rajshahi" }, { upazila: "Shibganj", district: "Chapainawabganj", division: "Rajshahi" }], division: "Rajshahi", confidence: "low", unparsed: "" }],
  ["Faridpur, Dhaka", { district: "Faridpur", division: "Dhaka", confidence: "medium", unparsed: "" }],
  ["Banani 1213", { postcode: "1213", district: "Dhaka", division: "Dhaka", area: "Banani", confidence: "medium", unparsed: "" }],
  ["Dhaka 6000", { postcode: "6000", district: "Dhaka", division: "Dhaka", confidence: "low", unparsed: "" }],
  ["Savar 6000", { postcode: "6000", upazila: "Savar", district: "Dhaka", division: "Dhaka", confidence: "low", unparsed: "" }],
  ["Upazila: Savar, District: Rajshahi", { district: "Rajshahi", division: "Rajshahi", confidence: "low", unparsed: "Upazila: Savar" }],
  ["Upazila: Shavar, District: Dhaka", { upazila: "Savar", district: "Dhaka", division: "Dhaka", confidence: "medium", unparsed: "" }],
  ["Banani, Mymensing", { district: "Mymensingh", division: "Mymensingh", area: "Banani", confidence: "medium", unparsed: "" }],
  ["Cox’s Bazar Sadar, Coxs Bazar", { upazila: "Cox's Bazar Sadar", district: "Cox's Bazar", division: "Chattogram", confidence: "high", unparsed: "" }],
  ["Rampura, Dhaka", { district: "Dhaka", division: "Dhaka", area: "Rampura", confidence: "medium", unparsed: "" }],
  ["Mirpur 10, Dhaka 1216", { postcode: "1216", district: "Dhaka", division: "Dhaka", area: "Mirpur 10", confidence: "medium", unparsed: "" }],
  ["Uttar Kaliganj, Gazipur", { upazila: "Kaliganj", district: "Gazipur", division: "Dhaka", confidence: "medium", unparsed: "Uttar" }],
  ["Dhaka 9999", { postcode: "9999", district: "Dhaka", division: "Dhaka", confidence: "medium", unparsed: "" }],
  ["hello world", { confidence: "low", unparsed: "hello world" }],
  [",,,;", { confidence: "low", unparsed: "" }],
  ["Gazipur Sadar-Joydebpur, Gazipur", { upazila: "Gazipur Sadar-Joydebpur", district: "Gazipur", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["Zila Parishad Road, Natore", { district: "Natore", division: "Rajshahi", confidence: "medium", unparsed: "Zila Parishad Road" }],
  ["Savar, near the bus stand, Dhaka", { upazila: "Savar", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "near the bus stand" }],
  ["Holding 25, Ward 3, Natore Sadar, Natore 6400", { house: "25", postcode: "6400", upazila: "Natore Sadar", district: "Natore", division: "Rajshahi", confidence: "high", unparsed: "Ward 3" }],
  ["Vill. Rampur, P/O. Hatimara, P/S. Kaliganj, Dist. Gazipur", { village: "Rampur", postOffice: "Hatimara", upazila: "Kaliganj", district: "Gazipur", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["Rampur, Savar, Dhaka", { upazila: "Savar", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "Rampur" }],
  ["House/Holding: 14, Post Code: 1340, Savar", { house: "14", postcode: "1340", upazila: "Savar", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["Apt 5B, House 9/A, Road 12, Mohammadpur, Dhaka 1207", { flat: "5B", house: "9/A", road: "12", postcode: "1207", thana: "Mohammadpur", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["C Block, Mirpur, Dhaka", { thana: "Mirpur", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "C Block" }],
  ["House 5 Satmasjid Road, Dhanmondi, Dhaka", { house: "5", thana: "Dhanmondi", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "Satmasjid Road" }],
  ["Thana: Ramna, Zila: Dhaka", { thana: "Ramna", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["House 3; Road 4; Uttara; Dhaka", { house: "3", road: "4", thana: "Uttara", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["Block B, Halishahar, Chittagong", { block: "B", district: "Chattogram", division: "Chattogram", area: "Halishahar", confidence: "medium", unparsed: "" }],
  ["Kotwali", { candidates: [{ thana: "Kotwali", district: "Dhaka", division: "Dhaka" }, { thana: "Kotwali", district: "Chattogram", division: "Chattogram" }], confidence: "low", unparsed: "" }],
  ["Kotwali, Chattogram", { thana: "Kotwali", district: "Chattogram", division: "Chattogram", confidence: "high", unparsed: "" }],
  ["Daulatpur", { candidates: [{ upazila: "Daulatpur", district: "Manikganj", division: "Dhaka" }, { upazila: "Daulatpur", district: "Kushtia", division: "Khulna" }, { thana: "Daulatpur", district: "Khulna", division: "Khulna" }], confidence: "low", unparsed: "" }],
  ["Daulatpur, Khulna", { thana: "Daulatpur", district: "Khulna", division: "Khulna", confidence: "high", unparsed: "" }],
  ["Durgapur, Netrakona", { upazila: "Durgapur", district: "Netrokona", division: "Mymensingh", confidence: "high", unparsed: "" }],
  ["Lohagara, Narail 7511", { postcode: "7511", upazila: "Lohagara", district: "Narail", division: "Khulna", confidence: "high", unparsed: "" }],
  ["Savar\nDhaka\n1340", { postcode: "1340", upazila: "Savar", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["DHANMONDI, DHAKA", { thana: "Dhanmondi", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["Sylhet", { district: "Sylhet", division: "Sylhet", confidence: "medium", unparsed: "" }],
  ["Barisal Division", { division: "Barisal", confidence: "low", unparsed: "" }],
  ["Dhaka, Bangladesh", { district: "Dhaka", division: "Dhaka", confidence: "medium", unparsed: "" }],
  ["House 12, Road 5", { house: "12", road: "5", confidence: "low", unparsed: "" }],
  ["1209", { postcode: "1209", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["House, Road, Dhaka", { district: "Dhaka", division: "Dhaka", confidence: "medium", unparsed: "House, Road" }],
  ["Post Office Road, Savar, Dhaka", { upazila: "Savar", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "Post Office Road" }],
  ["Upazila: , District:", { confidence: "low", unparsed: "Upazila, District" }],
  ["Mirpur, Kushtia", { upazila: "Mirpur", district: "Kushtia", division: "Khulna", confidence: "high", unparsed: "" }],
  ["Mirpur", { candidates: [{ upazila: "Mirpur", district: "Kushtia", division: "Khulna" }, { thana: "Mirpur", district: "Dhaka", division: "Dhaka" }], confidence: "low", unparsed: "" }],
  ["Adarsha Sadar, Cumilla", { district: "Comilla", division: "Chattogram", area: "Adarsha Sadar", confidence: "medium", unparsed: "" }],
  ["Phulbari, Dinajpur, Rangpur", { upazila: "Phulbari", district: "Dinajpur", division: "Rangpur", confidence: "high", unparsed: "" }],
  ["Rahim Traders, 3rd Floor, Motijheel, Dhaka 1000", { postcode: "1000", thana: "Motijheel", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "Rahim Traders, 3rd Floor" }],
  // Bengali
  ["গ্রাম: রামপুর, ডাকঘর: সাভার ১৩৪০, উপজেলা: সাভার, জেলা: ঢাকা", { postcode: "1340", village: "রামপুর", postOffice: "সাভার", upazila: "Savar", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["গ্রামঃ রামপুর, পোঃ হাতিমারা, থানাঃ কালিগঞ্জ, জেলাঃ গাজীপুর", { village: "রামপুর", postOffice: "হাতিমারা", upazila: "Kaliganj", district: "Gazipur", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["গ্রাম রামপুর ডাকঘর হাতিমারা উপজেলা সাভার জেলা ঢাকা", { village: "রামপুর", postOffice: "হাতিমারা", upazila: "Savar", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["বাসা ১২, রোড ৫, ধানমন্ডি, ঢাকা ১২০৯", { house: "12", road: "5", postcode: "1209", thana: "Dhanmondi", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["১২ নং বাসা, ৫ নং রোড, ব্লক বি, মিরপুর, ঢাকা-১২১৬", { house: "12", road: "5", block: "বি", postcode: "1216", thana: "Mirpur", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["বাড়ি নং ১২/এ, সড়ক নং ৩, বনানী, ঢাকা", { house: "12/এ", road: "3", district: "Dhaka", division: "Dhaka", area: "বনানী", confidence: "medium", unparsed: "" }],
  ["সাভার উপজেলা, ঢাকা জেলা", { upazila: "Savar", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["কোম্পানীগঞ্জ", { candidates: [{ upazila: "Companyganj", district: "Noakhali", division: "Chattogram" }, { upazila: "Companiganj", district: "Sylhet", division: "Sylhet" }], confidence: "low", unparsed: "" }],
  ["সদর, নাটোর", { upazila: "Natore Sadar", district: "Natore", division: "Rajshahi", confidence: "high", unparsed: "" }],
  ["গ্রাম: রামপুর, উপজেলা: দুর্গাপুর", { village: "রামপুর", candidates: [{ upazila: "Durgapur", district: "Netrokona", division: "Mymensingh" }, { upazila: "Durgapur", district: "Rajshahi", division: "Rajshahi" }], confidence: "low", unparsed: "" }],
  ["ফ্ল্যাট ৪, বাসা ৭, সড়ক ২, উত্তরা, ঢাকা ১২৩০", { flat: "4", house: "7", road: "2", postcode: "1230", thana: "Uttara", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["রামপুর, সাভার, ঢাকা, বাংলাদেশ", { upazila: "Savar", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "রামপুর" }],
  ["পোস্ট কোড: ১৩৪০, সাভার", { postcode: "1340", upazila: "Savar", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  // Mixed
  ["House 5, রোড ৭, Dhanmondi, ঢাকা", { house: "5", road: "7", thana: "Dhanmondi", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["Village: রামপুর, Upazila: সাভার, District: Dhaka", { village: "রামপুর", upazila: "Savar", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
  ["বাসা-১২, Road-5, গুলশান, Dhaka-১২১২", { house: "12", road: "5", postcode: "1212", thana: "Gulshan", district: "Dhaka", division: "Dhaka", confidence: "high", unparsed: "" }],
];

const districtBn = new Map(districtData.map((district) => [district.name, district.nameBn]));

describe("parseAddress", () => {
  it("has a table of at least 50 addresses", () => {
    expect(ADDRESSES.length).toBeGreaterThanOrEqual(50);
  });

  it.each(ADDRESSES)("reads %j", (address, expected) => {
    expect(parseAddress(address)).toEqual(expected);
  });

  it("finds every upazila and thana with its district, in both languages", () => {
    const units = [
      ...upazilaData.map((u) => ({ field: "upazila" as const, name: u.upazila, nameBn: u.upazilaBn, ...u })),
      ...thanaData.map((t) => ({ field: "thana" as const, name: t.thana, nameBn: t.thanaBn, ...t })),
    ];
    units.forEach(({ field, name, nameBn, district, division }) => {
      const expected = { [field]: name, district, division, confidence: "high", unparsed: "" };
      [
        `${name}, ${district}`,
        `${name} ${district}`,
        `${nameBn}, ${districtBn.get(district)}`,
        `উপজেলা: ${nameBn}, জেলা: ${districtBn.get(district)}`,
      ].forEach((address) => expect({ address, ...parseAddress(address) }).toEqual({ address, ...expected }));
    });
  });

  it("finds every district, also when its division follows", () => {
    allDistricts().forEach((district) => {
      const division = getDivisionOfDistrict(district);
      [district, `${district}, ${division}`].forEach((address) =>
        expect(parseAddress(address)).toMatchObject({ district, division, unparsed: "" })
      );
    });
  });

  it("finds the district of every postcode", () => {
    postalData.forEach(({ postcode, district }) => {
      expect(parseAddress(`House 1, ${postcode}`)).toMatchObject({ house: "1", postcode, district, confidence: "high" });
    });
  });

  it("does not read text that is too long for an address, and does not throw", () => {
    ["ab-".repeat(20000), `a${".".repeat(50000)}a`].forEach((address) =>
      expect(parseAddress(address)).toEqual({ confidence: "low", unparsed: address })
    );
    expect(() => parseAddress("ab-".repeat(333))).not.toThrow();
  });

  it("returns an empty result for bad input and does not throw", () => {
    [undefined, null, 1209, {}, [], "", "   ", ",;:।"].forEach((input) =>
      expect(parseAddress(input as unknown as string)).toEqual({ confidence: "low", unparsed: "" })
    );
  });
});
