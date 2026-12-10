import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const parties = { Host: "LIC Insurance", Guest: "Kaveri Hospital" };
const resources = [
  "Claim receipt 042",
  "Claim receipt 043",
  "Claim receipt 044",
];
const icons = {
  leaf: "M3 21C1 7 10 2 22 3c1 14-5 21-19 18Zm0 0c4-8 10-6 16-15",
  hospital: "M3 21V7h5V3h8v4h5v14H3Zm7 0v-5h4v5M12 6v5m-2.5-2.5h5",
  shield: "m12 2 9 4v6c0 5-4 8-9 11-5-3-9-6-9-11V6Z",
  file: "M5 2h9l5 5v15H5Zm9 0v6h5M8 13h8m-8 4h6",
  check: "m5 12 4 4L19 6",
  link: "m9 15 6-6m-4-3 2-2a5 5 0 0 1 7 7l-3 3m-4 4-2 2a5 5 0 0 1-7-7l3-3",
  arrow: "M3 12h17m-6-6 6 6-6 6",
  clock: "M12 3a9 9 0 1 0 .01 0M12 7v5l3 2",
  close: "m6 6 12 12M18 6 6 18",
};
function Icon({ name, size = 20 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icons[name]} />
    </svg>
  );
}
function Sheet({ title, close, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="sheet-heading"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <section>
        <div className="handle" />
        <header>
          <h2 id="sheet-heading">{title}</h2>
          <button className="iconbtn" aria-label="Close" onClick={close}>
            <Icon name="close" />
          </button>
        </header>
        {children}
      </section>
    </dialog>
  );
}
function stamp() {
  return new Date();
}
function time(date) {
  return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}
