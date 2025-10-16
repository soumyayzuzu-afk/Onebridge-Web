import MiniChart from '../MiniChart'

export default function MiniChartExample() {
  return (
    <div className="p-8 space-y-6">
      <div className="bg-card p-6 rounded-lg">
        <h3 className="text-sm font-medium mb-4">Line Chart</h3>
        <MiniChart type="line" data={[30, 45, 40, 60, 70, 65, 80]} />
      </div>
      <div className="bg-card p-6 rounded-lg">
        <h3 className="text-sm font-medium mb-4">Bar Chart</h3>
        <MiniChart type="bar" data={[120, 150, 180, 220, 190, 210, 250]} />
      </div>
    </div>
  )
}
