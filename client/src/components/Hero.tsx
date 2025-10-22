import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import heroImage from "@assets/generated_images/College_students_learning_together_1ffc953a.png";

export default function Hero() {
  return (
    <section className="relative w-full h-[80vh] min-h-[600px] flex items-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 w-full">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
            YOUR DREAM STARTS HERE
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl">
            Mpumalanga Community Education and Training College - Empowering communities through quality education and training
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/enrol">
              <a>
                <Button size="lg" variant="default" className="bg-white text-primary hover:bg-white/90 border-2 border-white" data-testid="button-hero-enrol">
                  Enrol Today <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
            </Link>
            <Link href="/programmes">
              <a>
                <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-md border-2 border-white text-white" data-testid="button-hero-programmes">
                  Explore Programmes
                </Button>
              </a>
            </Link>
          </div>
          <div className="mt-12 flex items-center gap-2 text-white">
            <Phone className="h-5 w-5" />
            <span className="text-lg">Call us: <a href="tel:0131204063" className="font-semibold underline" data-testid="link-hero-phone">013 120 4063</a></span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-r from-primary/95 to-chart-2/95 backdrop-blur-sm border-t border-white/20">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white">
            <div>
              <div className="text-3xl md:text-4xl font-bold">15+</div>
              <div className="text-sm text-white/80 mt-1">Learning Centres</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold">50+</div>
              <div className="text-sm text-white/80 mt-1">Programmes Offered</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold">10K+</div>
              <div className="text-sm text-white/80 mt-1">Students Enrolled</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold">95%</div>
              <div className="text-sm text-white/80 mt-1">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
