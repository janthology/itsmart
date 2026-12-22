import { describe, expect, it } from "vitest";
import { assetQrPayload } from "./asset-qr";

describe("assetQrPayload", () => {
  it("lists the asset number, name and type, one per line", () => {
    expect(assetQrPayload({ assetTag: "AST-0001", assetName: "Dell Latitude 5440", category: "laptop" })).toBe(
      "Asset No: AST-0001\nName: Dell Latitude 5440\nType: Laptop",
    );
  });

  it("keeps each field on one line even when the name has line breaks or extra spaces", () => {
    const payload = assetQrPayload({ assetTag: " AST-0002 ", assetName: "Printer\n  Room   2", category: "printer" });
    expect(payload.split("\n")).toEqual(["Asset No: AST-0002", "Name: Printer Room 2", "Type: Printer"]);
  });

  it("does not depend on the old ASSET: prefix", () => {
    expect(assetQrPayload({ assetTag: "AST-0003", assetName: "Monitor", category: "monitor" })).not.toContain("ASSET:");
  });
});
