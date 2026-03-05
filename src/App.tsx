/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react'

const initialCars = [
  { id: 1, brand: "Toyota", model: "Camry", year: 2020, mileage: 35000, price: 580000, color: "珍珠白", status: "在售", fuel: "汽油", transmission: "自動", condition: "優良", addedDate: "2024-01-15" },
  { id: 2, brand: "Honda", model: "CR-V", year: 2019, mileage: 52000, price: 720000, color: "深藍", status: "已售出", fuel: "汽油", transmission: "自動", condition: "良好", addedDate: "2024-01-20" },
  { id: 3, brand: "BMW", model: "3 Series", year: 2021, mileage: 18000, price: 1380000, color: "曜石黑", status: "在售", fuel: "汽油", transmission: "自動", condition: "極佳", addedDate: "2024-02-01" },
  { id: 4, brand: "Mercedes-Benz", model: "C200", year: 2020, mileage: 28000, price: 1250000, color: "銀色", status: "洽談中", fuel: "汽油", transmission: "自動", condition: "優良", addedDate: "2024-02-10" },
  { id: 5, brand: "Mazda", model: "CX-5", year: 2022, mileage: 12000, price: 860000, color: "魂動紅", status: "在售", fuel: "汽油", transmission: "自動", condition: "近全新", addedDate: "2024-02-15" },
  { id: 6, brand: "Toyota", model: "RAV4", year: 2018, mileage: 76000, price: 620000, color: "銀白", status: "在售", fuel: "汽油", transmission: "自動", condition: "良好", addedDate: "2024-03-01" },
]
const initialSales = [
  { id: 1, carId: 2, customer: "王大明", phone: "0912-345-678", salePrice: 700000, saleDate: "2024-02-05", salesperson: "陳業務", notes: "客戶滿意" },
]
const initialCustomers = [
  { id: 1, name: "王大明", phone: "0912-345-678", amount: 700000, date: "2024-02-05" },
]
const initialRepairs = [
  { id: 1, brand: "Toyota", year: 2020, model: "Camry", date: "2024-03-01", items: "更換機油、煞車片檢查" },
]

const STATUS_COLORS: Record<string, string> = { "在售": "#0d9488", "已售出": "#6b7280", "洽談中": "#d97706" }
const CONDITION_STARS: Record<string, number> = { "近全新": 5, "極佳": 4, "優良": 3, "良好": 2, "普通": 1 }

type Car = typeof initialCars[0]
type Sale = typeof initialSales[0]
type Customer = typeof initialCustomers[0]
type Repair = typeof initialRepairs[0]

const TABS = [
  { id: "dashboard", label: "📊 儀表板" },
  { id: "inventory", label: "🚘 車輛庫存" },
  { id: "sales", label: "💰 銷售記錄" },
  { id: "customers", label: "👤 客戶購買" },
  { id: "repairs", label: "🔧 維修記錄" },
]

