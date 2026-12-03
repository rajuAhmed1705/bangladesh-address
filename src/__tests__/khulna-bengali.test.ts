import upazilaData from "../json/bd-upazila.json";

describe("Khulna division Bengali upazila names", () => {
  const khulna = upazilaData.filter((u) => u.division === "Khulna");

  it("should have 59 Khulna upazilas", () => {
    expect(khulna).toHaveLength(59);
  });

  it("all Khulna records should have a non-empty upazilaBn", () => {
    khulna.forEach((u) => {
      expect(typeof u.upazilaBn).toBe("string");
      expect((u.upazilaBn as string).trim().length).toBeGreaterThan(0);
    });
  });

  it("all upazilaBn values should use Bengali script characters", () => {
    const bengaliPattern = /^[\u0980-\u09FF\s'().-]+$/;
    khulna.forEach((u) => {
      expect(u.upazilaBn as string).toMatch(bengaliPattern);
    });
  });

  it("upazilaBn values should be distinct within each district", () => {
    const byDistrict = new Map<string, string[]>();
    khulna.forEach((u) => {
      const list = byDistrict.get(u.district) ?? [];
      list.push(u.upazilaBn as string);
      byDistrict.set(u.district, list);
    });
    byDistrict.forEach((names) => {
      expect(new Set(names).size).toBe(names.length);
    });
  });

  it("should have correct representative mappings", () => {
    const find = (
      district: string,
      upazila: string
    ): (typeof khulna)[number] | undefined =>
      khulna.find((u) => u.district === district && u.upazila === upazila);

    expect(find("Bagerhat", "Bagerhat Sadar")?.upazilaBn).toBe("বাগেরহাট সদর");
    expect(find("Chuadanga", "Alamdanga")?.upazilaBn).toBe("আলমডাঙ্গা");
    expect(find("Jessore", "Jessore Sadar")?.upazilaBn).toBe("যশোর সদর");
    expect(find("Jhenaidah", "Kaliganj")?.upazilaBn).toBe("কালীগঞ্জ");
    expect(find("Khulna", "Koyra")?.upazilaBn).toBe("কয়রা");
    expect(find("Kushtia", "Kushtia Sadar")?.upazilaBn).toBe("কুষ্টিয়া সদর");
    expect(find("Magura", "Mohammadpur")?.upazilaBn).toBe("মহম্মদপুর");
    expect(find("Meherpur", "Mujibnagar")?.upazilaBn).toBe("মুজিবনগর");
    expect(find("Narail", "Lohagara")?.upazilaBn).toBe("লোহাগড়া");
    expect(find("Satkhira", "Kaliganj")?.upazilaBn).toBe("কালীগঞ্জ");
  });
});
