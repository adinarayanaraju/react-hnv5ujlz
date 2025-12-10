import React, {
  useState,
  useContext,
  createContext,
  useEffect,
  useRef,
} from 'react';
import './style.css';

/* -------------------- CONTEXTS -------------------- */
const ModalContext = createContext();
const DropdownContext = createContext();
const TabsContext = createContext();

/* ---------------------------------------------------
                    APP DEMO
--------------------------------------------------- */
export default function App() {
  return (
    <div style={{ padding: 20 }}>
      {/* ---------------- MODAL ---------------- */}
      <h2>Modal Example</h2>
      <Model>
        <Model.Open>Open Modal</Model.Open>
        <Model.Window>
          <h3>Hello from Modal</h3>
          <p>This is a modal content</p>
        </Model.Window>
      </Model>

      <br />

      {/* ---------------- DROPDOWN ---------------- */}
      <h2>Dropdown Example</h2>
      <Dropdown>
        <Dropdown.Button />
        <Dropdown.Menu />
      </Dropdown>

      <br />
      <br />

      {/* ---------------- TABS ---------------- */}
      <h2>Tabs Example</h2>
      <Tabs defaultIndex={0}>
        <Tabs.List>
          <Tabs.Tab index={0}>Home</Tabs.Tab>
          <Tabs.Tab index={1}>Profile</Tabs.Tab>
          <Tabs.Tab index={2}>Settings</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel index={0}>This is Home panel</Tabs.Panel>
        <Tabs.Panel index={1}>This is Profile panel</Tabs.Panel>
        <Tabs.Panel index={2}>This is Settings panel</Tabs.Panel>
      </Tabs>
    </div>
  );
}

/* ---------------------------------------------------
                    MODAL COMPONENT
--------------------------------------------------- */
export function Model({ children }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function handleEsc(e) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <ModalContext.Provider value={{ open, setOpen }}>
      {children}
    </ModalContext.Provider>
  );
}

Model.Open = function Open({ children }) {
  const { setOpen } = useContext(ModalContext);
  return <button onClick={() => setOpen(true)}>{children}</button>;
};

Model.Window = function Window({ children }) {
  const { open, setOpen } = useContext(ModalContext);
  const modalRef = useRef();

  // Outside Click (optional depending on design)
  useEffect(() => {
    function handleClickOutside(e) {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={() => setOpen(false)}>
      <div
        ref={modalRef}
        className="modal-window"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
};

/* ---------------------------------------------------
                    DROPDOWN COMPONENT
--------------------------------------------------- */
export function Dropdown({ children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  // Outside click
  useEffect(() => {
    function handleOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <DropdownContext.Provider value={{ open, setOpen }}>
      <div ref={ref}>{children}</div>
    </DropdownContext.Provider>
  );
}

Dropdown.Button = function Button() {
  const { open, setOpen } = useContext(DropdownContext);
  return (
    <button onClick={() => setOpen(!open)}>
      {open ? 'Close Dropdown' : 'Open Dropdown'}
    </button>
  );
};

Dropdown.Menu = function Menu() {
  const { open, setOpen } = useContext(DropdownContext);

  if (!open) return null;

  return (
    <div className="menu">
      <div className="menu-item" onClick={() => setOpen(false)}>
        Profile
      </div>
      <div className="menu-item" onClick={() => setOpen(false)}>
        Settings
      </div>
      <div className="menu-item" onClick={() => setOpen(false)}>
        Logout
      </div>
    </div>
  );
};

/* ---------------------------------------------------
                    TABS COMPONENT
--------------------------------------------------- */
export function Tabs({ children, defaultIndex = 0 }) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);

  return (
    <TabsContext.Provider value={{ activeIndex, setActiveIndex }}>
      <div>{children}</div>
    </TabsContext.Provider>
  );
}

Tabs.List = function TabsList({ children }) {
  return <div className="tabs-list">{children}</div>;
};

Tabs.Tab = function Tab({ children, index }) {
  const { activeIndex, setActiveIndex } = useContext(TabsContext);

  return (
    <button
      className={activeIndex === index ? 'tab active' : 'tab'}
      onClick={() => setActiveIndex(index)}
    >
      {children}
    </button>
  );
};

Tabs.Panel = function Panel({ children, index }) {
  const { activeIndex } = useContext(TabsContext);
  return activeIndex === index ? (
    <div className="tab-panel">{children}</div>
  ) : null;
};
