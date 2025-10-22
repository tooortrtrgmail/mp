import ValueCard from '../ValueCard'
import { Target } from 'lucide-react'

export default function ValueCardExample() {
  return (
    <div className="max-w-xs">
      <ValueCard
        icon={Target}
        title="Accountability"
        description="We take responsibility for our actions and commit to delivering excellence in everything we do."
      />
    </div>
  )
}
