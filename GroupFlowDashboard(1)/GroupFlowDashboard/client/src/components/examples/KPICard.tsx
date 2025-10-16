import KPICard from '../KPICard'

export default function KPICardExample() {
  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
      <KPICard 
        title="Active Groups" 
        value="1,247" 
        change="5%" 
        trend="up" 
        progressValue={78}
      />
      <KPICard 
        title="New Registrations" 
        value="+45" 
        change="12%" 
        trend="up"
      />
      <KPICard 
        title="Vendor Logins" 
        value="892" 
        change="3%" 
        trend="down"
      />
    </div>
  )
}