function Badge({ value }) {
  return (
    <span className={"badge " + value.toLowerCase()}>
      {value === "Established" && <Icon name="check" size={15} />} {value}
    </span>
  );
}
function App() {
  const [role, setRole] = useState("Host"),
    [selected, select] = useState(null),
    [draft, setDraft] = useState(null);
  const [submitted, submit] = useState(false),
    [revoked, revoke] = useState(false),
    [status, setStatus] = useState("Pending");
  const [sheet, open] = useState(""),
    [decision, choose] = useState(""),
    [menu, setMenu] = useState(false);
  const [events, setEvents] = useState(() => [
    { title: "Connection established", date: stamp() },
  ]);
  const menuRef = useRef(null);
  useEffect(() => {
    if (!menu) return;
    const outside = (e) => {
      if (!menuRef.current.contains(e.target)) setMenu(false);
    };
    const esc = (e) => {
      if (e.key === "Escape") {
        setMenu(false);
        menuRef.current.querySelector("button").focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", esc);
    };
  }, [menu]);
  const add = (title) =>
    setEvents((list) => [...list, { title, date: stamp() }]);
  function action() {
    if (revoked) return;
    if (submitted) {
      choose(status === "Pending" ? "" : status);
      open("review");
      return;
    }
    if (role !== "Host") return;
    if (selected === null) {
      setDraft(null);
      open("resource");
      return;
    }
    submit(true);
    add("Receipt submitted by LIC Insurance");
  }
  const waiting = submitted
    ? "Awaiting Kaveri Hospital review"
    : "Awaiting resource from LIC Insurance";
  return (
    <>
      <header className="mast">
        <div className="brand">
          <Icon name="leaf" size={33} />
          AnumatiDPI
        </div>
        <div className="identity">
          <span>{parties[role]}</span>
          <b>{role === "Host" ? "LI" : "KH"}</b>
        </div>
      </header>
      <main>
        <div className="top">
          <h1>Connection workspace</h1>
          <div className="switch" aria-label="Viewing role">
            {Object.keys(parties).map((r) => (
              <button
                key={r}
                aria-pressed={role === r}
                onClick={() => {
                  setRole(r);
                  setMenu(false);
                }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        <div className="layout">
          <aside>
            <article className="card connection">
              <header>
                <small>Connection</small>
                <Badge value={revoked ? "Revoked" : "Established"} />
              </header>
              <h2>Felicitation between Kaveri and LIC Insurance</h2>
              <div className="route">
                {["Guest", "Host"].map((r, i) => (
                  <React.Fragment key={r}>
                    {i === 1 && <Icon name="arrow" />}
                    <div>
                      <span className="tile">
                        <Icon size={24} name={i ? "shield" : "hospital"} />
                      </span>
                      <strong>{parties[r]}</strong>
                      <small>{r}</small>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </article>
            <article className="card obligation">
              <small>Host obligations</small>
              <h3>Insurance claim receipt</h3>
              <p>Purpose · Claim verification</p>
              {selected !== null && (
                <div className="resource">
                  <Icon name="file" />
                  {resources[selected]}
                </div>
              )}
              {selected !== null && !submitted && role === "Host" && (
                <button
                  className="textbtn"
                  disabled={revoked}
                  onClick={() => {
                    setDraft(selected);
                    open("resource");
                  }}
                >
                  Change resource
                </button>
              )}
              {submitted && <Badge value={status} />}
            </article>
          </aside>
          <article className="card activity">
            <header>
              <h2>Activity timeline</h2>
              <Icon name="clock" />
            </header>
            <ol aria-live="polite">
              {events.map((e, i) => (
                <li key={i}>
                  <i>
                    <Icon name="check" size={16} />
                  </i>
                  <div>
                    <strong>{e.title}</strong>
                    <small>Today, {time(e.date)}</small>
                  </div>
                </li>
              ))}
              {!revoked && status === "Pending" && (
                <li className="current">
                  <i />
                  <div>
                    <strong>{waiting}</strong>
                    <small>In progress</small>
                  </div>
                </li>
              )}
            </ol>
            <div className="actions">
              <button
                className="primary"
                disabled={revoked || (!submitted && role === "Guest")}
                onClick={action}
              >
                <Icon name="file" />
                {submitted
                  ? "View consent"
                  : role === "Guest"
                    ? "Awaiting submission"
                    : selected === null
                      ? "Select resource"
                      : "Submit resource"}
              </button>
              <div className="menuwrap" ref={menuRef}>
                <button
                  className="more"
                  aria-label="Connection actions"
                  aria-expanded={menu}
                  disabled={revoked}
                  onClick={() => setMenu(!menu)}
                >
                  ⋮
                </button>
                {menu && (
                  <div className="menu">
                    <button
                      onClick={() => {
                        setMenu(false);
                        open("revoke");
                      }}
                    >
                      Revoke connection
                    </button>
                  </div>
                )}
              </div>
            </div>
          </article>
        </div>
      </main>
      {sheet === "resource" && (
        <Sheet title="Select resource" close={() => open("")}>
          <p>Choose a receipt from the LIC Insurance locker.</p>
          {resources.map((r, i) => (
            <label className="option" key={r}>
              <input
                type="radio"
                name="resource"
                checked={draft === i}
                onChange={() => setDraft(i)}
              />
              <Icon name="file" />
              {r}
            </label>
          ))}
          <button
            className="primary full"
            disabled={draft === null || revoked}
            onClick={() => {
              select(draft);
              open("");
            }}
          >
            Use resource
          </button>
        </Sheet>
      )}
      {sheet === "review" && (
        <Sheet title="Consent artefact" close={() => open("")}>
          <Badge value={status} />
          <h3>{resources[selected]}</h3>
          <dl>
            {Object.entries({
              Owner: "LIC Insurance",
              Receiver: "Kaveri Hospital",
              Purpose: "Claim verification",
              Validity: "30 days from approval",
              Condition: "This claim only",
              "Data token": "tok_receipt_0" + (42 + selected),
            }).map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <fieldset>
            <legend>Your decision</legend>
            {["Approved", "Rejected"].map((v, i) => (
              <label key={v}>
                <input
                  type="radio"
                  name="decision"
                  checked={decision === v}
                  onChange={() => choose(v)}
                />
                {i ? "Reject" : "Approve"}
              </label>
            ))}
          </fieldset>
          <button
            className="primary full"
            disabled={!decision || decision === status || revoked}
            onClick={() => {
              setStatus(decision);
              add("Consent " + decision.toLowerCase() + " by " + parties[role]);
              open("");
            }}
          >
            Save decision
          </button>
        </Sheet>
      )}
      {sheet === "revoke" && (
        <Sheet title="Revoke connection?" close={() => open("")}>
          <p>
            This will end the connection between Kaveri Hospital and LIC
            Insurance. Both lockers will lose access to consent actions.
          </p>
          <div className="pair">
            <button onClick={() => open("")}>Cancel</button>
            <button
              className="primary"
              onClick={() => {
                revoke(true);
                add("Connection revoked by " + parties[role]);
                open("");
              }}
            >
              Revoke connection
            </button>
          </div>
        </Sheet>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
