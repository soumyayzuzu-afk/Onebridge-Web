import QuickActionCard from '../QuickActionCard'
import { PlusIcon } from '@heroicons/react/24/outline'

export default function QuickActionCardExample() {
  return (
    <div className="p-8">
      <QuickActionCard
        title="New Group Registration"
        icon={<PlusIcon className="h-8 w-8" />}
        buttonText="Create Group"
        onClick={() => console.log('Create group clicked')}
      />
    </div>
  )
}
