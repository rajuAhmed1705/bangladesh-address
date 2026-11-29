import upazilaData from "../json/bd-upazila.json";

// Bengali spellings follow the Bengali Wikipedia list of Bangladeshi upazilas
// (https://bn.wikipedia.org/wiki/বাংলাদেশের_উপজেলার_তালিকা), as used by the
// Bengali names already present for other divisions in bd-upazila.json.
type UpazilaRow = {
  upazila: string;
  upazilaBn?: string;
  district: string;
  division: string;
};

const rangpur = (upazilaData as unknown as UpazilaRow[]).filter(
  (row) => row.division === "Rangpur"
);

describe("Rangpur upazila Bengali names", () => {
  it("provides a Bengali name for every Rangpur upazila", () => {
    expect(rangpur).toHaveLength(58);

    rangpur.forEach((row) => {
      expect(typeof row.upazilaBn).toBe("string");
      expect((row.upazilaBn ?? "").trim().length).toBeGreaterThan(0);
    });
  });

  it("uses only Bengali script characters and spaces", () => {
    rangpur.forEach((row) => {
      expect(row.upazilaBn).toMatch(/^[\u0980-\u09FF\s]+$/);
    });
  });

  it("keeps Bengali names distinct inside each district", () => {
    const byDistrict = new Map<string, string[]>();

    rangpur.forEach((row) => {
      const names = byDistrict.get(row.district) ?? [];
      names.push(row.upazilaBn ?? "");
      byDistrict.set(row.district, names);
    });

    expect(byDistrict.size).toBe(8);
    byDistrict.forEach((names) => {
      expect(new Set(names).size).toBe(names.length);
    });
  });

  it("maps names across all eight districts, including repeated names", () => {
    const byKey = new Map(
      rangpur.map((row) => [`${row.district}|${row.upazila}`, row.upazilaBn])
    );

    const expected: Record<string, string> = {
      "Rangpur|Rangpur Sadar": "রংপুর সদর",
      "Rangpur|Pirgachha": "পীরগাছা",
      "Dinajpur|Dinajpur Sadar": "দিনাজপুর সদর",
      "Dinajpur|Birampur": "বিরামপুর",
      "Gaibandha|Gaibandha Sadar": "গাইবান্ধা সদর",
      "Gaibandha|Fulchhari": "ফুলছড়ি",
      "Kurigram|Kurigram Sadar": "কুড়িগ্রাম সদর",
      "Kurigram|Char Rajibpur": "চর রাজিবপুর",
      "Lalmonirhat|Lalmonirhat Sadar": "লালমনিরহাট সদর",
      "Lalmonirhat|Aditmari": "আদিতমারী",
      "Nilphamari|Nilphamari Sadar": "নীলফামারী সদর",
      "Nilphamari|Kishoreganj": "কিশোরগঞ্জ",
      "Panchagarh|Panchagarh Sadar": "পঞ্চগড় সদর",
      "Panchagarh|Tetulia": "তেঁতুলিয়া",
      "Thakurgaon|Thakurgaon Sadar": "ঠাকুরগাঁও সদর",
      "Thakurgaon|Ranisankail": "রানীশংকৈল",
      // The same English name in two districts maps to the same Bengali name.
      "Dinajpur|Phulbari": "ফুলবাড়ী",
      "Kurigram|Phulbari": "ফুলবাড়ী",
      "Rangpur|Pirganj": "পীরগঞ্জ",
      "Thakurgaon|Pirganj": "পীরগঞ্জ",
    };

    Object.entries(expected).forEach(([key, bengali]) => {
      expect(byKey.get(key)).toBe(bengali);
    });
  });
});
