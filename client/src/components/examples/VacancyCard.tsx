import VacancyCard from '../VacancyCard'

export default function VacancyCardExample() {
  return (
    <div className="max-w-md">
      <VacancyCard
        id="1"
        title="Lecturer: Business Studies"
        department="Academic"
        closingDate="30 Nov 2025"
        requirements="Bachelor's degree in Business Administration or related field, 3+ years teaching experience, excellent communication skills"
      />
    </div>
  )
}
