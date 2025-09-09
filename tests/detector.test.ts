import { detectEvent, loadRules, Rule } from "../src/detectors/detector";

describe("On-chain Security Detector", () => {
  const rules: Rule[] = loadRules();

  it("should trigger Large Transfer alert", async () => {
    const mockEvent = {
      from: "0x1111111111111111111111111111111111111111",
      to: "0x2222222222222222222222222222222222222222",
      value: 200000, // larger than threshold
      contract: "0xabc123",
      txHash: "0xaaa111",
      eventName: "Transfer"
    };

    // Spy console.log
    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    await detectEvent(mockEvent, rules, "TestChain");

    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  it("should trigger OwnershipTransferred alert", async () => {
    const mockEvent = {
      previousOwner: "0x111111",
      newOwner: "0x999999",
      contract: "0xabc123",
      txHash: "0xbbb222",
      eventName: "OwnershipTransferred"
    };

    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});
    await detectEvent(mockEvent, rules, "TestChain");
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  it("should trigger Unlimited Approval alert", async () => {
    const mockEvent = {
      owner: "0x444444",
      spender: "0x555555",
      allowance: BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"),
      contract: "0xdef456",
      txHash: "0xccc333",
      eventName: "Approval"
    };

    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});
    await detectEvent(mockEvent, rules, "TestChain");
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});
