import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import TopBar from "../components/TopBar";
import { Copy } from "lucide-react";
import { useBalance } from "../hooks/useBalance";
import "../styles/balance.css";

export default function Balance() {
  const nav = useNavigate();
  const { balance, setBalance } = useBalance();
  const [name, setName] = useState("");
  const [amount, setAmount] = useState(10000);
  const [copied, setCopied] = useState(false);

  const doTopup = () => {
    setBalance((b) => b + amount);
    nav("/topup-success");
  };

  const copyAcc = async () => {
    try {
      await navigator.clipboard?.writeText?.("1234567891011234");
      setCopied(true);
      setTimeout(() => setCopied(false), 900);
    } catch {
      // ignore
    }
  };

  return (
    <div className="screen has-bottom-tabs balance-screen">
      <div className="balance-wrap">
        <TopBar title="morago" onBack={() => nav("/home")} />

        <div className="balance-content">
          {/* Balance card */}
          <div className="balance-card">
            <div className="balance-card-label">My balance</div>
            <div className="balance-card-value">{balance.toLocaleString()}</div>
          </div>

          {/* Title */}
          <div className="balance-title">Top up balance</div>
          <div className="balance-subtitle">
            The minimum top-up amount is 10,000 won. Funds will be credited
            within one working day.
          </div>

          {/* Account */}
          <div className="balance-section-title">Account for top-up</div>

          <div className="balance-account">
            <div className="balance-account-left">
              <div className="balance-account-number">1234 5678 9101 1234</div>
              <div className="balance-account-bank">KEB Hana Bank</div>
            </div>

            <button type="button" className="balance-copy" onClick={copyAcc}>
              <Copy size={16} />
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          {/* Sender name */}
          <div className="balance-section-title">Sender’s name</div>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Last Name First Name"
            className="balance-input"
          />

          {/* Amount */}
          <div className="balance-section-title">Amount to top up</div>
          <div className="balance-amounts">
            {[10000, 30000, 50000, 100000].map((v) => (
              <button
                key={v}
                type="button"
                className={amount === v ? "amount-row active" : "amount-row"}
                onClick={() => setAmount(v)}
              >
                <div className="amount-text">{v.toLocaleString()} won</div>
                <span
                  className={amount === v ? "amount-check on" : "amount-check"}
                />
              </button>
            ))}
          </div>

          {/* Action */}
          <button type="button" className="balance-request" onClick={doTopup}>
            Request top-up
          </button>
        </div>
      </div>
    </div>
  );
}
