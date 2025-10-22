import ProgrammeCard from '../ProgrammeCard'
import vocationalImage from '@assets/generated_images/Vocational_training_programme_bc46da0a.png'

export default function ProgrammeCardExample() {
  return (
    <div className="max-w-sm">
      <ProgrammeCard
        id="1"
        title="Business Management"
        category="Vocational Training"
        description="Learn essential business management skills including financial planning, marketing, and operations management for small and medium enterprises."
        duration="12 months"
        imageUrl={vocationalImage}
      />
    </div>
  )
}
