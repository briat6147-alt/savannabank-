const STORAGE_KEY = "savannabank_demo_v2";
const MAX_DEMO_TRANSFER = 150000;

const INITIAL_STATE = {
  balances: { checking: 48500, savings: 120000, wallet: 6200 },
  billsSettled: 0,
  tx: [
    {
      id: "TX-1001",
      label: "Opening Demo Balance",
      delta: 48500,
      acct: "Everyday KSh",
      time: new Date().toISOString()
    }
  ]
};

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (
      raw &&
      typeof raw.balances?.checking === "number" &&
      typeof raw.balances?.savings === "number" &&
      typeof raw.balances?.wallet === "number" &&
      typeof raw.billsSettled === "number" &&
      Array.isArray(raw.tx)
    ) {
      return raw;
    }
  } catch {}
  return structuredClone(INITIAL_STATE);
}

let state = loadState();
const fmt = (n) => `KSh ${Number(n).toLocaleString()}`;

function setStatus(msg, isError = false) {
  const el = document.getElementById("statusMsg");
  el.textContent = msg;
  el.classList.toggle("error", isError);
  el.hidden = false;
}

function saveAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  const { checking, savings, wallet } = state.balances;

  document.getElementById("balChecking").textContent = fmt(checking);
  document.getElementById("balSavings").textContent = fmt(savings);
  document.getElementById("balWallet").textContent = fmt(wallet);
  document.getElementById("totalBalance").textContent = fmt(checking + savings + wallet);
  document.getElementById("billsSummary").textContent =
    `Paybills settled: ${fmt(state.billsSettled)}`;

  const list = document.getElementById("txList");
  list.replaceChildren();

  for (const t of state.tx.slice(0, 12)) {
    const li = document.createElement("li");
    li.className = "tx-item";

    const left = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = t.label;
    const meta = document.createElement("small");
    meta.textContent = `${t.id} · ${t.acct}`;
    left.append(title, document.createElement("br"), meta);

    const amount = document.createElement("strong");
    amount.textContent = `${t.delta < 0 ? "-" : "+"}${fmt(Math.abs(t.delta))}`;

    li.append(left, amount);
    list.appendChild(li);
  }
}

document.getElementById("transferForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const fromAcct = document.getElementById("fromAccount").value;
  const destType = document.getElementById("destType").value;
  const recipient = document.getElementById("recipientInput").value.trim();
  const amount = Number(document.getElementById("amountInput").value);

  if (!recipient || !Number.isFinite(amount) || amount <= 0) {
    setStatus("Enter a valid recipient and positive amount.", true);
    return;
  }
  if (amount > MAX_DEMO_TRANSFER) {
    setStatus(`Demo limit is ${fmt(MAX_DEMO_TRANSFER)} per transaction.`, true);
    return;
  }
  if (fromAcct === "savings" && destType === "account") {
    setStatus("Select Everyday KSh to move funds into Goal Vault.", true);
    return;
  }
  if (state.balances[fromAcct] < amount) {
    setStatus("Insufficient demo balance in selected account.", true);
    return;
  }

  state.balances[fromAcct] -= amount;
  if (destType === "wallet") {
    state.balances.wallet += amount;
  } else if (destType === "account") {
    state.balances.savings += amount;
  } else if (destType === "paybill") {
    state.billsSettled += amount;
  }

  const ref = `SB-${Date.now().toString().slice(-6)}`;
  state.tx.unshift({
    id: ref,
    label: `${destType.toUpperCase()} -> ${recipient}`,
    delta: -amount,
    acct: fromAcct === "checking" ? "Everyday KSh" : "Goal Vault",
    time: new Date().toISOString()
  });

  saveAndRender();
  e.target.reset();
  setStatus(`Demo transaction posted (${ref}) for ${fmt(amount)}.`, false);
});

document.getElementById("exportCsvBtn").addEventListener("click", () => {
  const escape = (v) => `"${String(v).replaceAll('"', '""')}"`;
  const rows = [
    ["id", "label", "account", "delta_ksh", "timestamp"].map(escape).join(","),
    ...state.tx.map((t) =>
      [t.id, t.label, t.acct, t.delta, t.time || ""].map(escape).join(",")
    )
  ];
  const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "savannabank-demo-activity.csv";
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("printBtn").addEventListener("click", () => window.print());

document.getElementById("resetDemoBtn").addEventListener("click", () => {
  state = structuredClone(INITIAL_STATE);
  saveAndRender();
  setStatus("Demo balances and activity reset.", false);
});

saveAndRender();
