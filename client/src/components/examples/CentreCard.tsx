import CentreCard from '../CentreCard'

export default function CentreCardExample() {
  return (
    <div className="max-w-md">
      <CentreCard
        id="1"
        name="Siyabuswa Community Learning Centre"
        type="Main Centre"
        physicalAddress="123 Main Street, Siyabuswa, Mpumalanga"
        telephone="013 120 4063"
        postLiteracyPrograms={["ABET Level 1-4", "Adult Literacy"]}
        academicQualifications={["NC(V) Level 2-4", "National Certificate"]}
        skillsPrograms={["Computer Literacy", "Business Skills", "Agriculture"]}
      />
    </div>
  )
}