export default function App() {
  const [cars, setCars] = useState<Car[]>(initialCars)
  const [sales, setSales] = useState<Sale[]>(initialSales)
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers)
  const [repairs, setRepairs] = useState<Repair[]>(initialRepairs)
  const [activeTab, setActiveTab] = useState("dashboard")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("全部")
  const [showCarModal, setShowCarModal] = useState(false)
  const [showSaleModal, setShowSaleModal] = useState(false)
  const [showCustomerModal, setShowCustomerModal] = useState(false)
  const [showRepairModal, setShowRepairModal] = useState(false)
  const [editingCar, setEditingCar] = useState<Car | null>(null)
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null)
  const [editingRepair, setEditingRepair] = useState<Repair | null>(null)
  const [selectedCar, setSelectedCar] = useState<Car | null>(null)
  const [notif, setNotif] = useState<{ msg: string; type: string } | null>(null)

  const today = new Date().toISOString().split("T")[0]
  const [carForm, setCarFormState] = useState<Car>({ id: 0, brand: "", model: "", year: 2024, mileage: 0, price: 0, color: "", status: "在售", fuel: "汽油", transmission: "自動", condition: "優良", addedDate: today })
  const [saleForm, setSaleFormState] = useState<Sale>({ id: 0, carId: 0, customer: "", phone: "", salePrice: 0, saleDate: today, salesperson: "", notes: "" })
  const [customerForm, setCustomerFormState] = useState<Customer>({ id: 0, name: "", phone: "", amount: 0, date: today })
  const [repairForm, setRepairFormState] = useState<Repair>({ id: 0, brand: "", year: 2024, model: "", date: today, items: "" })

  const showN = (msg: string, type = "success") => { setNotif({ msg, type }); setTimeout(() => setNotif(null), 3000) }
  const setCarF = (k: string, v: any) => setCarFormState(p => ({ ...p, [k]: v }))
  const setSaleF = (k: string, v: any) => setSaleFormState(p => ({ ...p, [k]: v }))
  const setCustF = (k: string, v: any) => setCustomerFormState(p => ({ ...p, [k]: v }))
  const setRepairF = (k: string, v: any) => setRepairFormState(p => ({ ...p, [k]: v }))

  const filteredCars = cars.filter(c =>
    `${c.brand} ${c.model} ${c.year} ${c.color}`.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filterStatus === "全部" || c.status === filterStatus)
  )
  const stats = {
    total: cars.length,
    available: cars.filter(c => c.status === "在售").length,
    sold: cars.filter(c => c.status === "已售出").length,
    negotiating: cars.filter(c => c.status === "洽談中").length,
    totalRevenue: sales.reduce((s, x) => s + x.salePrice, 0),
  }

  const openAdd = () => { setEditingCar(null); setCarFormState({ id: 0, brand: "", model: "", year: new Date().getFullYear(), mileage: 0, price: 0, color: "", status: "在售", fuel: "汽油", transmission: "自動", condition: "優良", addedDate: today }); setShowCarModal(true) }
  const openEdit = (c: Car) => { setEditingCar(c); setCarFormState({ ...c }); setShowCarModal(true) }
  const openSale = (c: Car) => { setSelectedCar(c); setSaleFormState({ id: 0, carId: c.id, customer: "", phone: "", salePrice: c.price, saleDate: today, salesperson: "", notes: "" }); setShowSaleModal(true) }
  const openAddCustomer = () => { setEditingCustomer(null); setCustomerFormState({ id: 0, name: "", phone: "", amount: 0, date: today }); setShowCustomerModal(true) }
  const openEditCustomer = (c: Customer) => { setEditingCustomer(c); setCustomerFormState({ ...c }); setShowCustomerModal(true) }
  const openAddRepair = () => { setEditingRepair(null); setRepairFormState({ id: 0, brand: "", year: new Date().getFullYear(), model: "", date: today, items: "" }); setShowRepairModal(true) }
  const openEditRepair = (r: Repair) => { setEditingRepair(r); setRepairFormState({ ...r }); setShowRepairModal(true) }

  const saveCar = () => {
    if (!carForm.brand || !carForm.model || !carForm.price) return showN("請填寫必要欄位", "error")
    if (editingCar) { setCars(cars.map(c => c.id === editingCar.id ? { ...carForm, id: editingCar.id } : c)); showN("已更新") }
    else { setCars([...cars, { ...carForm, id: Date.now() }]); showN("已新增") }
    setShowCarModal(false)
  }
  const delCar = (id: number) => { if (!window.confirm("確定刪除？")) return; setCars(cars.filter(c => c.id !== id)); showN("已刪除") }
  const doSale = () => {
    if (!saleForm.customer || !saleForm.salePrice) return showN("請填寫必要欄位", "error")
    setSales([...sales, { ...saleForm, id: Date.now() }])
    setCars(cars.map(c => c.id === saleForm.carId ? { ...c, status: "已售出" } : c))
    setShowSaleModal(false)
    showN(`成交！${selectedCar?.brand} ${selectedCar?.model}`)
  }
  const saveCustomer = () => {
    if (!customerForm.name || !customerForm.phone) return showN("請填寫必要欄位", "error")
    if (editingCustomer) { setCustomers(customers.map(c => c.id === editingCustomer.id ? { ...customerForm, id: editingCustomer.id } : c)); showN("已更新") }
    else { setCustomers([...customers, { ...customerForm, id: Date.now() }]); showN("客戶記錄已新增") }
    setShowCustomerModal(false)
  }
  const delCustomer = (id: number) => { if (!window.confirm("確定刪除？")) return; setCustomers(customers.filter(c => c.id !== id)); showN("已刪除") }
  const saveRepair = () => {
    if (!repairForm.brand || !repairForm.items) return showN("請填寫必要欄位", "error")
    if (editingRepair) { setRepairs(repairs.map(r => r.id === editingRepair.id ? { ...repairForm, id: editingRepair.id } : r)); showN("已更新") }
    else { setRepairs([...repairs, { ...repairForm, id: Date.now() }]); showN("維修記錄已新增") }
    setShowRepairModal(false)
  }
  const delRepair = (id: number) => { if (!window.confirm("確定刪除？")) return; setRepairs(repairs.filter(r => r.id !== id)); showN("已刪除") }

  const inp: React.CSSProperties = { width: "100%", background: "#0a0f1e", border: "1px solid #1e3a5f", borderRadius: 8, padding: "10px 12px", color: "#e2e8f0", fontSize: 13, outline: "none" }
  const thStyle: React.CSSProperties = { padding: "11px 14px", fontSize: 10, color: "#475569", fontWeight: 600, textAlign: "left", borderBottom: "1px solid #1e3a5f" }

  return (
    <div style={{ fontFamily: "sans-serif", background: "#0a0f1e", minHeight: "100vh", width: "100%", color: "#e2e8f0" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}html,body,#root{width:100%;min-height:100vh}.rh:hover{background:rgba(255,255,255,0.03)!important}`}</style>
      {notif && <div style={{ position: "fixed", top: 20, right: 20, zIndex: 9999, background: notif.type === "error" ? "#dc2626" : "#0d9488", color: "#fff", padding: "12px 20px", borderRadius: 8, fontSize: 14 }}>{notif.msg}</div>}

      {/* Header */}
      <div style={{ background: "#0d1b2e", borderBottom: "1px solid #1e3a5f", padding: "0 28px" }}>
        <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 34, height: 34, background: "linear-gradient(135deg,#0d9488,#0891b2)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>🚗</div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 900, color: "#f0f9ff" }}>AUTO MASTER</div>
              <div style={{ fontSize: 9, color: "#475569", letterSpacing: 2 }}>二手車銷售管理系統</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 4 }}>
            {TABS.map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ background: activeTab === t.id ? "rgba(13,148,136,0.2)" : "transparent", border: activeTab === t.id ? "1px solid #0d9488" : "1px solid transparent", color: activeTab === t.id ? "#2dd4bf" : "#94a3b8", padding: "7px 14px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 500 }}>{t.label}</button>
            ))}
          </div>
          <button onClick={openAdd} style={{ background: "linear-gradient(135deg,#0d9488,#0891b2)", border: "none", color: "#fff", padding: "9px 18px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>+ 新增車輛</button>
        </div>
      </div>

      <div style={{ width: "100%", padding: "24px 28px" }}>

        {/* Dashboard */}
        {activeTab === "dashboard" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 14, marginBottom: 28 }}>
              {[{ label: "總車輛數", value: stats.total, icon: "🚗", color: "#3b82f6" }, { label: "在售中", value: stats.available, icon: "✅", color: "#0d9488" }, { label: "已售出", value: stats.sold, icon: "🏁", color: "#6b7280" }, { label: "洽談中", value: stats.negotiating, icon: "🤝", color: "#d97706" }, { label: "總營收", value: `$${(stats.totalRevenue / 10000).toFixed(1)}萬`, icon: "💵", color: "#ec4899" }].map((s, i) => (
                <div key={i} style={{ background: "#0d1b2e", border: `1px solid ${s.color}25`, borderRadius: 12, padding: "18px 20px" }}>
                  <div style={{ fontSize: 24, marginBottom: 6 }}>{s.icon}</div>
                  <div style={{ fontSize: 26, fontWeight: 700, color: s.color }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <div style={{ background: "#0d1b2e", border: "1px solid #1e3a5f", borderRadius: 12, padding: 22 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#cbd5e1", marginBottom: 16 }}>🚘 在售車輛速覽</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  {cars.filter(c => c.status === "在售").slice(0, 4).map(car => (
                    <div key={car.id} style={{ background: "#0a0f1e", border: "1px solid #1e3a5f", borderRadius: 10, padding: 14 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", marginBottom: 4 }}>{car.brand} {car.model}</div>
                      <div style={{ fontSize: 11, color: "#64748b", marginBottom: 4 }}>{car.year}年 · {car.mileage.toLocaleString()} km</div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: "#0d9488" }}>${car.price.toLocaleString()}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ background: "#0d1b2e", border: "1px solid #1e3a5f", borderRadius: 12, padding: 20, flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#cbd5e1", marginBottom: 12 }}>👤 最近客戶</div>
                  {customers.slice(-3).reverse().map(c => (
                    <div key={c.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #1e3a5f20" }}>
                      <div><div style={{ fontSize: 13, color: "#e2e8f0" }}>{c.name}</div><div style={{ fontSize: 11, color: "#64748b" }}>{c.phone}</div></div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#0d9488" }}>${c.amount.toLocaleString()}</div>
                    </div>
                  ))}
                </div>
                <div style={{ background: "#0d1b2e", border: "1px solid #1e3a5f", borderRadius: 12, padding: 20, flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#cbd5e1", marginBottom: 12 }}>🔧 最近維修</div>
                  {repairs.slice(-3).reverse().map(r => (
                    <div key={r.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #1e3a5f20" }}>
                      <div><div style={{ fontSize: 13, color: "#e2e8f0" }}>{r.brand} {r.model}</div><div style={{ fontSize: 11, color: "#64748b" }}>{r.items}</div></div>
                      <div style={{ fontSize: 11, color: "#64748b" }}>{r.date}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Inventory */}
        {activeTab === "inventory" && (
          <div>
            <div style={{ display: "flex", gap: 10, marginBottom: 18, alignItems: "center" }}>
              <input value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="🔍  搜尋品牌、型號..." style={{ flex: 1, ...inp }} />
              {["全部", "在售", "洽談中", "已售出"].map(s => (
                <button key={s} onClick={() => setFilterStatus(s)} style={{ background: filterStatus === s ? "#0d9488" : "#0d1b2e", border: `1px solid ${filterStatus === s ? "#0d9488" : "#1e3a5f"}`, color: filterStatus === s ? "#fff" : "#94a3b8", padding: "8px 14px", borderRadius: 8, cursor: "pointer", fontSize: 12 }}>{s}</button>
              ))}
              <span style={{ fontSize: 12, color: "#475569" }}>{filteredCars.length} 輛</span>
            </div>
            <div style={{ background: "#0d1b2e", border: "1px solid #1e3a5f", borderRadius: 12, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead><tr style={{ background: "#070d18" }}>{["品牌/型號","年份","里程","顏色","車況","售價","狀態","操作"].map(h => <th key={h} style={thStyle}>{h}</th>)}</tr></thead>
                <tbody>
                  {filteredCars.map(car => (
                    <tr key={car.id} className="rh" style={{ borderBottom: "1px solid #1e3a5f18" }}>
                      <td style={{ padding: "13px 14px" }}><div style={{ fontWeight: 600, fontSize: 14, color: "#e2e8f0" }}>{car.brand}</div><div style={{ fontSize: 11, color: "#64748b" }}>{car.model}</div></td>
                      <td style={{ padding: "13px 14px", fontSize: 13, color: "#94a3b8" }}>{car.year}</td>
                      <td style={{ padding: "13px 14px", fontSize: 13, color: "#94a3b8" }}>{car.mileage.toLocaleString()} km</td>
                      <td style={{ padding: "13px 14px", fontSize: 13, color: "#94a3b8" }}>{car.color}</td>
                      <td style={{ padding: "13px 14px" }}><div style={{ display: "flex", gap: 1 }}>{[1,2,3,4,5].map(j => <span key={j} style={{ fontSize: 11, color: j <= (CONDITION_STARS[car.condition]??3) ? "#f59e0b" : "#1e3a5f" }}>★</span>)}</div><div style={{ fontSize: 10, color: "#64748b" }}>{car.condition}</div></td>
                      <td style={{ padding: "13px 14px", fontSize: 15, fontWeight: 700, color: "#0d9488" }}>${car.price.toLocaleString()}</td>
                      <td style={{ padding: "13px 14px" }}><span style={{ background: (STATUS_COLORS[car.status]??"#6b7280")+"22", color: STATUS_COLORS[car.status]??"#6b7280", border: `1px solid ${(STATUS_COLORS[car.status]??"#6b7280")}44`, padding: "3px 9px", borderRadius: 10, fontSize: 11, fontWeight: 600 }}>{car.status}</span></td>
                      <td style={{ padding: "13px 14px" }}>
                        <div style={{ display: "flex", gap: 5 }}>
                          <button onClick={() => openEdit(car)} style={{ background: "#1e3a5f", border: "none", color: "#94a3b8", padding: "5px 9px", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>✏️</button>
                          {car.status === "在售" && <button onClick={() => openSale(car)} style={{ background: "#0d948818", border: "1px solid #0d9488", color: "#2dd4bf", padding: "5px 9px", borderRadius: 6, cursor: "pointer", fontSize: 11, fontWeight: 600 }}>成交</button>}
                          <button onClick={() => delCar(car.id)} style={{ background: "#dc262618", border: "none", color: "#f87171", padding: "5px 9px", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredCars.length === 0 && <div style={{ padding: 44, textAlign: "center", color: "#334155" }}>沒有符合條件的車輛</div>}
            </div>
          </div>
        )}

        {/* Sales */}
        {activeTab === "sales" && (
          <div style={{ background: "#0d1b2e", border: "1px solid #1e3a5f", borderRadius: 12, overflow: "hidden" }}>
            <div style={{ padding: "16px 22px", borderBottom: "1px solid #1e3a5f", display: "flex", justifyContent: "space-between" }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#cbd5e1" }}>銷售記錄</div>
              <div style={{ fontSize: 13, color: "#0d9488", fontWeight: 600 }}>共 {sales.length} 筆 · 總營收 ${stats.totalRevenue.toLocaleString()}</div>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead><tr style={{ background: "#070d18" }}>{["車輛","客戶","電話","成交金額","成交日期","業務員","備註"].map(h => <th key={h} style={thStyle}>{h}</th>)}</tr></thead>
              <tbody>
                {sales.map(sale => {
                  const car = cars.find(c => c.id === sale.carId)
                  return (
                    <tr key={sale.id} className="rh" style={{ borderBottom: "1px solid #1e3a5f18" }}>
                      <td style={{ padding: "13px 14px" }}><div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>{car ? `${car.brand} ${car.model}` : "—"}</div><div style={{ fontSize: 11, color: "#64748b" }}>{car?.year}年</div></td>
                      <td style={{ padding: "13px 14px", fontSize: 13, color: "#e2e8f0" }}>{sale.customer}</td>
                      <td style={{ padding: "13px 14px", fontSize: 12, color: "#94a3b8" }}>{sale.phone}</td>
                      <td style={{ padding: "13px 14px", fontSize: 16, fontWeight: 700, color: "#0d9488" }}>${sale.salePrice.toLocaleString()}</td>
                      <td style={{ padding: "13px 14px", fontSize: 13, color: "#94a3b8" }}>{sale.saleDate}</td>
                      <td style={{ padding: "13px 14px", fontSize: 13, color: "#94a3b8" }}>{sale.salesperson || "—"}</td>
                      <td style={{ padding: "13px 14px", fontSize: 12, color: "#64748b" }}>{sale.notes || "—"}</td>
                    </tr>
                  )
                })}
                {sales.length === 0 && <tr><td colSpan={7} style={{ padding: 44, textAlign: "center", color: "#334155" }}>尚無銷售記錄</td></tr>}
              </tbody>
            </table>
          </div>
        )}

        {/* Customers */}
        {activeTab === "customers" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#cbd5e1" }}>👤 客戶購買記錄</div>
              <button onClick={openAddCustomer} style={{ background: "linear-gradient(135deg,#0d9488,#0891b2)", border: "none", color: "#fff", padding: "9px 18px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>+ 新增客戶</button>
            </div>
            <div style={{ background: "#0d1b2e", border: "1px solid #1e3a5f", borderRadius: 12, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead><tr style={{ background: "#070d18" }}>{["姓名","電話","購買金額","日期","操作"].map(h => <th key={h} style={thStyle}>{h}</th>)}</tr></thead>
                <tbody>
                  {customers.map(c => (
                    <tr key={c.id} className="rh" style={{ borderBottom: "1px solid #1e3a5f18" }}>
                      <td style={{ padding: "13px 14px", fontSize: 14, fontWeight: 600, color: "#e2e8f0" }}>{c.name}</td>
                      <td style={{ padding: "13px 14px", fontSize: 13, color: "#94a3b8" }}>{c.phone}</td>
                      <td style={{ padding: "13px 14px", fontSize: 16, fontWeight: 700, color: "#0d9488" }}>${c.amount.toLocaleString()}</td>
                      <td style={{ padding: "13px 14px", fontSize: 13, color: "#94a3b8" }}>{c.date}</td>
                      <td style={{ padding: "13px 14px" }}>
                        <div style={{ display: "flex", gap: 5 }}>
                          <button onClick={() => openEditCustomer(c)} style={{ background: "#1e3a5f", border: "none", color: "#94a3b8", padding: "5px 9px", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>✏️</button>
                          <button onClick={() => delCustomer(c.id)} style={{ background: "#dc262618", border: "none", color: "#f87171", padding: "5px 9px", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {customers.length === 0 && <tr><td colSpan={5} style={{ padding: 44, textAlign: "center", color: "#334155" }}>尚無客戶記錄</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Repairs */}
        {activeTab === "repairs" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#cbd5e1" }}>🔧 車輛維修記錄</div>
              <button onClick={openAddRepair} style={{ background: "linear-gradient(135deg,#0d9488,#0891b2)", border: "none", color: "#fff", padding: "9px 18px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>+ 新增維修</button>
            </div>
            <div style={{ background: "#0d1b2e", border: "1px solid #1e3a5f", borderRadius: 12, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead><tr style={{ background: "#070d18" }}>{["品牌","年份","型式","日期","維修品項","操作"].map(h => <th key={h} style={thStyle}>{h}</th>)}</tr></thead>
                <tbody>
                  {repairs.map(r => (
                    <tr key={r.id} className="rh" style={{ borderBottom: "1px solid #1e3a5f18" }}>
                      <td style={{ padding: "13px 14px", fontSize: 14, fontWeight: 600, color: "#e2e8f0" }}>{r.brand}</td>
                      <td style={{ padding: "13px 14px", fontSize: 13, color: "#94a3b8" }}>{r.year}</td>
                      <td style={{ padding: "13px 14px", fontSize: 13, color: "#94a3b8" }}>{r.model}</td>
                      <td style={{ padding: "13px 14px", fontSize: 13, color: "#94a3b8" }}>{r.date}</td>
                      <td style={{ padding: "13px 14px", fontSize: 13, color: "#e2e8f0" }}>{r.items}</td>
                      <td style={{ padding: "13px 14px" }}>
                        <div style={{ display: "flex", gap: 5 }}>
                          <button onClick={() => openEditRepair(r)} style={{ background: "#1e3a5f", border: "none", color: "#94a3b8", padding: "5px 9px", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>✏️</button>
                          <button onClick={() => delRepair(r.id)} style={{ background: "#dc262618", border: "none", color: "#f87171", padding: "5px 9px", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {repairs.length === 0 && <tr><td colSpan={6} style={{ padding: 44, textAlign: "center", color: "#334155" }}>尚無維修記錄</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Car Modal */}
      {showCarModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
          <div style={{ background: "#0d1b2e", border: "1px solid #1e3a5f", borderRadius: 16, padding: 30, width: 540, maxHeight: "88vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 22 }}>
              <div style={{ fontSize: 17, fontWeight: 700, color: "#e2e8f0" }}>{editingCar ? "✏️ 編輯車輛" : "🚗 新增車輛"}</div>
              <button onClick={() => setShowCarModal(false)} style={{ background: "none", border: "none", color: "#64748b", fontSize: 18, cursor: "pointer" }}>✕</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 13 }}>
              {[{ label: "品牌 *", key: "brand", type: "text" }, { label: "型號 *", key: "model", type: "text" }, { label: "年份", key: "year", type: "number" }, { label: "里程 (km)", key: "mileage", type: "number" }, { label: "售價 *", key: "price", type: "number" }, { label: "顏色", key: "color", type: "text" }].map(f => (
                <div key={f.key}><div style={{ fontSize: 10, color: "#64748b", marginBottom: 5 }}>{f.label}</div><input type={f.type} value={String((carForm as any)[f.key])} onChange={e => setCarF(f.key, f.type === "number" ? Number(e.target.value) : e.target.value)} style={inp} /></div>
              ))}
              {[{ label: "燃料", key: "fuel", opts: ["汽油","柴油","電動","油電混合"] }, { label: "變速箱", key: "transmission", opts: ["自動","手動"] }, { label: "車況", key: "condition", opts: ["近全新","極佳","優良","良好","普通"] }, { label: "狀態", key: "status", opts: ["在售","洽談中","已售出"] }].map(f => (
                <div key={f.key}><div style={{ fontSize: 10, color: "#64748b", marginBottom: 5 }}>{f.label}</div><select value={String((carForm as any)[f.key])} onChange={e => setCarF(f.key, e.target.value)} style={inp}>{f.opts.map(o => <option key={o} value={o}>{o}</option>)}</select></div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 22, justifyContent: "flex-end" }}>
              <button onClick={() => setShowCarModal(false)} style={{ background: "#1e3a5f", border: "none", color: "#94a3b8", padding: "9px 18px", borderRadius: 8, cursor: "pointer", fontSize: 13 }}>取消</button>
              <button onClick={saveCar} style={{ background: "linear-gradient(135deg,#0d9488,#0891b2)", border: "none", color: "#fff", padding: "9px 22px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>儲存</button>
            </div>
          </div>
        </div>
      )}

      {/* Sale Modal */}
      {showSaleModal && selectedCar && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
          <div style={{ background: "#0d1b2e", border: "1px solid #0d9488", borderRadius: 16, padding: 30, width: 460 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <div style={{ fontSize: 17, fontWeight: 700, color: "#e2e8f0" }}>💰 登記成交</div>
              <button onClick={() => setShowSaleModal(false)} style={{ background: "none", border: "none", color: "#64748b", fontSize: 18, cursor: "pointer" }}>✕</button>
            </div>
            <div style={{ background: "#0d948812", border: "1px solid #0d948838", borderRadius: 8, padding: "9px 13px", marginBottom: 18, fontSize: 13, color: "#2dd4bf" }}>{selectedCar.brand} {selectedCar.model} · {selectedCar.year}年 · 標價 ${selectedCar.price.toLocaleString()}</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[{ label: "客戶姓名 *", key: "customer", type: "text" }, { label: "聯絡電話", key: "phone", type: "text" }, { label: "成交金額 *", key: "salePrice", type: "number" }, { label: "成交日期", key: "saleDate", type: "date" }].map(f => (
                <div key={f.key}><div style={{ fontSize: 10, color: "#64748b", marginBottom: 5 }}>{f.label}</div><input type={f.type} value={String((saleForm as any)[f.key])} onChange={e => setSaleF(f.key, f.type === "number" ? Number(e.target.value) : e.target.value)} style={inp} /></div>
              ))}
              <div style={{ gridColumn: "1 / -1" }}><div style={{ fontSize: 10, color: "#64748b", marginBottom: 5 }}>負責業務</div><input value={saleForm.salesperson} onChange={e => setSaleF("salesperson", e.target.value)} style={inp} /></div>
              <div style={{ gridColumn: "1 / -1" }}><div style={{ fontSize: 10, color: "#64748b", marginBottom: 5 }}>備註</div><textarea value={saleForm.notes} onChange={e => setSaleF("notes", e.target.value)} rows={2} style={{ ...inp, resize: "none" }} /></div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 20, justifyContent: "flex-end" }}>
              <button onClick={() => setShowSaleModal(false)} style={{ background: "#1e3a5f", border: "none", color: "#94a3b8", padding: "9px 18px", borderRadius: 8, cursor: "pointer", fontSize: 13 }}>取消</button>
              <button onClick={doSale} style={{ background: "linear-gradient(135deg,#0d9488,#059669)", border: "none", color: "#fff", padding: "9px 22px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700 }}>✅ 確認成交</button>
            </div>
          </div>
        </div>
      )}

      {/* Customer Modal */}
      {showCustomerModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
          <div style={{ background: "#0d1b2e", border: "1px solid #1e3a5f", borderRadius: 16, padding: 30, width: 420 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 22 }}>
              <div style={{ fontSize: 17, fontWeight: 700, color: "#e2e8f0" }}>{editingCustomer ? "✏️ 編輯客戶" : "👤 新增客戶"}</div>
              <button onClick={() => setShowCustomerModal(false)} style={{ background: "none", border: "none", color: "#64748b", fontSize: 18, cursor: "pointer" }}>✕</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 13 }}>
              {[{ label: "姓名 *", key: "name", type: "text" }, { label: "電話 *", key: "phone", type: "text" }, { label: "購買金額", key: "amount", type: "number" }, { label: "日期", key: "date", type: "date" }].map(f => (
                <div key={f.key}><div style={{ fontSize: 10, color: "#64748b", marginBottom: 5 }}>{f.label}</div><input type={f.type} value={String((customerForm as any)[f.key])} onChange={e => setCustF(f.key, f.type === "number" ? Number(e.target.value) : e.target.value)} style={inp} /></div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 22, justifyContent: "flex-end" }}>
              <button onClick={() => setShowCustomerModal(false)} style={{ background: "#1e3a5f", border: "none", color: "#94a3b8", padding: "9px 18px", borderRadius: 8, cursor: "pointer", fontSize: 13 }}>取消</button>
              <button onClick={saveCustomer} style={{ background: "linear-gradient(135deg,#0d9488,#0891b2)", border: "none", color: "#fff", padding: "9px 22px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>儲存</button>
            </div>
          </div>
        </div>
      )}

      {/* Repair Modal */}
      {showRepairModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
          <div style={{ background: "#0d1b2e", border: "1px solid #1e3a5f", borderRadius: 16, padding: 30, width: 480 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 22 }}>
              <div style={{ fontSize: 17, fontWeight: 700, color: "#e2e8f0" }}>{editingRepair ? "✏️ 編輯維修" : "🔧 新增維修"}</div>
              <button onClick={() => setShowRepairModal(false)} style={{ background: "none", border: "none", color: "#64748b", fontSize: 18, cursor: "pointer" }}>✕</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 13 }}>
              {[{ label: "品牌 *", key: "brand", type: "text" }, { label: "年份", key: "year", type: "number" }, { label: "型式", key: "model", type: "text" }, { label: "日期", key: "date", type: "date" }].map(f => (
                <div key={f.key}><div style={{ fontSize: 10, color: "#64748b", marginBottom: 5 }}>{f.label}</div><input type={f.type} value={String((repairForm as any)[f.key])} onChange={e => setRepairF(f.key, f.type === "number" ? Number(e.target.value) : e.target.value)} style={inp} /></div>
              ))}
              <div style={{ gridColumn: "1 / -1" }}><div style={{ fontSize: 10, color: "#64748b", marginBottom: 5 }}>維修品項 *</div><textarea value={repairForm.items} onChange={e => setRepairF("items", e.target.value)} rows={3} placeholder="例：更換機油、煞車片、輪胎旋轉..." style={{ ...inp, resize: "none" }} /></div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 22, justifyContent: "flex-end" }}>
              <button onClick={() => setShowRepairModal(false)} style={{ background: "#1e3a5f", border: "none", color: "#94a3b8", padding: "9px 18px", borderRadius: 8, cursor: "pointer", fontSize: 13 }}>取消</button>
              <button onClick={saveRepair} style={{ background: "linear-gradient(135deg,#0d9488,#0891b2)", border: "none", color: "#fff", padding: "9px 22px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>儲存</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
