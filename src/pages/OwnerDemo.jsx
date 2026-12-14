import { useEffect, useId, useRef, useState } from 'react'
import SEO from '../components/SEO'
import { ChevronLeft, ChevronRight, Plus, Printer, WifiOff } from 'lucide-react'

const seedBatches = [
  { id:'AZD-001', start:'2026-12-01', birds:120, ready:'2026-12-22', status:'Growing', stockReady:80, reserved:20, sold:15 },
  { id:'AZD-002', start:'2026-11-10', birds:80, ready:'2026-12-17', status:'Ready', stockReady:45, reserved:20, sold:15 },
]
const seedOrders = [
  { id:'ORD-101', customer:'Kigali Kitchen (Demo)', cut:'Whole bird', qty:24, status:'New', batch:'AZD-002' },
  { id:'ORD-102', customer:'Green Hotel (Demo)', cut:'Portions', qty:40, status:'Confirmed', batch:'AZD-002' },
  { id:'ORD-103', customer:'Market Shop (Demo)', cut:'Thighs', qty:18, status:'Out for delivery', batch:'AZD-001' },
]

export default function OwnerDemo() {
  const [tab,setTab] = useState('Overview')
  const [batches,setBatches] = useState(seedBatches)
  const [orders,setOrders] = useState(seedOrders)
  const [offline,setOffline] = useState(false)
  const [hydrated,setHydrated] = useState(false)
  const [storageError,setStorageError] = useState('')
  const [dirty,setDirty] = useState(false)
  const [selectedBatchId,setSelectedBatchId] = useState(null)
  const [orderNotice,setOrderNotice] = useState('')
  const tabListRef = useRef(null)
  useEffect(() => {
    const errors = []
    try {
      const saved = localStorage.getItem('azad-owner-batches')
      if (saved !== null) {
        const parsed = JSON.parse(saved)
        if (!Array.isArray(parsed)) throw new Error('Invalid batch data')
        setBatches(parsed.map(batch => {
          const seeded = seedBatches.find(seed => seed.id === batch.id)
          return {
            ...batch,
            stockReady:batch.stockReady ?? seeded?.stockReady ?? 0,
            reserved:batch.reserved ?? seeded?.reserved ?? 0,
            sold:batch.sold ?? seeded?.sold ?? 0,
          }
        }))
      }
    } catch {
      errors.push('Saved batches could not be loaded.')
    }
    try {
      const saved = localStorage.getItem('azad-owner-orders')
      if (saved !== null) {
        const parsed = JSON.parse(saved)
        if (!Array.isArray(parsed)) throw new Error('Invalid order data')
        setOrders(parsed)
      }
    } catch {
      errors.push('Saved orders could not be loaded.')
    }
    if (errors.length) setStorageError(`${errors.join(' ')} Changes might not be retained on this device.`)
    setHydrated(true)
  },[])
  useEffect(() => {
    if (!hydrated || !dirty) return
    try {
      localStorage.setItem('azad-owner-batches', JSON.stringify(batches))
      localStorage.setItem('azad-owner-orders', JSON.stringify(orders))
      setStorageError('')
    } catch {
      setStorageError('This browser could not save the demo changes locally. They remain visible only for this session.')
    }
  },[batches,orders,hydrated,dirty])
  useEffect(() => {
    const up = () => setOffline(false), down = () => setOffline(true)
    setOffline(!navigator.onLine)
    window.addEventListener('online',up); window.addEventListener('offline',down)
    return () => { window.removeEventListener('online',up); window.removeEventListener('offline',down) }
  },[])
  const addBatch = e => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget))
    const nextId = Math.max(0,...batches.map(batch => Number(String(batch.id).replace('AZD-','')) || 0)) + 1
    const batch = { id:`AZD-${String(nextId).padStart(3,'0')}`, start:d.start, birds:Number(d.birds), ready:d.ready, status:d.status, stockReady:0, reserved:0, sold:0 }
    setBatches(current => [batch,...current])
    setDirty(true)
    e.currentTarget.reset()
  }
  const updateOrders = update => {
    setOrders(update)
    setDirty(true)
  }
  const viewBatch = batchId => {
    setSelectedBatchId(batchId)
    setTab('Batches')
  }
  const reorderLastOrder = customer => {
    const lastOrder = [...orders].reverse().find(order => order.customer === customer)
    if (!lastOrder) {
      setOrderNotice(`No demo order is available to reorder for ${customer}.`)
      return
    }
    const nextNumber = Math.max(100, ...orders.map(order => Number(String(order.id).replace('ORD-', '')) || 0)) + 1
    const newOrder = { ...lastOrder, id:`ORD-${nextNumber}`, status:'New' }
    updateOrders([...orders, newOrder])
    setOrderNotice(`${newOrder.id} added to Orders as a demo reorder. Nothing was sent.`)
  }
  const scrollTabs = direction => {
    if (!tabListRef.current) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    tabListRef.current.scrollBy({ left:direction * 160, behavior:reduceMotion ? 'auto' : 'smooth' })
  }
  useEffect(() => {
    if (tab !== 'Batches' || !selectedBatchId) return
    const row = document.getElementById(`batch-${selectedBatchId}`)
    if (row) row.scrollIntoView({ block:'nearest', behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  },[tab,selectedBatchId])
  const tabs = ['Overview','Batches','Stock','Orders','Customers','Documents','Sales']
  return (
    <div className="owner-shell">
      <SEO title="Azad Farms owner demo" description="Local-only presentation dashboard for Azad Farms." noindex />
      <aside className="owner-sidebar">
        <div className="owner-brand"><img src="/logo.png" alt="" /><div><strong>Azad Farms</strong><small>Owner demo</small></div></div>
        <div className="owner-tabs-shell">
          <button className="owner-tabs-scroll" type="button" aria-label="Scroll sections left" onClick={() => scrollTabs(-1)}><ChevronLeft size={18}/></button>
          <nav ref={tabListRef} aria-label="Owner demo sections">
            {tabs.map(t => <button key={t} className={tab===t?'active':''} onClick={() => setTab(t)}>{t}</button>)}
          </nav>
          <button className="owner-tabs-scroll" type="button" aria-label="Scroll sections right" onClick={() => scrollTabs(1)}><ChevronRight size={18}/></button>
        </div>
        <p className="owner-scroll-hint">More sections to the side · Use arrows or Tab to navigate</p>
        <p className="owner-note">Demo data for presentation<br />Local-only, not connected</p>
      </aside>
      <main className="owner-main">
        <header className="owner-header"><div><p>Owner demo</p><h1>{tab}</h1></div>{offline && <span className="offline"><WifiOff size={16}/> Offline mode</span>}<button className="print-button" onClick={() => window.print()}><Printer size={17}/> Print</button></header>
        {storageError && <p className="form-error" role="alert">{storageError}</p>}
        {tab==='Overview' && <Overview batches={batches} orders={orders} setTab={setTab}/>}
        {tab==='Batches' && <Batches batches={batches} addBatch={addBatch} selectedBatchId={selectedBatchId}/>}
        {tab==='Stock' && <Stock batches={batches}/>}
        {tab==='Orders' && <Orders orders={orders} setOrders={updateOrders} onViewBatch={viewBatch}/>}
        {tab==='Customers' && <Customers orders={orders} onReorder={reorderLastOrder} notice={orderNotice}/>}
        {tab==='Documents' && <Documents/>}
        {tab==='Sales' && <Sales/>}
      </main>
    </div>
  )
}

function Overview({batches,orders,setTab}) {
  return <>
    <div className="metric-grid"><article><span>Batches</span><strong>{batches.length}</strong><small>Demo total</small></article><article><span>Orders</span><strong>{orders.length}</strong><small>Demo inbox</small></article><article><span>Customers</span><strong>3</strong><small>Demo accounts</small></article></div>
    <div className="owner-grid"><section><h2>Recent batches</h2><Table headers={['ID','Ready','Status']} rows={batches.map(b=>[b.id,b.ready,b.status])}/></section><section><h2>Order activity</h2><Table headers={['ID','Customer','Status']} rows={orders.map(o=>[o.id,o.customer,o.status])}/></section></div>
  </>
}
function Batches({batches,addBatch,selectedBatchId}) {
  const selectedIndex = batches.findIndex(batch => batch.id === selectedBatchId)
  return <div className="owner-grid"><section><h2>Batches</h2>{selectedBatchId && <p className="batch-selection" role="status">{selectedIndex >= 0 ? `Selected order batch: ${selectedBatchId}` : `Batch ${selectedBatchId} was not found.`}</p>}<Table headers={['ID','Start','Birds','Ready','Status']} rows={batches.map(b=>[b.id,b.start,b.birds,b.ready,b.status])} rowIds={batches.map(b=>`batch-${b.id}`)} rowClassNames={batches.map(b=>b.id === selectedBatchId ? 'selected-row' : '')}/></section><section><h2>Add batch</h2><form className="owner-form" onSubmit={addBatch}><label>Start date<input name="start" type="date" required/></label><label>Birds<input name="birds" type="number" min="1" required/></label><label>Expected ready date<input name="ready" type="date" required/></label><label>Status<select name="status"><option>Growing</option><option>Ready</option><option>Closed</option></select></label><button className="button" type="submit"><Plus size={17}/>Add batch</button></form></section></div>
}
function Stock({batches}) {
  const rows = batches.map(batch => {
    const birds = Math.max(0, Number(batch.birds) || 0)
    const reserved = Math.min(birds, Math.max(0, Number(batch.reserved) || 0))
    const sold = Math.min(birds - reserved, Math.max(0, Number(batch.sold) || 0))
    const ready = Math.min(birds - reserved - sold, Math.max(0, Number(batch.stockReady) || 0))
    const unallocated = birds - ready - reserved - sold
    return [batch.id, birds, ready, reserved, sold, unallocated, batch.status]
  })
  return <section><h2>Stock by batch</h2><p>Counts reconcile to each batch total; unallocated birds have no ready, reserved, or sold status yet.</p><Table headers={['Batch','Birds','Ready','Reserved','Sold','Unallocated','Status']} rows={rows}/></section>
}
function Orders({orders,setOrders,onViewBatch}) {
  const statuses=['New','Confirmed','Out for delivery','Delivered']
  const rows = orders.map(o => [
    o.id,
    o.customer,
    o.cut,
    o.qty,
    <button className="batch-reference" type="button" key={`${o.id}-batch`} aria-label={`View batch ${o.batch}`} onClick={() => onViewBatch(o.batch)}>{o.batch}</button>,
    <select key={o.id} value={o.status} onChange={e => setOrders(orders.map(v => v.id === o.id ? {...v, status:e.target.value} : v))}>
      {statuses.map(s => <option key={s}>{s}</option>)}
    </select>
  ])
  return <section><h2>Orders inbox</h2><Table headers={['ID','Customer','Cut','Qty','Batch','Status']} rows={rows}/></section>
}
function Customers({orders,onReorder,notice}) {
  const customers = [
    { name:'Kigali Kitchen (Demo)', type:'Restaurant' },
    { name:'Green Hotel (Demo)', type:'Hotel' },
    { name:'Market Shop (Demo)', type:'Shop' },
  ]
  const rows = customers.map(customer => {
    const lastOrder = [...orders].reverse().find(order => order.customer === customer.name)
    return [
      customer.name,
      customer.type,
      lastOrder ? lastOrder.cut : 'No demo order',
      lastOrder ? lastOrder.id : '—',
      lastOrder
        ? <button className="reorder-button" type="button" key={`${customer.name}-reorder`} onClick={() => onReorder(customer.name)}>Reorder last order</button>
        : '—',
    ]
  })
  return <section><h2>Demo customers</h2><p>Reorders duplicate the latest sample order in this local demo. Nothing is sent.</p>{notice && <p className="batch-selection" role="status">{notice}</p>}<Table headers={['Customer','Type','Last cut','Last order','Action']} rows={rows}/></section>
}
function Documents(){
  const [selected,setSelected] = useState(null)
  const documents = {
    quote: {
      title:'Demo quote',
      reference:'DEMO-QUOTE-001',
      notice:'Illustrative quote only. Pricing and terms are not provided or confirmed.',
      heading:'Order summary',
      rows:[['Whole bird','24 birds']],
    },
    invoice: {
      title:'Demo invoice',
      reference:'DEMO-INVOICE-001',
      notice:'Sample invoice view only. No amount is due and no payment is requested.',
      heading:'Items supplied (demo)',
      rows:[['Whole bird','24 birds']],
    },
    delivery: {
      title:'Demo delivery note',
      reference:'DEMO-DELIVERY-001',
      notice:'Illustrative delivery record only. This is not a dispatch or delivery confirmation.',
      heading:'Items on note (demo)',
      rows:[['Whole bird','24 birds']],
    },
  }
  if (selected) {
    const document = documents[selected]
    return <section className="document-view">
      <div className="document-controls"><button type="button" onClick={() => setSelected(null)}>Back to documents</button><button type="button" onClick={() => window.print()}>Print this demo view</button></div>
      <article className="print-document">
        <header className="document-heading"><div><p className="eyebrow">Demo · Not an official document</p><h2>{document.title}</h2><p>{document.notice}</p></div><div className="document-reference"><span>Demo reference</span><strong>{document.reference}</strong></div></header>
        <div className="document-details"><div><span>Customer</span><strong>Kigali Kitchen (Demo)</strong></div><div><span>Order reference</span><strong>ORD-101 (Demo)</strong></div><div><span>Batch</span><strong>AZD-002 (Demo)</strong></div><div><span>Delivery area</span><strong>To be confirmed</strong></div></div>
        <h3>{document.heading}</h3>
        <Table headers={['Item','Quantity']} rows={document.rows}/>
        <p className="document-disclaimer">Demo data only · No prices, totals, payment details, or confirmed delivery information.</p>
      </article>
    </section>
  }
  return <section className="documents-index"><h2>Printable demo documents</h2><p>Select a document to preview or print its distinct demo layout.</p><div className="document-grid">
    <article><h3>Quote</h3><p>Illustrative quote; no pricing or terms.</p><button type="button" onClick={() => setSelected('quote')}>Open demo quote</button></article>
    <article><h3>Invoice</h3><p>Sample invoice; no amount due or payment details.</p><button type="button" onClick={() => setSelected('invoice')}>Open demo invoice</button></article>
    <article><h3>Delivery note</h3><p>Illustrative note; not a dispatch confirmation.</p><button type="button" onClick={() => setSelected('delivery')}>Open demo delivery note</button></article>
  </div></section>
}
function Sales(){return <section><h2>Weekly sales by customer and cut</h2><Table headers={['Customer','Cut','Quantity','Status']} rows={[['Kigali Kitchen (Demo)','Whole bird','24','Demo'],['Green Hotel (Demo)','Portions','40','Demo'],['Market Shop (Demo)','Thighs','18','Demo']]}/></section>}
function Table({headers,rows,rowIds=[],rowClassNames=[]}) {
  const scrollHintId = useId()
  const scrollWithArrowKeys = event => {
    if (event.target !== event.currentTarget || !['ArrowLeft','ArrowRight'].includes(event.key)) return
    event.preventDefault()
    const direction = event.key === 'ArrowRight' ? 1 : -1
    event.currentTarget.scrollBy({ left:direction * Math.max(80, Math.round(event.currentTarget.clientWidth * 0.75)), behavior:'auto' })
  }
  return <>
    <p className="table-scroll-hint" id={scrollHintId}>Tables scroll horizontally if columns do not fit. Focus the table and use the left/right arrow keys.</p>
    <div className="table-wrap" role="region" aria-label={`Scrollable table: ${headers.join(', ')}`} aria-describedby={scrollHintId} tabIndex={0} onKeyDown={scrollWithArrowKeys}><table><thead><tr>{headers.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i} id={rowIds[i]} className={rowClassNames[i]}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div>
  </>
}
