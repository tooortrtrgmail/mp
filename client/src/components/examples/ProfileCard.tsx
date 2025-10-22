import ProfileCard from '../ProfileCard'
import adminImage from '@assets/generated_images/College_administrator_portrait_f10253ef.png'

export default function ProfileCardExample() {
  return (
    <div className="max-w-xs">
      <ProfileCard
        id="1"
        name="Dr. Thabo Mthembu"
        title="Principal"
        role="Management"
        imageUrl={adminImage}
        bio="Experienced educator with over 20 years in community education and training, dedicated to transforming lives through accessible learning."
      />
    </div>
  )
}
