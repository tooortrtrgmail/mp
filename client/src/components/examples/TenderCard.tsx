import TenderCard from '../TenderCard'

export default function TenderCardExample() {
  return (
    <div className="max-w-2xl">
      <TenderCard
        id="1"
        tenderNumber="MCET/2025/001"
        title="Supply and Delivery of Office Furniture"
        description="The Mpumalanga CET College invites suitably qualified service providers to submit proposals for the supply and delivery of office furniture for various learning centres across the province."
        closingDate="15 Dec 2025"
        documentUrl="/documents/tender-001.pdf"
      />
    </div>
  )
}
